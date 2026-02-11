
// JS that handles the dropdown menu for the filter button
document.addEventListener("DOMContentLoaded", function() {

    const filterBtn = document.getElementById("FilterButton");
    const filterDropdown = document.querySelector(".FilterDropdown");

    filterBtn.addEventListener("click", function(event) {
        event.stopPropagation(); 
        filterDropdown.classList.toggle("show");
    });

    document.addEventListener("click", function(event) {
        if (!filterDropdown.contains(event.target) && !filterBtn.contains(event.target)) {
            filterDropdown.classList.remove("show");
        }   
    });
});