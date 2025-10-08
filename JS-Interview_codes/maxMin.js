// Airtel Interview

const findMaxMin = (arr) => {
  let max = Number.MIN_SAFE_INTEGER;
  let min = Number.MAX_SAFE_INTEGER;
  for(let i=0; i< arr.length ; i++){
      // max = Math.max(arr[i], max);
      // min = Math.min(arr[i], min);
    if (max < arr[i])
        max = arr[i];
    if(min > arr[i])
        min = arr[i];
      
  }
  return [max, min];
  
}
const [first, second] = findMaxMin([3,10,11,9,5]);
console.log(first, second);