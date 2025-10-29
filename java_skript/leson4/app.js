//filter

// var users = [
//     {id: 1, name: 'Max', age: 25},
//     {id: 2, name: 'Jony', age: 30},
//     {id: 3, name: 'Piter', age: 35},
//     {id: 4, name: 'Molly', age: 28},
// ]

// var res = users.filter(user => user.name.includes('o'));
// var resAge = users.filter(user => user.age >= 28);
// console.log(res); 
// console.log(resAge);

//map

var soms = [1000, 2000, 3000, 4000, 5000];
var usds = soms.map(som => som / 87);
var fixDollar = usds.map(usd => usd.toFixed(1))
console.log(soms);
console.log(fixDollar);

//forEach
var numbers = [2, 4, 6];
numbers.forEach(function(num) {
    var result = num ** 2;
    console.log(`Квадрат числа ${num} => ${result}`);
});


//some - every 
var nums = [1, 3, 5, 7, 4];
var evenNumber = nums.some(num => num % 2 === 0);
console.log(evenNumber);
