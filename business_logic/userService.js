// backend/business_logic/userService.js
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { userRepository } from "../data_access/userRepository.js";

const JWT_SECRET = process.env.JWT_SECRET || "SUPER_SECRET_KEY";

export const userService = {
  // Регистрация пользователя
  async registerUser({ username, email, password }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await userRepository.addNewUser({
      username,
      email,
      password: hashedPassword,
    });
    return newUser;
  },

  // Логин пользователя
  async loginUser({ username, password }) {
    const user = await userRepository.getUserByUsername(username);
    if (!user) {
      return { success: false, message: "Неверный логин или пароль" };
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return { success: false, message: "Неверный логин или пароль" };
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    return { success: true, user, token };
  },
};
