import User from "./user.model.js";
import sequelize from "./db.js";

const Admin = User.init(
  {},
  {
    sequelize,
    scopes: {
      defaultScope: {
        where: {
          type: "admin",
        },
      },
    },
  },
  {
    hooks: {
      beforeCreate: (admin) => {
        admin.type = "admin";
      },
    },
  }
);

export default Admin;
