import { connected } from "../config/db.js";
import express from "express";
import userRoutes from "../routes/users.js";

const PORT = 8000;
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
connected();
app.use("/", userRoutes);

app.listen(PORT, () => console.log("server connected"));
