import { ratingRepository } from "../data_access/ratingRepository.js";

export const ratingService = {
  addRating: async (productId, userId, score) => {
    if (!productId || !userId || typeof score !== "number" || score < 1 || score > 5) {
      throw new Error("Invalid rating data");
    }

    const ratingItem = await ratingRepository.create({
      product_id: productId,
      user_id: userId,
      score,
    });

    return ratingItem;
  },

  getRatingsByUser: async (userId) => {
    if (!userId) throw new Error("User ID required");
    return await ratingRepository.getByUserId(userId);
  },

  removeRating: async (id) => {
    if (!id) throw new Error("Rating ID required");
    return await ratingRepository.delete(id);
  },
};
