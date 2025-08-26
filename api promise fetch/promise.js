const PromiseOne = new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("async task is complete");
        resolve();
    }, 1000);
});
PromiseOne.then(() => {
    console.log("promise Consumed");
});

new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("async task 2");
        resolve();
    }, 1000);
}).then(() => {
    console.log("async 2 resolved");
});

//resolve is directly connected to then
const promiseThree = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve({ username: "chai", email: "chai@example.com" });
        //can pass anny type of data and passed in user as argument
    }, 1000);
});

promiseThree.then((user) => {
    console.log(user); //{ username: 'chai', email: 'chai@example.com' }
});

const promiseFour = new Promise((resolve, reject) => {
    setTimeout(() => {
        let error = true;
        if (!error) {
            resolve({ username: "satish", password: "123" });
        } else {
            reject("ERROR :something get wrong");
        }
    }, 1000);
});

// .then() -> for value
// .catch() -> for error

promiseFour
    .then((user) => {
        console.log(user);
        return user.username;
    })
    .then((myusername) => {
        console.log(myusername); //satish
        return myusername;
        //channing of than ,value return by uper walaa then
    })
    .catch((error) => {
        //if(!error ) than output will be ERROR :something get wrong
        console.log(error);
    })
    .finally(() => {
        //kind of default
        console.log(`resolve or rejeccted`);
    });

const promiseFive = new Promise((resolve, reject) => {
    setTimeout(() => {
        let error = true;
        if (!error) {
            resolve({ username: "javascript", password: "123" });
        } else {
            reject("Js withdrawn ");
        }
    }, 1000);
});

// Incorrect syntax: async consumePromiseFive () =>{}

// Correct syntax:
// const consumePromiseFive = async () => {};
//or
async function consumePromiseFive() {
    try {
        const myresponse = await promiseFive;
        console.log(myresponse);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive();

// getAllUsers = async () => {
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')
//         // console.log(response);
//         const data = await response.json()   //await because it takes time to fetch data
//         console.log(data);                  //convert to json formate  & print
//     } catch (error) {
//         console.log("E: ", error);
//     }
// }
// getAllUsers()

fetch("https://jsonplaceholder.typicode.com/users")
    .then((myresponse) => {
        return myresponse.json(); // Using your chosen variable name myresponse
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    });
