const constans = document.querySelectorAll('.program-line__content')

constans.forEach ((item) => {
   const title = item.querySelector('.program-line__title')
   const descrpt = item.querySelector('.program-line__descr')

   title.addEventListener ('click', () => {
      descrpt.classList.toggle('active')
   })
})