import { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

const authMiddleware = (req:Request, res:Response, next:NextFunction) => {
    const authHeader = req.headers["authorization"];
    if ( !authHeader ) {
        return res.status(401).json({error:"Token required"});
    };
    const parts = authHeader.split(" ");
    if(parts.length !== 2 || parts[0] !== "Bearer" ) {
        return res.status(401).json({error:"Authorization format invalid"});
    };
    const token = parts[1];
    if(!token){
        return res.status(401).json({error:"Authorization format invalid"});
    }
    try {
        const decoded = jwt.verify(token,JWT_SECRET) as {
            id:number;
            email:string;
            role:string;
            iat:number;
            exp:number;
        }
        (req as any).user = {
            id : decoded.id, 
            email : decoded.email, 
            role: decoded.role
        }
        return next();
    } catch {
    return res.status(403).json({ error: "Token inválido o expirado" });
  }
};

export { authMiddleware };