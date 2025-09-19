import { User } from "../models/user.js";

export const getAllUsers = async (req, res) => {
  const allUsers = await User.find();
  if (allUsers.length == 0) {
    return res.status(404).json({ msg: "No user found" });
  }
  return res.status(200).json({ msg: "success", users: allUsers });
};
export const addNewUser = async (req, res) => {
  const body = req.body;
  if (
    !body ||
    !body.email ||
    !body.first_name ||
    !body.last_name ||
    !body.gender ||
    !body.job_title
  ) {
    return res.status(400).json({ msg: "all field are require" });
  }

  const userExist = await User.findOne({ email: req.body.email });
  if (userExist) {
    res.status(409).json({ msg: "User with this email already exists" });
  }

  const result = await User.create({
    firstName: body?.first_name,
    lastName: body?.last_name,
    email: body?.email,
    jobTitle: body?.job_title,
    gender: body?.gender,
  });
  console.log("result", result);
  return res.status(201).json({ msg: "success" });
};

export const deleteAllUsers = async (req, res) => {
  const allUsers = await User.find();
  await User.deleteMany();
  if (allUsers.length === 0) {
    return res.status(404).json({ msg: "no user exits" });
  }
  return res.status(200).json({ msg: "success" });
};
export const findUserById = async (req, res) => {
  const user = await User.findById(req.params.id);
  console.log(user);
  if (!user) {
    return res.status(404).json({ msg: "user Doesnot Exits" });
  }

  return res.status(200).json({ msg: " success", user: user });
};

export const updateByID = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, {
    firstName: "hamza",
  });
  if (!user) {
    return res.status(404).json({ msg: "user Doesnot Exits" });
  }

  return res.status(200).json({ msg: " success", user: user });
};

export const deleteById = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res.status(404).json({ msg: "user Doesnot Exits" });
  }
  x;
  res.status(200).json({ status: "success" });
};

export const changePassword = async (req, res) => {
  const user = req.body;
  await User.findOne();
};
