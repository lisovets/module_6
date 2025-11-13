// задание 1

let userWord = prompt("Введите слово для проверки на палиндром:");

let isPal = userWord.toLowerCase().replace(/\s/g, '') ===
    userWord.toLowerCase().replace(/\s/g, '').split('').reverse().join('');

if (isPal) {
    alert(`Слово ${userWord} является палиндромом`);
} else {
    alert(`Слово ${userWord} не является палиндромом`);
}
