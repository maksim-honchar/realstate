const menuItems = document.querySelectorAll(".header__item");
const burgerBtn = document.querySelector(".header__burger-icon");
const menuNav = document.querySelector(".header__nav");

// swipper slider
const swiper = new Swiper('.swiper', {
    loop: true,
    navigation: {
        nextEl: '.slider-arrow-next',
        prevEl: '.slider-arrow-prev'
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

        if (menuNav && menuNav.classList.contains("_open")) {
            toggleMenu();
        }
    });
});

const toggleMenu = () => {
    burgerBtn.classList.toggle("_open");
    menuNav.classList.toggle("_open");
    document.body.classList.toggle("_lock");
}

// mobile menu
if (burgerBtn && menuNav) {
    burgerBtn.addEventListener("click", toggleMenu);
};

