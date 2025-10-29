// классы(виды) операторов
// унарные операторы - !, ++, --
// бинарные операторы - +, -, *, /, %, =, +=, -=, *=, /=
// тернарный оператор - ? : ...

// truu - white, false - black
// var playerColor = false;
// if (playerColor) {
//     console.log('You stare...');
// }else {
//     console.log('Whit your enamy...');
// }

//код выше с помощью тернарного оператора
// var playerColor = false;
// console.log(playerColor ? 'You stare...' : 'Whit your enamy...');

// var manOrWomen = '';
// console.log(manOrWomen ?'Дорогой' : 'Дорогая')


// 7) symbol - символьный тип данных (уникальный и неизменяемый примитивный тип данных)
// 8) bigint - большой целочисленный тип данных (для работы с целыми числами произвольной длины) - 546n
// var num = 546n;
// console.log(typeof num); // bigint

// 1) string - строковый тип данных 
// var str = 'Hello World';
// console.log(typeof str); // string

// 2) number - числовой тип данных
// var number = 123;
// console.log(typeof number); // number

// 3) float - числовой тип данных с плавающей точкой
// var float = 12.34;
// console.log(typeof float); // number

// truthy and falsy - выражения приводимые к true и false
// falsy -> false, 0, '', null, undefined, NaN, "", -0, 0n, ``
// truthy -> ' ', '0', [], {}, function(){}, 42, -42, 3.14, -3.14, Infinity, -Infinity 

var isReady = 0;
console.log(isReady? 'true' : 'false'); // false

// Array - массив - объектный тип данных 
var others = ['string', 123, 12.34, true, null, undefined, NaN, {}];
console.log(typeof others); // object
console.log(others); // (8) ['string', 123, 12.34, true, null, undefined, NaN, {}]

//индекс - порядковый номер элемента в массиве, начинается с 0
var fruits = ['apple', 'banana', 'orange', 'grape'];
console.log(typeof fruits); // object
console.log(fruits[0])
console.log(fruits[fruits.lenth - 1]); //последный элемент массива


var matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
console.log(matrix[0][0]);  // 1

//методы массивов

var colors = ['red', 'green', 'blue'];
colors.push('yellow'); //добавляет элемент в конец массива
console.log(colors); // (4) ['red', 'green', 'blue', 'yellow']
colors.pop(); //удаляет последний элемент массива
var lastColor = colors.shift(); //удаляет первый элемент массива
console.log(lastColor); // red
console.log(colors); // (2) ['green', 'blue']
var colorAdd = colors.unshift('purple'); //добавляет элемент в начало массива
console.log(colorAdd); // 3 - новая длина массива
console.log(colors); // (3) ['purple', 'green', 'blue']
colors.splice(1, 0, 'pink'); //добавляет элемент по индексу
colors.splice(2, 1); //удаляет элемент по индексу
console.log(colors); // (3) ['purple', 'pink', 'blue']
// length - свойство длины массива
console.log(colors.length); // 3
var joinArray = colors.join(', '); //преобразует массив в строку
console.log(joinArray.toLowerCase); // purple, pink, blue 

var s = 'string';
var d = s[0];
console.log(d.toUpperCase()); // S

//цикл while - цикл с предусловием. 

var fruits = ['apple', 'banana', 'orange', 'grape'];
var fruitForFound = 'orange';
var i = 0;
while (i < 4){
    if(fruits[i] === fruitForFound) console.log('Fruit found on index ' + i);
    i++ //i = i + 1; i += 1;
}

//цикл do...while - цикл с постусловием.
var num = 0;
do {
    console.log(num);
    num++;
}while (num <= 10)


var users = [
     {
        username: 'Max',
        salary: 700
    },
    {
        username: 'Jony',
        salary: 2000
    },
    {
        username: 'Piter',
        salary: 7000
    },
    {
        username: 'Molly',
        salary: 1200
    },
]
var filteredUsers = users.filter(user => user.salary < 1000)
console.log(filteredUsers);

var blackList = ['Max', 'Jony', 'Piter', 'Molly',]
var name;
do{
    name = prompt('What is your name?');
}while (name === '' || blackList.includes(name.toLowerCase()));
console.log('your name is', name, 'welcome!');
