const mangoose = require("mongoose");

const foodpartnerSchema = new mangoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,

    }
    
})

const foodpartnerModel = mangoose.model('FoodPartner', foodpartnerSchema);

module.exports = foodpartnerModel;
