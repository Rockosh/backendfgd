import express from "express";
import cors from "cors";

import productRoutes from "./routes/productRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import accountRoutes from "./routes/userRoutes.js";

import emailRoutes from "./routes/emailRoutes.js";

import { errorHandler } from "./middlewares/errorHandler.js";
import { logger } from "./middlewares/logger.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(logger);

// Қосылған роутерлер
app.use("/api/products", productRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/account", accountRoutes);
app.use("/api/email", emailRoutes);


// Қате өңдеу
app.use(errorHandler);

export default app;