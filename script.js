let input_text = document.querySelector('.custom-input__field')
let buttonEl = document.querySelector('.user-form__button')
let formEl = document.querySelector('.user-form')
let spanEl = document.querySelector('.section-main__result')



const upperCase = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];
const russianLower = ['а', 'б', 'в', 'г', 'д', 'е', 'ё', 'ж', 'з', 'и', 'й', 'к', 'л', 'м', 'н', 'о', 'п', 'р', 'с', 'т', 'у', 'ф', 'х', 'ц', 'ч', 'ш', 'щ', 'ъ', 'ы', 'ь', 'э', 'ю', 'я'];
const russianUpper = ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ё', 'Ж', 'З', 'И', 'Й', 'К', 'Л', 'М', 'Н', 'О', 'П', 'Р', 'С', 'Т', 'У', 'Ф', 'Х', 'Ц', 'Ч', 'Ш', 'Щ', 'Ъ', 'Ы', 'Ь', 'Э', 'Ю', 'Я'];
const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const symbols = ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '-', '_', '=', '+', '[', ']', '{', '}', ';', ':', ',', '.', '/', '<', '>', '?', '|'];



let check = function(array_user) {
    
    arr = []
    let count = input_text.value 
    for (let i = 0; i < count; i++ ) {
        let random_letter =  array_user[Math.floor(Math.random() * Number(array_user.length))]
        arr.push(random_letter)

    }
    return arr.join("")
}

formEl.addEventListener('submit', function(e) {
    e.preventDefault()
    let lowerCase = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
    let count = input_text.value 
    let arr = []
    radioValue = document.querySelector(".custom-radio__field[name='user-choice1']:checked").value
    radioValue2 = document.querySelector(".custom-radio__field[name='user-choice2']:checked").value

    if (radioValue === "yes") {
        lowerCase = lowerCase.concat(russianLower)
    }
    if( radioValue2  === "yes") {
        lowerCase = lowerCase.concat(digits)
    }

    spanEl.textContent = check(lowerCase)

    
    
}) 

