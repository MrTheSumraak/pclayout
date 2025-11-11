const daysBlock = document.querySelector('.timer__days');
const hoursBlock = document.querySelector('.timer__hours');
const minutesBlock = document.querySelector('.timer__minutes');
const secondsBlock = document.querySelector('.timer__seconds');
const timerCountList = document.querySelectorAll('.timer__count')

const numWord = (value, words) => {
   value = Math.abs(value) % 100

   const lastNum = value % 10

   if (value > 10 & value < 20) return words[2]
   if (lastNum > 1 && lastNum < 5) return words[1]
   if (lastNum === 1) return words[0]

   return words[2]
}

const wordsDays = ['день', 'дня', 'дней']
const wordsHours = ['час', 'часа', 'часов']
const wordsMinutes = ['минута', 'минуты', 'минут']
const wordsSeconds = ['секунда', 'секунды', 'секунд']

let interval;
const updateTimer = () => {
  const date = new Date();

  const dateDeadline = new Date('12 november 2025').getTime();
  const timeRemaining = (dateDeadline - date) / 1000;

  const days = Math.floor(timeRemaining / 360 / 24);
  const hours = Math.floor((timeRemaining / 360) % 24);
  const minutes = Math.floor((timeRemaining % 60) / 60);
  const seconds = Math.floor(timeRemaining % 60);

  const fDays = days < 10 ? '0' + days : days;
  const fHourse = hours < 10 ? '0' + hours : hours;
  const fMinites = minutes < 10 ? '0' + minutes : minutes;
  const fSeconds = seconds < 10 ? '0' + seconds : seconds;

  daysBlock.textContent = fDays;
  hoursBlock.textContent = fHourse;
  minutesBlock.textContent = fMinites;
  secondsBlock.textContent = fSeconds;

  daysBlock.nextElementSibling.textContent = numWord(days, wordsDays)
  hoursBlock.nextElementSibling.textContent = numWord(hours, wordsHours)
  minutesBlock.nextElementSibling.textContent = numWord(minutes, wordsMinutes)
  secondsBlock.nextElementSibling.textContent = numWord(seconds, wordsSeconds)

  if (timeRemaining <= 0) {
    timerCountList.forEach((count) => {
      count.classList.add('timer__text-deadline')
    })
    clearInterval(interval);
    daysBlock.textContent = '00'
    hoursBlock.textContent = '00'
    minutesBlock.textContent = '00'
    secondsBlock.textContent = '00'
  }
};

updateTimer();
interval = setInterval(updateTimer, 500);