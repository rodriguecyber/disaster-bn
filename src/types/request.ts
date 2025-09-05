import  { ObjectId, Schema, Types } from "mongoose";

export interface IRequest {
    user: ObjectId
    video_url:string
    title: string
    description: string
    coordinates: [number]
    status: 'open' | 'in-progress' | 'fulfilled' | 'closed'
    offer: Types.ObjectId[]
    amount: number
    disasterType: string
    createdAt?: Date
    updatedAt?: Date

}