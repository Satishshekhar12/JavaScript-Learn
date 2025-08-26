let randomNumber = Math.floor(Math.random() * 100 + 1);

const submit = document.querySelector("#subt");
const userInput = document.querySelector(".guessField");
const guessSlot = document.querySelector(".guesses");
const remaining = document.querySelector(".lastresult");
const LowOrHi = document.querySelector(".LowOrHi");
const startOver = document.querySelector(".resultParas");

const p = document.createElement("p"); //used in end game

let prevGuess = [];
let numGuess = 1; //check number of guesses

let playGame = true;

if (playGame) {
	submit.addEventListener("click", function (it) {
		it.preventDefault();
		const guess = parseInt(userInput.value);
		console.log(guess);
		validateGuess(guess);
	});
}

function validateGuess(guess) {
	// check between 1 -100
	if (isNaN(guess) || guess < 1 || guess > 100)
		alert("please enter the valid number");
	else {
		prevGuess.push(guess);
		if (numGuess === 11) {
			//check if no attempt remaning
			diplayGuess(guess);
			diplayMessage(`Game Over \n Random number was ${randomNumber}`);
			endGame();
		} else {
			diplayGuess(guess);
			checkguess(guess);
		}
	}
}

checkguess = (guess) => {
	// check its equal to random number ,lower or higher
	if (guess === randomNumber) {
		diplayMessage("you guessed right");
		endGame();
	} else if (guess < randomNumber) {
		diplayMessage(`number  is too Low`);
	} else {
		diplayMessage(`number is too HIGH`);
	}
};

diplayGuess = (guess) => {
	//click the value ,list guessed ,ramining guess
	//clean input
	userInput.value = "";
	guessSlot.innerHTML += `${guess} `;
	numGuess++;
	remaining.innerHTML = `${11 - numGuess}`;
};

diplayMessage = (message) => {
	//print message
	LowOrHi.innerHTML = `<h2>${message}</h2>`;
};

newGame = () => {
	//
	const newGamebutton = document.querySelector("#newGame");

	newGamebutton.addEventListener("click", function (it) {
		randomNumber = Math.floor(Math.random() * 100 + 1);
		prevGuess = [];
		numGuess = 1;
		guessSlot.innerHTML = "";
		remaining.innerHTML = `${11 - numGuess}`;
		userInput.removeAttribute("disabled");
		startOver.removeChild(p);
		playGame = true;
	});
};

endGame = () => {
	//
	userInput.value = "";
	userInput.setAttribute("disabled", ""); //key value pair
	//so that user cant  input
	p.classList.add("button");
	p.innerHTML = `<h2 id="newGame"> Start new Game </h2>`;
	startOver.appendChild(p);
	playGame = false;
	newGame();
};
