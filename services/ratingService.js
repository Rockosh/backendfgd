import { ratingRepository } from "../data_access/ratingRepository.js";
import { productRepository } from "../data_access/productRepository.js";

export const ratingService = {
  addRating: async (productId, userId, score) => {
    const product = await productRepository.getById(productId);
    if (!product) throw new Error("Product not found");

    const rating = await ratingRepository.create({
      product_id: productId,
      user_id: userId,
      score
    });

    return { product, rating };
  },

  getRatingsByUser: async (userId) => {
    return await ratingRepository.getByUserId(userId);
  },

  deleteRating: async (ratingId) => {
    return await ratingRepository.delete(ratingId);
  }
};
