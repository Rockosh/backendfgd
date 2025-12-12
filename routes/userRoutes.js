import express from 'express';
import { registerUser, loginUser } from '../controllers/userController.js';

const router = express.Router();

// маршруты для регистрации и логина
router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;
