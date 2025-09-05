import { Router } from "express";
import disasterRouter from './routes/disaster.route'
import authRouter from './routes/auth.route'
import offerRouter from './routes/offer.routes'
import requestRouter from './routes/request.route'
const router  = Router()

router.use('/disasters',disasterRouter)
router.use('/auth',authRouter)
router.use('/request',requestRouter)
router.use('/offer',offerRouter)



export default router