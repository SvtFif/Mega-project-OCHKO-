"use scrict"

let students = {
   js: [{
      name: 'John',
      progress: 100
   }, {
      name: 'Ivan',
      progress: 60
   }],

   html: {
      basic: [{
         name: 'Peter',
         progress: 20
      }, {
         name: 'Ann',
         progress: 18
      }],

      pro: [{
         name: 'Sam',
         progress: 10
      }], 

      semi: {
         students: [{
            name: 'Test',
            progress: 100
         }]
      }

   }
};


function getTotalProgressByIteration(data) {
   let total = 0;
   let students = 0;

   for (let course of Object.values(data)) {
      if (Array.isArray(course)) {
         students += course.length;

         for (let i=0; i < course.length; i++)  {
            total += course[i].progress;
         } 
      } else {
         for (let subCourse of Object.values(course)) {
            students += subCourse.length;

            for (let i=0; i < subCourse.length; i++)  {
            total += subCourse[i].progress;
          } 
         }
      }
   }

   return total / students;
}

// console.log(getTotalProgressByIteration(students));

function getTotalProgressByRecurcion(data) {
    if (Array.isArray(data)) { // Проверка являются ли полученные данные массивом
         let total = 0; // Обнуляем счетчик

         for (let i=0; i < data.length; i++)  { // в цикле суммируем полученный прогерсс
            total += data[i].progress;
         }
         return [total, data.length]; // возвращаем суммарный прогрес и кол-во студентов в виде массива
      } else { // иной случай 
         let total = [0, 0]; // так же создаем переменную, только уже в виде массива данных

         for (let subData of Object.values(data)){ // с помощью цикла выполняем преобразование объекта в массив
            const subDataArray = getTotalProgressByRecurcion(subData); // запускаем функцию повторно до базового значения
            total[0] += subDataArray[0]; 
            total[1] += subDataArray[1]; 
         }

         return total; // возвращаем суммарный прогресс
      }
}

const result = getTotalProgressByRecurcion(students); // создаем переменную с вызовом функции
console.log(result[0] / result[1]); 

