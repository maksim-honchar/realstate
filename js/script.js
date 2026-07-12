const menuItems = document.querySelectorAll('.header__item');
const burgerButton = document.querySelector('.header__burger');
const closeButton = document.querySelector('.header__burger-close');
const nav = document.querySelector('.header__nav');

// header nav
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        menuItems.forEach(el => el.classList.remove('header__item_active'));
        item.classList.add('header__item_active');
    });
});

// mobile menu
const toggleMenu = () => {
    nav.classList.toggle('header__nav_open');
    burgerButton.classList.toggle('header__burger_open');
    closeButton.classList.toggle('header__burger-close_open');
};

burgerButton.addEventListener('click', toggleMenu);
closeButton.addEventListener('click', toggleMenu);

nav.querySelectorAll('.header__link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('header__nav_open');
        burgerButton.classList.remove('header__burger_open');
        closeButton.classList.remove('header__burger-close_open');
    });
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 767.98) {
        nav.classList.remove('header__nav_open');
        burgerButton.classList.remove('header__burger_open');
        closeButton.classList.remove('header__burger-close_open');
    }
});

// swipper slider
const swiper = new Swiper('.swiper', {
    loop: true,
    navigation: {
        nextEl: '.slider-arrow-next',
        prevEl: '.slider-arrow-prev'
    }
});

// deals tabs
const tabItems = document.querySelectorAll('.offers-deals__item');
const tabPanels = document.querySelectorAll('.offers-deals__panel');

if (tabItems.length && tabPanels.length) {
    const activateTab = (targetTab) => {
        tabItems.forEach(item => {
            const isActive = item.dataset.tab === targetTab;
            item.classList.toggle('offers-deals__item_active', isActive);
            item.setAttribute('aria-selected', String(isActive));
        });

        tabPanels.forEach(panel => {
            const isActive = panel.dataset.tabPanel === targetTab;
            panel.classList.toggle('offers-deals__panel_active', isActive);
            panel.hidden = !isActive;
        });
    };

    tabItems.forEach(item => {
        item.addEventListener('click', () => activateTab(item.dataset.tab));
    });

    activateTab(tabItems[0].dataset.tab);
}
