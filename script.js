'use strict';

// // const { useEffect } = require("react");

// // Задание 1

// // const numberOfFilm = +prompt('Сколько фильмов вы уже посмотрели?','');
// // console.log(numberOfFilms);

// // // Задание 2

// // const personalMovieDB = {
// //     count : numberOfFilm,
// //     movies : {},
// //     actors : {},
// //     genres : [],
// //     privat : false
// // };

// // // console.log(personalMovieDB);

// // // Задание 3

// // const 
// //     lastFilmSeens = prompt('Один из последних просмотренных фильмов?',''),
// //     lastFilmSeens2 = prompt('Один из последних просмотренных фильмов?',''),
// //     reitingFilms = prompt('Насколько оцените фильм?',''),
// //     reitingFilms2 = prompt('Насколько оцените фильм?','');

// // personalMovieDB.movies[lastFilmSeens] = reitingFilms;
// // personalMovieDB.movies[lastFilmSeens2] = reitingFilms2;

// // console.log(personalMovieDB);

// // const hamburger = 5;
// // const fries = 0;

// // if (hamburger && fries) {
// //     console.log('Я сыт');
// // }

// // console.log((hamburger && fries));


// // const hamburger = 3;
// // const fries = 1;
// // const cola = 0;

// // console.log(1 && 0);
// // console.log(1 && 5);
// // console.log(null && 5); 
// // console.log('PUKA' && 'PIKA');

// // if (hamburger === 3 && cola === 1 && fries) {
// //     console.log('Мы похаваем!');
// // } else {
// //     console.log('Мы попиздили в Точку!')
// // };
 
// // let x = 5; alert( x++ );

// // let y = 1; let x = y = 2; alert(x);

// // console.log([ ] + 1 + 2);

// // console.log([ ] + false - null + true);

// // console.log(2 && 1 && null && 0 && undefined);

// // console.log( "1"[0] );

// // console.log("Ёжик" > "яблоко");

// // alert( +"Infinity" );

// //  let a = [1, 2, 3];
// //  let b = [1, 2, 3]; 

// //  console.log(a == b);

// // let a = true;
// // let b = true;

// // console.log(!!( a && b ));

// // console.log(( a && b ));

// // const hamburger = 3;
// // const fries = 0;
// // const cola = 0;

// // if (hamburger || cola || fries) {
// //     console.log('Мы похаваем!');
// // } else {
// //     console.log('Мы попиздили в Точку!')
// // };

// // alert( null || 2 && 3 || 4 );

// // console.log(0 || "" || 2 || undefined || true || falsе);

// // let johnReport, alexReport, samReport = 'done';

// // console.log(johnReport || alexReport || samReport);

// // let num = 50;

// // while (num < 55) {
// //     console.log(num);
// //     num++;
// // }


// // do {
// //     console.log(num);
// //     num++;
// // }

// // while (num < 55);

// // for (let i=1; i < 8; i++) {
// //     console.log(num);
// //     num++;
// // };

// // for (let i=1; i < 10; i++) {
// //     if (i === 6) {
// //         // break;
// //         continue;
// //     }

// //     console.log(i);
// // };

// // for (let i=0; i < 3; i++) {
// //     console.log(i);
// //     for (let j=0; j < 3; j++) {
// //         console.log(j);
// //     }
// // }

// // let result = '';
// // const length = 7;

// // for (let i=1; i < length; i++) {
    
// //     for (let j=0; j < i; j++) {
// //         result += '*';
// //     }
// //     result += '\n';
// // }

// // console.log(result);


// // first: for (let i = 0; i < 3; i++) {
// //     console.log(`First level: ${i}`);
// //     for (let j = 0; j < 3; j++) {
// //         console.log(`Second level: ${j}`);
// //         for (let k = 0; k < 3; k++) {
// //             if (k === 2) continue first;
// //             console.log(`Third level: ${k}`);
// //          }
// //     }
// // }

// // Задание 1\2

// // const personalMovieDB = {
// //     count : numberOfFilm,
// //     movies : {},
// //     actors : {},
// //     genres : [],
// //     privat : false
// // };

// // for (let i = 0; i < 2; i++){
// //     const lastFilmSeens = prompt('Один из последних просмотренных фильмов?',''),
// //           reitingFilms = prompt('Насколько оцените фильм?','');

// //     if (lastFilmSeens != null && reitingFilms != null && lastFilmSeens.length < 50 && lastFilmSeens != '' && reitingFilms != '') {
// //         personalMovieDB.movies[lastFilmSeens] = reitingFilms;
// //         console.log('done');
// //     }
// //     else { 
// //         console.log('error');
// //         i--;
// //     }
// // }
// // let n = 1;
// // while (n < 3) {
// //     n++;
// //     const lastFilmSeens = prompt('Один из последних просмотренных фильмов?',''),
// //           reitingFilms = prompt('Насколько оцените фильм?','');

// //     if (lastFilmSeens != null && reitingFilms != null && lastFilmSeens.length < 50 && lastFilmSeens != '' && reitingFilms != '') {
// //         personalMovieDB.movies[lastFilmSeens] = reitingFilms;
// //         console.log('done');
// //     }
// //     else { 
// //         console.log('error');
// //         i--;
// //     }
// // }


// // Заданеи 3

// // if (personalMovieDB.count <= 10) {
// //     console.log('Просмотрено мало фильмов!');
// // }
// // else if(10 <= personalMovieDB.count <= 30) {
// //     console.log('Вы классический валет!');
// // }
// // else if(30 < personalMovieDB.count) {
// //     console.log('Вы ТУЗ крестовый!');
// // }
// // else {
// //     console.log('Ты даун, ёпта!')
// // }

// // Функция Declaretion

// // let num = 20;

// // function showFirstMessage(text) {
// //     console.log(text);
// //     console.log(num);
// // }

// // showFirstMessage('Hello world');


// // function calc (a,b) {
// //     return(a+b);
// //     // console.log('pipu'); после return код не идет дальше;
// // }

// // console.log(calc(4,5));
// // console.log(calc(1,5));
// // console.log(calc(4,2));

// // function ret () {
// //     let num = 50;

// //     return num;
// // }

// // const anotherNum = ret();
// // console.log(anotherNum);


// // // Функция expression 

// // const logger = function() {
// //     console.log('Hello')
// // };

// // logger();

// // // Стрелочная функция

// // const calc = (a, b) => a + b;

// // console.log(calc(5,5));


// // const usdCurr = 28;
// // const discount = 0.9;

// // function convert(amount, curr) {
// //     return amount * curr;
// // }

// // function promotion(result){
// //     console.log(result * discount);

// // }
// // const res = convert(500, usdCurr);
// // promotion(res);


// // function test () {
// //     for (let i = 0;; i < 5, i++) {
// //         console.log(i);
// //         if (i === 3) return
// //     }

// //     console.log('done');
// // }

// // test();

// // function doNorhing () {}
// // console.log(doNorhing()=== undefined);


// // const str = 'test';
// // // const arr = [1,2,3];

// // // console.log(arr.length);
// // console.log(str.toUpperCase());
// // console.log(str.toLowerCase());
// // console.log(str);

// // const fruit = 'Some fruit';

// // console.log(fruit.indexOf('fruit'));


// // const logg = 'Hello world';

// // console.log(logg.slice(6, 11)); // Начинаем с 5 по 11 вырезаем

// // console.log(logg.substring(6, 11)); // Начинаем с 5 по 11 вырезаем

// // console.log(logg.substr(6, 5)); //начинаем с 6 позиции и вырезаем 5 символом

// // const num = 12.2;
// // console.log(Math.round(num));

// // const test = "12.2px";
// // console.log(parseInt(test)); 
// // console.log(parseFloat(test)); 

// // Практика 3

// // Задание 1

// let numberOfFilm;

// const personalMovieDB = {
//     count : numberOfFilm,
//     movies : {},
//     actors : {},
//     genres : [],
//     privat : false
// };


// function start() {
//     numberOfFilm = +prompt("Сколько фильмов вы уже посмотрели?", '');

//     while (numberOfFilm == '' || numberOfFilm == null || isNaN(numberOfFilm)) {
//         numberOfFilm = +prompt("Сколько фильмов вы уже посмотрели?", '');
//     }
// }

// start();


// function rememberMyFilms () {
//     for (let i = 0; i < 2; i++){
//     const lastFilmSeens = prompt('Один из последних просмотренных фильмов?','').trim(), //Метод trim убирает пробелы 
//           reitingFilms = prompt('Насколько оцените фильм?','');

//     if (lastFilmSeens != null && reitingFilms != null && lastFilmSeens.length < 50 && lastFilmSeens != '' && reitingFilms != '') {
//         personalMovieDB.movies[lastFilmSeens] = reitingFilms;
//         console.log('done');
//     }
//     else { 
//         console.log('error');
//         i--;
//     }
//     }
// }

// rememberMyFilms();

// function detectPersonalLevel() {
//     if (personalMovieDB.count <= 10) {
//     console.log('Просмотрено мало фильмов!');
// }
// else if(10 <= personalMovieDB.count <= 30) {
//     console.log('Вы классический валет!');
// }
// else if(30 < personalMovieDB.count) {
//     console.log('Вы ТУЗ крестовый!');
// }
// else {
//     console.log('Ты даун, ёпта!')
// }
// }

// detectPersonalLevel();

// function showMyDb(hidden) {
//     if (hidden == false) {
//         console.log(personalMovieDB);
//     }
// }

// showMyDb(personalMovieDB.privat);



// function writeYourGenres() {
//     for (let i = 1; i <= 3; i++ ) {
//         const genre = prompt(`Ваш любимый жанр под номером ${i}`);
//         personalMovieDB.genres[i-1] = genre;
//     }   
// }

// writeYourGenres();

// // Функция callback - задержка

// function first() {
//     //Do somthing
//     setTimeout(function(){
//         console.log(1);
//     }, 500);
// }

// function second() {
//         console.log(2);
// }

// first();
// second();

// function learnJS(lang, callback) {
//     console.log(`Я учу: ${lang}`);
//     callback();
// }

// function done() {
//     console.log("Я прошел этот урок");
// }

// learnJS("JS", done);


// const options = {
//     name : "test",
//     with : 1024,
//     height : 1024,
//     colors: {
//         border: 'black',
//         bg: 'red'
//     },
//     makeTest: function() {
//         console.log('test');
//     }
// };

// // console.log(options.name);
// // delete options.name;
// // console.log(options);

// // let counter = 0; - счетчик

// // for (let key in options) {
// //     if (typeof(options[key]) === 'object') {
// //         for (let i in options[key]) {
// //             console.log(`Свойство ${i} имеет значение ${options[key][i]}`);
// //         }
// //     }
// //     else { console.log(`Свойство ${key} имеет значение ${options[key]}`);
// //         counter++;
// //     }
// // }
// // console.log(counter);

// options.makeTest();
// // console.log(Object.keys(options).length);

// const {border, bg} = options.colors;
// console.log(border, bg);

// // console.log(options.colors.border);


// // Массивы и псевдомассивы

// const arr = [1, 104, 12, 4, 99, 7];
// arr.sort(compareNum);
// console.log(arr);

// function compareNum(a, b) {
//     return a - b;
// }


// arr[99] = 0;
// console.log(arr.length);

// arr.forEach(function(item, i, arr){
//     console.log(`${i}: ${item} внутри массива ${arr}`)
// });

// arr.pop();
// arr.push(5);

// console.log(arr);

// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }

// for (let value of arr) {
//     console.log(value);
// }


// const str = prompt("", "");
// const products = str.split(", ");
// products.sort();
// console.log(products.join('; '));

// let a = 5,
//     b = a;

// b = b + 5;

// console.log(b);
// console.log(a);

// const obj = {
//     a: 5,
//     b: 1
// };

// const copy = obj; // передаём ссылку, а не объект

// copy.a = 10;

// console.log(copy);
// console.log(obj);

// function copy (mainObj) {
//     let objCopy = {};

//     let key;
//     for (key in mainObj) {
//         objCopy[key] = mainObj[key];
//     }

//     return objCopy;
// }

// const numbers = {
//     a: 2,
//     b: 5,
//     c: {
//         x: 7,
//         y: 4
//     }
// };

// const newNumbers = copy(numbers);

// newNumbers.a = 10;

// console.log(numbers);
// console.log(newNumbers);

// const add = {
//     d: 17,
//     e: 20
// };

// console.log(Object.assign(numbers, add));

// const clone = Object.assign({}, add);

// clone.d = 20;

// console.log(add);
// console.log(clone);

// const oldArray = ['a', 'b', 'c'];
// const newArray = oldArray.slice();

// newArray[1] = 'Allah';

// console.log(newArray);
// console.log(oldArray);

// const video = ['youtube', 'rutube', 'vk'],
//     blogs = ['WP', 'JJ', 'Gavno'],
//     internet = [...video, ...blogs, 'OK', 'GeyBook'];

// console.log(internet); 


// function log(a, b, c) {
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }

// const num = [1, 4, 7];

// log(...num);

// const array = ['a', 'b'];

// const newAarray = [...array, 'popka'];

// const q = {
//     one: 1,
//     two: 2
// };

// const newObj = {...q};

// newObj.one = 3;

// console.log(q);
// console.log(newObj);
// console.log(array);
// console.log(newAarray);


// ООП

// let str = 'some';
// let strObj = new String(str);

// console.log(typeof(str));
// console.log(typeof(strObj));

// console.dir([1,2,3]);

// const soldier = {
//     health:400,
//     armor: 100,
//     sayHello: function () {
//         console.log('Hello');
//     }
// };

// const john = Object.create(soldier);

// const john = {
//     health:100
// };

// john.__proto__ = soldier; - устаревшая форма записи

// Object.setPrototypeOf(john, soldier);

// console.log(john.armor);
// john.sayHello();

// Способы динамической типитизации

// Прямой
// console.log(typeof(String(null)));
// console.log(typeof(String(4)));

// Конкатенация

// console.log(typeof(5 + ""));

// const num = 5;

// console.log("https://vk.com/catalog/" + num);

// const fontSize = 26 + 'px';

// Прещение в число

// console.log(typeof(Number('4')));

// console.log(typeof(+"5"));  // унарный плюс

// console.log(typeof(parseInt('15 px', 10)));

// let answ = +prompt("Hello", "");

// Преобразование в булиновое значение

// 0, '', null, undefined, NaN - всегда false

// 1 - НАТИВНЫЙ способ
// let switcher = null;

// if (switcher) {
//     console.log('Working...');
// }

// switcher = 1;

// if (switcher) {
//     console.log('Working...');
// }

// // 2 - способ

// console.log(typeof(Boolean('4')));

// 3 - способ

// console.log(typeof((!!'4')));

// let number = 5; debugger

// function logNumber() {
//     let number = 4; debugger
//     console.log(number);
// }

// number = 6;

// logNumber(); debugger

// function createCounter() {
//     let counter = 0;

//     const myFunction = function() {
//         counter = counter + 1; debugger
//         return counter; debugger
//     }

//     return myFunction;
// }

// const increment = createCounter();
// const c1 = increment();debugger
// const c2 = increment();debugger
// const c3 = increment();debugger

// console.log(c1, c2, c3);

// const number = {
//     a: 2,
//     b: 3,
//     c: {
//         x : 5,
//         z : 6
//     }
// };

//  function objCopy(mainObj) {
//     const newObj = {};
//     let key;
//     for (key in mainObj) {
//         newObj[key] = mainObj[key];
//     }

//     return newObj;
// }
// const newNumber = objCopy(number);

// newNumber.a = 10;

// console.log(number);
// console.log(newNumber);

// const q = {
//     a: 5,
//     b: 6
// }

// const newQ = {...q};

// console.log(newQ);


// const result = confirm("Are you here&");
// console.log(result);

const answer = prompt("Ochkoshnik?");

console.log(answer);