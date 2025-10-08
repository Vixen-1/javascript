// WACF to add n number of values

function curryingAdd(n){
    return function(m){
        return m? curryingAdd(n + m) : n;
    }
}

console.log(curryingAdd(1)(2)(3)())