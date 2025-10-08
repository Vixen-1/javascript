// Given a string, find the longest word.

function longestWord(arr){
    let longest = "";
    arr = arr.split(" ");
    for(a of arr){
        if (a.length > longest.length)
            longest = a;
    }
    return longest;
}

console.log(longestWord("Frontend developer at Airtel"));
