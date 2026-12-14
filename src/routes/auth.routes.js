import { Router } from "express";
import {register, profile, refreshToken} from "../controllers/auth.controller.js";


const authRouter = Router()


authRouter.post('/register', register)
authRouter.get('/profile', profile)
authRouter.get('/refresh-token', refreshToken)



export default authRouter