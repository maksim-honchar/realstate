const navLinks = document.querySelectorAll("a[href^='#']");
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
function setActiveNavLink(currentHref) {
    navLinks.forEach(link => {
        const parentLi = link.closest('li');
        const isActive = link.getAttribute('href') === currentHref;

        parentLi?.classList.toggle('_active', isActive);
    })

    if (menuNav && menuNav.classList.contains("header__nav_open")) {
        toggleMenu();
    }
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const href = link.getAttribute('href');
        setActiveNavLink(href);
    })
})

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


