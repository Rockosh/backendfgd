import express from "express";
import cors from "cors";

import userRoutes from "./routes/userRoutes.js"; // <-- важно
import ratingRoutes from "./routes/ratingRoutes.js";
import configEmailRoutes from "./routes/configemail.js";
import requirementsRoutes from "./routes/requirementsRoutes.js";

import { errorHandler } from "./middlewares/errorHandler.js";
import { logger } from "./middlewares/logger.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(logger);

// Путь к пользователям
app.use("/api/user", userRoutes); // <-- именно так
app.use("/api/rating", ratingRoutes);
app.use("/api/email", configEmailRoutes);
app.use("/api/requirements", requirementsRoutes);

app.use(errorHandler);

export default app;
