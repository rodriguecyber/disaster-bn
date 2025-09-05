import { ObjectId } from "mongoose";

export interface IOffer{
    request:ObjectId,
    donor:ObjectId,
    message:string,
    amount:number,
    status:'offered'|'accepted'|'delivered',
    createdAt:Date
    updatedAt:Date
}