// задание 3

let userInput = prompt("Введите любое число:");
let number = +userInput;

// Создаем пустой массив
let array = [];

// Заполняем массив числами от 0 до number
for (let i = 0; i <= number; i++) {
    array.push(i);
}

alert(array);