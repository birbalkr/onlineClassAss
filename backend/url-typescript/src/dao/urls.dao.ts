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


    constructor(urlModel: typeof UrlModel) {
        this.urlModel = urlModel
    }
}


const UrlDaoInstance = new UrlDao(urlModel)

export default UrlDaoInstance