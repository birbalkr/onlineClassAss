import type { Url, urlDocument } from "../types/url.types.js";
import UrlModels from '../models/urls.model.js'



class UrlDao {

    private urlModel: typeof UrlModels

    constructor(urlModel: typeof UrlModels) {
        this.urlModel = urlModel
    }

    async createUrlShort(url: Url): Promise<urlDocument> {
        const newUrl = await this.urlModel.create(url)
        return newUrl
    }

    async getAllUrl(): Promise<urlDocument[]> {
        const urls = await this.urlModel.find()
        return urls
    }

    async getUrlcode(code: string): Promise<urlDocument | null> {
        const fullLink = await this.urlModel.findOneAndUpdate(
            { shortCode: code },
            { $inc: { clicks: 1 } },
            { new: true }
        )
        return fullLink
    }

    async deleteUrl(code: string): Promise<urlDocument | null> {
        const urls = await this.urlModel.findOneAndDelete({ shortCode: code })
        return urls
    }
}


const urlDaoInstance = new UrlDao(UrlModels)
export default urlDaoInstance