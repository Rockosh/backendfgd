import nodemailer from "nodemailer";

export const sendEmail = async ({ to, subject, text, html }) => {
  try {
    // 1. Создаём транспорт
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,       // твой Gmail
        pass: process.env.GMAIL_APP_PASS,   // пароль приложения (не обычный пароль!)
      },
    });

    // 2. Определяем письмо
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to,
      subject,
      text,
      html,
    };

    // 3. Отправка
    const info = await transporter.sendMail(mailOptions);
    console.log("Message sent: ", info.messageId);
    return info;
  } catch (error) {
    console.error("Error sending email: ", error);
    throw error;
  }
};