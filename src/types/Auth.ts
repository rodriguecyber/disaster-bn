import { IUser } from "./user";

export interface IAuthResponse{
    user:IUser,
    token:string
}

export interface IAuthResult {
    accessToken: string;
    user :{
        username: string;
        uid:string;
    }
}