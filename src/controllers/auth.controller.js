
import User from "../models/user.model.js";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import config from "../config/config.js";

async function register(req, res) {
    try {
        const { userName, email, password } = req.body;

        // Check existing user
        const existingUser = await User.findOne({
            $or: [
                { userName },
                { email }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Username or email already exists"
            });
        }

        // Hash password
        const hashedPassword = await argon2.hash(password, {
            type: argon2.argon2id,
            memoryCost: 19456,
            timeCost: 2,
            parallelism: 1
        });

        // Create user
        const user = await User.create({
            userName,
            email,
            password: hashedPassword
        });

        const token = await jwt.sign({
            id: user._id
        }, config.JWT_SECRET, { expiresIn: '1d' })


        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                id: user._id,
                userName: user.userName,
                email: user.email,
                token: token
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Username or email already exists"
            });
        }

        console.error("Registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

export default register;
