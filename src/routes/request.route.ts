import { Router } from "express";
import requestController from "../controllers/request.controller";
import IsAuthenticated from "../middleware/isAuthenticated";
import uploadSingle from "rod-fileupload";
import { cloudinaryConfig } from "../config/cloudinary";
import isAdmin from "../middleware/isAdmin";

const router = Router()
router.post('/',IsAuthenticated,uploadSingle('video',cloudinaryConfig),  requestController.create)
router.put('/',IsAuthenticated,isAdmin, requestController.update)
router.get('/:id',requestController.byId)
router.delete('/:id',IsAuthenticated, isAdmin, requestController.delete)
router.patch('/:id/:status',IsAuthenticated, isAdmin, requestController.changeStatus)
router.get('/',  requestController.getAll)
export default router