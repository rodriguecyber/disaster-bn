import { Request, Response } from "express";
import User from "../models/user.model";
import { IAuthResponse, IAuthResult } from "../types/Auth";
import { generateToken } from "../utils/generateToken";

export const register = async (req:Request,res:Response)=> {

    try {
        const authResult: IAuthResult = req.body
        let user = await User.findOne({ username: authResult.user.username });
        if (!user) {
            user = new User({
                username: authResult.user.username,
                uid: authResult.user.uid,
                status: "active",
            });
            await user.save();
        }
        const token = generateToken({
            id: user.id,
            username: user.username,
            type:'user'
        });

        res.status(200).json({
            user,
            token
        });
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"failed to authenticate user"})
    }
}