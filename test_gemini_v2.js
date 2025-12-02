const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

// Initialize Gemini
const envFile = path.join(__dirname, '.env.local');
let apiKey = process.env.GEMINI_API_KEY;

if (fs.existsSync(envFile)) {
    const envConfig = fs.readFileSync(envFile, 'utf8');
    const match = envConfig.match(/GEMINI_API_KEY=(.*)/);
    if (match) {
        apiKey = match[1].trim();
    }
}

const genAI = new GoogleGenerativeAI(apiKey || "");

async function runTest() {
    // Using the user's exact model string
    const modelName = "gemini-2.5-flash-preview-tts";

    console.log(`Attempting with model: ${modelName}`);

    const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: {
                        voiceName: "Kore",
                    },
                },
            },
        }
    });

    const prompt = "Say cheerfully: Have a wonderful day!";

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        console.log("Response received");

        const candidates = response.candidates;
        if (candidates && candidates.length > 0) {
            const parts = candidates[0].content.parts;
            const audioPart = parts.find((p) => p.inlineData && p.inlineData.mimeType.startsWith("audio"));
            if (audioPart) {
                console.log("Audio generated successfully!");
                const base64Data = audioPart.inlineData.data;
                const buffer = Buffer.from(base64Data, 'base64');
                console.log("Buffer length:", buffer.length);
                console.log("First 50 bytes:", buffer.subarray(0, 50).join(', '));

                const outputPath = path.join(__dirname, 'gemini_v2_test.wav');
                // Use the writeWavFile helper if I had it here, but for now just raw dump or use the one I added?
                // I'll just write raw PCM to see if it's different.
                fs.writeFileSync(outputPath, buffer);
                console.log("Saved raw PCM to", outputPath);
            } else {
                console.log("No audio part found.");
            }
        }
    } catch (e) {
        console.error("Error:", e.message);
    }
}

runTest();
