document.addEventListener("DOMContentLoaded", function () {

    const navItems = document.querySelectorAll(".nav");

    navItems.forEach(item => {
        item.addEventListener("click", function () {
            const page = item.getAttribute("data-page");
            window.location.href = page;
        });
    });

    const aiBubble = document.getElementById("aiAssistant");
if(aiBubble){
    const aiContent = aiBubble.querySelector(".ai-content");
    const answerBox = aiBubble.querySelector(".answer-box");

    aiBubble.addEventListener("click", () => {
        aiBubble.classList.toggle("open");
        aiContent.style.display = aiBubble.classList.contains("open") ? "block" : "none";
    });

    const questions = aiBubble.querySelectorAll(".question");

    questions.forEach(q => {
        q.addEventListener("click", (e) => {
            e.stopPropagation();
            let text = "";

            switch(q.textContent){
                case "How to parse a document?":
                    text = "Click 'Parse Document' on the left panel to upload and process files.";
                    break;
                case "Where are saved files?":
                    text = "Your saved documents appear in the 'Saved Documents' box below.";
                    break;
                case "Change language?":
                    text = "Click the 'Language' box to select a preferred language.";
                    break;
                case "Update account info?":
                    text = "Click 'Account' to update your profile information.";
                    break;
                default:
                    text = "Select a question to see the answer.";
            }

            answerBox.textContent = text;
        });
    });

    document.addEventListener("click", function(e) {
        if(aiBubble.classList.contains("open") && !aiBubble.contains(e.target)) {
            aiBubble.classList.remove("open");
            aiContent.style.display = "none";
        }
    });
}
});

document.addEventListener("DOMContentLoaded",  function(){
    const toSettings = document.getElementById("settingsButton");
    const toMain = document.getElementById("mainMenuButton");
    const toAccounts = document.getElementById("accountButton");
    const toParseDocument = document.getElementById("ParseButton")
    const toSavedDocs = document.getElementById("savedDocsButton")

    toSettings.addEventListener("click", function(){
        window.location.href = "settings.html"
    });

    toMain.addEventListener("click", function(){
        window.location.href = "sid_html.html"
    });

    
    toAccounts.addEventListener("click", function(){
        window.location.href = "account.html"
    });

    toParseDocument.addEventListener("click", function(){
        window.location.href = "../main/HTML/JS/UploadPage.html"
    })

    toSavedDocs.addEventListener("click", function(){
        window.location.href = "savedDocuementsPage.html"
    })
});