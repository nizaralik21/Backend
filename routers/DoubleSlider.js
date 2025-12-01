import express from "express";
import { create, getDoubleSliderList } from "../controllers/DoubleSlider.js";
const router = express.Router();

router.post("/doublesliderlist",create);
router.get("/getDoubleSliderList", getDoubleSliderList);

export default router;