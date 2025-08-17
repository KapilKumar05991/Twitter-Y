import type { NextFunction, Request, Response } from "express"
import passport from "passport"

const authMiddleware = (req:Request,res:Response,next:NextFunction) => {
    passport.authenticate('jwt',{session:false},(error,user,info)=>{
        if(error || !user){
            return res.status(401).json({
                success:false,
                message: 'unauthorized access' 
            });
        }
        req.user = user
        next()
    })(req,res,next);
}


export default authMiddleware