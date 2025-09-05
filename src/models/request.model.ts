import mongoose, { Schema, Types } from "mongoose";
import { IRequest } from "../types/request";

const requestSchema = new Schema({
    user: { type: mongoose.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String },
    coordinates: { type: [Number], default: [] },
    status: { type: String, required: true, default: "in-progress" },
    offer: { type: [Types.ObjectId], default: [] },
    amount: { type: Number, required: true, default: 0 },
    disasterType: { type: String, required: true },
    video_url: { type: String, required: true },

}, {
    timestamps: true
})

const ARequest = mongoose.model<IRequest>('Request',requestSchema)
export default ARequest