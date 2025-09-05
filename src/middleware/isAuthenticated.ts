import { NextFunction,  Response } from "express";
import jwt from 'jsonwebtoken'
import env from "../config/env";
const IsAuthenticated = async(req:any,res:Response,next:NextFunction)=>{
    try {
        const token= req.headers.authorization?.split(' ')[1]
        console.log(token)

        if(!token){
            return res.status(401).json({message:"no token found"})
        }
        const user = jwt.verify(token,env.secret_key||'jwtscret')
        req.user = user
        next()
    } catch (error:any) {

        console.log(error.message)
        throw new Error('failed to authenticate user')
    }
}
export default IsAuthenticated