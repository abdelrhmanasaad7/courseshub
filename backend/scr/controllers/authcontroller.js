const jwt = require("jsonwebtoken");
const User = require("../models/user");
const bcrypt = require("bcryptjs");

async function login(req, res) {
    try{
        const {email,password}=req.body
        const userr = await User.findOne({email})
        if(!userr){
            return res.status(404).json({
                message:"User not found"
            })
        }
        const isMatchedPassword=await bcrypt.compare(password,userr.password)
        if(!isMatchedPassword){
            return res.status(404).json({
                message:"wrong password"
            })
        }
        const token=jwt.sign({
            id:userr._id,
            role:userr.role
        },process.env.JWT_SECRET,
        {
            expiresIn:"7d"
        }
        )
        res.json({
            message:"Login successfully",
            token,
            user: {
                name: userr.name,
                email: userr.email,
                role: userr.role
            }
        })

    }
    catch(err){
        res.status(500).json({
            message:err.message
        })
    }

}

async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        const existingEmail = await User.findOne({ email });

        if (existingEmail) {
            return res.status(400).json({
                message: "Email Already Exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "student" // ensure default role is set cleanly
        });

        res.status(201).json({
            message: "User created",
            user: {
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}

async function getMe(req, res) {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
}

module.exports = { login, register, getMe };