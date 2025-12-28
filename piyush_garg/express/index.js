// const http = require("http");
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    return res.send("Hello! from the Home Page");
});

app.get("/about", (req, res) => {
    return res.send("Hello! from the About Page" + " hey " + req.query.name + "! you are " + req.query.age);
    // return res.send(`hello! ${req.query.name}, you are ${req.query.age}`);
});

// using the app in express there is remove of myHandler function 
// and code get simpler

app.listen(8000, () => console.log("server started!"));

// const myServer = http.createServer(app);
// myServer.listen(8000, () => console.log("server started!"));
