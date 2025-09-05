import mongoose from "mongoose";

export interface IUser{
    username:string,
    uid:string,
    email:string,
    request:mongoose.Types.ObjectId[],
    status:'pending'|'active'|'blocked',
    type:'user'|'admin',
    createdAt?:Date,
    updatedAt?:Date,
    
}