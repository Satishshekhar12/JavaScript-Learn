const satish = new Object(); //singleton object
const shekhar = {}; //non singleton object

console.log(satish); //{}
console.log(shekhar); //{}

shekhar.id = "123abc";
shekhar.name = "sattu";
shekhar.isLoggedIn = false;

console.log(shekhar); //{ id: '123abc', name: 'sattu', isLoggedIn: false }

//-- nesting of object
const regularUser = {
	email: "aasjfs@nj",
	fullname: {
		userFullName: {
			firstName: "satish ",
			lastName: "kumar",
		},
	},
};

console.log(regularUser.fullname.userFullName);
console.log(regularUser.fullname?.userFullName); //?  help in in check if exits ,used in api call
//-output -     { firstName: 'satish ', lastName: 'kumar' }
//              { firstName: 'satish ', lastName: 'kumar' }

//--merging of object
const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "a", 4: "b" };
// const obj5 =obj1 + obj2     // then output is -
// console.log(obj5)                           // [object Object][object Object]

const obj9 = { obj1, obj2 };
console.log(obj9); //{ obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'a', '4': 'b' } }

/*
const obj3 = Object.assign(obj1,obj2)     //store in obj1
  //or- const obj3 = Object.assign({},obj1,obj2)     more prefered way bcz store in new {}
console.log(obj3)             //{ '1': 'a', '2': 'b', '3': 'a', '4': 'b' }
*/
const obj3 = { ...obj1, ...obj2 }; //best way (spread operator)

//fetching from database
const user = [
	{
		id: 1,
		email: "sdffljks",
	},
	{
		id: 2,
		email: "dddddddddsdffljks",
	},
	{
		id: 2,
		email: "dddddddddsdffljks",
	},
];
console.log(user[1].id); //2

console.log(shekhar); //{ id: '123abc', name: 'sattu', isLoggedIn: false }
console.log(Object.keys(shekhar)); //[ 'id', 'name', 'isLoggedIn' ]
console.log(Object.values(shekhar)); //[ '123abc', 'sattu', false ]
console.log(Object.entries(shekhar)); //[ [ 'id', '123abc' ], [ 'name', 'sattu' ], [ 'isLoggedIn', false ] ]
//that is array inside array

console.log(shekhar?.isLoggedIn); //false    why bcz isLoggedIn: false
console.log(shekhar.hasOwnProperty("isLoggedIn")); //true  why it check is property exits or not
