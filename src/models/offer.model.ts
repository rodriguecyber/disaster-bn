import mongoose, { Schema } from "mongoose";
import { IOffer } from "../types/offer";

const offerSchema = new Schema({
    request: { type: mongoose.Types.ObjectId, ref: "Request", required: true },
    donor: { type: mongoose.Types.ObjectId, ref: "User", required: true },
    message: { type: String },
    amount: { type: Number, default:0 },
    status: { type: String, required: true, default: "offered" },
  

}, {
    timestamps: true
})

const Offer = mongoose.model<IOffer>('Offer',offerSchema)
export default Offer