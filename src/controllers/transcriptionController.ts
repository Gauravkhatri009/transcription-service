import { Request, Response } from "express";
import { processTranscription } from "../services/transcriptionService";
import { TranscriptionRequest, TranscriptionResponse } from "../types/transcription";

export const createTranscription = async (req: Request, res: Response) => {
    try {
        const body: TranscriptionRequest = req.body;

        if (!body.audioUrl) {
            return res.status(400).json({ error: "audioUrl is required" });
        }

        const record = await processTranscription(body.audioUrl);

        const response: TranscriptionResponse = { id: (record as any)._id.toString() };
        res.status(201).json(response);
    } catch (error: any) {
        res.status(500).json({ error: error.message || "Server error" });
    }
};
