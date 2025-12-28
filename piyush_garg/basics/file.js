const { log } = require("console");
const fs = require("fs");

const os = require('os')
console.log(os.cpus().length);


// ====sync...      // its return something   ...Blocking request
// fs.writeFileSync("./text.txt", "Hello World");


//====async...      // its expect callback  ...Non-blocking request
// fs.writeFile("./text.txt", "Hello World Async", (err) => {
//     // if (err) throw err;
//     // console.log("Async write complete");
// });


// fs.writeFileSync("./textContent.txt", "My Content is Upon Web Development")


// its return something so u can store on variable 
// const res = fs.readFileSync("./textContent.txt", "utf-8");
// console.log(res); 


//its expect callback
// fs.readFile("./textContent.txt", "utf-8", (err, result) => {    
//     if (err) {
//         console.log('Error :', err);
//     } else {
//         console.log(result);
//     }
// })


// fs.appendFileSync("./text.txt", `\nhey dude! ${Date.now()}`)     //append text 
// fs.cpSync("./text.txt", "./textCopy.txt")                        // copy file 
// fs.unlinkSync("./textCopy.txt")                                  // delete file
// console.log(fs.statSync("./text.txt"));                          // file info
// fs.mkdirSync("my-folder");                                       // create new folder


// ============ Blocking Requests ===============

// console.log("1");
// const result = fs.readFileSync("./textContent.txt", "utf-8");
// console.log(result);
// console.log("2");

// ============= Non - Blocking Request ===============

// console.log("one");
// fs.readFile("./textContent.txt", "utf-8", (err, res) => {
    // console.log(res);
// })
// console.log("two");
// console.log("three");

// default Thread pool size = 4

