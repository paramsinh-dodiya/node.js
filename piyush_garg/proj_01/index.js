const express = require('express');
const {connectMongoDb} = require("./connection")
const {logReqRes} = require("./middleware")
const userRouter = require('./routes/user')

// const users = require('./MOCK_DATA.json');
const app = express();
const PORT = 3000;

// conection 
connectMongoDb("mongodb://127.0.0.1:27017/proj_01db")
// Middleware - plug in

app.use(express.urlencoded({ extended: false })); // to parse form data
app.use(logReqRes("server.log"))

//Routes
app.use("/api/users", userRouter)


app.listen(PORT, () => console.log(`server started at port ${PORT}`));

