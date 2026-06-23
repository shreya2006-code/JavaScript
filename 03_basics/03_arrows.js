// // const user={
// //     username: "shreya",
// //     price: 1000,
// //     //this- current context
// //     welcomeMessage: function(){
// //         console.log(`Hello ${this.username} welcome to the course`);
// //         console.log(this);
// //     }

// // }
// // // user.welcomeMessage()
// // // user.username="hitesh"
// // // user.welcomeMessage()
// // console.log(this); //window object ----!
   
// function chai(){
//     let username="shreya"
//     console.log(this.username); //undefined
// }//this worrks in context of object and class but not in function
// chai()
// const chai = function(){
//     let username="shreya"
//     console.log(this.username); //undefined 
// }
// chai()
// const chai = () => {
//     let username="shreya"
//     console.log(this); //undefined 
// }   
// chai()

const addTwo=(num1,num2) =>{
    return num1+num2
}//explicit return

console.log(addTwo(4,5));

const addTwo2=(num1,num2) => num1+num2 //if only one line of code then no need to write return and {}   
//implicit return, no need to write return and {}   
console.log(addTwo2(4,5));


const addTwo3=(num1,num2) => ({username: "shreya"}) //returning object
console.log(addTwo3(4,5));

//const myArray=[1,2,3,4,5]
