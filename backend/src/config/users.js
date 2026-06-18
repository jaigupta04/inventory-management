import { USER_ROLES } from "./constants.js";

export const hardcodedUsers = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@inventrack.com",
    password: "Admin@123",
    role: USER_ROLES.ADMIN,
  },
  {
    id: "2",
    name: "Member User",
    email: "member@inventrack.com",
    password: "Member@123",
    role: USER_ROLES.MEMBER,
  },
];
