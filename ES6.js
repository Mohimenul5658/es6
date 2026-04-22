//
let d=6;
if (true){
    let d=5;
}
console.log(d)

let a=11;
for(let a= 1; a<= 10; a++){
    console.log(a)
}
console.log(a)
//
let m=10
let n=20
let sum= m+n
console.log(`sum is ${sum}`)
//
const add= (x,y) =>{
    let sum= x+y;
    console.log(`sum is ${sum}`)
}
add(100,235)
// hoisting and strict mode
x=20
if(true){
    y=10
    console.log(`y = ${y}`)
    var y
}
console.log(`x= ${x}`)
var x

"use strict"
c=5
console.log(`c= ${c}`)
//default and rest parameters
function msg(text = "hello..this is a default parameter"){
    console.log(text)
}
msg("welcome to ES6")

function numbers(x,y, ...z){
    console.log(`x= ${x} , y= ${y} and z= ${z}`)
}
numbers(1,2,3,4,5)
//spread operator
function addnumbers(x,y,z){
    return x+y+z
}
let nums= [1,2,3]
console.log(addnumbers(...nums))

let newArr = [...nums,4,5,6,7]
console.log(newArr)

let num1 = [1,2,3]
let num2 = [4,5,6,7]
let numbers= [...num1,...num2]
// let numbers = num1.concat(num2)
console.log(numbers)

let p1={
    name: "Rahat",
    age: 21
}
let p2={
    nationality: "Bangladeshi",
    profession: "student"
}

let person= {...p1,...p2}
console.log(person)

//object literals

function student(name,age){
    return {
        // name: name,
        // age: age
        name, 
        age
    }
}
console.log(student("rahat",21))

//consize method syntax in object literals
let msg ={
     body: function(){
        return "Hi! this is a method inside an object"
    }
}
console.log(msg.body())

let msg1 ={
    
    body(){
        return "Hi! this is a method inside an object 2.0"
    }
}
console.log(msg1.body())

let msg2 ={
    'body name'(){
        return "Hi! this is a method inside an object 3.0"
    }
}
console.log(msg2['body name']())

//for..of loop and for..in loop
const arr= [10,20,30,40,50]
 for(let num of arr){
    console.log(num)
 }

 let student ={
    name: 'Rahat',
    age: 21,
    profession: 'student'
 }
   for(let x in student){
    console.log(`${x} = ${student[x]}`)
   }

        //   for vs forEach loop

var numbers=[1,2,3,4,5,6]
  for(var x=0; x<numbers.length; x++){
    console.log(numbers[x])
  }

var numbers=[1,2,3,4,5,6]
// numbers.forEach(myFunction)

// function myFunction(num){
//     console.log(num)
// }
numbers.forEach(function(num){
    console.log(num)
})

var squareNumbers =[]
numbers.forEach(function(x){
    squareNumbers.push(x*x)
})
console.log(squareNumbers)

// var numbers = [10,20,30,40,50]
numbers.forEach(function(x,index,arr){
    arr[index] = x+6
})
console.log(numbers)

//map and filter method

var num = [5,10,15,20,25]
var doubledNumbers = num.map(function(x){
    return x*2
 })
console.log(doubledNumbers)

var oddNumbers = num.filter(function(x){
     return x%2 !== 0
})
console.log(oddNumbers)

//arrow functions

function display(){   //traditional function
    console.log("this is display 1")
}
display()
function add(x,y){
    let sum= x+y
    console.log(`sum is ${sum}`)
}
add(20,30)


const display2 = () =>{   //arrow function
    console.log('this is rahat')
}
display2()

const sub = (x,y) =>{
    let diff = x-y
    console.log(`difference is ${diff}`)
}
sub(30,20)

const display3 = () => console.log("hellow freshers") // concise body arrow function
display3()

   // returning values from arrow functions
function cat(){
    return "meow..meow"
}
function addition(a,b){
    return a+b
}
console.log(cat())
console.log(addition(10,20))

const cow = () => "hamba..hamba"  // arrow function
console.log(cow())
const multiplication= (a,b) => a*b
console.log(multiplication(23,68))


var students = [
    {
        name: "Mohimenul Islam",
        age: 20,
        id: 101,
        CGPA: 3.75
    },
    {
        name: "Hasibul Islam",
        age: 25,
        id: 102,
        CGPA: 3.56
    },
      {
        name: "Minhazul Islam",
        age: 21,
        id: 103,
        CGPA: 3.78
    },
      {
        name: "Mynul Islam",
        age: 24,
        id: 104,
        CGPA: 3.30
    }
]
function studentInfo(){  //traditional function
    return students.filter(function(student){
        return student.age !== 21
    }).map(function(student){
        return student.name
    })
}
const StudentInfo2 = () => students.filter(student => student.CGPA > 3.5).map(student => student.name)  //arrow function



//  console.log(students[0].age)
//  console.log(students[1].age)
//  console.log(students[2].age)
//  console.log(students[3].age)
console.log(studentInfo())
console.log(StudentInfo2())


 destructuring 
let numbers = [10,20,30,40,50]
let [a,b,...e] = numbers
console.log(a,b,e)

//swap variables
// let x= 10
// let y= 20
// [x, y] = [y, x]
// console.log(`x= ${x} and y = ${y}`)
// let temp =x
//   x=y
//   y= temp
//   console.log(`x= ${x} and y= ${y}`)
// "use strict"

// // object desructureing
  var students =  {
        name: "Mohimenul Islam",
        age: 20,
        id: 101,
        CGPA: 3.75,
        languages: {
            native: "bangla",
            secondary: "english"
        }
    }
    const {name, age, id, CGPA, languages} = students
    // console.log(students.name)
    // console.log(students.age)
    // console.log(students.id)
    // console.log(students.CGPA)
    console.log(name, age, id, CGPA)
    console.log(languages.native)
    console.log(languages.secondary)

    //destructuring function parameters
    const displayStudentInfo = ({name,age,id,CGPA})=>{
        console.log(name,age,id,CGPA)
    }

 displayStudentInfo(students)


   find
const numbers= [5,13,42,8,1,13]

const evenNumbers = (value, index, array) => {
    if(value%2 === 0){
        return value
    }
}
let found = numbers.find(evenNumbers)
let foundIndex = numbers.findIndex(evenNumbers)
console.log(found)
console.log(foundIndex)


let students = [
    {
        name: "mohimen",
        age: 20,
        gpa: 3.75
    },
    {
        name: "hasib",
        age: 26,
        gpa: 3.50
    },
    {
        name: "sakib",
        age: 22,
        gpa: 3.45
    },
    {
        name: "jaber",
        age: 21,
        gpa: 3.67
    },
]
console.log(students.find(student => student.gpa < 3.5))
console.log(students.findIndex(student => student.gpa > 3.7))

//string methods
//startsWith() and endsWith()

const message= "hello, welcome to ES6"
console.log(message.startsWith("hello"))
console.log(message.endsWith("ES6"))

import {setText, text} from "./myModules.js"
console.log(text)
setText("goodbye javascript")
console.log(text)

class student{
    constructor(name,age){
        this.name = name
        this.age = age
    }
    set studentName(name){
        this.name = name
    }
    get studentInfo(){
        return this.name + " " + this.age
    }
}
let s1= new student("rahat", 21)
console.log(s1.name)

s1.studentName = "Mohimenul Islam"
console.log(s1.name)
console.log(s1.studentInfo)

//synchronous and asynchronous programming

const task1 = () =>{
  console.log("task1")
}
const task2 = () =>{
  console.log("task2")
}

const task4 = () =>{
  setTimeout(() => {
     console.log("task3..data is loaded")
  }, 3000);
}
const task5 = () =>{
  console.log("task5")
}
const task6 = () =>{
  console.log("task6")
}
task1()
task2()
task4()
task5()
task6()

//callback and higher order function

function square(x){
  console.log(`Square of ${x} : ${x*x}`);
}
// square(40)

function higherOrderFunction(num, callback){
    callback(num)
}
higherOrderFunction(6, square)


const task1 = () =>{
  console.log("task1")
}
const task2 = (callback) =>{
  console.log("task2")
  callback()
}

const task4 = (callback) =>{
  setTimeout(() => {
     console.log("task3..data is loaded")
      callback()
  }, 3000);
}
const task5 = () =>{
  console.log("task5")
}
const task6 = () =>{
  console.log("task6")
}
task1()
task2(function f1(){
  task4(function f2(){
    task5()
    task6()
  })
})


//promise 
// promise 3types: pending, resolved, rejected

const myPromise = new Promise((resolve, reject)=>{
  let completedPromise = false
  if(completedPromise){
    resolve("promise has been resolved successfully")
  }else{
    reject("promise has been rejected successfully")
  }
})
// console.log(myPromise);
myPromise.then((resolved)=>{
  console.log(resolved);
})
.catch((rejected)=>{
  console.log(rejected);
})
console.log("end");

// race and all

const promise1 = new Promise((resolve, reject)=>{
       setTimeout(()=>{
        resolve("promise1 resolved")
       }, 2000)
})

const promise2 = new Promise((resolve, reject)=>{
       setTimeout(()=>{
        resolve("promise2 resolved")
       }, 1000)
})

Promise.race([promise1, promise2]).then((result)=>{
  console.log(result)
})

//promise chaining
const taskOne=()=>{
       return new Promise((resolve, reject)=>{
             resolve("task one is completed")
       })
}
const taskTwo=()=>{
       return new Promise((resolve, reject)=>{
              resolve("task two is completed")
       })
}
const taskThree=()=>{
       return new Promise((resolve, reject)=>{
              setTimeout(()=>{
                 resolve("task three is completed")
              },2000)      
       })
}
const taskFour=()=>{
       return new Promise((resolve, reject)=>{
              reject("task four is notcompleted")
       })
}
const taskFive=()=>{
       return new Promise((resolve, reject)=>{
              resolve("task five is completed")
       })
}

taskOne().then((res)=>{
       console.log(res);
})
taskTwo().then((res)=>{
       console.log(res);
})
taskThree().then((res)=>{
       console.log(res);
})
taskFour().then((res)=>{
       console.log(res);
})
taskFive().then((res)=>{
       console.log(res);
})
.then(taskTwo)
.then((res)=>{ console.log(res)})
.then(taskThree)
.then((res)=>{ console.log(res)})
.then(taskFour)
.then((res)=>{ console.log(res)})
.then(taskFive)
.then((res)=>{console.log(res)})
.catch((err)=>{console.log(err)})

// async and await
const taskOne=()=>{
       return new Promise((resolve, reject)=>{
             resolve("task one is completed")
       })
}
const taskTwo=()=>{
       return new Promise((resolve, reject)=>{
              resolve("task two is completed")
       })
}
const taskThree=()=>{
       return new Promise((resolve, reject)=>{
              setTimeout(()=>{
                 resolve("task three is completed")
              },2000)      
       })
}
const taskFour=()=>{
       return new Promise((resolve, reject)=>{
              reject("task four is notcompleted")
       })
}
const taskFive=()=>{
       return new Promise((resolve, reject)=>{
              resolve("task five is completed")
       })
}
async function callAllTasks(){
try{
       const t1= await taskOne();
       console.log(t1);
       const t2= await taskTwo();
       console.log(t2);
       const t3= await taskThree();
       console.log(t3);
       const t4= await taskFour();
       console.log(t4);
       const t5= await taskFive();
       console.log(t5);

}
catch (error) {
              console.log("Error:", error)
       }     
}
callAllTasks()
