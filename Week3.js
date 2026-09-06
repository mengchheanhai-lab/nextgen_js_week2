// Exercise 1.1: Function Declaration vs Expression

// Function Declaration
function greet1(name) {
return "Hello, " + name + "!"
}

// Function Expression
const greet2 = function(name) {
return "Hello, " + name + "!"
}

console.log(greet1("Meng"))
console.log(greet2("Meng"))

// Exercise 1.2: Arrow Functions

const square1 = n => n * n

console.log(square1(5))

// Exercise 1.3: Callback Functions

function processArray(arr, callback) {
for (let i = 0; i < arr.length; i++) {
console.log(callback(arr[i]))
}
}

let nums = [1, 2, 3, 4, 5]

processArray(nums, function(x) {
return x * 2
})

// Exercise 2.1: Declaring and Modifying Arrays

let fruits = ["Apple", "Banana", "Mango"]
console.log(fruits)

fruits.push("Orange")
console.log(fruits)

fruits.unshift("Grape")
console.log(fruits)

fruits.pop()
console.log(fruits)

fruits.shift()
console.log(fruits)

// Exercise 2.2: forEach

let numbers1 = [1, 2, 3, 4, 5]

numbers1.forEach(function(num) {
console.log(num * 2)
})

// Exercise 2.3: map

let numbers2 = [1, 2, 3, 4, 5]

let squaredNumbers = numbers2.map(function(num) {
return num * num
})

console.log(squaredNumbers)

// Exercise 2.4: filter

let numbers3 = [1, 2, 3, 4, 5]

let evenNumbers = numbers3.filter(function(num) {
return num % 2 === 0
})

console.log(evenNumbers)

// Exercise 3.1: Creating and Modifying an Object

let user = {
name: "Meng",
age: 20,
email: "meng@gmail.com"
}

user.country = "Cambodia"
user.age = 22
delete user.email

console.log(user)

// Exercise 3.2: Square Bracket Notation

// Dot notation does not work here because "favorite color" has a space in it.
user["favorite color"] = "blue"

console.log(user["favorite color"])

// Exercise 3.3: Checking for a Key & Looping

let hasEmail = "email" in user
console.log(hasEmail)

for (let key in user) {
console.log(key + ": " + user[key])
}

// Bonus Challenge

let students = [
{ name: "Sambath", grade: 85 },
{ name: "Reaksmey", grade: 72 },
{ name: "Dina", grade: 90 },
{ name: "Tom", grade: 65 },
{ name: "Jarry", grade: 80 }
]

let names = students.map(function(student) {
return student.name
})
console.log(names)

let topStudents = students.filter(function(student) {
return student.grade >= 80
})
console.log(topStudents)