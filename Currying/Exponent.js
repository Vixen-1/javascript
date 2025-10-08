// WACF to find n to the power m

function curryingPow(a){
    return function(b){
        return function(){
            return Math.pow(a, b);
        }
    }
}

console.log(curryingPow(2)(3)())