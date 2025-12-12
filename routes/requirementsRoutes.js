import express from "express";
import {
  addRating,
  getRatingsByUser,
  removeRating
} from "../controllers/ratingController.js";

const router = express.Router();

router.post("/add", addRating);

router.get("/:userId", getRatingsByUser);

router.delete("/:itemId", removeRating);

export default router;
