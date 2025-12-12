import { sendEmail } from "../business_logic/emailService.js";

export const sendTestEmail = async (req, res) => {
  try {
    const { to, subject, text, html } = req.body;

    if (!to) {
      return res.status(400).json({ message: "Не указан получатель (to)" });
    }

    await sendEmail({ to, subject, text, html });

    return res.status(200).json({ message: "Письмо успешно отправлено" });
  } catch (error) {
    console.error("Error sending email: ", error);
    return res.status(500).json({ message: error.message });
  }
};
