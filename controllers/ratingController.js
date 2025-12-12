// controllers/ratingController.js
import { ratingService } from "../business_logic/ratingService.js";

export const addRating = async (req, res) => {
  try {
    const { productId, userId, score } = req.body;
    const ratingItem = await ratingService.addRating(productId, userId, score);

    res.status(201).json({
      message: `Рейтинг добавлен`,
      ratingItem,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || "Internal server error" });
  }
};

export const getRatingsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const ratings = await ratingService.getRatingsByUser(userId);
    res.json(ratings);
  } catch (err) {
    res.status(500).json({ message: err.message || "Internal server error" });
  }
};

export const removeRating = async (req, res) => {
  try {
    const { itemId } = req.params;
    await ratingService.removeRating(itemId);
    res.json({ message: "Рейтинг удален" });
  } catch (err) {
    res.status(500).json({ message: err.message || "Internal server error" });
  }
};
