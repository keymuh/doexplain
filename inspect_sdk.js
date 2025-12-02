const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

console.log("Model methods:", Object.keys(model));
console.log("Model prototype methods:", Object.getOwnPropertyNames(Object.getPrototypeOf(model)));

// Check if there's a specific speech capability
try {
    console.log("Checking for speech generation...");
    // Attempting a guess at the API based on common patterns if it exists
    // model.generateSpeech?
} catch (e) {
    console.log("Error:", e);
}
