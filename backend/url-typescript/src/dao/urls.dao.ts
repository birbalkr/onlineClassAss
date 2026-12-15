import urlModel from '../models/urls.model.js'
import type UrlModel from '../models/urls.model.js'
import type { Url, urlDocument } from '../types/urls.type.js'


class UrlDao {
    private urlModel: typeof UrlModel

    async createUrlShort(url: Url): Promise<urlDocument> {
        const newUrl = await this.urlModel.create(url)
        return newUrl
    }

    async getAllUrl(): Promise<urlDocument[]> {
        const urls = await this.urlModel.find()
        return urls
    }

    async getUrlCode(code: string): Promise<urlDocument | null> {
        const urls = await this.urlModel.findOneAndUpdate(
            { shortCode: code },
            { $inc: { clicks: 1 } },
            { new: true }
        )
        return urls
    }

    constructor(urlModel: typeof UrlModel) {
        this.urlModel = urlModel
    }
}


const UrlDaoInstance = new UrlDao(urlModel)

export default UrlDaoInstance