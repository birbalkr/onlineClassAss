import { Router } from "express";
import { GetAllUrl, getUrlCode, shortUrlController } from "../controllers/urls.controller.js";



const router = Router()

/**
 * short url
 * POST /api/url
 */

router.post("/", shortUrlController)
router.get("/", GetAllUrl)
router.get("/:code", getUrlCode)




export default router