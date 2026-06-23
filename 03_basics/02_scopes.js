// let a=10 // has scope
// const b=20 //has scope
// var c=30 //doesnt hv scope
// // {}->scope

// // block scope
// //global scope
// console.log(a);
// console.log(b);
// console.log(c); 


function one(){
    const username="shreya"

    function two(){
        const website="youtube.com"
        console.log(username);
    } 
    //console.log(website); //error
    two();
} //bade chote se icecream ni le sakte , chote bade se le sakte hai
//one()

if(true){
    const username="shreya"
    if(username==="shreya"){
        const website="youtube.com"
        //console.log(username+" "+website);
    }
    //console.log(website);//error

}
//console.log(username); //error

//++++++++++++interesting example+++++++++++++++
console.log(addone(5)); //6
function addone(num){
    return num+1
}
addTwo(5) //7 ======HOISTING
const addTwo=function(num){
    return num+2
} 
