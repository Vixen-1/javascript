function throttling(fn, limit) {
    let isThrottle;
    return function(...args){
        if(!isThrottle){
            fn.apply(this, args);
            isThrottle= true;
            setTimeout(()=> isThrottle=false, limit);
        }
    }
}

const func = () => {
    console.log("executed");
}

throttling(func, 1000)