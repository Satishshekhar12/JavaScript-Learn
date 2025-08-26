/* part 1

let score="22"

console.log(typeof score) //string

//convert string to number
//  parseInt(score)  //also works but not recommended
//  parseFloat(score) //also works but not recommended

let valueInNumber = Number(score)
// let valueInNumber = (+score)  // this also works to convert into a number

console.log(typeof valueInNumber); //number
console.log(valueInNumber); //22
//print number
//NAN if score is 22A or contains any string 
//0 if score is NULL 
//1 if score is true and 0 for false 


//"33" => 33
// "33adfa" => not a number 
//true => 1 
/// false => 0

let isLoggedIn = 0;
let booleanIsLoggedIn = Boolean(isLoggedIn);  //output-? false
console.log(booleanIsLoggedIn);  // false
// 0 => false
//other than zero false  //why ??  because all non-zero numbers are considered true
// "" => false  for empty string
// satish => true

let someNumber = 33;
let stringNumber = String(someNumber);
console.log(stringNumber);  

//convertion name i.e String Boolean first letter is captital

part 1 end */

let str1 = "satish";
let str2 = " shekhar";
let str3 = str1 + str2;
console.log(str3); //satish shekhar

console.log("1" + 3); //13  //typeof string
console.log(3 + "1"); //31  //typeof string
console.log("1" + 2 + 2); //122  //typeof string
console.log(2 + 2 + "1"); //41  //typeof string ?  //why ??  because 2 + 2 is 4 and then "1" is concatenated

console.log(true);
//dont do these in production given below 2 lines
console.log(+true); //converstion to number that is true => 1
console.log(+""); //converstion to number that is false => 0

//already learned prefix and postfix during dsa c++
//learn self from tc39.es   multipage->abstract-open....
