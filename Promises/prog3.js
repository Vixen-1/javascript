/* Write a function retry(fn, retries) that:

Runs an async function fn()

Retries up to retries times if it fails

Logs "Retrying..." each time before retrying

*/

function retry(fn, retries){
    return new Promise(resolve => {
        const attempt = () => {
            try{
                resolve(fn());
            }catch(e){
                if(retries === 0) reject(e);
                retries--;
                attempt();
            }
        }
        attempt();    
    })
}
let count = 0;
async function unstableFetch() {
  count++;
  if (count < 3) throw "Failed!";
  return "Success!";
}

retry(unstableFetch, 3).then(d=>console.log(d)).catch(e=> console.error(e));
// Output: Retrying... Retrying... Success!
