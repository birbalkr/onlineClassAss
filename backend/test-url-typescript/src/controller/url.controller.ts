import type { Request, Response } from "express";
import generatecode from "../utils/generatecode.js";
import urlDao from '../dao/url.dao.js'
import sendResponse from "../utils/response.utils.js";
import UrlModels from "../models/urls.model.js";

export async function shortUrlCont(req: Request<{}, {}, { url: string }>, res: Response) {
    const { url } = req.body

    if (!url) {
        return res.status(200).json({
            message: "Enter a url link requried"
        })
    }

    if (url.startsWith("http://") == false && url.startsWith("https://") == false) {
        return res.status(200).json({
            error: "please enter a vaild url strating with http:// or https://"
        })
    }

    if (url.length > 2084) {
        return res.status(200).json({ error: "url to long" })
    }

    const code = generatecode()

    const urls = await urlDao.createUrlShort({
        shortCode: code,
        originURL: url,
        createdAt: new Date(),
        updatedAt: new Date(),
    })

    sendResponse(res, 201, "create data", urls)
    return
}


export async function getAllUrls(req: Request<{}, {}, {}>, res: Response) {
    const allUrl = await urlDao.getAllUrl()
    sendResponse(res, 200, "All Urls Link", allUrl);
    return
}

export async function findByCode(req: Request<{ code: string }, {}, {}>, res: Response) {
    const { code } = req.params

    const urlCode = await urlDao.getUrlcode(code)

    if (!urlCode) {
        return sendResponse(res, 404, "URL not found", null);
    }


    return res.redirect(302, urlCode.originURL)


}


export async function deleteCode(req: Request<{ code: string }, {}, {}>, res: Response) {
    const { code } = req.params

    const codeNotFound = await UrlModels.findOne({ shortCode: code })

    if (!codeNotFound) {
        return res.status(404).json({ Error: "Short Code not Found!" })
    }

    await urlDao.deleteUrl(code)
    sendResponse(res, 200, `Delete Url ${code}`)
}