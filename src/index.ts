import express, { type Request, type Response } from "express";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

const { PORT } = process.env;
const app = express();

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "working!" });
});

app.listen(PORT, () => {
  console.log(`Server listening on PORT ${PORT}`);
});
