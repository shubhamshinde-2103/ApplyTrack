import mongoose from "mongoose"; //it is Odm (object data modeling) help node.js applications interact with mongodb using js objects 

const connectDB = async()=>{
    try{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("mongodb connected successfully");
    }catch(error){
        console.error("mongodb connection failed",error.message);
        throw error;
    }
}
export default connectDB;