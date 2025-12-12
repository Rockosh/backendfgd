export const notificationService = {
  sendSuccess: (message) => {
    console.log(`[NOTIFY]: ${message}`);
    // Позже можно добавить интеграцию с email, Telegram или push
  },
};
