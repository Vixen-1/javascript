/* You have an array of promise-returning functions:
const tasks = [
  () => Promise.resolve("Task 1 done"),
  () => Promise.resolve("Task 2 done"),
  () => Promise.resolve("Task 3 done"),
];
Write a function runSequentially(tasks) that runs them one after another, logging each result in order.
expected:
Task 1 done
Task 2 done
Task 3 done
*/

const tasks = [
  () => Promise.resolve("Task 1 done"),
  () => Promise.resolve("Task 2 done"),
  () => Promise.resolve("Task 3 done"),
];
async function runSequentially(tasks) {
  for (let task of tasks) {
   await task().then((d) => console.log(d));
  }
}
runSequentially(tasks);