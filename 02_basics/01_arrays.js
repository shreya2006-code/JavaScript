// array

const myArr = [0, 1, 2, 3, 4, 5]
const myHeors = ["shaktiman", "naagraj"]

const myArr2 = new Array(1, 2, 3, 4)

//console.log(myArr[0]);
myArr.push(7)
myArr.pop()
//myArr.unshift(9)-- 9 added at the beginning
//myArr.shift()
//myArr.includes(7) - true/false
//myArr.indexOf(4)
//console.log(myArr);
//
//const newArr=myArr.join()
//console.log(newArr);

//slice,splice

//console.log("A",myArr);
const myn1=myArr.slice(1,3)
//console.log(myn1);
//console.log("B",myArr);
const myn2=myArr.splice(1,3) //splice- extracts from original array, also deletes from array selected portion
//console.log(myn2);
//console.log("C",myArr);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array.flat(Infinity)

console.log(real_another_array);





