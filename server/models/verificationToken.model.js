import { DataType } from "sequelize";
import sequelize from "./db.js";

const VerificationToken = sequelize.defind("verificationToken", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
  },
  token: {
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  },
  userId: {
    type: DataType.INTEGER,
    allowNull: false,
    reference: {
      model: "users",
      key: "id",
    },
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
});

export default VerificationToken;
