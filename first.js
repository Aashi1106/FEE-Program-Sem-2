/*
let isPassed = true;
console.log("Is Student Passed?",isPassed);
let result;
console.log("Result:",result);  
*/
/*let attendance = null;
console.log("Attendance:",attendance);
let student ={
    name:"Aashi",
    rollNo:388,
    course:"B.E",
    isPresent:true
};
console.log(student);
console.log("Student Name:",student.name);

// Array Data Type 
let subjects = ["Maths","Physics","JavaScript"];
console.log(subjects);
console.log("First Subject:",subjects[0]);
//Symbol Data Type
let id = Symbol("studentID");
console.log(id)
// BigINT Data Type
let bigNumber = 1234567891011121314151617181920n;
console.log(bigNumber);
// Check Data Type using typeof
let value = 10;
console.log(typeof value);
*/
// let a = 20;
// console.log(a);
// sum(10,20);
// function sum(x,y)
// {
//     console.log(x+y);
// }
/*const gfg = () => {
    console.log("Hi");
}
gfg();

const square = x => x*x;
console.log (square(4));
*/
/*const gfg = (x,y,z) => {
    console.log(x+y+z);
}
gfg(10,20,30);
*/
/*function foo(){
    let b = 1;
    function inner(){
        return b;
    }
    return inner;
}
let get_func_inner = foo();
console.log(get_func_inner());
console.log(get_func_inner());
console.log(get_func_inner());
*/

/*const greet = function(name){
    return `Hello,${name}`;

};
console.log(greet("Steven"));
*/
/*let geeks = {
    name:"ABC",
    printFunc:function(){
        console.log(this.name);
    }
}
geeks.printFunc();*/
// function greet()
// {
//     console.log("Hello");

// }
// const greetExp = function(){
//     console.log("Hello from expression");

// };
// greet();
// greetExp();

// function greet(name){
//     console.log("hello",name);

// }
// greet("computer Science");
// greet();

// function student(details) {
//     console.log("name:",details.name);
//     console.log("Roll no:",details.roll);
//     console.log("course:",details.course);

// }
// student({    
//     roll:101,
//     name:"Daksh",
//     course:"B.tech"
// });

// function greet(name,msg="good morning")
// {
//     console.log(msg+" "+name);

// }
// greet("Aashi");
// greet("Aashi","welcome");

// function add() {
//     let sum=0;
//     for(let i=0; i< arguments.length;i++){
//         sum+=arguments[i]

//     }
//     return sum;

// }
// console.log(add(10,80,35));
//  

// function add(...numbers){
//     let sum = 0;
//     for (let num of numbers){
//         sum += num;
//     }
//     return sum;
// }
// console.log(add(5,10,15,20));


// function update(val){
//     val=50;

// }
// let x=10;

// function updateArray(arr) {
//     arr.push(4);

// }
// let nums=[1,2,3];
// updateArray(nums);
// console.log(nums);

// function factorial(n) {
//     if(n===1) {
//         return 1;

//     }

//   return n*factorial(n-1);
// }

// console.log(factorial(5));

/*function greet(name,callback){
    console.log("Hello"+name);
    callback();
}
function sayBye(){
    console.log("Goodbye!");

}
greet ("Ishita",sayBye);
*/
/*function outer(){
    let count = 0;
    function inner(){
        count++;
        console.log(count);
    }
    return inner;
}
let counter = outer();
counter();//1
counter();//2
counter();//3*/
/*function counter(){
    let count = 0;//private variable
    return{
        increment: function(){
            count++;
            console.log(count);
        },
        decrement: function(){
            count--;
            console.log(count);

        }
    };
}
    let c = counter();
    c.increment();//1
    c.increment();//2
    c.decrement();//1
    console.log(c.count);   
*/
/*function greetFactory(greeting){
    return function(name){
        console.log(greeting+" "+name);

    };
}
let sayHello = greetFactory("Hello");
let sayHi = greetFactory("Hi");
sayHello("AASHI");
sayHi("Ichha");
*/
/*function createMultipler(multiplier){
    return function(number){
        return number*multiplier;
    };
}
let double = createMultipler(2);
let triple = createMultipler(3);
console.log(double(5));
console.log(triple(5));*/
/*let numbers = [1,2,3,4,5];
let squares = numbers.map(num => num*num);
console.log(squares);
*/
// let names = ["Ruhani","Ishita","Ichha"];
// let upperNames = names.map(name => name.toUpperCase());
// console.log(upperNames);
/*let numbers =[1,2,3,4,5,6];
let evenNumbers = numbers.filter(num=>num%2===0);
console.log(evenNumbers);*/
/*let marks =[35,80,60,25,90];
let passed =marks.filter(mark=>mark>=40);
console.log(passed);*/

/*let students = [
    {name:"Aashi",marks:93},
    {name:"Ruhani",marks:93},
    {name:"Yashika",marks:93},
    {name:"Parth",marks:93}
];
let topStudents = students.filter(student=>student.marks>70);
console.log(topStudents);*/

/*setTimeout(function(){
    console.log ("Hello after 3 sec");
},3000);

setTimeout(()=>{
    console.log("Welcome Ichha! Happy Ramadann");
},2000);*/
//Cancel setTimeout()
/*let timer =setTimeout(()=>{
    console.log("This will not run");
},5000);
clearTimeout(timer);*/
//function hoisting
/*greet();
function greet(){
	console.log("Hello");
}*/
//variable hoisting
/*console.log("Hello",a);
var a=5;
console.log("Hello",a)*/
// sum of 2 numbers
/*function sum(){
	let a=5;
	let b=7;
	console.log(a+b);
}
sum();

greet();
function greet(){
    console.log("Hello");
}

console.log("Hello",a);
var a=5;
console.log("Hello",a);
function sun(){
    let a=5;
    let b=10;
    console.log(a+b);
}
sum();*/

//25 march 2026
/*let numbers =[1,2,3,4];
let sum = numbers.reduce(function(total,num){
    return total+num;

},0);
console.log(sum);*/

/*let numbers =[2,3,4];
let product = numbers.reduce(function(total,num){
    return total*num;

},1);
console.log(product);*/

/*let numbers=[10,5,25,8];
let max=numbers.reduce(function(a,b){
    return a>b?a:b;
});
console.log(max);
*/
/*let fruits =["apple","banana","apple","orange","banana"];
let count = fruits.reduce(function(acc,fruit){
    acc[fruit]=(acc[fruit])||0 +1;
    return acc;

},{});
console.log(count);*/
//FOR EACH() Method
/*let numbers = [10,20,30];
numbers.forEach(function(num){
    console.log(num);
});*/

/*let fruits =["apple","banana","orange"];
fruits.forEach(function(fruit,index){
    console.log(index+" "+fruit);
})*/

//some() Method
/*let numbers =[10,15,25,5];
let result = numbers.some(function(num){
    return num>20;
});
console.log(result);*/

/*let marks=[55,60,35,70];
let hasFailed = marks.some(function(mark){
    return mark<40;
});
console.log(hasFailed);*/

/*let numbers =[10,20,30];
let result = numbers.some(function(num){
    return num>50;
});
console.log(result);*/

/*let numbers =[10,20,30,40];
let result = numbers.every(num=>num>0);
console.log(result);*/

/*let numbers =[10,-5,30,40];
let result = numbers.every(num=>num>0);
console.log(result);*/

/*let students =[
    {name:"Naman",marks:80},
    {name:"Riya",marks:70},
    {name:"Rahul",marks:90}
];
let allPassed = students.every(students=>students.marks>=40);
console.log(allPassed);*/

//find()
/*let  numbers=[1,3,5,8,10];
let result = numbers.find(num =>num%2 === 0);
console.log(result);
*/
/*let  numbers=[1,3,5];
let result = numbers.find(num =>num%2 === 0);
console.log(result);*/

/*let  numbers=[1,3,5,8,10];
let index = numbers.findIndex(num =>num%2 === 0);
console.log(index);
*/
/*let  numbers=[1,3,5];
let index = numbers.findIndex(num =>num%2 === 0);
console.log(index);*/

/*let student ={
    name:"Pulkit",
    age:25
};
console.log(student["name"]);
let key ="age";
console.log(student[key]);
*/

/*let person ={
    "full name":"Bhavya Sharma"
};
console.log(person["full name"]);
person["marks"]=90;
person["age"]=50;
console.log(person["marks"]);*/

//1-April-2026
/*let student={};
let prop="age";
student[prop]=22;
console.log(student);*/

/*let keyName ="marks";
let student ={
    name: "Aman",
    [keyName]:90
};
console.log(student);*/

/*let students=[
    {name:"Himanshu",marks:60},
    {name:"Shreya",marks:80},
    {name:"Nityam",marks:90}
];
console.log(students[0].name);
students[1].marks =85;
students[2].grade="A";
delete students[0].marks;
console.log(students);*/

//DESTRUCTURING-Array,Object

/*let numbers =[10,20,30];
let [a,b,c] = numbers;
console.log(a);
console.log(b);
console.log(c);*/

//Skipping elements
/*let[x,,z]=[1,2,3];
console.log(x);
console.log(z);*/

//Array Position Values
/*let numbers =[10,20,30];
let {[0]:x,[1]:y}= numbers;
console.log(x);
console.log(y);*/

//Rest Property
/*const numbers = [10,20,30,40,50,60,70];
const [a,b, ...rest]=numbers
console.log(a);
console.log(b);
console.log(rest);*/

//Swapping Variable
/*let firstName = "Alan";
let lastName ="Turing";
//Destructing
[firstName,lastName] = [lastName,firstName];
console.log(firstName,lastName);*/

/*let person = {name:"Alice",age:25,city:"London"};
let {name,age}=person;
console.log(name);
console.log(age);*/

/*let student = {
    name:"Janit",
    marks:90
};
let {name: studentName,marks:score}=student;
console.log(studentName);
console.log(score);*/

//Nested Object destructuring:
/*const marks={
    section1:{alpha:15,beta:16},
    section2:{alpha:-31,beta:19}
};
const{section1:{alpha:alpha1,beta:beta1}}=marks;
console.log(alpha1,beta1);*/

/*let student ={
    name:"Ritik",
    address:{
        city:"Delhi",
        pincode:110001
    }
};
let {address:{city,pincode}}=student;
console.log(city);
console.log(pincode);*/

//Rest Operator
/*let student ={
    name:"Aman",
    marks:90,
    age:25
};
let {name, ...rest}=student;
console.log(name);
console.log(rest);*/

//JSON (JavaScript Object Notation)
/*let obj = {name:"John",age:30};
let jsonString = JSON.stringify(obj);
console.log(jsonString);*/

//JSON.parse()
/*let jsonData = '{"name":"John","age":30}';
let obj = JSON.parse(jsonData);
console.log(obj.name);
console.log(obj.age);*/

//earlier
// let arr=[10,20,30];
// console.log(arr.length);

// let arr=[1,2,3];
// console.log(arr.toString()); 

// let arr=["A","B","C"];
// console.log(arr.join("-"));

// let arr=[10,20,30];
// console.log(arr.at(1));
// console.log(arr.at(-1));

// let arr=[1,2,3,4,5];
// arr.pop();
// console.log(arr);

// let arr=[1,2,3];
// arr.push(4);
// console.log(arr);

// let arr=[3,4,5];
// arr.unshift(2);
// console.log(arr); 

// let arr=[1,2];
// console.log(Array.isArray(arr));

// let arr=[1,2,3,4,5];
// delete arr[2];
// console.log(arr);

// let a=[1,2];
// let b=[3,4];
// console.log(a.concat(b));

// let arr=[1,2,3,4,5];
// arr.copyWithin(0,3);
// console.log(arr);

// let arr=[1,[2,3],[4]];
// console.log(arr.flat());

// let arr=[1,2,3,4,5];    
// console.log(arr.slice(1,4));

// let arr=[1,2,3,4,5];
// arr.splice(2,1);
// console.log(arr);

// let arr=[1,2,3,4,5];
// let newArr=arr.slice(1,1);
// console.log(newArr);

// let arr=[10,20,30,20];
// console.log(arr.indexOf(20));

//10 April 2026
//Array Search Method
//find()  -- agar condition satisfy nhi krega to output undefined aaega
/*let arr =[10,25];
let result = arr.find(x=>x<10);
console.log(result);*/

//findlast()
//findLast()  -- agar condition satisfy nhi krega to output undefined aaega
/*let arr =[10,25,30];
let result = arr.findLast(x=>x<10);
console.log(result);*/

//findlastIndex()
//findLastIndex()  -- agar condition satisfy nhi krega to output -1 aaega
/*let arr =[10,25,30];
let result = arr.findLastIndex(x=>x<10);
console.log(result);*/

//Alphabetical Sort
//sort()
/*let arr = ["banana","apple","cherry"];
arr.sort();
console.log(arr);*/

//reverse()
/*let arr =["a","b","c"];
arr.reverse();
console.log(arr);*/

//toSorted()
/*let arr = ["banana","apple","cherry"];
let newArr=arr.toSorted();
console.log(newArr);
console.log(arr);*/

//toReversed()
/*let arr =["a","b","c"];
let newArr=arr.toReversed();
console.log(newArr);*/

//Sorting Objects
/*let students =[
    {name:"Etika",marks:80},
    {name:"Ishita",marks:90},
    {name:"Ruhani",marks:88}
];
students.sort((a,b)=>a.name.localeCompare(b.name));
console.log(students);*/

//Numeric Sorting
//Numeric Sort
/*let arr = [10,55,5,2,1];
arr.sort((a,b)=>a-b);
console.log(arr);
arr.sort((a,b)=>b-a);
console.log(arr);*/

//Random Sort
/*let arr = [1,2,3,4];
arr.sort(()=>Math.random()-0.5);
console.log(arr);*/

/*console.log(Math.min(10,5,20));
let arr = [10,5,20];
console.log(Math.min(...arr));*/

// function myMin(arr){
//     let min=arr[0];
//     for(let i=1; i<arr.length; i++){
//         if(arr[i]<min){
//             min=arr[i];
//         }
//     }   
//     return min;
// }
// console.log(myMin([10,20,5]));

//Flat Map
/*let arr = [1,2,3];
let result = arr.flatMap(x=>[x,x*2]);
console.log(result);*/

//reduceRight()
/*let arr =["A","B","C"];
let result =arr.reduceRight((acc,x)=>acc+x);
console.log(result);*/

//every()
/*let arr=[10,20,30];
console.log(arr.every(x=>x>5));*/

//with()
/*let arr=[1,2,3];
let newArr = arr.with(1,99);
console.log(newArr);*/

//entries
/*let arr = ["A","B"];
for(let[i,val] of arr.entries()){
    console.log(i,val);
}*/

//keys()
/*let arr = ["A","B","C"];
for (let key of arr.keys()){
    console.log(key);
}*/

//15 APRIL 2026
/*let arr=[1,2,3];
arr.push(4);
arr.pop(4);
console.log(arr);*/

//DOM (Document Object Model) manipulation
//selecting elements:
//getelementbyid() , querySelect

/*function useSelectors(){
    let box= document.getElementById("box");
    box.style.border = "2px solid black";
    let firstPara = document.querySelector(".text");
    firstPara.style.color  = "blue";
    let allPara = document.querySelectorAll(".text");
    allPara.forEach(function(p){
        p.style.backgroundColor = "yellow";
    });
}*/

// let arr=[1,2,3,4];
// let res= arr.slice(1,3);
// arr.splice(1,2);
// console.log(res,arr);

// let arr=[1,2,3];
// let newArr = arr.with(1,99);
// console.log(arr,newArr);

// let obj ={a:1,b:2};
// let res = Object.values(obj);
// console.log(res);

// let obj ={a:1};
// let newObj = Object.assign(obj,{b:2});
// console.log(obj);

// let key ="name";
// let obj={};
// obj[key]="Amay";
// console.log(obj.name);

// let {a=10,b=20}={b:5};
// console.log(a,b);

// let x=1,y=2;
// [x,y]=[y,x];
// console.log(x,y);

// let obj={a:1};
// let str = JSON.stringify(obj);
// console.log(typeof str);

// let el = document.createElement("p"); //Ans PARAGRAPH ADDED
// el.innerText ="Hello";
// document.body.appendChild(el);

// setTimeout(()=>console.log("Hi"),0);
// console.log("Hello");

// let url=location.href; //ANS- STRING
// console.log(typeof url);

// const obj={a:1};
// const copy =obj;
// copy.a=5;
// console.log(obj.a);

// let [a=5]=[undefined];
// console.log(a);

// let {a=10}={a:undefined};
// console.log(a);

