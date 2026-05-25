console.log("js loaded");
console.log(document.getElementById("loginButton"));

function loginHandler(e){
    e.preventDefault();

    const email = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetch("/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"}, //Added a CAPITAL C for content type after reccomendation, please check if this breaks stuff
        body: JSON.stringify({email, password})
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        if(data.success) {
            // Redirect to the hompage 
            // I replaced the flask code here but I need to ask John if that flask code is intended/required OR if this code is ok
            // return render_template('sid_html.html') * failed attempt
            window.location.href = "templates/sid_html.html";

        } else{
            // Show the popup modal for failed login attempt
            showModal(
                "Login Failed",
                "Incorrect email or Password. Please try again."
            );
        }
    }) 
}
document.getElementById("loginButton").addEventListener("click", loginHandler);


// Modal Elements (Need to grab these for the modal to work)
const modal = document.getElementById("confirmModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const modalConfirmButton = document.getElementById("modalConfirm");


// Function to show the modal
function showModal( title, message) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;

    // Removes the hidden class so the popup appears
    modal.classList.remove("hidden");
}

// Function to make OK button CLOSE the modal
modalConfirm.addEventListener("click", function() {
    modal.classList.add("hidden");
});


// OLD JS CODE FOR MODAL PUT HERE JUST IN CASE CASEY BREAKS EVERYTHING (Please blame John instead if things go wrong, casey is just a poor innocent soul who can do no wrong)
// .then(function(data) {
//         if(data.success) {
//             showModal({
//                 // Successful login attempt box for debugging
//                 title: "Login Success",
//                 message: "credentials recognised! Login Success!",
//                 type: "login check",
//                 onConfirm: () => {
//                     return render_template('sid_html.html')
//                 }

//             })
//         } else{
//             showModal({
//                 // Successful login attempt box for debugging
//                 title: "Login Failed",
//                 message: "Please re-enter your credentials",
//                 type: "login check"
//             });
//         }
//     }) 