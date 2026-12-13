import { urlSchema } from '../models/urls.model.js'
import type { InferSchemaType, HydratedDocument } from 'mongoose'

export type Url = InferSchemaType<typeof urlSchema>
export type urlDocument = HydratedDocument<Url>