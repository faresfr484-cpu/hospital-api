const User = require("../models/User");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
    return jwt.sign(
        {id},
        process.env.JWT_SECRET,
        {
            expiresIn: "30d"
        }
    );
};

const registerUser = async (req, res) => {
    try{
        const {name, email, password, role} = req.body;
        const userExists = await User.findOne({email});
        if(userExists) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }
        const user = await User.create({
            name,
            email,
            password,
            role
        });
        res.status(201).json({
            success: true,
            token: generateToken(user._id),
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const loginUser = async (req, res) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }
        const isMatch = await user.matchPassword(password);
        if(!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }
        res.status(200).json({
            success: true,
            token: generateToken(user._id),
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {registerUser, loginUser};