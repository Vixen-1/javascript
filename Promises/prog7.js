/* Sequence with Delay

Write an async function countdown(n) that:

Logs numbers from n to 1

Waits 1 second between each log using your delay() function from Day 1

Example: countdown(3)
Output:
3
2
1
*/

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


async function countdown(n){
    for(let i=n; i>0; i--){
        await delay(1000);
        console.log(i)
    }
}
countdown(3);