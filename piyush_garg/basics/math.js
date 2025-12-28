// Method 1 ===
// function add(a, b) {
//     return a + b;
// }

// function sub(a, b) {
//     return a - b;
// }

// module.exports =  { add, sub };


// module.exports = {   //also like this
    // addFn:  add,
    // subFn:  sub,
// }

// Method 2 ===
// also use direct export to the value using arrow Fn
exports.add = (a, b) => a + b;
exports.sub = (a, b) => a - b;