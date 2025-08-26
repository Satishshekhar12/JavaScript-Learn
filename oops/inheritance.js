class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}

class Teacher extends User{  
    //extends keyword is used to create a class that is a child of another class
    // constructor is a special method for creating and initializing an object created with a class
    constructor(username, email, password){
        super(username)    
        //remember from call.js-> SetUserName.call(this,Username) //call method  //hold reference to this
        //super solve this problem
        //super is used to call the constructor of the parent class
        //super() must be called before using 'this' in the constructor
        this.email = email
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}

const chai = new Teacher("chai", "chai@teacher.com", "123")

chai.logMe()
const masalaChai = new User("masalaChai")

masalaChai.logMe()

console.log(chai instanceof User);   //true
console.log(chai instanceof Teacher); //true