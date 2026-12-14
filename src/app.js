import express from 'express';
import "dotenv/config";
import connectDB from './config/database.js';
import morgan from 'morgan';
import authRouter from './routes/auth.routes.js';
import cookieParser from "cookie-parser";

const app = express();
connectDB()




app.use(express.json())
app.use(morgan("dev"))
app.use(cookieParser())


app.use("/api/auth", authRouter)

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server is listening on port: ${PORT}`)
})



