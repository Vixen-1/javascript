// Asked in Adobe
// return first unique element from an array [1, 3, 7, 1, 5, 7, 3]

function firstUniqueElement(arr){
    let freq = {};
    for(let a of arr){
        freq[a] = (freq[a] || 0) + 1;
    }
    for(let f in freq){
        if(freq[f] === 1)
            return f;
    }
    return null;
}
console.log(firstUniqueElement([1, 3, 7, 1, 5, 7, 3]))