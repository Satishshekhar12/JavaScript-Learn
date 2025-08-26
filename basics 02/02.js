const marvel_heros = ["Ironman", "thor", "spiderman"];
const dc_heros = ["Batman", "flash", "superman"];
/*
marvel_heros.push(dc_heros)
console.log(marvel_heros); //[ 'Ironman', 'thor', 'spiderman', [ 'Batman', 'flash', 'superman' ] ]
*/
const allheros = marvel_heros.concat(dc_heros);
console.log(allheros);
// [ 'Ironman', 'thor', 'spiderman', 'Batman', 'flash', 'superman' ]

const allNewHeros = [...marvel_heros, ...dc_heros]; ///spread all
console.log(allNewHeros);
// [ 'Ironman', 'thor', 'spiderman', 'Batman', 'flash', 'superman' ]

console.log("\n");

//depth of array
const anotherArray = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];
const temp = [...anotherArray];
console.log(temp);
///[ 1, 2, 3, [ 4, 5, 6 ], 7, [ 6, 7, [ 4, 5 ] ] ]
const real_another_array = anotherArray.flat(Infinity); //flat(depth i.e for here 3 )
console.log(real_another_array);
//         [
//           1, 2, 3, 4, 5,
//           6, 7, 6, 7, 4,
//           5
//          ]

//some functions
console.log(Array.isArray("Hitesh")); //false
console.log(Array.from("Hitesh")); //[ 'H', 'i', 't', 'e', 's', 'h' ]
console.log(Array.from({ name: "Hitesh" })); //[]

let score1 = 100;
let score2 = 200;
let score3 = 300;

// convert multiple to array
console.log(Array.of(score1, score2, score3)); ///[ 100, 200, 300 ]
