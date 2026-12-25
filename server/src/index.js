import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/user.routes.js";
import applicationRoutes from "./routes/application.routes.js";

import dns from "dns";
dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

const app = express();
app.use(express.json());
app.use(cors());
dotenv.config();

app.use("/api/users",userRoutes);
app.use("/api/applications",applicationRoutes);

const PORT =process.env.PORT || 5000;

app.get("/",(req,res)=>{
    res.send("ApplyTrack Backend is running!");
});
await connectDB();

app.listen(PORT,()=>{
    console.log(`server is runnign on port ${PORT}`);
});