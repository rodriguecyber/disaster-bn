import { Request, response, Response } from "express"
import Offer from "../models/offer.model"
import ARequest from "../models/request.model"
import User from "../models/user.model"

class offerController {
    static send = async (req: any, res: Response) => {
        try {
            const { id } = req.params
            const donor = req.user.id
            const { message, amount } = req.body
            const offer = new Offer({
                request: id,
                donor,
                message,
                amount
            })
            const request = await ARequest.findById(id)
            if (!request) {
                return res.status(401).json({ message: "request not found" })
            }
            request.offer.push(offer._id)
            await Promise.all([
                request.save(),
                offer.save()
            ])

            res.status(200).json({ message: "offer sent successfully", offer })
        } catch (error: any) {
            console.log(error.message)
            res.status(500).json({ message: "failed to send offer" })

        }
    }
    static getByRequest = async (req: Request, res: Response) => {
        try {
            const { id } = req.params
            const filter: any = { request: id }
            const limit = parseInt(req.query.limit as string) || 10
            const page = parseInt(req.query.page as string) || 10
            const skip = (page - 1) * limit
            if (req.query.status) filter.status

            const [offers, total] = await Promise.all([
                Offer.findOne(filter).limit(limit).skip(skip),
                Offer.countDocuments(filter)
            ])
            res.status(200).json({ offers, page, total, totalPage: Math.ceil(total / limit) })

        } catch (error) {
            res.status(500).json({ message: "failed to fetch offer" })

        }
    }
    static getAll = async (req: Request, res: Response) => {
        try {
            const filter: any = {}
            const limit = parseInt(req.query.limit as string) || 10
            const page = parseInt(req.query.page as string) || 10
            const skip = (page - 1) * limit
            if (req.query.status) filter.status

            const [offers, total] = await Promise.all([
                Offer.findOne(filter).limit(limit).skip(skip),
                Offer.countDocuments(filter)
            ])
            res.status(200).json({ offers, page, total, totalPage: Math.ceil(total / limit) })

        } catch (error) {
            res.status(500).json({ message: "failed to fetch offer" })

        }
    }
    static delete = async (req: Request, res: Response) => {
        try {
            const { id } = req.params
            await Offer.findByIdAndDelete(id)
            res.status(200).json({ message: "deleting offer successfully" })

        } catch (error: any) {
            console.log(error.message)
            res.status(500).json({ message: " error deleting offer " })

        }
    }

}
export default offerController