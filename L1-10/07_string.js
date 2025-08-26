const name = "satish ";
const repoCount = 50;

// console.log(name + repoCount + " Value")  //old method

//modern way ,string interpolation
console.log(`Hello my name is ${name} and  my repocount is ${repoCount}`);
// ${name} also apply method in it like ${name.toupper...}

const gameName = new String("Sattu");
// const gameName = 'AALU';
console.log(gameName[0]);
console.log(gameName.__proto__); //print->{} -> object
console.log(gameName.length); //5
console.log(gameName.toUpperCase()); //SATTU -> doesn't change original one
console.log(gameName.charAt(2)); //char at position 2
console.log(gameName.indexOf("S")); //index 0
console.log(gameName.indexOf("t"));
//since t is two time dont return its idex Why??

const newString = gameName.substring(0, 4);
//no negative accepted start with zero
console.log(newString); //Satt

const anotherString = gameName.slice(-3, 4); //tt why? because slice accepts negative indexing ,working? -3 => t, -2 => u, -1 => 4?th position is excluded
//accept negative
console.log(anotherString);

const newStringOne = "    satishh    ";
console.log(newStringOne); //    satishh
console.log(newStringOne.trim());
//remove unwanted space from both side from satish

const url = "https://satish.com/sf20sf/sdfdf";
console.log(url.replace("20s", "-")); //https://satish.com/sf-f/sdfdf
console.log(url.includes("satish")); //true
console.log(url.split("20")); //[ 'https://satish.com/sf', 'sf/sdfdf' ]
