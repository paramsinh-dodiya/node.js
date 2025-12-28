// this file contain  index.js 
// in this file content is before of the changes

const http = require("http");
const fs = require("fs");

const myServer = http.createServer((req, res) => {
    // console.log("new request received");
    // console.log(req);
    if (req.url === "/favicon.ico") return res.end();  // to avoid favicon request
    const log = `${Date.now()}: ${req.url} : new req received\n`;   // req 
    fs.appendFile("log.txt", log, (err,data) => {
        
        switch (req.url) {
            case "/":
                res.end("Hello! Currently Home Page");
                break;

            case "/about":
                res.end("Hello! Currently About Page");
                break;

            case "/contact":
                res.end("Hello! Currently Contact Page");
                break;

            default:
                res.end("error 404, page not found");
                break;
        }

    });
});

myServer.listen(8000, () => console.log("server started!"));
