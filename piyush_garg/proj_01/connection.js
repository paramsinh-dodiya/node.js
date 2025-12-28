const mongoose = require('mongoose');

// Database connection
async function connectMongoDb(url) {
    return mongoose.connect(url)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log("MongoDB connection error:", err));
}

module.exports = {
    connectMongoDb,

};

