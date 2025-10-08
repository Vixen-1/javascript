/* Q9 — Race Between Promises

Write a small function raceExample() that:

Creates two promises:

One resolves after 2 seconds

One rejects after 1 second

Uses Promise.race() to handle whichever finishes first.

Expected Output: Rejected first

*/

function raceExample(){
    const p1 = new Promise(resolve=> setTimeout(()=> resolve('resolved first'), 2000));
    const p2 = new Promise((_, reject)=> setTimeout(()=> reject("rejected first"), 1000));
    return Promise.race([p1, p2]);
}

raceExample().then(d=> console.log(d)).catch(e=> console.error(e))