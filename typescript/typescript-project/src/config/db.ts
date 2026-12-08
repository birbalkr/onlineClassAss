import mongoose from "mongoose";
import ENV from "./env.js";


export async function connectToDB(): Promise<void | never> {
    try {
        await mongoose.connect(ENV.MONGO_URI),
            console.log("Connected to the databases successfully");
    }
    catch (error) {
        console.log("Failed to connect to the databases ", error);
        process.exit(1)

    }
}


