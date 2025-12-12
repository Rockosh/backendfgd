import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Rating = sequelize.define("Rating", {
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  score: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

Rating.associate = (models) => {
  Rating.belongsTo(models.Product, { foreignKey: "productId" });
  Rating.belongsTo(models.User, { foreignKey: "userId" });
};
