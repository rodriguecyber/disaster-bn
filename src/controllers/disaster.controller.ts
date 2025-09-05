import { Request, Response } from "express";
import { disasterData } from "../services/disaster.service";

export const getDisaster = async(req:Request,res:Response)=>{
    try {
        const disasters = await disasterData()
        res.status(200).json(disasters)

    } catch (error:any) {
        console.log(error.message)
        res.status(500).json({message:error.message})
    }
}