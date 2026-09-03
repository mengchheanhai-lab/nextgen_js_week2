/*
Excerise 1.1 - Declare it right

1. A user's age, which will be updated on their birthday (let)
2. The value of PI for a calculation (const)
3. A shopping cart total that changes as items are added (let)
4. A person's country of birth (never changes) (const)

Exercise 1.2 - Find the data type 

let a = 25; (Number)
let b = "Hello"; (String)
let c = true; (Boolean)
let d = 3.14; (Number)
let e = null; (Object)
let f = undefined; (Undefined)
let g = [1, 2, 3]; (object)

Exercise 1.3  Bug hunt 


let name = "Jake"; //change from const to let
name = "Jin";

 
const PI = 3.14159; //we can't change the value of PI
PI = 3.14; 

for (let i = 0; i < 3; i++) { //there is nothing to loop and use let instead of var
  console.log(PI)
}
 
let age = 1; //age doesn't have a value
console.log(age + 5)

Exercise 2.1 - Predict, then check 

console.log(10 % 3); //1
console.log(5 === "5"); //false
console.log(5 == "5"); //true
console.log(2 ** 3); //8
console.log(null ?? "default"); //default
console.log(0 || "fallback"); //fallback
console.log(!true && false); //false

Exercise 2.2 - Build a simple calculator 

let num1 = 10
let num2 = 20

//arithmetic operators 
console.log("Addition" ,num1+num2)
console.log("Subtraction" ,num1-num2)
console.log("Multiplication", num1*num2)
console.log("Division", num1/num2)
console.log("Modulus", num1%num2)
console.log("Exponentiation" ,num1**num2)

//comparison operators
console.log(num1==num2)
console.log(num1===num2)
console.log(num1!=num2)
console.log(num1!==num2)
console.log(num1>num2)
console.log(num1<num2)

Exercise 3.1 - Grade classifier 

let grade = "10"

if (grade>=90){
  console.log("Your grade is A")
  
}else if (grade>=80){
  console.log("Your grade is B")
}else if (grade>=70){
  console.log("Your grade is C")
}else if (grade>=60){
  console.log("Your grade is D")
}else{
  console.log("Your grade is F")
}

Exercise 3.2 - Day of the week 

let day = 1;

switch (day) {
  case 1:
    console.log("Monday")
    break
  case 2:
    console.log("Tuesday")
    break
  case 3:
    console.log("Wednesday")
    break
  case 4:
    console.log("Thursday")
    break
  case 5:
    console.log("Friday")
    break
  case 6:
    console.log("Saturday")
    break
  case 7:
    console.log("Sunday")
    break
  default:
    console.log("Invalid");
}
Exercise 3.3 - Ternary practice 
let number = 2;
let result = number % 2 == 0 ? "Even" : "Odd";

Part 4 - Loops 
Exercise 4.1 - Counting loops 

for (let i = 1; i <= 20; i++) {
  if (i % 2 == 0) {
    console.log(i);
  }
}

Exercise 4.2 - While loop countdown 

for (let i = 10; i>-1; i--){
  if (i>0){
    console.log(i)
  }else{
    console.log("Liftoff!")
  }
}

Exercise 4.3 - for...of vs for...in 

let fruits = ["apple", "banana", "mango", "durian"]
let student = { name: "Louis", age: 16, major: "Computer Science" }

for (let fruit of fruits) {
  console.log(fruit)
}

for (let key in student) {
  console.log(student[key])
}
*/