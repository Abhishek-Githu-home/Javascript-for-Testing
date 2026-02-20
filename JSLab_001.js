console.log("Learning javascript")

//these are comments
/* 
This is comment line
*/

//Variables - data type is not necessary since javascript engines handles it
/*
ES6 introduced (let, const) keywords as varaibles

const : constant - cannot be changed, cannot be reinitialize
let : Global level/block level {}, Reassign with, cannot be redeclare, can be reinitialize
var : Have the var in Global level/Functional instead of block, can be Redeclare,  can be reinitialize

*/


let a=4
console.log(typeof(a))

let b = 782.90
console.log(a)
console.log(typeof(b))

var c = "Abhishek"
console.log(typeof(c))

let Abhishek = true
console.log(typeof(require))

let d = a+b
console.log(d)

//let c = a+b //c has been declared with let keyword, we can redeclare with VAR keyword
console.log(c)

var c = a + b
console.log(c)

console.log(!Abhishek) // ! negation operator, this returns false

// reassigning is allowed with let
var u = "work"
var u = "don't work"
console.log(u)


//Loops and conditioning
const flag = true
if(!flag){ // If condition only look for true condition
    console.log("condition satisfied")
}
else{
    console.log("condition is not satisfied")
}

let i = 9

while(i<10){ // if the condition is true, the while executes in loop infinite times
    i ++ // i = i + 1
    console.log(i)
}

do{ // One round execution happens and then check for condition later
    i++
}while(i>20);
    console.log(i)

for(let k=0; k<=10; k++){  // Use for when we know how many times we need to run
    console.log(k)
}

//From 1 to 10 give me common multiple values of 2 and 5
let n = 0
for(let k=1;k<=10;k++){
    if(k%2 == 0)
        console.log(k)
}

for(let k=1;k<=10;k++){
    if(k%5 == 0 && k%2 == 0)
        console.log(k)
}

for(let k=1;k<=100;k++){
    if(k%2 == 0 && k%5 == 0){
        n++
        console.log(k)
        if(n == 4)
            break;
    }
}