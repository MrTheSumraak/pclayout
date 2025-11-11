const navBar = document.querySelector('.header__nav');
const linkList = document.querySelectorAll('a');
console.log(linkList);

linkList.forEach((item) => {
  item.addEventListener('click', (ev) => {
    ev.preventDefault();

    const section = document.querySelector(item.getAttribute('href'));

    section &&
      section.scrollIntoView({
        block: 'start',
        behavior: 'smooth',
        inline: 'center',
      });
  });
});
