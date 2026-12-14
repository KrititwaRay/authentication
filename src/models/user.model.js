import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userName: { type: String, required: [true, "User name is required"], unique: [true, "User name must me unique"], trim: true, lowercase: true, },
    email: { type: String, required: [true, "Email is required"], unique: [true, "Email must me unique"], trim: true, lowercase: true },
    password: { type: String, required: [true, "Password is required"] }
}, { timestamps: true, versionKey: false })


const User = mongoose.model("User", userSchema)

export default User;