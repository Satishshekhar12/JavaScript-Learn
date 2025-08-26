//falsy value
// 0, "", undefined, null, NaN, false,BigInt(0)

// --truthy value
// "0", " ", [], {}, true, BigInt(1), function(){}

//check empty array
// const arr = []
// console.log(arr.length === 0); //true
// console.log(arr.length); //0

// check empty object
const obj = {};
console.log(Object.keys(obj).length === 0); //true
console.log(Object.keys(obj).length); //0

console.log(Object.entries(obj).length === 0); //true
console.log(Object.entries(obj).length); //0

console.log(Object.values(obj).length === 0); //true
console.log(Object.values(obj).length); //0

console.log(Object.entries(obj)); //[]
console.log(Object.keys(obj)); //[]

//nullish coalescing operator(??) : null or undefined
//explain -> returns the right-hand operand when the left-hand operand is null or undefined
let val1;
val1 = 5 ?? 10; //5
val1 = null ?? 10; //10
val1 = undefined ?? 10; //10
val1 = null ?? undefined; //undefined
val1 = null ?? 0 ?? 10; //0

//optional chaining operator (?.) : check if exits
let val2;
val2 = 5?.toString(); //5
val2 = null?.toString(); //null
val2 = undefined?.toString(); //undefined

//for of loop /++++++++++++++++++++++++++++++/
const arr1 = [1, 2, 3, 4, 5];
for (const val of arr1) {
	console.log(val); //1 2 3 4 5
}
//example [{},{},{}]
const obj1 = [
	{ id: 1, name: "satish" },
	{ id: 2, name: "sattu" },
	{ id: 3, name: "shekhar" },
];
for (const val of obj1) {
	console.log(val); //{ id: 1, name: 'satish' } { id: 2, name: 'sattu' } { id: 3, name: 'shekhar' }
	console.log(val.id); //1 2 3
	console.log(val.name); //satish sattu shekhar
}

const greeting = "hello";
for (const val of greeting) {
	console.log(val); //h e l l o
}

//map method
const m = new Map(); //key-value pair
m.set("name", "satish");
m.set("age", 23);
m.set("isLoggedIn", false);
m.set("friends", ["sattu", "shekhar"]);
console.log(m); //Map(4) { 'name' => 'satish', 'age' => 23, 'isLoggedIn' => false, 'friends' => [ 'sattu', 'shekhar' ] }

console.log(m.get("name")); //satish
console.log(m.get("friends")); //['sattu', 'shekhar']

for (const [key, value] of m) {
	console.log(key, ":-", value); //name :- satish age :- 23 isLoggedIn :- false friends :- [ 'sattu', 'shekhar' ]
}

//## for of Object  /++++++++++++ +++++++++++++++++++++++ ++++++++++++++/
const obj2 = {
	name: "satish",
	age: 23,
	isLoggedIn: false,
	friends: ["sattu", "shekhar"],
};

// //this if wrong
// for (const [key, value] of obj2) {
//     console.log(key, ":-", value); //error
//     //TypeError: obj2 is not iterable
// }

// Object.entries(obj2) // convert object to array-> output: [ [ 'name', 'satish' ], [ 'age', 23 ], [ 'isLoggedIn', false ], [ 'friends', [Array] ] ]

for (const [key, value] of Object.entries(obj2)) {
	//Object.entries(obj2) convert object to array
	console.log(key, ":-", value); //name :- satish age :- 23 isLoggedIn :- false friends :- [ 'sattu', 'shekhar' ]
}

//for in loop
for (const keyyy in obj2) {
	console.log(`${keyyy} shortcut is for  ${obj2[keyyy]}`);
	//name is for satish age is for 23 isLoggedIn is for false friends is for sattu,shekhar
}

const programming = ["c++", "java", "python", "javascript"];
for (const index in programming) {
	console.log(index); //0 1 2 3
	console.log(programming[index]); //c++ java python javascript
}

//not allowed like this
for (const index of programming) {
	console.log(index); //c++ java python javascript   allowed in for of loop
	// console.log(programming[index]); //error
	console.log(programming[index]); //undefined   //allowed using for in
}
