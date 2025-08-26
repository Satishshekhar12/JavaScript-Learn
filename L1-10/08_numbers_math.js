/*

const score = 400
console.log(score)   //400

const balance = new Number(200)
console.log(balance)   //[Number: 200 ]

console.log(balance.toString().length)  
//"200" has 3 characters: '2', '0', '0'
console.log(balance.toFixed(2))  //200.00

const otherNumberOne = 123.8966
const otherNumberTwo = 1123.8966
console.log(otherNumberOne.toPrecision(3)) //124
console.log(otherNumberOne.toPrecision(4)) //123.9
console.log(otherNumberTwo.toPrecision(3))  //1.12e+3

const hundreds =100000000
console.log(hundreds.toLocaleString()) //10,00,00,000
console.log(Number.MAX_VALUE)     //1.7976931348623157e+308

*/
//+++++++++++++++++MATHS++++++++++++++++++++

// console.log(Math.abs(-1))        //1
// console.log(Math.round(2.55))   //3
// console.log(Math.round(2.45))   //2
// console.log(Math.ceil(2.45))     //3
// console.log(Math.floor(2.45))     //2
// console.log(Math.min(1,2,3,5,6,2,2))  //1
// console.log(Math.max(1,2,3,5,6,2,2))  //6

console.log(Math.random() * 10 + 1); //>1
console.log(Math.floor(Math.random() * 10) + 1); //>1 also integer
const min = 10;
const max = 20;
//to get between 10-20
console.log(Math.floor(Math.random() * (max - min + 1)) + min); //10-20
//mark this
