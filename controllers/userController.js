// backend/controllers/userController.js
import { userService } from "../business_logic/userService.js";

// Регистрация
export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Все поля обязательны" });
    }

    const newUser = await userService.registerUser({ username, email, password });
    res.status(201).json({ message: "Пользователь зарегистрирован", user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Логин
export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "Все поля обязательны" });
    }

    const result = await userService.loginUser({ username, password });
    if (!result.success) {
      return res.status(400).json({ message: result.message });
    }

    res.status(200).json({
      message: "Успешный вход",
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
