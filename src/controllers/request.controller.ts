import { Request, Response } from "express";
import User from "../models/user.model";
import ARequest from "../models/request.model";

class requestController {
    static create = async (req: any, res: Response) => {
        try {
            const { title, description, coordinates, amount, disasterType, video } = req.body
            const { id } = req.user
            const user = await User.findById(id)
            if (!user) {
                return res.status(401).json({ message: "user not found" })
            }
            const request = new ARequest({ title, description, coordinates, amount, disasterType, user: user._id, video_url: video.url })
            user.request.push(request._id)
            await Promise.all([
                user.save(),
                request.save()
            ])
            res.status(200).json({ message: "request created", request })
        } catch (error: any) {
            console.log(error.message)
            res.status(500).json({ message: "failed to create request" })

        }
    }
    static update = async (req: Request, res: Response) => {
        try {
            const { title, description, status, amount, disasterType } = req.body
            const { id } = req.params
            const request = ARequest.findByIdAndUpdate(id, { title, description, status, amount, disasterType })

            res.status(200).json({ message: "request updated", request })
        } catch (error: any) {
            console.log(error.message)
            res.status(500).json({ message: "failed to updated request" })

        }
    }
    static getAll = async (req: Request, res: Response) => {
        try {
            const limit = parseInt(req.query.limit as string) || 10
            const page = parseInt(req.query.page as string) || 1
            const skip = (page - 1) * limit
            const filter: any = {}

            if (req.query.disasterType) filter.disasterType = req.query.disasterType
            if (req.query.status) filter.status = req.query.status

            const [requests, total] = await Promise.all([
                await ARequest.find(filter)
                    .sort({ createdAt: -1 })
                    .limit(limit)
                    .skip(skip),
                ARequest.countDocuments(filter)]
            )

            res.status(200).json({ requests, page, limit, total, totalPage: Math.ceil(total / limit) })
        } catch (error) {
            res.status(500).json({ message: "failed to fetch requests" })

        }
    }
    static byId = async (req: Request, res: Response) => {
        try {
            const { id } = req.params
            const request = await ARequest.findById(id)
            if (!request) {
                return res.status(404).json({ message: 'request not found' })
            }
            res.status(200).json({ request })

        } catch (error) {
            res.status(500).json({ message: "failed to fetch request" })

        }
    }
    static delete = async (req: Request, res: Response) => {
        try {
            const { id } = req.params
            await ARequest.findByIdAndDelete(id)
            res.status(200).json({ message: 'request deleted successfully' })

        } catch (error) {
            res.status(500).json({ message: "failed to deletd request" })

        }
    }
    static changeStatus = async (req: Request, res: Response) => {
        try {
            const { id, status } = req.params

            await ARequest.findByIdAndUpdate(id, { status })
            res.status(200).json({ message: 'status changed successfully' })

        } catch (error) {
            res.status(500).json({ message: "failed to change status" })

        }
    }
}
export default requestController