const mySym_ss= Symbol("key1")


const jsuser_ss={
    "full name":"hitesh",  //"hitesh" this value can be any this even another object
    age: 18,
    location:"ranchi",
    email: " sat59688ish@gmail.com",
    islogin : true,
    lastLoginDay : ["monday", "tuesday"],
    [mySym_ss]: "key1"     //correct syntax for interviews
}

/*
console.log(jsuser_ss.age)                 //18
console.log(jsuser_ss["age"])               //18
console.log(jsuser_ss["full name"]) //cant access by . due to <space>   //hitesh

console.log(typeof jsuser_ss.mySym_ss)  //typeof jsuser_ss.mySym_ss-> string (if mySym_ss: "key2")
console.log(typeof jsuser_ss[mySym_ss]);    //string                 
console.log(jsuser_ss[mySym_ss]);             //key

jsuser_ss.email="satish@changed.com"   
console.log(jsuser_ss.email)             //changed print

Object.freeze(jsuser_ss)  //now cant change
jsuser_ss.email="satish@again_changed.com"  //not reflect
console.log(jsuser_ss)*/

  
/*
{
    'full name': 'hitesh',
    age: 18,
    location: 'ranchi',
    email: 'satish@changed.com',
    islogin: true,
    lastLoginDaya: [ 'monday', 'tuesday' ],
    [Symbol(key1)]: 'key1'           //symbol key
  }
  
  */



  jsuser_ss.greeting =function  ( ) {
    console.log("hello satish")
    console.log("shekhar")
}
jsuser_ss.greeting_two =function  ( ) {
    console.log(`satish kumar, ${this.age}`)
    
}

console.log(jsuser_ss.greeting)    //[Function (anonymous)]
console.log(jsuser_ss.greeting())   //hello satish \n shekhar
console.log(jsuser_ss.greeting_two())   //satish kumar, 18













