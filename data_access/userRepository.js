import { User } from "../models/user.js";

export const userRepository = {
  addNewUser: async (data) => {
    // Проверяем username
    const existingUser = await User.findOne({ where: { username: data.username } });
    if (existingUser) {
      throw new Error("Пользователь с таким username уже существует");
    }

    // Проверяем email
    const existingEmail = await User.findOne({ where: { email: data.email } });
    if (existingEmail) {
      throw new Error("Пользователь с таким email уже существует");
    }

    // Создаем пользователя
    return await User.create(data);
  },

  getUserByUsername: async (username) => {
    return await User.findOne({ where: { username } });
  },
};
