// Non-Primitive Data Types

// 1. Object
let student = {
    name: "Suraj",
    age: 21,
    course: "BCA"
};

console.log(student.name);
console.log(student.age);


// 2. Array
let subjects = ["Java", "Python", "JavaScript"];

console.log(subjects);
console.log(subjects[0]);


// 3. Function
function greet() {
    console.log("Hello Suraj");
}

greet();


// 5. typeof Operator
let name = "Suraj";
let age = 21;
let isStudent = true;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);


console.log(typeof "Hello");    // string
console.log(typeof 100);        // number
console.log(typeof true);       // boolean
console.log(typeof undefined);  // undefined
console.log(typeof 123n);       // bigint
console.log(typeof Symbol());   // symbol
console.log(typeof {});         // object
console.log(typeof []);         // object
console.log(typeof null);       // object