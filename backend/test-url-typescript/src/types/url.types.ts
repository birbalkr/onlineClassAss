import type { HydratedDocument, InferSchemaType } from "mongoose";
import type { urlSchema } from "../models/urls.model.js";

export type Url = InferSchemaType<typeof urlSchema>;
export type urlDocument = HydratedDocument<Url>;
