const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

// Manually read .env.local
try {
    const envPath = path.join(__dirname, '.env.local');
    if (fs.existsSync(envPath)) {
        const envConfig = fs.readFileSync(envPath, 'utf8');
        envConfig.split('\n').forEach(line => {
            const [key, value] = line.split('=');
            if (key && value) {
                process.env[key.trim()] = value.trim();
            }
        });
    }
} catch (e) {
    console.warn("Could not read .env.local", e);
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

async function testAudioGeneration() {
    console.log("Testing Gemini TTS Generation...");

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash-preview-tts", // Correct model for TTS
        generationConfig: {
            responseModalities: ["AUDIO"],
            responseMimeType: "audio/mp3",
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: {
                        voiceName: "Fenrir",
                    },
                },
            },
        }
    });


    const prompt = "This is a test of the emergency broadcast system. This is only a test.";

    try {
        console.log("Attempting generation...");
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const candidates = response.candidates;

        if (candidates && candidates.length > 0) {
            const parts = candidates[0].content.parts;
            const audioPart = parts.find(p => p.inlineData && p.inlineData.mimeType.startsWith("audio"));

            if (audioPart) {
                console.log("Audio generated!");
                console.log("MimeType:", audioPart.inlineData.mimeType);
                console.log("Data Length:", audioPart.inlineData.data.length);

                const buffer = Buffer.from(audioPart.inlineData.data, 'base64');
                fs.writeFileSync('test_output.bin', buffer);
                console.log("Saved to test_output.bin");
            } else {
                console.log("No audio part found.");
                console.log(JSON.stringify(candidates, null, 2));
            }
        }
    } catch (error) {
        console.error("Generation failed:", error);
    }
}

testAudioGeneration();
