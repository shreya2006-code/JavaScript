//singleton

//object literals
const mySym=Symbol("key1")

const Jsuser={
    name: "Shreya",
    age: 20,
    "full name": "Shreya Ghosh",
    [mySym]: "mykey1",
    location: "Udaipur",
    email: "shreya@gmail.com",
    isLoggedIN: false,
    lastLoginDaysL: ["Monday","Tuesday"]
}
console.log(Jsuser["email"]);
Jsuser.email="riya@gmail.com"

//Object.freeze(Jsuser)

Jsuser.greeting=function(){
    console.log(`Hello JS User, ${this.name}`);
    
}
console.log(Jsuser.greeting());
