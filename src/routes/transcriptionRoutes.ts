import express from "express";
import { createTranscription } from "../controllers/transcriptionController";

const router = express.Router();

router.post("/transcription", createTranscription);

export default router;
