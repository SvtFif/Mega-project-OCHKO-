'use strict';

let numberOfFilm;

const personalMovieDB = {
    count: numberOfFilm,
    movies : {},
    actors : {},
    genres : [],
    privat : false,
    start: function (){
         personalMovieDB.count = +prompt("Сколько фильмов вы уже посмотрели?", '');

    while (personalMovieDB.count == '' || personalMovieDB.count == null || isNaN(personalMovieDB.count)) {
        personalMovieDB.count = +prompt("Сколько фильмов вы уже посмотрели?", '');
    }
    },
     rememberMyFilms : function (){
        for (let i = 0; i < 2; i++){
    const lastFilmSeens = prompt('Один из последних просмотренных фильмов?','').trim(), //Метод trim убирает пробелы 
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
    },
    writeYourGenres: function (){
        for (let i = 1; i <= 3; i++ ) {
        const genre = prompt(`Ваш любимый жанр под номером ${i}`);
        if (genre != null && genre != '') {
        personalMovieDB.genres[genre] = i-1;
        console.log('done');
        }
         else { 
        console.log('error');
        i--;
         }
        personalMovieDB.genres[i-1] = genre;
    }   
        personalMovieDB.genres.forEach(function(item, i){
            console.log(`Любимый жанр #${i+1} - это ${personalMovieDB.genres[i]}`)
        });
    },
    detectPrivat: function(hidden) {
        if (!hidden) {
        console.log(personalMovieDB);
    }
    },
    detectPersonalLevel: function() {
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
    },
    toggleVisibleMyDB: function () {
        if (personalMovieDB.privat) {
            personalMovieDB.privat = false;
        } 
        else {
            personalMovieDB.privat = true;
        }
    }
};

// personalMovieDB.start();
// personalMovieDB.rememberMyFilms();
// personalMovieDB.writeYourGenres();
// personalMovieDB.detectPersonalLevel();
// personalMovieDB.detectPrivat();
// personalMovieDB.toggleVisibleMyDB();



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