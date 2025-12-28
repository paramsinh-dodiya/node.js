// console.log('hey  there!, I am Piyush Garg');

// Method 1 : apply variable
const math = require('./math')


console.log("Math addition :",math.add(5, 10));   
console.log("Math substraction :",math.sub(10,5));


// Method 2 : also use destucturing 
// const {add, sub} = require('./math')

// console.log("math add: ", add(14, 15));
// console.log("math sub: ", sub(30, 15));


// for the other Export module we can write like this
// console.log("Math addition :",math.addFn(5, 10));   
// console.log("Math substraction :",math.subFn(10,5));
