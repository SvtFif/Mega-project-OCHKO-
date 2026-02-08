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



console.log(Object.values(students));