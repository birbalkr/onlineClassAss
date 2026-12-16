import ENV from './env.js'
import mongoose from "mongoose"


export default async function () {
    try {
        await mongoose.connect(ENV.MONGO_URL)
        console.log("connected to MongoDB successfully");
    }
    catch (err) {
        console.log("Failed to connect to mongoDB: ", err);
        process.exit(1)

    }
}