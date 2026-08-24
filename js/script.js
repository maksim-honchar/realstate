const menuItems = document.querySelectorAll(".header__item");
const burgerBtn = document.querySelector(".header__menu-icon");
const menuNav = document.querySelector(".header__nav");
const tabsButtons = document.querySelectorAll(".deals__tab");
const cards = document.querySelectorAll(".card-wrapper");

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


// pics
function filterCards(buttonCategory) {
    cards.forEach(card => {
        if (card.dataset.category === buttonCategory) {
            card.classList.add("card-wrapper_active");
        } else {
            card.classList.remove("card-wrapper_active");
        }
    });
}

// tabs
tabsButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        const currentActive = document.querySelector(".deals__tab_active");

        if (currentActive) {
            currentActive.classList.remove("deals__tab_active");
        }

        e.currentTarget.classList.add("deals__tab_active");

        const btnDataset = button.dataset.tab;
        filterCards(btnDataset);
    });
});


