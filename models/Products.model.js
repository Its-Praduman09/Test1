import { DataTypes } from "sequelize";
import sequelize from "./index.js";

const Product = sequelize.define(
  "Product",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.TINYINT, // 0 = active, 1 = deactive
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    timestamps: true, // enable createdAt and updatedAt
    createdAt: "created_at", // rename createdAt column
    updatedAt: "updated_at", // rename updatedAt column
    tableName: "products", // optional, specify table name
  }
);

export default Product;
