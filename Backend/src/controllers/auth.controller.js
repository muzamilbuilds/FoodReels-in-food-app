const usermodel = require("../models/user.model")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');
const foodpartnerModel = require("../models/foodpartner.model");



async function registerUser(req, res) {

    const { fullName, email, password } = req.body; // data recieve from frontend inshort req.body

    const isUserAlreadyExist = await usermodel.findOne({
        email
    });
    
    if (isUserAlreadyExist) {
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10); // hash the password

    const user = await usermodel.create({ // create user in database mango db
        fullName ,
        email ,
        password : hashedPassword
    })

    const token = jwt.sign({
       id: user._id,
    }, process.env.JWT_SECRET, )

    res.cookie("token", token )

    res.status(201).json({
            message: "User registered successfully",
            user: {
                _id: user._id,
                email: user.email,
                fullName: user.fullName
            }
            })
}   // BACKEND FOR REGISTER USER

async function loginUser(req, res) {

    const {email, password} = req.body;

    const user = await usermodel.findOne({
        email
    })

    if (!user) {
        return res.status(400).json({
            message: "invalid email or password"  // to protect from brute hack attack we use this message
        })
    } 

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "invalid email or password"
        })
    }

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET,)

    res.cookie("token", token);

     res.status(201).json({
        message: "User logged in successfully",
        user: {
            _id: user._id,  
            email: user.email,
            fullName: user.fullName
        }
    })
}
 function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully"
    });
}
// these credentials is for user
async function registerFoodPartner(req, res) {
     const { name, email, password } = req.body; 

     const isAccountAlreadyExists = await foodPartnerModel.findOne({
        email
     });

     if (isAccountAlreadyExist) {
        return res.status(400).json({
            message: "Food Partner already exists"
        })
     }

     const hashedPassword = await bcrypt.hash(password, 10);

     const foodPartner = await foodPartnerModel.create({
       name,
       email,
       password: hashedPassword   
     })

      const token = jwt.sign({
       id: foodPartner._id,
    }, process.env.JWT_SECRET, )

    res.cookie("token", token )

    res.status(201).json({
            message: "Food Partner registered successfully",
            foodPartner: {
                _id: foodPartner._id,
                email: foodPartner.email,
                fullName: foodPartner.name
            }
            })
}

async function loginFoodPartner (req , res){

    const {email, password} = req.body;

    const foodPartner = await foodPartnerModel.findOne({
        email
    })

    if (!foodPartner) {
        return res.status(400).json({
            message: "invalid email or password"  // to protect from brute hack attack we use this message
        })
    } 

    const isPasswordValid = await bcrypt.compare(password, foodPartner.password);

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "invalid email or password"
        })
    }

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET,)

    res.cookie("token", token);

     res.status(201).json({
        message: "User logged in successfully",
        functionpartnerLogin: {
            _id: foodPartner._id,  
            email: foodPartner.email,
            fullName: foodPartner.fullName
        }
    })
}

 function logoutFoodPartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully"
    });
}
// these are for partner 

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}