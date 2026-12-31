const mobileMenuButton = document.getElementById("mobile-menu-btn");
const mobileMenuContainer = document.getElementById("navbar-mobile-contents");

mobileMenuButton.addEventListener("click", () => {
    mobileMenuContainer.hidden = !mobileMenuContainer.hidden
})