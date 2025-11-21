import "dotenv/config";
import mongoose from "mongoose";

const connectDB = async () => {
  const { CONNECTION_STRING } = process.env;
  if (!CONNECTION_STRING) throw new Error("No CONNECTION_STRING found");

  await mongoose.connect(CONNECTION_STRING);
};

// NOT TO USE THIS closeDB() IN A REAL SERVER
export const closeDB = async () => await mongoose.disconnect();

export default connectDB;
