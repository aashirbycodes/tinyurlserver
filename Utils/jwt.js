import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const signJWT = (payLoad) =>{
    try{
        const token = jwt.sign(payLoad, process.env.JWT_SECRET, {expiresIn: "1h"});
        return token;
    }catch(err){
        console.error("Error signing JWT:", err);
        throw new Error("Failed to sign JWT");
    }
};

export const verifyJWT = (token) => {
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        return decoded;
    }catch(err){
        console.error("Error verifying JWT:", err);
        throw new Error("Failed to verify JWT");
        return false;
    }
};
