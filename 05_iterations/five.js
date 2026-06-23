// const coding = ["js", "py", "rb"];
// // coding.forEach ( function (item) {
// //     console.log(item);
// // } )

// // coding.forEach((item) => {
// //     console.log(item);
// // }

// function printMe(item){
//     console.log(item);
// }
// //coding.forEach(printMe())

// coding.forEach((item,index,arr)=>{
//     console.log(item,index,arr);
// }   )

const myCoding=[
    {
        languageName:"JavaScript",
        laguageFileName:"js"    
    },
    {
        languageName:"Python",
        laguageFileName:"py"    
    },
    {
        languageName:"Ruby",
        laguageFileName:"rb"
    },
]

myCoding.forEach( (item) => {
    console.log(item.languageName)
})