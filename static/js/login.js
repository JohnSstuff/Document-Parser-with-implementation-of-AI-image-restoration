function loginHandler(e){
    e.preventDefault();

    const username = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch("jdbc:mysql://127.0.0.1:3306/DocuParse", {
        method: "POST",
        headers: {"content-Type": "application/json"},
        body: JSON.stringify({email, password})
    })
    .then(function(response) {
        if (response.ok){
            showModal({
                // Successful login attempt box for debugging
                title: "Login Success",
                message: "credentials recognised! Login Success!",
                type: "login check",
                showCancel: true,
                onConfirm: () => folderItem.remove()
            })
        } else{
            showModal({
                // Successful login attempt box for debugging
                title: "Login Failure",
                message: "You may have inputted the wrong credentials, please try again.",
                type: "login check",
                showCancel: true,
                onConfirm: () => folderItem.remove()
            })
        }
    });
}

document.getElementById("loginButton").addEventListener("click", loginHandler);
