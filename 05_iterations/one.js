//for loop
for(let i=0; i<=10; i++){
    //console.log(i);
    if(i==5){
        //console.log("5 is best number");
    }
}


for(let i=1; i<=10; i++){
    //console.log(`Outer loop value : ${i}`);
    for(let j=1; j<=10; j++){
        //console.log(`Inner loop value : ${j} and outer loop value : ${i}`);
        //console.log(i+'*'+j+'='+i*j);
    }
}

let myArray=['a','b','c','d','e']
//console.log(myArray.length);
for(let i=0; i<myArray.length; i++){
    //console.log(myArray[i]);
}   

//BREAK AND CONTINUE
for(let i=0; i<=10; i++){
    if(i==5){
        break; //breaks the loop
    }   
    //console.log(i);    
}

for(let i=0; i<=10; i++){
    if(i==5){
        continue; //skips the current iteration
    }   
    //console.log(i);    
}



