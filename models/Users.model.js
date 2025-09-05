import { DataTypes } from "sequelize";
import sequelize from "./index.js";

const User = sequelize.define(
  "User",
  {
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("admin", "user"),
      defaultValue: "user",
    },
    status: {
      type: DataTypes.TINYINT, // 0 = active, 1 = deactive for soft-delete
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    timestamps: true, // enable createdAt and updatedAt
    createdAt: "created_at", // rename createdAt column
    updatedAt: "updated_at", // rename updatedAt column
    tableName: "users", // optional, specify table name
  }
);

export default User;
