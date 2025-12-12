import express from "express";
import { sendTestEmail } from "../controllers/configEmailController.js"; // <-- правильный путь

const router = express.Router();

router.post("/send", sendTestEmail);

export default router;
