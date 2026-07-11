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
if (burgerButton && closeButton && nav) {
  const toggleMenu = () => {
    const isOpen = nav.classList.toggle('header__nav_open');
    burgerButton.classList.toggle('header__burger_open', isOpen);
    closeButton.classList.toggle('header__burger-close_open', isOpen);
    burgerButton.setAttribute('aria-expanded', String(isOpen));
    closeButton.setAttribute('aria-expanded', String(isOpen));
  };

  burgerButton.addEventListener('click', toggleMenu);
  closeButton.addEventListener('click', toggleMenu);

  nav.querySelectorAll('.header__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('header__nav_open');
      burgerButton.classList.remove('header__burger_open');
      closeButton.classList.remove('header__burger-close_open');
      burgerButton.setAttribute('aria-expanded', 'false');
      closeButton.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 767.98) {
      nav.classList.remove('header__nav_open');
      burgerButton.classList.remove('header__burger_open');
      closeButton.classList.remove('header__burger-close_open');
      burgerButton.setAttribute('aria-expanded', 'false');
      closeButton.setAttribute('aria-expanded', 'false');
    }
  });
}
