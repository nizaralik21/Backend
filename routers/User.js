import express from "express";
import { create, getAllUser } from "../controllers/User.js";
import { Login } from "../controllers/Login.js";
const router = express.Router();

router.post("/user", create);
router.get("/getuser", getAllUser);
router.post("/login", Login);

export default router;