import express from "express";
import cors from "cors";
import dotenv from "dotenv";

const app = express();
app.use(express.json());
app.use(cors());
dotenv.config();
const PORT =5000;

app.get("/",(req,res)=>{
    res.send("ApplyTrack Backend is running!");
});

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});