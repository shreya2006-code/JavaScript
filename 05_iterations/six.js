// const coding = ["js", "py", "rb"];

// const values = coding.forEach( (item) => {
//     console.log(item);
//     return item;
// })
// console.log(values); // undefined, forEach does not return anything, it just iterates over the array and executes the provided function for each element.

const myNums = [1,2,3,4,5,6,7,8,9,10]

//const newNums=myNums.filter( (num) => num>4)
//console.log(newNums); // [5,6,7,8,9,10] , filter returns a new array with all elements that pass the test implemented by the provided function.

const newNums=[]

myNums.forEach( (num) => {
    if(num>4){
        newNums.push(num)
    }
})
console.log(newNums);