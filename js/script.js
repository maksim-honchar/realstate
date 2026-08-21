const menuItems = document.querySelectorAll(".header__item");
const burgerBtn = document.querySelector(".header__menu-icon");
const menuNav = document.querySelector(".header__nav");

// swipper slider
const swiper = new Swiper('.swiper', {
    loop: true,
    navigation: {
        nextEl: '.slider-arrow__left',
        prevEl: '.slider-arrow__right'
    }
});


// active menu item
menuItems.forEach(menuItem => {
    menuItem.addEventListener("click", (e) => {
        e.preventDefault();
        const currentActive = document.querySelector(".header__item_active");

        if (currentActive) {
            currentActive.classList.remove("header__item_active");
        }

        e.currentTarget.classList.add("header__item_active");

        if (menuNav && menuNav.classList.contains("header__nav_open")) {
            toggleMenu();
        }
    });
});

const toggleMenu = () => {
    burgerBtn.classList.toggle("header__menu-icon_open");
    menuNav.classList.toggle("header__nav_open");
    document.body.classList.toggle("_lock");
}

// mobile menu
if (burgerBtn && menuNav) {
    burgerBtn.addEventListener("click", toggleMenu);
};

