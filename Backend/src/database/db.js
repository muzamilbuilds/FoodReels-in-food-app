const mangoose = require("mongoose");

function connectDB() {
    mangoose.connect("mangodb://localhost:27017/Food-view")
    .then(() => {
        console.log('MangoDB connected ');
    })
    .catch((err) => {
        console.log('MangoDB connection error:', err);

    })
}

module.exports = connectDB;