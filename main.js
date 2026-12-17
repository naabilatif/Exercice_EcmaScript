// PROJECT
// 1
// const name = "Sara";
// var score = 10;
// score = 15;
// console.log(name, score);

// 2
// var name = "Ali";
// var age = 21;
// console.log(`Bonjour ${name}, tu as ${age} Ans`);

// 3
// let ab = (a, b)=>  a * b;

// console.log(ab(4, 5));


// 4
//   let greet =(name)=> {
//     if (name === undefined) {
//         name = "Invité";
//     }
//     return "Bonjour " + name;
// }
// console.log(greet());
// console.log(greet("Sara"));  

// 5
// const student ={name: "Sara", age: 20 }

// const {name , age}= student
// console.log(`${name} ${age}`);

// 6
// var colors = ["red", "blue", "green"];

// const [first, second]= colors;
// console.log(`${first}, ${second}`);  

// 7
// var a = [1, 2];
// var b = [3, 4];
// var result = [...a,...b]
// console.log(...result);  

// 8
// XXXXXXXX
// function sum() {
//     var total = 0;
//     for (var i = 0; i < arguments.length; i++) {
//         total += arguments[i];
//     }
//     return total;
// }
// console.log(sum(2, 4, 6));  

// 9
// const names = ["Ali", "Sara", "Omar"];

// for (const name of names) {
//     console.log(name);
// }


// 10
// var scores = [5, 8, 12, 18];


// const src = scores.find(sr=> sr>=10)
//    console.log(`${src}`);

// 11
// var numbers = [1, 2, 3, 4];

// const doubled = numbers.map(n=> n * 2)


// let noa = numbers.filter(nuu=> nuu % 2 ===0)

// console.log(doubled);

// console.log(noa);

// 12
// const name = "Sara";

// const user = {
//     name,
//     greet () {
//       return "Bonjour " + name;
//     }
// };
// console.log(user.greet());  

// 13
// class Student {
//   constructor(name) {
//     this.name = name;
//   }

//   greet() {
//     return "Bonjour " + this.name;
//   }
// }

// const student = new Student("Sara");

// console.log(student.greet());





import { add, subtract } from "./math.js";

console.log(add(5, 3));
console.log(subtract(5, 3));