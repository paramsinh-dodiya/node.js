const express = require("express");
const path = require("path");
const { connectToMongoDB } = require("./connection");
const {restrictToLoggedInUsers, checkAuth} = require("./middlewares/auth")
const URL = require("./models/url");
const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");
const cookieParser = require("cookie-parser");



const app = express();
const PORT = 8001;

connectToMongoDB("mongodb://localhost:27017/short-url")
    .then(() => console.log("connected to mongoDB"))
    .catch((error) => console.error("Error connecting to mongoDB:", error));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"))

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());


// app.get("/test", async (req, res) => {
//     const allUrls = await URL.find({});
//     return res.render("home", {
//         urls: allUrls
//     });
    // end(`<html><header></header><body><ol>    ${allUrls.map((url) => `<li>${url.shortId} - ${url.redirectURL} - ${url.visitHistory.length} clicks</li>`).join("")}</ol></body></html>`)
// });
app.use("/", checkAuth, staticRoute);
app.use("/url", restrictToLoggedInUsers,urlRoute);
app.use("/user", userRoute);

app.get("/url/:shortId", async(req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId: shortId
    },
    {
        $push: {
            visitHistory: { timestamp: Date.now() }
        }
    }   
    );
    res.redirect(entry.redirectURL);
});

app.listen(PORT, () => console.log(`server started at PORT: ${PORT}`))