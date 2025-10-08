// WAP that resolves with 'success' after 2 seconds then log it using .then(). Handle rejection if random number > 0.5

const myPromise = new Promise((resolve, reject) => {
    setTimeout(()=>{
        Math.random() <= 0.5 ? resolve('resolved: random number not greater than 0.5') : reject('rejected: random number is greater than 0.5');
    }, 2000)
});

myPromise.then(result => console.log(result)).catch(error => console.log(error));