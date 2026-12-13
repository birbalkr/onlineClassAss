import mongoose from "mongoose";



export const urlSchema = new mongoose.Schema({
    originURL: {
        type: String,
        required: true
    },
    shortCode: {
        type: String,
        required: true
    },
    clicks: {
        type: Number
    }
}, {
    timestamps: true
})


const Url = mongoose.model("url", urlSchema)

export default Url