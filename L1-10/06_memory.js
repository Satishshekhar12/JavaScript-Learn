// stack (Primitive ) ,Heap (Non primitive)

let myYoutubeName ="belcofalcon"
let anothername=myYoutubeName  //give copy 
anothername="satish_shekhar"  
//changed in another name not in myYoutubeName

let userOne={   
    //stored in heap(userone acces point in stack but main code in heap)
    email:"username@gmail.com",
    upi:"sat5968ish@oksbi"
}

let userTwo=userOne //refrenced passed

userTwo.email="sat5968ish@gmail.com"  
//changed in main as you learn in c++  
console.log(userOne.email)  //sat59....
console.log(userTwo.email) //sat59...




