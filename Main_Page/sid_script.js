document.addEventListener("DOMContentLoaded", function () {

    const navItems = document.querySelectorAll(".nav");

    navItems.forEach(item => {
        item.addEventListener("click", function () {
            const page = item.getAttribute("data-page");
            window.location.href = page;
        });
    });

});
