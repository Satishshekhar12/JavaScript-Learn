//);

// func_name //reference
// func_name() //exicution

// function sayMyName (){
//     console.log("sex");
// }
// sayMyName()

function addNum(num1, num2) {
	console.log(num1 + num2); //5a
	return num1 + num2;
}
result = addNum(5, "a");
console.log(result);

function loginMSG(username) {
	//(username= "satish") //default value
	if (!username) {
		console.log("please enter a valid name");
		return;
	}
	return `${username} is log in \n`;
}
console.log(loginMSG("satish")); //satish is log in
console.log(loginMSG()); //please enter a valid name
//method 1
function addone(num) {
	return num + 1;
}
console.log(addone(5));
//method2
const addTwo = function (num) {
	//allowed
	return num + 2;
};
console.log(addTwo(5));

const addThree = (num) => {
	//   = () => {}
	return num + 3;
};

// const addThree = (num) => ( num+3)  //no return (it itself return ) used for single line code
//--object return
// const addThree = (num) => ( {username : "satish"})
console.log(addThree(5));

//rest operator or spread operator

const addFour = (val1, val2, ...args) => {
	console.log(args); // [ 3, 4, 5 ]
	// return args.reduce((acc,curr) => acc+curr,0)  //return 12
	// return args;   ///return [3,4,5]
	return val1; //return 1
};
console.log(addFour(1, 2, 3, 4, 5)); //15

//function pass object
const user = {
	name: "satish",
	age: 23,
	email: "sdfj@sdj",
};
const userInfo = (user) => {
	console.log(
		`username is ${user.name} and age is ${user.age} and email is ${user.email}`
	);
};
userInfo(user); //satish 23 sdfj@sdj
//userInfo({name : "satish", age : 23, email : "sdfj@sdj"}) //same as above

//name change of arguments
const myNewArray = [1, 2, 3, 4, 5];
function returnSecondvalue(getarray) {
	return getaarray[1];
}
console.log(returnSecondvalue(myNewArray)); //2
