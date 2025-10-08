/* Q8 — Timeout Wrapper
Write a helper withTimeout(promise, ms) that rejects with "Timeout" if the given promise doesn’t settle within ms milliseconds.
withTimeout(fetchData(), 2000)
  .then(console.log)
  .catch(console.error);

*/

function withTimeout(fn, ms){
    const timeoutId = new Promise((_, reject)=> 
    setTimeout(()=> reject("Timeout exceeded"), ms));
    return Promise.race([fn, timeoutId]);
}

function fetchData(){
    return new Promise(resolve=> setTimeout(()=> resolve("done"), 4000))
}
withTimeout(fetchData(), 2000)
  .then(console.log)
  .catch(console.error);
