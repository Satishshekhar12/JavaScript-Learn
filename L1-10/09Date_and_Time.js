//Dates

let mydate = new Date();
console.log(mydate.toDateString()); // Tue Feb 25 2025
console.log(mydate.toISOString()); // 2025-02-25T15:39:01.759Z
console.log(mydate.toJSON()); // 2025-02-25T15:39:01.759Z
console.log(mydate.toLocaleDateString()); // 25/2/2025
console.log(mydate.toLocaleString()); // 25/2/2025, 9:09:01 pm
console.log(mydate.toLocaleTimeString()); // 9:09:01 pm
console.log(mydate.toString());
//Tue Feb 25 2025 21:09:01 GMT+0530 (India Standard Time
console.log(mydate.toTimeString()); //  21:09:01 GMT+0530 (India Standard Time)
console.log(mydate.toUTCString()); //  Tue, 25 Feb 2025 15:39:01 GMT

let myCreatedDate = new Date(2023, 0, 23);
console.log(myCreatedDate.toDateString()); //Mon Jan 23 2023

let myCreatedDate2 = new Date(2023, 0, 23, 5, 3);
console.log(myCreatedDate2.toLocaleString()); //23/1/2023, 5:03:00 am

// let myCreatedDate3 = new Date("2023-01-14") //START WITH 01 MONTH
// let myCreatedDate3 = new Date("01-14-2023") //INDIAN WAY

let myTimeStamp = Date.now();
console.log(myTimeStamp); //1740498535445
console.log(myCreatedDate.getTime()); //1674412200000
console.log(Math.floor(Date.now() / 1000)); //1740498535

console.log("\nhehhe\n");

let newDate = new Date();
console.log(newDate);
console.log(newDate.getMonth() + 1); //2 Feb
console.log(newDate.getDay()); //2 means Tuesday

//`${newDate.getDay() and the time i ${}...}

newDate.toLocaleString("default", {
	weekday: "long", //how to use this?? ?  //it will return the full name of the day
});
