import { Request, Response } from "express";
import UrlDao from '../dao/urls.dao.js'
import generateCode from "../utils/generateCode.js";
import sendResponse from "../utils/respons.utils.js";

export async function shortUrlController(req: Request<{}, {}, { url: string }>, res: Response) {

    const { url } = req.body
    if (!url) {
        return res.status(400).json({ error: "URL is requied" });
    }
    if (url.startsWith("http://") == false && url.startsWith("https://") == false) {
        return res.status(400).json({ error: "Please enter a vaild URL strating with http:// or http://" })
    }
    if (url.length > 2048) {
        return res.status(400).json({ error: "URL is too long" })
    }
    const code = generateCode()
    const now = new Date()
    const urls = await UrlDao.createUrlShort({
        originURL: url,
        shortCode: code,
        createdAt: now,
        updatedAt: now,
    })
    sendResponse(res, 201, "Urls shorted", urls)
    return
}

export async function GetAllUrl(req: Request<{}, {}, {}>, res: Response) {
    const getUrls = await UrlDao.getAllUrl()

    sendResponse(res, 200, "Get all Urls", getUrls)
    return
}

export async function getUrlCode(req: Request<{ code: string }, {}, {}>, res: Response) {
    const { code } = req.params

    const codeUrl = await UrlDao.getUrlCode(code)

    if (!codeUrl) {
        return sendResponse(res, 404, "URL not found", null);
    }

    return res.redirect(302, codeUrl.originURL)

}
