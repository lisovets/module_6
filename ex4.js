// задание 4

const gameField = [
    ['x', 'o', 'x'],
    ['o', 'x', 'o'],
    ['x', 'o', 'x']
];

for (let row of gameField) {
    console.log(row.join(' '));
}