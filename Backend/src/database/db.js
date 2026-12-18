// connect to database and how server is connected with database

const mangoose = require("mongoose");

function connectDB() {
    const mongoUrl = process.env.MONGODB_URI || "mongodb://localhost:27017/Project2";

    mangoose.connect(mongoUrl)
    .then(() => {
        console.log('MangoDB connected ');
    })
    .catch((err) => {
        console.log('MangoDB connection error:', err);

    })
}

module.exports = connectDB;