import express from "express";
import {createUser, loginUser} from "../Controllers/user.js";

const router = express.Router();

router.post("/login", loginUser);
router.post("/register", createUser);

export default router;
