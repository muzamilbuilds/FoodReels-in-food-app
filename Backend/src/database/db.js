// connect to database and how server is connected with database

const mangoose = require("mongoose");

function connectDB() {
    mangoose.connect("process.env.MANGODB_URI")
    
    .then(() => {
        console.log('MangoDB connected ');
    })
    .catch((err) => {
        console.log('MangoDB connection error:', err);

    })
}

module.exports = connectDB;