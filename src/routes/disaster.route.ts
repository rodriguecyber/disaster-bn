import { Router } from "express";
import { getDisaster } from "../controllers/disaster.controller";

const route = Router()
route.get('/',getDisaster)
export default route