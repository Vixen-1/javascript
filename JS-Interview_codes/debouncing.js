function debouncing(fn, delay){
    let timeoutId;
    return function(...args){
        clearTimeout(timeoutId);
        timeoutId = setTimeout(()=> fn.apply(this, args), delay)
    }
}

const func = debouncing(()=> console.log('I m debounced'), 5000);

func();
func();





