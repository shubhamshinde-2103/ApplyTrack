import express from "express";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

const router = express.Router();

router.post("/register",async(req,res)=>{
    try{
        const {name,email,password} =req.body;
    if(!name || !email || !password){
        return res.status(400).json({
            message:"All feilds are required"
        });
    }
    const existingUser = await User.findOne({email});
    if(existingUser){
        return res.status(409).json({
            message:"Email already registered"
        });
    }
    
    const hashedPassword = await bcrypt.hash(password,10); //controls the computational cost of hashing.

    const newUser = await User.create({
        name,email,password:hashedPassword
    });
    return res.status(201).json({
        message:"User registered successfully",
        user:{
            id:newUser._id,
            name:newUser.name,
            email:newUser.email
        }
    })
    }catch(error){
        return res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
    
});
export default router;