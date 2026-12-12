import express from "express";
import { RedirectURL } from "../Controllers/RedirectURL.js";
import { SaveURL } from "../Controllers/SaveURL.js";

const router = express.Router();

router.post("/save", SaveURL);
router.get("/:shortId", RedirectURL);

export default router;