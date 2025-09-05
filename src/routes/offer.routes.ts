import { Router } from "express";
import IsAuthenticated from "../middleware/isAuthenticated";
import offerController from "../controllers/offer.controller";
import isAdmin from "../middleware/isAdmin";

const router = Router()
router.post('/',IsAuthenticated,offerController.send)
router.delete('/:id',IsAuthenticated,isAdmin, offerController.delete)
router.get('/:id',IsAuthenticated, offerController.getByRequest)
router.get('/',IsAuthenticated,isAdmin, offerController.getAll)
export default router