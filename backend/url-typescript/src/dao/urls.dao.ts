import urlModel from '../models/urls.model.js'
import type UrlModel from '../models/urls.model.js'
import { Url, urlDocument } from '../types/urls.type.js'


class UrlDao {
    private urlModel: typeof UrlModel

    async createUrlShort(url: Url): Promise<urlDocument> {
        const newUrl = await this.urlModel.create(url)
        return newUrl

    }
}