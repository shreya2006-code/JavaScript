// function sayMyName(){
//     console.log("S");
//     console.log("H");
//     console.log("R");
//     console.log("E");
//     console.log("Y");
//     console.log("A");
// }
// //sayMyName()

// function addTwoNumbers(num1, num2){ //parameters
//     //console.log(num1 + num2); //- direct print
//     return num1 + num2 //store in new variable and print
// }
// const result=addTwoNumbers(4, 5) //arguements
// //console.log(result);

// function loginUserMessage(username="Guest"){ //default parameter
//     if(username === undefined){
//         console.log("Please enter a username");
//         return 

//     }
//     return `${username} just logged in`
// } //default parameter
// const msg=loginUserMessage()
// console.log(msg);

function calculateCartPrice(...num){ //rest parameter/operator
    console.log(num);
    return num.reduce((acc, curr) => acc + curr)
}
//console.log(calculateCartPrice(200,300,400));

const user={
    username: "shreya",
    price: 1000
}
function handleObject(obj){
    console.log(`Username: ${obj.username}`);
    console.log(`Price: ${obj.price}`);
}
// handleObject(user)

handleObject({
    username: "shreya",
    price: 1000
}) //passing object directly    

const myNewArray=[100,200,300,4000]
function returnSecondValue(getArray){
    return getArray[1] //second value of array
}
console.log(returnSecondValue(myNewArray)); 500