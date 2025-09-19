import {
  addNewUser,
  changePassword,
  deleteAllUsers,
  deleteById,
  findUserById,
  getAllUsers,
  updateByID,
} from "../controllers/users.js";

import express from "express";

const router = express.Router();

router.route("/").get(getAllUsers).post(addNewUser).delete(deleteAllUsers);

router.route("/:id").get(findUserById).delete(deleteById).patch(updateByID);
router.route("/forgot").patch(changePassword);
export default router;
