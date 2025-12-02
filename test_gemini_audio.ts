import { GoogleGenerativeAI } from "@google/generative-ai";
import * as fs from 'fs';
import * as path from 'path';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

async function testAudio() {
    console.log("Testing Gemini Audio Generation...");
    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash-exp",
            generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: {
                            voiceName: "Puck",
                        },
                    },
                },
            } as any
        });

        const prompt = "This is a test of the Gemini Audio generation capabilities.";
        console.log("Sending prompt:", prompt);

        const result = await model.generateContent(prompt);
        const response = await result.response;

        console.log("Response received.");

        const candidates = response.candidates;
        if (candidates && candidates.length > 0) {
            const parts = candidates[0].content.parts;
            const audioPart = parts.find((p: any) => p.inlineData && p.inlineData.mimeType.startsWith("audio"));

            if (audioPart && audioPart.inlineData) {
                console.log("Audio part found. MimeType:", audioPart.inlineData.mimeType);
                const base64Audio = audioPart.inlineData.data;
                const outputPath = path.join(process.cwd(), 'test_audio.wav');
                fs.writeFileSync(outputPath, Buffer.from(base64Audio, 'base64'));
                console.log("Audio saved to:", outputPath);
            } else {
                console.log("No audio part found. Parts:", JSON.stringify(parts, null, 2));
            }
        } else {
            console.log("No candidates found.");
        }

    } catch (error) {
        console.error("Test failed:", error);
    }
}

testAudio();
