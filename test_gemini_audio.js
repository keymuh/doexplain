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

async function testAudio() {
    console.log("Testing Gemini Audio Generation...");
    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash-exp",
            generationConfig: {
                // responseModalities: ["AUDIO"], // Try without this, or maybe it's required but the model rejects it?
                // Actually, if I remove it, it defaults to TEXT.
                // Let's try keeping it but maybe the value is case sensitive? "audio"?
                responseModalities: ["audio"],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: {
                            voiceName: "Puck",
                        },
                    },
                },
            }
        });

        const prompt = "This is a test of the Gemini Audio generation capabilities.";
        console.log("Sending prompt:", prompt);

        const result = await model.generateContent(prompt);
        const response = await result.response;

        console.log("Response received.");

        const candidates = response.candidates;
        if (candidates && candidates.length > 0) {
            const parts = candidates[0].content.parts;
            const audioPart = parts.find((p) => p.inlineData && p.inlineData.mimeType.startsWith("audio"));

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
