// let myName = "hitesh     "
// let mychannel = "chai     "

// console.log(myName.trueLength);  //output: 5

let myHeros = ["thor", "spiderman"]; //array

let heroPower = {
	//object
	thor: "hammer",
	spiderman: "sling",

	getSpiderPower: function () {
		console.log(`Spidy power is ${this.spiderman}`);
	},
};

///i added in top level means it get power for all
Object.prototype.satish = () => {
	console.log(`satish is present in all object`);
};
heroPower.satish();
myHeros.satish();

// console.log(myHeros.satish()); //undefined
// //why -> because satish is not a method of array
// //but it is a method of object

//giving power to only array
Array.prototype.heysatish = () => {
	console.log(`satish is present in array`);
};

// heroPower.heysatish()      //wont work ,since power is given to only array
myHeros.heysatish();

//INHERITANCE

const User = {
	name: "chai",
	email: "chai@google.com",
};

const Teacher = {
	makeVideo: true,
};

const TeachingSupport = {
	isAvailable: false,
};

const TASupport = {
	makeAssignment: "JS assignment",
	fullTime: true,
	__proto__: TeachingSupport, //reference to parent
};

Teacher.__proto__ = User; //teacher access property of user , old approch

//modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher); //Teacher is parent

// The issue is that you are using an arrow function for the String prototype method,
//  which does not bind its own 'this',
//  so you should use a regular function expression to correctly refer to the string instance.
// ()=> {} is not bind to 'this'
let anotheruserName = "ChaiAurCode      ";
//giving powwer to String
String.prototype.MyTrueLenght = function () {
	console.log(`${this}`);
	console.log(`True length is : ${this.trim().length}`);
	//now 'this' refers to the string instance
};

anotheruserName.MyTrueLenght();
"satish".MyTrueLenght();
