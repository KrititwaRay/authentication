import mongoose from "mongoose";
import config from "./config.js";



async function connectDB() {
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log(`MongoDB connected: ${mongoose.connection.host}`);
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        throw error;
    }

}

export default connectDB