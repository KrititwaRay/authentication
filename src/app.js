import express from 'express';
import "dotenv/config";
import connectDB from './config/database.js';
import morgan from 'morgan';

const app = express();
connectDB()




app.use(express.json())
app.use(morgan("dev"))

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server is listening on port: ${PORT}`)
})



