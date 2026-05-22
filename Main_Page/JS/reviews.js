document.addEventListener("DOMContentLoaded", function () {
localStorage.removeItem("reviews");

    const submitBtn = document.getElementById("submitReview");
    const reviewsList = document.getElementById("reviewsList");

    const avgRatingEl = document.getElementById("avgRating");
    const reviewCountEl = document.getElementById("reviewCount");
    const ratingBarsEl = document.getElementById("ratingBars");

    const starInput = document.getElementById("starInput");
    const ratingInput = document.getElementById("reviewRating");

    const askBtn = document.getElementById("askQuestionBtn");
    const reviewBtn = document.getElementById("leaveReviewBtn");
    const reviewForm = document.querySelector(".review-form");

    const formTitle = document.getElementById("formModeTitle");
    const placeholder = document.getElementById("reviewsEmpty");

    let selectedRating = 0;
    let formMode = "review";

    let openAnswerBoxes = new Set();

    /* Mode Switching */

    function updateFormUI() {

        askBtn.classList.remove("active");
        reviewBtn.classList.remove("active");

        if (formMode === "question") {
            reviewForm.classList.add("question-mode");
            starInput.style.display = "none";

            askBtn.classList.add("active");
            if (formTitle) formTitle.textContent = "Ask a Question";

        } else {
            reviewForm.classList.remove("question-mode");
            starInput.style.display = "flex";

            reviewBtn.classList.add("active");
            if (formTitle) formTitle.textContent = "Write a Review";
        }
    }

    askBtn.addEventListener("click", () => {
        formMode = "question";
        updateFormUI();
    });

    reviewBtn.addEventListener("click", () => {
        formMode = "review";
        updateFormUI();
    });

    /* Storage */

    function getReviews() {
        return JSON.parse(localStorage.getItem("reviews")) || [];
    }

    function saveReviews(reviews) {
        localStorage.setItem("reviews", JSON.stringify(reviews));
    }

    /* Stars (Including the Half Ones too) */

    function getStars(rating) {
        let stars = "";

        for (let i = 1; i <= 5; i++) {

            let className = "";

            if (rating >= i) {
                className = "filled";
            } else if (rating >= i - 0.5) {
                className = "half";
            }

            stars += `
                <svg class="star ${className}" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
            `;
        }

        return stars;
    }

    function getAverageStars(avg) {
        let stars = "";

        for (let i = 1; i <= 5; i++) {

            let className = "";

            if (avg >= i) {
                className = "filled";
            } else if (avg >= i - 0.5) {
                className = "half";
            }

            stars += `
                <svg class="star ${className}" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
            `;
        }

        return stars;
    }

    /* Star Input (Half Click Support) */

    function renderStarInput(rating = 0) {

        if (!starInput) return;

        starInput.innerHTML = "";

        for (let i = 1; i <= 5; i++) {

            const star = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            star.setAttribute("viewBox", "0 0 24 24");
            star.classList.add("star");

            let full = rating >= i;
            let half = !full && rating >= i - 0.5;

            if (full) star.classList.add("filled");
            else if (half) star.classList.add("half");

            star.innerHTML = `
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            `;

            // Left click = full star, Right click = half star
            //Potential Change for this bit
            star.addEventListener("click", (e) => {
                e.preventDefault();
                selectedRating = i;
                ratingInput.value = selectedRating;
                renderStarInput(selectedRating);
            });

            star.addEventListener("contextmenu", (e) => {
                e.preventDefault();
                selectedRating = i - 0.5;
                ratingInput.value = selectedRating;
                renderStarInput(selectedRating);
            });

            starInput.appendChild(star);
        }
    }

    /* Summary */

    function renderSummary(reviews) {

        const onlyReviews = reviews.filter(r => r.type === "review");
        const total = onlyReviews.length;

        if (total === 0) {
            avgRatingEl.textContent = "0.0";
            reviewCountEl.textContent = "No reviews yet";
            ratingBarsEl.innerHTML = "";
            return;
        }

        const avg = onlyReviews.reduce((sum, r) => sum + r.rating, 0) / total;

        avgRatingEl.innerHTML = `<div class="avg-stars">${getAverageStars(avg)}</div>`;
        reviewCountEl.textContent = `${total} reviews`;

        const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

        onlyReviews.forEach(r => {
            const rounded = Math.floor(r.rating);
            if (counts[rounded] !== undefined) {
                counts[rounded]++;
            }
        });

        ratingBarsEl.innerHTML = "";

        [5, 4, 3, 2, 1].forEach(star => {
            ratingBarsEl.innerHTML += `
                <div class="star-row">
                    <div class="stars">${getStars(star)}</div>
                    <span class="count">(${counts[star]})</span>
                </div>
            `;
        });
    }

    /* Rendering */

    function loadReviews() {

        const reviews = getReviews();
        reviewsList.innerHTML = "";

        if (placeholder) {
            placeholder.style.display = reviews.length === 0 ? "block" : "none";
        }

        reviews.forEach(r => {

            const div = document.createElement("div");
            div.classList.add("review-card");

            if (r.type === "question") {
                div.classList.add("question-card");
            }

            let answersHTML = "";

            if (r.type === "question" && Array.isArray(r.answers) && r.answers.length > 0) {
                answersHTML = `
                    <div class="answers">
                        ${r.answers.map(a => `
                            <div class="answer">
                                <strong>${a.name}:</strong> ${a.text}
                            </div>
                        `).join("")}
                    </div>
                `;
            }

            div.innerHTML = `
                <div class="review-top">
                    <span class="review-name">${r.name}</span>
                    ${
                        r.type === "review"
                        ? `<div class="review-rating">${getStars(r.rating)}</div>`
                        : `<span class="question-label">Question</span>`
                    }
                </div>

                <p>${r.text}</p>

                ${
                    r.type === "question"
                    ? `
                        <button class="answer-btn" data-id="${r.id}">Answer</button>

                        <div class="answer-box" id="answer-box-${r.id}" 
                        style="display:${openAnswerBoxes.has(String(r.id)) ? "block" : "none"};">

                            <input type="text" placeholder="Your name" class="answer-name">
                            <textarea placeholder="Write your answer..." class="answer-text"></textarea>
                            <button class="submit-answer" data-id="${r.id}">Submit Answer</button>
                        </div>
                    `
                    : ""
                }

                ${answersHTML}
            `;

            reviewsList.appendChild(div);
        });

        renderSummary(reviews);
    }

    /* Click Handlers */

    document.addEventListener("click", function (e) {

        if (e.target.classList.contains("answer-btn")) {
            const id = e.target.dataset.id;
            const box = document.getElementById(`answer-box-${id}`);

            if (!box) return;

            if (openAnswerBoxes.has(id)) {
                openAnswerBoxes.delete(id);
                box.style.display = "none";
            } else {
                openAnswerBoxes.add(id);
                box.style.display = "block";
            }
        }

        if (e.target.classList.contains("submit-answer")) {

            const id = e.target.dataset.id;
            const box = document.getElementById(`answer-box-${id}`);

            if (!box) return;

            const name = box.querySelector(".answer-name").value.trim();
            const text = box.querySelector(".answer-text").value.trim();

            if (!name || !text) {
                alert("Fill in all fields");
                return;
            }

            const reviews = getReviews();
            const question = reviews.find(r => String(r.id) === String(id));

            if (!question) return;

            if (!Array.isArray(question.answers)) {
                question.answers = [];
            }

            question.answers.push({ name, text });

            saveReviews(reviews);

            openAnswerBoxes.add(String(id));

            loadReviews();
        }
    });

    /* Submit */

    renderStarInput(0);
    updateFormUI();

    submitBtn.addEventListener("click", function () {

        const name = document.getElementById("reviewName").value.trim();
        const text = document.getElementById("reviewText").value.trim();
        const rating = parseFloat(ratingInput.value);

        if (!name || !text) {
            alert("Please fill in all fields");
            return;
        }

        if (formMode === "review" && (!rating || rating === 0)) {
            alert("Please select a star rating");
            return;
        }

        const reviews = getReviews();

        reviews.push({
            id: Date.now(),
            name,
            text,
            rating: formMode === "review" ? rating : null,
            type: formMode,
            answers: formMode === "question" ? [] : null
        });

        saveReviews(reviews);

        document.getElementById("reviewName").value = "";
        document.getElementById("reviewText").value = "";

        selectedRating = 0;
        renderStarInput(0);

        loadReviews();
    });

    loadReviews();
});