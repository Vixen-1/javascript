// AIrtel round 1 interview

//Remove Duplicates from Sorted Array
const removeDuplicates = (arr) => {
  // const newData = new Set(arr);
  // return [...newData];
  const result = [];
  for(let i of arr){
    const data = result.length > 0 ? result.some(d=> d===i) : false;
    if(!data) result.push(i);
  }
  return result;
 
}
console.log(removeDuplicates([1, 1, 2, 8, 6, 4, 8]));