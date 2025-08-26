//array
//push(..) => push backward
//pop => remove last
//unshift(....) => push forward
//shift()  => remove forward
//includes(....)  => false/true -bool type
//indexOf(...)  => find index or -1 for not found
// myArr.join() convert to string arr ,string type

const myArr = [0, 1, 2, 3, 4, 5, "satish"];

console.log(myArr[1]);
console.log(myArr[6]);
myArr.push("7");
console.log(myArr);

myArr.pop();
console.log(myArr);

myArr.unshift(9); //unshift -> adds element to the beginning
console.log(myArr);

const newArr = myArr.join(); // Convert array to string
console.log(newArr);
console.log(typeof newArr);

//slice return a copy of section of array
/*
Difference Between slice() and splice() in JavaScript

Both slice() and splice() are used to work with arrays, but they function differently.

Feature	          slice()	                                splice()
Purpose	Extracts a portion of an array	               Adds/removes elements from an array
Modifies Original Array?	❌ No (returns a new array)	✅ Yes (changes the original array)
Returns	A new array with selected elements	          The removed elements as an array
Syntax	array.slice(start, end)	                    array.splice(start, deleteCount, item1, item2, ...)
const 
*/
let arr = [1, 2, 3, 4, 5];
let sliced = arr.slice(1, 4); // Extracts elements from index 1 to 3  //why not 4?? -> because the end index is exclusive

console.log(sliced); // [2, 3, 4]
console.log(arr); // [1, 2, 3, 4, 5] (original array remains unchanged)

let removed = arr.splice(1, 2); // Removes 2 elements starting from index 1
//   //end index is exclusive?  then why does it remove 2 elements?  //because splice removes elements based on the count provided, not the end index

console.log(removed); // [2, 3] (removed elements)
console.log(arr); // [1, 4, 5] (original array modified)
