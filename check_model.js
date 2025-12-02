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

async function listModels() {
    try {
        // This might not be directly exposed on genAI instance in all versions, 
        // but let's try accessing the model manager if possible or just use a known endpoint check.
        // The SDK usually has a `getGenerativeModel` but listing models might require `GoogleAIFileManager` or similar if using the file API, 
        // but for core models, we might just have to guess or check docs.

        // Actually, the SDK doesn't have a simple "listModels" method on the main entry point in all versions.
        // But we can try to just run a basic text generation on gemini-2.0-flash-exp to see if it exists at all.

        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
        const result = await model.generateContent("Hello");
        console.log("gemini-2.0-flash-exp exists and responds to text:", await result.response.text());

    } catch (e) {
        console.error("Error checking model:", e.message);
    }
}

listModels();
