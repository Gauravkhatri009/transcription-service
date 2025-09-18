import express from "express";
import transcriptionRoutes from "./routes/transcriptionRoutes";

const app = express();

app.use(express.json());
app.use("/api", transcriptionRoutes);

export default app;
