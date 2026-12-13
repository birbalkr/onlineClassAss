import { Router } from "express";
import { shortUrlController } from "../controllers/urls.controller.js";



const router = Router()

/**
 * short url
 * POST /api/url
 */

router.post("/",shortUrlController)




export default router