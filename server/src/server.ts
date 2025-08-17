import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./config/db";
import app from "./app";

const PORT = process.env.PORT || 8500;
const MONGO_URI = process.env.MONGO_URI!;

(async () => {
  await connectDB(MONGO_URI);
  app.listen(PORT, () => console.log(`🚀 API on http://localhost:${PORT}`));
})();
