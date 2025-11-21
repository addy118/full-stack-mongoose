import "dotenv/config";
import { model, Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: String,
  },
  { timestamps: true }
);

const User = model("User", userSchema);
export default User;
