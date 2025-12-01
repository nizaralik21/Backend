import express from "express";
import { create, getCardList } from "../controllers/CardList.js";
const router = express.Router();

router.post("/cardlist",create);
router.get("/getcardlist",getCardList)

export default router;


