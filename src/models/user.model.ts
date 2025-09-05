import mongoose, { Schema } from "mongoose";
import { IUser } from "../types/user";

const userSchema =new Schema({
    username: { type: String, required: true },
    uid: { type: String, required: true },
    email: { type: String, },
    request:{ type:[mongoose.Types.ObjectId], default: [], ref: 'Request' },
    status: { type: String, required: true, default: "pending" },
    type: { type: String, required: true, default: 'user' },
    }, {
    timestamps: true
})
const User = mongoose.model<IUser>('User',userSchema)
export default User