import axios from "axios";
import { Transcription } from "../models/Transcription";

const MAX_RETRIES = 3;

export const processTranscription = async (audioUrl: string) => {
    let retries = 0;
    let success = false;

    // Mock download with retry mechanism
    while (!success && retries < MAX_RETRIES) {
        try {
            // Mock download instead of real file fetch
            await axios.get(audioUrl, { timeout: 2000 });
            success = true;
        } catch (error) {
            retries++;
            if (retries === MAX_RETRIES) {
                throw new Error("Failed to download audio after retries");
            }
        }
    }

    // Mock transcription
    const transcription = "transcribed text";

    // Save to DB
    const record = await Transcription.create({
        audioUrl,
        transcription
    });



    return record;
};
