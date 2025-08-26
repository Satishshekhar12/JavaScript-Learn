//destrucutring of object

const course ={ 
    coursename : "js by satish",
    price: "100",
    courseInstructor : "satish"
}

// course.courseInstructor 

// const {courseInstructor} = course 
// console.log(courseInstructor);      //satish
                                           //dont need to write full course.courseins.....
                                           //rename or destructure to inst short name 
const {courseInstructor : inst} = course   //destructuring of object
console.log(inst);  //satish
/*
react example
const navbar =(props.company) =>{
    
    } or used mostly in reach below given
const navbar =({company}) =>{
    
    }

navbar (company ="satish")

*/





