// Given an array, move all 0s to the end while maintaining the relative order of other elements.

function moveZeroesToEnd(arr){
    let result = [];
    for(let a of arr){
      if(a !== 0) result.push(a);
    }
    for(let a of arr){
        if(a === 0) result.push(a);
    }
    return result;
}

console.log(moveZeroesToEnd([0, 1, 0, 3, 12]));