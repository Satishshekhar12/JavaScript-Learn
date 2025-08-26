const clock = document.querySelector("#clock");

// //to make it as button
// clock.addEventListener('click',function(e){
//     let date = new Date();
//     clock.innerHTML= date.toLocaleDateString();
// });

//syntax-  setInterval(function(){},1200) 1200-time duration 

setInterval(function () {
    let date = new Date();
    clock.innerHTML = date.toLocaleString();
}, 1000);
