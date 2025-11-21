import connectDB, { closeDB } from "../config/mongoose.js";
import User from "../model/User.js";
connectDB();

// const user = await User.create({ name: "addy" });
console.log(await User.find());
closeDB(); // NOT TO CLOSE IN A REAL SERVER
