// Напиши скрипт який, при наборі тексту в інпут input#name-input (подія input), підставляє його поточне значення в span#name-output. якщо інпут порожній, в спані повинен відображатися рядок 'незнайомець'.
const nameInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

nameInput.addEventListener('input', (e) => {
  const value = e.target.value;
  if (value === '') {
    nameOutput.textContent = 'незнайомець';
  } else {
    nameOutput.textContent = value;
  }})















// Напиши скрипт, який би при втраті фокуса на інпут, перевіряв його вміст на правильну кількість символів.
// Скільки символів має бути в інпут, вказується в його атрибуті data-length.
// Якщо введена відповідна кількість, то border інпут стає зеленим,   якщо неправильне - червоним.

const inputRef = document.querySelector("#validation-input") 

inputRef.addEventListener("blur", onInputBlur)

function onInputBlur(e) {
    const requiredLength = Number(e.target.dataset.length)
    const currentLength = e.target.value.length
    inputRef.classList.remove("valid", "invalid")
    if (requiredLength === currentLength) {
        inputRef.classList.add("valid")
    } else {
        inputRef.classList.add("invalid")
    }
    
    
}