const usermodel = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")



async function registerUser(req, res) {
    const { fullName, email, password } = req.body; // data recieve from frontend inshort req.body

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            message: "Server configuration error"
        })
    }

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
        "fullName": fullName,
        "email": email,
        "password": hashedPassword
    })

    const token = jwt.sign({
       id: user._id,
        email: user.email 
    }, process.env.JWT_SECRET)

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

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            message: "Server configuration error"
        })
    }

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
        email: user.email
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "User logged in successfully",
        user: {
            _id: user._id,  
            email: user.email,
            fullName: user.fullName
        }
    })
}
module.exports = {
    registerUser,
    loginUser
}