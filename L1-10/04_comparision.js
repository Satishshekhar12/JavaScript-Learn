// console.log(2>1) //true and other  some basic you already know

//however typescript dont allow these given below

// console.log("2" > 1)      //true
// console.log("02" > 3)    //false
// console.log(""<1)       //"" consider as 0 ,true

console.log(null > 0); //false  //why? because null is considered as 0
console.log(null == 0); //false
// //why? because null is not equal to 0  but null is considered as 0 then why false ? because == checks for value only
console.log(null >= 0); //true //unpridicted result

console.log(undefined == 0); //false  why? because undefined is not equal to 0
console.log(undefined > 0); //false  why? because undefined is not greater than 0
console.log(undefined < 0); //false  why? because undefined is not less than 0

//=== strict check also check data types
//"2" === 2 //false
