// задание 5

const obj = {
    some: 'some',
    dom: 'text',
    arr: [1, 2, 3, 4, 5],
    tom: 'there'
};

const arrValues = [];

// Перебираем все ключи объекта
for (let key in obj) {
    if (Array.isArray(obj[key])) {
        for (let item of obj[key]) {
            arrValues.push(item);
        }
    } else {
        // Если не массив - добавляем значение напрямую
        arrValues.push(obj[key]);
    }
}

console.log(arrValues);