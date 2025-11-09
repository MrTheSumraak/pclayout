const navBar = document.querySelector('.header__nav')
const linkList = document.querySelectorAll('a')


linkList.forEach ((item) => {
   item.addEventListener('click', (ev) => {
      ev.preventDefault()

      const section = document.querySelector(linkList.getAttribute('href'))

      section && section.scrollIntoView(section, {
         block: 'start',
         behavior: 'smoth',
         inline: 'center'
      })
   })
})