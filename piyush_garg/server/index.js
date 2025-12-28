const http = require("http");
const fs = require("fs");
const url = require("url");

const myServer = http.createServer((req, res) => {
    // console.log("new request received");
    // console.log(req);
    if (req.url === "/favicon.ico") return res.end();  // to avoid favicon request
    const log = `${Date.now()}: ${req.method}: ${req.url} : new req received\n`;   // req 
    const myUrl = url.parse(req.url, true);
    // console.log(myUrl);
    
    fs.appendFile("log.txt", log, (err,data) => {
        
        switch (myUrl.pathname) {
            case "/":
                if (req.method === "GET") res.end("Hello! Currently Home Page");
                break;

            case "/about":
                const username = myUrl.query.myname; 
                res.end(`Hello ${username}! Currently About Page`);
                break;

            case "/contact":
                res.end("Hello! Currently Contact Page");
                break;

            case "/search": // for youtube search
                const search = myUrl.query.search_query;
                res.end("Hello! You searched for: " + search);
                break;

            case "/signUp":
                if (req.method === "GET") res.end("This is sign up Form");
                else if (req.method === "POST") {
                    //DB query
                    res.end("Form Submitted Successfully");
                }
                break;

            default:
                res.end("error 404, page not found");
                break;
        }

    });
});

myServer.listen(8000, () => console.log("server started!"));


// Url {
//   protocol: null,
//   slashes: null,
//   auth: null,
//   host: null,
//   port: null,
//   hostname: null,
//   hash: null,
//   search: '?search_query=javascript+tic+tac+toe',
//   query: [Object: null prototype] { search_query: 'javascript tic tac toe' },
//   pathname: '/search',
//   path: '/search?search_query=javascript+tic+tac+toe',
//   href: '/search?search_query=javascript+tic+tac+toe'
// }