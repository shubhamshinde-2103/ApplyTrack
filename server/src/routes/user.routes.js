import express from "express";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import verifyToken from "../middleware/auth.middleware.js";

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

router.post("/login",async (req,res)=>{
    try {
        const {email,password}= req.body;

   const existingUser= await User.findOne({email})
   if(!existingUser){
    return res.status(400).json({
        message:"User does not exists"
    })
   }
   const isPasswordCorrect = await bcrypt.compare(password,existingUser.password);
   if(isPasswordCorrect === false){
    return res.status(400).json({
        message:"Password is incorrect"
    });
   }
   const token =jwt.sign({id:existingUser._id},process.env.JWT_SECRET,{expiresIn:"1d"})
   return res.status(200).json({
    message:"login successfull",
    token,user:{id:existingUser._id,name:existingUser.name,email:existingUser.email}
   })
    } catch (error) {
        return res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
})

router.get("/me",verifyToken,async(req,res)=>{
    try {
        const user =await User.findById(req.user.id).select("-password");
        if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }
    
            return res.status(200).json({
                message: "User profile fetched successfully",
                user
            });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch user profile",
            error: error.message
        });
    }

})

export default router;