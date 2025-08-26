function addOne(num) {
    return num + 1;
}
console.log(addOne(5)); // Outputs: 6

// Function to add two to a number
// This function takes a number and returns the number plus two
const addTwo = function (num) {
    return num + 2;
};
console.log(addTwo(5)); // Outputs: 7


// Arrow function to add three to a number
// This function takes a number and returns the number plus three
const addThree = (num) => {
    return num + 3;
};
console.log(addThree(5)); // Outputs: 8



// Function with default parameter
// This function takes a name parameter and defaults to "Guest" if not provided
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}
console.log(greet()); // Outputs: Hello, Guest!
console.log(greet("Alice")); // Outputs: Hello, Alice!


// IIFE (Immediately Invoked Function Expression)
// This function runs as soon as it is defined
(function () {
    console.log("DB connected");
})(); // Outputs: DB connected

// IIFE with parameters 
( (user) => {
    console.log(`Welcome ${user}`);
})("Alice"); // Outputs: Welcome Alice    

//semi colon is important here because it is a function expression
//why IIFE -to remove pollution of global scope
//what is pollution of global scope -=> 
// when we create a variable in global scope and it is not used anywhere in the code, 
// it is called pollution of global scope
//named iifee

(function namedIIFE() {
    console.log("This is a named IIFE");
})(); // Outputs: This is a named IIFE


//6. Object Method
// Functions can be defined as methods inside objects
const person = {
    name: "Alice",
    greet() {
        console.log(`Hello, my name is ${this.name}.`);
    }
};
person.greet(); // Outputs: Hello, my name is Alice.


//7. Function Constructor
// Functions can be created using the Function constructor
function Person(name, age) {
    this.name = name;
    this.age = age;
    this.greet = function () {
        console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
    };
}
const john = new Person("John", 30);
john.greet(); // Outputs: Hi, I'm John and I'm 30 years old.

//implicite function 
const addtwo = (a,b) => (a+b)  //return a+b, auto return
console.log(addtwo(2,3)); // Outputs: 5