// Напиши скрипт в якому є три радіобатони зі значенями кольрів. При обиранніна будь якого колір фону боді змінюється відповідно

const inputEl = document.querySelectorAll('input[type="radio"]')

inputEl.forEach((input) => {
    input.addEventListener("change", (e) => {
        document.body.style.background = e.target.value
        
    })
})
