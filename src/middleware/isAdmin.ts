import { NextFunction, Request, Response } from "express";

const isAdmin = async (req: Request, res: Response,next:NextFunction) => {
    try {
const {type} = (req as any).user 
if(type!=='admin'){
   return res.status(403).json({message:"only admin can acces this route"})
} 
next()

} catch (error) {
   return res.status(500).json({message:"failed to authetnicate user"})

    }
}
export default isAdmin