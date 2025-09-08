import User from "./user.model.js";

const Judge = User.init(
  {},
  {
    scopes: {
      defaultScope: {
        where: {
          type: "Judge",
        },
      },
    },
  },
  {
    hook: {
      beforeCreate: (Judge) => {
        Judge.type = "Judge";
      },
    },
  }
);

export default Judge;
