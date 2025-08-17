import express from "express";
import cors from "cors";
import taskRoutes from "./routes/tasks";

const app = express();

// ✅ allow your Expo app to call the API (dev: allow all)
app.use(cors());

app.use(express.json());

app.get("/", (_req, res) => res.send("Todo API OK"));
app.use("/api/tasks", taskRoutes);

export default app;
