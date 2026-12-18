const mangoose = require("mongoose");

const userSchema = new mangoose.Schema({
    fullName: {
        type: String,
        required: true,
        
    },
    email: {
        type: String,
        required: true,
        unique: true,

    },
    password: {
        type: String,

    }
}, {
    timestamps: true
})

    const userModel = mangoose.model('User', userSchema);

    module.exports = userModel;