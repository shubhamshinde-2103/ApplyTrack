import mongoose from "mongoose";

const userSchema = new mongoose.Schema({ //schema defines the structure and rules of documents that is stored in mongodb
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength:6
    }
},
{timestamps:true}
);
const User = mongoose.model("User",userSchema);

export default User;
