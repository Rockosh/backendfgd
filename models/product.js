import { Model, DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

class Product extends Model {
  static associate(models) {
    Product.hasMany(models.Rating, { // вместо Wishlist
      foreignKey: "productId",
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  }
}

Product.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    price: DataTypes.DECIMAL,
    currency: DataTypes.STRING,
    url: DataTypes.STRING,
    image_url: DataTypes.STRING,
    description: DataTypes.TEXT,
  },
  {
    sequelize,
    modelName: "Product",
  }
);

export default Product;
