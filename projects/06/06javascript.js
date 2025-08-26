const randomcolor = () => {
    const hex = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        let index = Math.floor(Math.random() * 16);
        color += hex[index];
    }
    return color;
};
randomcolor();

const startChangingColor = () =>{
    document.body.style.backgroundColor = randomcolor();
}

let intervalid;
document.querySelector("#start").addEventListener("click", () => {
    if(!intervalid) intervalid = setInterval(startChangingColor, 1);
    //why if because if we click start again it will create another interval
    //and we will have multiple intervals running at the same time  
    //so we need to check if intervalid is null or not
    //if it is null then we can create a new interval
    //if it is not null then we will not create a new interval
    //other stop wont work
    //so we need to check if intervalid is null or not
});

document.querySelector("#stop").addEventListener("click", () => {
    clearInterval(intervalid);
    intervalid=null; //clear 
});
