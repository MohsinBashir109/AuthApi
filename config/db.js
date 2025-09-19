import mongoose from "mongoose";

const MONGO_URI = "mongodb://127.0.0.1:27017/Crud";

export const connected = async () => {
  try {
    const connect = await mongoose
      .connect(MONGO_URI)
      .then(() => console.log("Db conected"));

    return connect;
  } catch (error) {
    console.error(" MongoDB Connection Error:", error.message);
  }
};
