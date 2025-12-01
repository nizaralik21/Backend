import e from "express";
import { create, getThisMonth } from "../controllers/ThisMonth.js";
const router = e.Router();

router.post("/thismonth", create);
router.get("/getthismonth", getThisMonth)

export default router;