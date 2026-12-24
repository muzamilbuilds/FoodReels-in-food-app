const mangoose = require ('mangoose');

const foodSchema = new mangoose.Schema({
    name: {
        Type: String,
        required: true,
    },
    video: { 
        Type: String,  // we will use url that's why using string here
        required: True
    },
    description: {
        Type: String,
    },
    foodPartner: {   //which food partner is this
        Type: mangoose.Schema.Types.ObjectId,
        ref: "FoodPartner"
    }

})  

const foodModel = mangoose.model("food", foodSchema);

module.exports = "foodModel";