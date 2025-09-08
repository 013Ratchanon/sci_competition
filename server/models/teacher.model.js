import { Datatype } from "sequelize";
import User from "./user.model.js";

const Teacher = User.init(
  {
    school: {
      type: Datatype.STRING,
      allowNull: false,
    },
    phone: {
      type: Datatype.STRING,
      allowNull: false,
    },
  },
  {
    scopes: {
      defaultScope: {
        where: {
          type: "teacher",
        },
      },
    },
  },
  {
    hook: {
      beforeCreate: (teacher) => {
        teacher.type = "teacher";
      },
    },
  }
);
export default Teacher;
