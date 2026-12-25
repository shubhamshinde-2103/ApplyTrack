import jwt from "jsonwebtoken";

 const verifyToken=(req,res,next)=>{ //next is used bz When authentication succeed it allows the request to continue to the protected route.
    try {
        const authHeader = req.header("Authorization");
        if(!authHeader){
            return res.status(401).json({
                message:"Access denied.No token provided"
            })
        }
        if(!authHeader.startsWith("Bearer") || !authHeader.split(" ")[1]){
             return res.status(401).json({
        message: "Invalid token format"
        });
        }
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.user=decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            message:"Invalid or expired token",
            error: error.message
        })
    }
 }
 export default verifyToken;