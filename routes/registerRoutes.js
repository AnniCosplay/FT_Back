import express from "express";
import getRegister from "../controller/registerController.js";

const router = express.Router();

router.post("/register", getRegister);

export default router;