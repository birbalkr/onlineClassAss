import { Router } from "express";
import { deleteCode, findByCode, getAllUrls, shortUrlCont } from "../controller/url.controller.js";

const routes = Router();

/**
 * short url
 * POST request
 * input long url
 * /api/url
 */

routes.post("/", shortUrlCont);
routes.get("/", getAllUrls);
routes.get("/:code", findByCode)
routes.delete("/:code", deleteCode)

export default routes;
