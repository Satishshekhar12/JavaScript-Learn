//this in windoww when global access
// console.log(this); //window  
// console.log(this === window); //true
// console.log(this === global); //true
// console.log(this === globalThis); //true

function SetUserName(username) {
    this.username = username;    
    console.log(`called setUserName`); //called setUserName    
}

function createUser(Username,email,password){
    //what is this here -> 
    SetUserName.call(this,Username) //call method  //hold reference to this
    this.email = email
    this.password = password
}

const chai = new createUser("chai","chai@fb.com","1234")
console.log(chai); 