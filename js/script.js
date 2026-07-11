// header nav
const menuItems = document.querySelectorAll('.header__item');

menuItems.forEach(item => {
  item.addEventListener('click', () => {
    menuItems.forEach(el => el.classList.remove('header__item_active'));
    item.classList.add('header__item_active');
  });
});
