const email = "shreya@123"
if(email){
    console.log("email is truthy");
} else{
    console.log("email is falsy");
}

//falsy values
//false,0,-0,BigInt 0n, "",null,undefined,NaN
//truthy values
//true,1,-1,BigInt 1n,"hello",{},[],"0","false", " ",function(){}

// if(email.length==0){
//     console.log("Array is empty");
// }

const emptyObj={}
if(Object.keys(emptyObj).length==0){
    console.log("Object is empty");
}

//Nullish coalescing operator(??) - returns right side value if left side is null or undefined

let val1;
val1 = 5 ?? 10

console.log(val1); //5
val1 = null ?? 10

console.log(val1); //10

//Ternary operator
// condition ? true : false

const iceTeaPrice = 10
iceTeaPrice >=80 ? console.log("less than 80") : console.log("more than 80")