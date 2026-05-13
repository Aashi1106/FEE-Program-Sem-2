//one
// function demoVariables() {
//     console.log("VAR Example");
//     var a = 5;
//     if (true) {
//         var a = 100;
//         console.log("Inside block (var):", a);
//     }
//     console.log("Outside block (var):", a);
//     console.log("\nLET Example");
//     let b = 90;
//     if (true) {
//         let b = 70;
//         console.log("Inside block (let):", b);
//     }
//     console.log("Outside block (let):", b);
//     console.log("\nCONST Example");
//     const c = 50;
//     console.log("Const value:", c);
//     console.log("\nCONST with Object (Mutability)");
//     const person = {
//         name: "Rahul",
//         age: 20
//     };
//     person.age = 21;
//     person.name = "Ram",
//     console.log("Modified object:", person);
// }
// demoVariables();
//two
// let num = 7;                 
// let text = "Hello JavaScript";        
// let isActive = true;          
// let notAssigned;              
// let emptyValue = null;        
// let uniqueId = Symbol("id");  
// let bigNumber = 3141106200612312323200511072001n; // BigInt

// console.log("Number:", num, "| Type:", typeof num);
// console.log("String:", text, "| Type:", typeof text);
// console.log("Boolean:", isActive, "| Type:", typeof isActive);
// console.log("Undefined:", notAssigned, "| Type:", typeof notAssigned);
// console.log("Null:", emptyValue, "| Type:", typeof emptyValue);
// console.log("Symbol:", uniqueId, "| Type:", typeof uniqueId);
// console.log("BigInt:", bigNumber, "| Type:", typeof bigNumber);
//third
// let a = 5;
// let b = 50;
// let age = 28;
// console.log("Values: a =", a, ", b =", b);
// console.log("\nComparison Operators");
// console.log("a == b :", a == b);     
// console.log("a != b :", a != b);     
// console.log("a > b  :", a > b);      
// console.log("a < b  :", a < b);      
// console.log("a >= b :", a >= b);     
// console.log("a <= b :", a <= b);     
// console.log("\nLogical Operators");
// let x = true;
// let y = false;
// console.log("x && y :", x && y);  // AND
// console.log("x || y :", x || y);  // OR
// console.log("!x     :", !x);      // NOT
// console.log("\nTernary Operator");
// let result = (age >= 18) ? "Eligible to vote" : "Not eligible to vote";
// console.log("Age:", age);
// console.log(result);
//fourth
// let age = 20;
// let choice = 2;
// if (age >= 18) {
//   console.log("You are eligible to vote.");
// } 
// else {
//   console.log("You are not eligible to vote.");
// }
// switch(choice) {
//   case 1:
//     console.log("You selected option 1");
//     break;
//   case 2:
//     console.log("You selected option 2");
//     break;
//   case 3:
//     console.log("You selected option 3");
//     break;
//   default:
//     console.log("Invalid option");
// }
//fifth
// Demonstration of different looping statements

// console.log("FOR LOOP");
// for (let i = 1; i <= 4; i++) {
//   console.log("Number:", i);
// }
// console.log("\nWHILE LOOP");
// let j = 1;
// while (j <= 4) {
//   console.log("Number:", j);
//   j++;
// }
// console.log("\nDO...WHILE LOOP");
// let k = 1;
// do {
//   console.log("Number:", k);
//   k++;
// } while (k <= 4);
// console.log("\nFOR...IN LOOP");
// let student = { name: "Aashi", age: 19, course: "B.E CSE" };
// for (let key in student) {
//   console.log(key + ":", student[key]);
// }
// console.log("\nFOR...OF LOOP");
// let fruits = ["Apple", "Banana", "Mango"];
// for (let fruit of fruits) {
//   console.log(fruit);
// }
//sixth
// Object creation
// let student = {
//   name: "Aashi",
//   age: 19,
//   course: "B.E-CSE"
// };
// console.log("Original Object:", student);
// // Property access
// console.log("\nAccessing Properties");
// console.log("Name:", student.name);        
// console.log("Age:", student["age"]);       
// // Modifying property
// student.age = 20;
// console.log("\nUpdated Age:", student.age);
// // Adding dynamic properties
// console.log("\nAdding Dynamic Properties");
// student.city = "Chandigarh";           
// student["grade"] = "A";           
// console.log("Updated Object:", student);
// // Accessing dynamic properties
// console.log("City:", student.city);
// console.log("Grade:", student.grade);
//seventh
// Function Declaration Example
// console.log("Calling declared function before definition:");
// greet();   // Works due to hoisting
// function greet() {
//   console.log("Hello from Function Declaration!");
// }
// // Function Expression Example
// console.log("\nCalling function expression before definition:");
// try {
//   sayHello();   // This will cause an error
// } catch (error) {
//   console.log("Error:", error.message);
// }
// var sayHello = function() {
//   console.log("Hello from Function Expression!");
// };
// // Calling after definition
// console.log("\nCalling function expression after definition:");
// sayHello();
//8th
// // Arrow Functions and Lexical this
// // Regular function
// function normalFunction() {
//     console.log("Normal function this:", this);
// }
// // Arrow function
// const arrowFunction = () => {
//     console.log("Arrow function this:", this);
// };
// // Object to demonstrate lexical this
// const student = {
//     name: "Aashi",
//     // Regular method
//     showNormal: function () {
//         console.log("Normal method:", this.name);
//     },
//     // Arrow method (lexical this)
//     showArrow: () => {
//         console.log("Arrow method:", this.name);
//     }
// };
// // Calling functions
// normalFunction();
// arrowFunction();
// student.showNormal(); // works fine
// student.showArrow();  // undefined (lexical this)
//9
// // Function Arguments, Default Parameters, and Rest Operator
// // Function with default parameter
// function greet(name = "Guest") {
//     console.log("Hello " + name);
// }
// greet("Aashi");
// greet(); // uses default value
// // Function arguments
// function add(a, b) {
//     console.log("Sum:", a + b);
// }
// add(10, 20);
// // Rest operator
// function sum(...numbers) {
//     let total = 0;
//     for (let num of numbers) {
//         total += num;
//     }
//     console.log("Total Sum:", total);
// }
// sum(5, 10, 15);
// sum(1, 2, 3, 4, 5);
//10
// // Call by Value and Call by Reference in JavaScript
// // Call by Value (Primitive Types)
// function changeValue(x) {
//     x = x + 10;
//     console.log("Inside function (x):", x);
// }
// let a = 5;
// changeValue(a);
// console.log("Outside function (a):", a);
// // Call by Reference (Objects)
// function changeObject(obj) {
//     obj.name = "Updated Name";
//     console.log("Inside function:", obj);
// }
// let student = {
//     name: "Aashi"
// };
// changeObject(student);
// console.log("Outside function:", student);
//11
// // Recursive Function (Factorial)
// function factorial(n) {
//     if (n === 0 || n === 1) {
//         return 1;
//     }
//     return n * factorial(n - 1);
// }
// console.log("Factorial using recursion:", factorial(4));
// // Lambda Expression (Arrow Function)
// const fact = (n) => {
//     return (n === 0 || n === 1) ? 1 : n * fact(n - 1);
// };
// console.log("Factorial using arrow function:", fact(15));
//12
// function counter() {
//     let count = 0; // private variable
//     return {
//         increment: function () {
//             count++;
//             console.log("Count:", count);
//         },
//         decrement: function () {
//             count--;
//             console.log("Count:", count);
//         },
//         getCount: function () {
//             return count;
//         }
//     };
// }
// let c = counter();
// c.increment();
// c.increment();
// c.decrement();
// console.log("Final Count:", c.getCount());
//13
// // Higher Order Functions: map, filter, reduce, setTimeout
// let arr = [1, 2, 3, 4, 5];
// // map() - transform each element
// let mapped = arr.map(x => x * 2);
// console.log("Map:", mapped);
// // filter() - select elements
// let filtered = arr.filter(x => x % 2 === 0);
// console.log("Filter:", filtered);
// // reduce() - single output value
// let reduced = arr.reduce((sum, x) => sum + x, 0);
// console.log("Reduce:", reduced);
// // setTimeout() - delayed execution
// setTimeout(() => {
//     console.log("This message is delayed by 2 seconds");
// }, 2000);
//14
// // Arrays & Objects with Destructuring and JSON Handling
// // Array destructuring
// let numbers = [10, 20, 30];
// let [a, b, c] = numbers;
// console.log("Array Destructuring:", a, b, c);
// // Object destructuring
// let student = {
//     name: "Aashi",
//     age: 19,
//     course: "B.E"
// };
// let { name, age, course } = student;
// console.log("Object Destructuring:", name, age, course);
// // JSON handling (stringify)
// let jsonString = JSON.stringify(student);
// console.log("JSON String:", jsonString);
// // JSON parsing
// let parsedObject = JSON.parse(jsonString);
// console.log("Parsed Object:", parsedObject);
//15

