import '../scss/style.scss'

const screenWidth = window.innerWidth

if (screenWidth < 768) {
  var swiper = new Swiper('.mySwiper', {
    slidesPerView: 'auto',
    centeredSlides: true,
    centeredSlidesBounds: true,
    spaceBetween: 16,
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    }
  })
}

// brands part
const readMore = document.querySelector('.read-more')
const rotated = document.querySelector('#rotated')
const text = document.querySelector('#text')
const blockWrapper = document.querySelector('.block__wrapper')

readMore.addEventListener('click', () => {
  blockWrapper.classList.toggle('expanded')
  if (blockWrapper.classList.contains('expanded')) {
    rotated.style.transform = 'rotate(180deg)'
    text.textContent = 'Hide'
  } else {
    rotated.style.transform = 'rotate(0deg)'
    text.textContent = 'Show all'
  }
})

// repair part
const readMoreRepair = document.querySelector('.read-more__repair')
const rotatedRepair = document.querySelector('#rotated__repair')
const textRepair = document.querySelector('#text__repair')
const repairWrapper = document.querySelector('.block__repair-wrapper')

readMoreRepair.addEventListener('click', () => {
  repairWrapper.classList.toggle('expanded')
  if (repairWrapper.classList.contains('expanded')) {
    rotatedRepair.style.transform = 'rotate(180deg)'
    textRepair.textContent = 'Hide'
  } else {
    rotatedRepair.style.transform = 'rotate(0deg)'
    textRepair.textContent = 'Show all'
  }
})

// side menu part
const menu = document.querySelector('.menu')
const side = document.querySelector('.side')
const exit = document.querySelector('.exit')

menu.addEventListener('click', () => {
  side.classList.toggle('appeared')
})

exit.addEventListener('click', () => {
  side.classList.toggle('appeared')
})
