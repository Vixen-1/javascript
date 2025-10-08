// chain 2 promises : 1st resolves with a number after 1 seconds, second squares it and logs it.

new Promise(resolve=>
    setTimeout(()=> resolve(5), 1000)
).then(num => new Promise(resolve => setTimeout(()=> resolve(num*num)), 2000)).then(d => console.log(d));