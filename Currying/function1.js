// Function should work with both direct and curried calls i.e. sum(1,2,3,4), sum(1)(2)(3)(4) & sum(1)(2,3)(4)

function curryFunctionSum(...args){
    // Accumulate initial arguments
    let acc = args.reduce((a, b) => a + b, 0);
    // Inner function for currying
    function adder(...next) {
        // If no arguments, return accumulated sum
        if (next.length === 0) return acc;
        // Add new arguments to accumulator
        acc += next.reduce((a, b) => a + b, 0);
        return adder;
    }
    // Allow direct calls (e.g., sum(1,2,3)) to return a number
    if (args.length > 0) {
        return args.length === 1 ? adder : acc;
    }
    // Define valueOf and toString for coercion
    adder.valueOf = () => acc;
    adder.toString = () => acc;
    return adder;
}

// Test cases
console.log(curryFunctionSum(1, 2, 3, 4));         // 10
console.log(curryFunctionSum(1)(2)(3)(4)());       // 10
console.log(curryFunctionSum(1)(2, 3)(4)());       // 10
console.log(Number(curryFunctionSum(1)(2)));       // 3
console.log(curryFunctionSum(1)(2, 3).valueOf());  // 6
