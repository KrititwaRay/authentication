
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

        const accessToken = jwt.sign({
            id: user._id
        }, config.JWT_SECRET, { expiresIn: '15m' })

        const refreshToken = jwt.sign({
            id: user._id
        }, config.JWT_SECRET, { expiresIn: '7d' })

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                id: user._id,
                userName: user.userName,
                email: user.email,
                accessToken: accessToken,
                // refreshToken: refreshToken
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

async function profile(req, res) {
    try {
        const token = req.headers.authorization.split(" ")[1]
        if (!token) {
            return res.status(401).json({
                message: "Token not provided!"
            })
        }

        const decoded = jwt.verify(token, config.JWT_SECRET)

        const user = await User.findOne({ _id: decoded.id })
            .select("-password -createdAt -updatedAt");


        return res.status(200).json({
            message: "Data fetched successfully!",
            data: user
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}


async function refreshToken(req, res) {
    try {        
        const refreshToken = req?.cookies?.refreshToken;
   
        if(!refreshToken){
            return res.status(401).json({
                message: "Refresh token not found"
            })
        }

        const decoded = jwt.verify(refreshToken, config.JWT_SECRET)

         const accessToken = jwt.sign({
            id: decoded._id
        }, config.JWT_SECRET, { expiresIn: '15m' })

        const newRefreshToken = jwt.sign({
            id: decoded._id
        }, config.JWT_SECRET, { expiresIn: '7d' })

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });



        return res.status(200).json({
            message: "Data fetched successfully!",
            accessToken: accessToken
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}




export { register, profile, refreshToken };
