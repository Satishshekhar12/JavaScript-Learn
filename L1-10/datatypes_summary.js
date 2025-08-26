//for interview
//# primitive => 7 categories
// string , Number , Boolean , undefined , Symbol , null , Bigint

const outsideTemp = null;
console.log(typeof outsideTemp); //object

const id = Symbol("123");
const anotherId = Symbol("123");
console.log(typeof id); //symbol
console.log(id == anotherId); //false

const bigNumber = 45345345345345345345n;

// # reference type
//array , Objects , Functions
//datatype of function  => object function
//datatype of array  => object

const heros = ["shaktiman", "don ", " krrish"]; //typeof array => object
console.log(typeof heros);

let myObj = {
	//typeof object => object
	name: "satish",
	age: 22,
};

//function can also be treated as variable
const myFunctionn = function () {
	console.log("function variable created");
};
myFunctionn(); //print functioon variable created
console.log(typeof heros);

///+++++++++++++++++++++++++++++
///+++++++++++++++++++++++++++++
///+++++++++++++++++++++++++++++

// stack (Primitive ) ,Heap (Non primitive)

let myYoutubeName = "belcofalcon";
let anothername = myYoutubeName; //give copy
anothername = "satish_shekhar";
//changed in another name not in myYoutubeName

let userOne = {
	//stored in heap(userone acces point in stack but main code in heap)
	email: "username@gmail.com",
	upi: "sat5968ish@oksbi",
};

let userTwo = userOne; //refrenced passed

userTwo.email = "sat5968ish@gmail.com";
//changed in main as you learn in c++
console.log(userOne.email); //sat59....
console.log(userTwo.email); //sat59...
