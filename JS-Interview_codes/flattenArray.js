// Webile App Interview

/* Input: [1, [2, [3, [4]], 5]]
Output: [1, 2, 3, 4, 5]
*/

function flatten(a) {
  let result = [];
    for (let i of a) {
      Array.isArray(i) ? result.push(...flatten(i)):result.push(i);
    }
  return result;
}

console.log(flatten([1, [2, [3, [4]], 5]]))