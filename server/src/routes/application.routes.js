import express from "express";
import Application from "../models/application.model.js";
import verifyToken from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/newapplication",verifyToken,async(req,res)=>{
    try {
        const {companyName,role,location,status,applicationDate,jobLink,notes}=req.body;
        if(!companyName || !role || ! status){
            return res.status(400).json({
                message:"please enter the required fields"
            })
        }
        const newapplication = await Application.create({
            companyName,role,location,status,applicationDate,jobLink,notes,user:req.user.id
            });
            return res.status(201).json({
                message:"application created successfully",
                application:newapplication
            })
        } catch (error) {
        return res.status(500).json({
        message: "Failed to create application",
        error: error.message
        });
        }
})

router.get("/",verifyToken,async(req,res)=>{
   try {
    const applications = await Application.find({
          user:req.user.id
     }).sort({createdAt:-1});
     return res.status(200).json({
             message: "Applications fetched successfully",
             count: applications.length,
             applications
         });
   } catch (error) {
    return res.status(500).json({
            message: "Failed to fetch applications",
            error: error.message
        });
   }
})

router.put("/:id",verifyToken,async(req,res)=>{
    try {
        const {id} = req.params;
        const{companyName,role,location,status,applicationDate,jobLink,notes} =req.body;
        
        const updatedApplication = await Application.findOneAndUpdate({
            _id:id, user:req.user.id
        },{
            companyName,role,location,status,applicationDate,jobLink,notes
        },{
            new:true, //runs the updated document
            runValidators:true  //runs schems validation
        });
        if(!updatedApplication){
            return res.status(404).json({
                message:"Application not found"
            });
        }
        return res.status(200).json({
            message:"Application updated successfully"
        })
    } catch (error) {
        return res.status(500).json({
            message:"failed to update application",
            error:error.message
        })
    }
});

router.delete("/:id",verifyToken,async(req,res)=>{
    try {
        const {id}=req.params;
      
    
        const deleteApplication = await Application.findOneAndDelete({
            _id:id, user:req.user.id
        });
        if(!deleteApplication){
                return res.status(404).json({
                    message:"Application not found"
                });
            }
            return res.status(200).json({
                message:"Application deleted successfully"
            })
    } catch (error) {
         return res.status(500).json({
            message:"failed to delete application",
            error:error.message
        })
    }
})


export default router;