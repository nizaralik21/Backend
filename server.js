import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import cors from "cors"
// import HeroSlider from "./routers/HeroSlider.js";
// import DoubleSlider from "./routers/DoubleSlider.js"
import Cardlist from "./routers/CardList.js";
import DoubleSlider from "./routers/DoubleSlider.js"
import ThisMonth from "./routers/ThisMonth.js"
import User from "./routers/User.js"
 

const app = express();
dotenv.config();
app.use(bodyParser.json());
app.use(cors());
// app.use("/api",HeroSlider);
// app.use("/api",DoubleSlider);
app.use("/api",Cardlist)
app.use("/api", DoubleSlider)
app.use("/api",ThisMonth)
app.use("/api",User)


const PORT = process.env.PORT || 6000;
const url = process.env.MONGO_URL;

mongoose.connect (url)
.then (() =>{
    console.log(`DB connected Successfully!...`)
    app.listen(PORT, () =>{
        console.log(`Server is running at http:localhost:${PORT}`)
    });
});