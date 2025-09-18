import User from "./user.model.js";
import sequelize from "./db.js";

const Judge = User.init(
  {},
  {
    sequelize,
    scopes: {
      defaultScope: {
        where: {
          type: "Judge",
        },
      },
    },
  },
  {
    hooks: {
      beforeCreate: (Judge) => {
        Judge.type = "Judge";
      },
    },
  }
);

export default Judge;
