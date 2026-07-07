const modal = document.getElementById('modal')
const footer = document.querySelector('footer')
const closeBtn = document.querySelector('.close-btn')
const newScheduleBtn = document.querySelector('footer button')


closeBtn.addEventListener('click', () => {
    console.log("Click")
    modal.classList.add('hide')
    footer.classList.remove('hide')
})

newScheduleBtn.addEventListener('click', () => {
    modal.classList.remove('hide')
    footer.classList.add('hide')
})