// let numberOfFilms = {
//     numberOne: 'Gachi-Muchi',
//     numberTwo: 'Muchi-gachi'
// };

// Задание 1
const numberOfFilm = +prompt('Сколько фильмов вы уже посмотрели?','');
// console.log(numberOfFilms);

// Задание 2

const personalMovieDB = {
    count : numberOfFilm,
    movies : {},
    actors : {},
    genres : [],
    privat : false
};

// console.log(personalMovieDB);

// Задание 3

const 
    lastFilmSeens = prompt('Один из последних просмотренных фильмов?',''),
    lastFilmSeens2 = prompt('Один из последних просмотренных фильмов?',''),
    reitingFilms = prompt('Насколько оцените фильм?',''),
    reitingFilms2 = prompt('Насколько оцените фильм?','');

personalMovieDB.movies[lastFilmSeens] = reitingFilms;
personalMovieDB.movies[lastFilmSeens2] = reitingFilms2;

console.log(personalMovieDB);
