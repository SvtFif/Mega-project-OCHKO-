// Задание 1

const numberOfFilm = +prompt('Сколько фильмов вы уже посмотрели?','');
// console.log(numberOfFilms);

// // Задание 2

// const personalMovieDB = {
//     count : numberOfFilm,
//     movies : {},
//     actors : {},
//     genres : [],
//     privat : false
// };

// // console.log(personalMovieDB);

// // Задание 3

// const 
//     lastFilmSeens = prompt('Один из последних просмотренных фильмов?',''),
//     lastFilmSeens2 = prompt('Один из последних просмотренных фильмов?',''),
//     reitingFilms = prompt('Насколько оцените фильм?',''),
//     reitingFilms2 = prompt('Насколько оцените фильм?','');

// personalMovieDB.movies[lastFilmSeens] = reitingFilms;
// personalMovieDB.movies[lastFilmSeens2] = reitingFilms2;

// console.log(personalMovieDB);


// const hamburger = 5;
// const fries = 0;

// if (hamburger && fries) {
//     console.log('Я сыт');
// }

// console.log((hamburger && fries));


// const hamburger = 3;
// const fries = 1;
// const cola = 0;

// console.log(1 && 0);
// console.log(1 && 5);
// console.log(null && 5); 
// console.log('PUKA' && 'PIKA');

// if (hamburger === 3 && cola === 1 && fries) {
//     console.log('Мы похаваем!');
// } else {
//     console.log('Мы попиздили в Точку!')
// };
 
// let x = 5; alert( x++ );

// let y = 1; let x = y = 2; alert(x);

// console.log([ ] + 1 + 2);

// console.log([ ] + false - null + true);

// console.log(2 && 1 && null && 0 && undefined);

// console.log( "1"[0] );

// console.log("Ёжик" > "яблоко");

// alert( +"Infinity" );

//  let a = [1, 2, 3];
//  let b = [1, 2, 3]; 

//  console.log(a == b);

// let a = true;
// let b = true;

// console.log(!!( a && b ));

// console.log(( a && b ));

// const hamburger = 3;
// const fries = 0;
// const cola = 0;

// if (hamburger || cola || fries) {
//     console.log('Мы похаваем!');
// } else {
//     console.log('Мы попиздили в Точку!')
// };

// alert( null || 2 && 3 || 4 );

// console.log(0 || "" || 2 || undefined || true || falsе);

// let johnReport, alexReport, samReport = 'done';

// console.log(johnReport || alexReport || samReport);

// let num = 50;

// while (num < 55) {
//     console.log(num);
//     num++;
// }


// do {
//     console.log(num);
//     num++;
// }

// while (num < 55);

// for (let i=1; i < 8; i++) {
//     console.log(num);
//     num++;
// };

// for (let i=1; i < 10; i++) {
//     if (i === 6) {
//         // break;
//         continue;
//     }

//     console.log(i);
// };

// for (let i=0; i < 3; i++) {
//     console.log(i);
//     for (let j=0; j < 3; j++) {
//         console.log(j);
//     }
// }

// let result = '';
// const length = 7;

// for (let i=1; i < length; i++) {
    
//     for (let j=0; j < i; j++) {
//         result += '*';
//     }
//     result += '\n';
// }

// console.log(result);


// first: for (let i = 0; i < 3; i++) {
//     console.log(`First level: ${i}`);
//     for (let j = 0; j < 3; j++) {
//         console.log(`Second level: ${j}`);
//         for (let k = 0; k < 3; k++) {
//             if (k === 2) continue first;
//             console.log(`Third level: ${k}`);
//          }
//     }
// }

'use strict';

// Задание 1\2

const personalMovieDB = {
    count : numberOfFilm,
    movies : {},
    actors : {},
    genres : [],
    privat : false
};

// for (let i = 0; i < 2; i++){
//     const lastFilmSeens = prompt('Один из последних просмотренных фильмов?',''),
//           reitingFilms = prompt('Насколько оцените фильм?','');

//     if (lastFilmSeens != null && reitingFilms != null && lastFilmSeens.length < 50 && lastFilmSeens != '' && reitingFilms != '') {
//         personalMovieDB.movies[lastFilmSeens] = reitingFilms;
//         console.log('done');
//     }
//     else { 
//         console.log('error');
//         i--;
//     }
// }
let n = 1;
while (n < 3) {
    n++;
    const lastFilmSeens = prompt('Один из последних просмотренных фильмов?',''),
          reitingFilms = prompt('Насколько оцените фильм?','');

    if (lastFilmSeens != null && reitingFilms != null && lastFilmSeens.length < 50 && lastFilmSeens != '' && reitingFilms != '') {
        personalMovieDB.movies[lastFilmSeens] = reitingFilms;
        console.log('done');
    }
    else { 
        console.log('error');
        i--;
    }
}


// Заданеи 3

if (personalMovieDB.count <= 10) {
    console.log('Просмотрено мало фильмов!');
}
else if(10 <= personalMovieDB.count <= 30) {
    console.log('Вы классический валет!');
}
else if(30 < personalMovieDB.count) {
    console.log('Вы ТУЗ крестовый!');
}
else {
    console.log('Ты даун, ёпта!')
}

