// Exercise 1.1: Function Declaration vs Expression

function greet (name){
    return "Hello "+name
}

console.log(greet("Meng"))

//Exercise 1.2: Arrow Functions
const square = n => n*n

//Exercise 1.3: Callback Functions
function processArray(arr, callback) {
  let newArr = []
  for (let i = 0; i < arr.length; i++) {
    newArr.push(callback(arr[i]));
  }
  return newArr
}

let nums = [1, 2, 3, 4, 5]
let result = processArray(nums, function(x) {
  return x * 2
})

console.log(result)

//tver ot torn hz b