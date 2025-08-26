const person = {
    name: "Alice",
    age: 25,
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    },
    haveBirthday() {
        this.age += 1;
        console.log(`Happy Birthday! I am now ${this.age} years old.`);
    }
};

// Example usage
person.greet(); // Outputs: Hello, my name is Alice and I am 25 years old.
person.haveBirthday(); // Outputs: Happy Birthday! I am now 26 years old.
person.greet(); // Outputs: Hello, my name is Alice and I am 26 years old.