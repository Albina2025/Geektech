var day = Number(prompt('Введите число рождениения - '))
var month = prompt('enter month - ')

if(day >= 21 && day <= 31 && month === 'march' || day <= 20 && month === 'april') {
    console.log('Овен');
}else{
    console.log('не овен');
}

var userINN = '12345678901234'
var innFirstNumber = Number(userINN[0] )
if((innFirstNumber === 0 || innFirstNumber === 1 || innFirstNumber === 2) && userINN.length === 14) {
    console.log('валидный инн');
} else {
    console.log('невалидный инн');
}

var size = 'M';
var euroSize = 0;
if (size === 's') {
    console.log('европейский размер ->, euSize = 36'); 
}else if (size === 'm') {
    console.log('европейский размер ->, euSize = 38');
}else if (size === 'l') {
    console.log('европейский размер ->, euSize = 40');
}else if (size === 'xl') {
    console.log('европейский размер ->, euSize = 42');
}else {
    console.log('такого размера нет');
}



//switch...case

switch (size) {
    case 'S':
    case 's':
        console.log('Европейский размер: s-36');
        break;
    case 'M':
    case 'm':
        console.log('Европейский размер: m-38');
        break;
    case 'L':
    case 'l':
        console.log('Европейский размер: l-40');
        break;
    case 'XL':
    case 'xl':
        console.log('Европейский размер: xl-42');
        break;
    default:
        console.log('Такого размера нет');
}

// NaN not a number
var a = 12;
var b = 'qwerty';
var d = a / b;
console.log(typeof d); // number


// isNaN
if (isNaN(d)) {
    console.log('результат вычисления не является числом');
}else {
    console.log('результат вычисления: ' + d);
}


// 4) undefined - неопределенный тип данных

let name;
console.log(typeof name); // undefined

// 5) null - нулевой тип данных

var surname = null;
console.log(typeof surname); // object

// 6) boolean - логический тип данных (true/false)

var flag = true;
console.log(typeof flag); // boolean
flag = false;
console.log(typeof flag); // boolean

// 7) symbol - символьный тип данных
var sym = Symbol('id');
console.log(typeof sym); // symbol

// 8) bigInt - большой целочисленный тип данных
var bigInt = 1234567890123456789012345678901234567890n;
console.log(typeof bigInt); // bigInt
console.log(bigInt);
var bigInt2 = BigInt(1234567890123456789012345678901234567890);
console.log(typeof bigInt2); // bigInt
console.log(bigInt2);
console.log(bigInt === bigInt2); // true

// 6) object - объектный тип данных

var userInfo = {
    name: 'John',
    surname: 'Doe',
    phoneNumber: '+1234567890',
    secondNumber: undefined,
    age: 30,
    address: {
        city: 'New York',
        street: '5th Avenue',
        houseNumber: 10
    },
    isMarried: false,
    children: null,
    hobbies: ['reading', 'traveling', 'swimming'],
    a: {
        d: {
            q: {
                number: 42
            }
        },
    },
};
console.log(typeof userInfo); // object
console.log(userInfo.name); // John
console.log(userInfo.address.city); // New York
//добовление новых полей в объект
userInfo.profession = 'frontend developer';
console.log(userInfo.profession); // frontend developer
var laptop = {}; //это не пустойобъект, это объект у которого нет методов и свойств
// удаление полей из объекта
delete userInfo.a
console.log(userInfo);
