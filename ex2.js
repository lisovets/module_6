// задание 2

const arr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know'];

// Используем Set для получения уникальных значений
const uniqueArr = [...new Set(arr)];

alert(uniqueArr);