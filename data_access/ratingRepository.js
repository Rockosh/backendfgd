import { ratings } from "../data/ratingData.js";

export const ratingRepository = {
  create: (data) => {
    const newId = ratings.length ? ratings[ratings.length - 1].id + 1 : 1;
    const newRating = { id: newId, ...data };
    ratings.push(newRating);
    return newRating;
  },
  getByUserId: (userId) => ratings.filter(r => r.userId == userId),
  delete: (id) => {
    const index = ratings.findIndex(r => r.id == id);
    if (index !== -1) ratings.splice(index, 1);
    return true;
  },
};
