const modalBtn = document.querySelector('.modal__button')
const modalWindow = document.querySelector('.modal')

modalBtn.addEventListener('click', () => {
   modalWindow.style.display = 'flex'
})

modalWindow.addEventListener('click', (event) => {
   const modalContent = event.target.closest('.modal__inner')
   
})