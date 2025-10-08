/* when a function with multiple arguements transform into a sequence of functions each taking single arguements */

// 1

function add(a){
    return function(b){
        return a+b;
    }
}

console.log(add(1)(2)) // output 3

// 2:

const multiply = a => b => a * b;
console.log(multiply(2)(4)); // output 8

// 3:

// console.log(add(1)(2)(3)) // outout: type error
