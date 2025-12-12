import { sequelize } from "../config/db.js";
import Product from "./product.js";
import User from "./user.js";
import { Rating } from "./rating.js"; // вместо Wishlist

const db = {};

db.Product = Product;
db.User = User;
db.Rating = Rating; // добавляем новую модель

db.sequelize = sequelize;

export { db, sequelize };
