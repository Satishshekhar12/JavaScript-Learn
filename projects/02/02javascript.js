const form = document.querySelector("form");

// const height = document.querySelector('#height').value
//this will give empty height ,,.value give vlue in box

form.addEventListener("submit", function (it) {
    it.preventDefault(); //prevent default action

    const height = parseInt(document.querySelector("#height").value);
    const weight = parseInt(document.querySelector("#weight").value);
    const results = document.querySelector("#result");
    const message = document.querySelector("#message");

    if (height === "" || height < 0 || isNaN(height)) {
        results.innerHTMLL = "enter valid height";
    } else if (weight === "" || weight < 0 || isNaN(weight)) {
        results.innerHTML = "enter valid weight";
    } else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);
        if (bmi < 18.6) {
            results.innerHTML = `<span>${bmi} </span>`;
            message.innerHTML = `<h2>under weight</h2>`
        }
        else if (bmi >  24.9) {
            results.innerHTML = `<span>${bmi} </span>`;
            message.innerHTML = `<h2>over weight</h2>`
        }
        else { 
            results.innerHTML = `<span>${bmi} </span>`; 
            message.innerHTML = `<h2>normal weight</h2>`
        }
    }
});
