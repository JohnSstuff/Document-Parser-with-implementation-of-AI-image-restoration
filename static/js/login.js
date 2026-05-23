console.log("js loaded");
console.log(document.getElementById("loginButton"));

function loginHandler(e){
    e.preventDefault();

    const email = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetch("/login", {
        method: "POST",
        headers: {"content-Type": "application/json"},
        body: JSON.stringify({email, password})
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        if(data.success) {
            showModal({
                // Successful login attempt box for debugging
                title: "Login Success",
                message: "credentials recognised! Login Success!",
                type: "login check",
                onConfirm: () => {
                    return render_template('sid_html.html')
                }

            })
        } else{
            showModal({
                // Successful login attempt box for debugging
                title: "Login Failed",
                message: "Please re-enter your credentials",
                type: "login check"
            });
        }
    }) 
}
document.getElementById("loginButton").addEventListener("click", loginHandler);
