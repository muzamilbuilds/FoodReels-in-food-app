// connect to database and how server is connected with database

const mongoose = require("mongoose");

function connectDB() {
    mongoose.connect(process.env.MONGODB_URI)
    
    .then(() => {
        console.log('MangoDB connected ');
    })
    .catch((err) => {
        console.log('MangoDB connection error:', err);

    })
}

module.exports = connectDB;