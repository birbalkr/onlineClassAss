import type { Response } from "express";



export default function sendResponse(res: Response, statuscode: number, message: string, data?: unknown) {
    res.status(statuscode).json({
        message,
        data: data
    })
}