import { GoogleGenerativeAI } from "@google/generative-ai";
import * as fs from 'fs';
import * as path from 'path';

export type PipelineStage =
    | "topic-understanding"
    | "research"
    | "deck-generation"
    | "script-storyboard"
    | "video-generation"
    | "export"
    | "complete";

export interface PipelineUpdate {
    stage: PipelineStage;
    progress: number;
    message: string;
    data?: any;
    deck?: any;
    script?: string;
    research?: any;
    audioUrl?: string;
}

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const EDU_GUIDE_PERSONA = `
You are EduGuide, an elite educational content strategist. Your goal is to create "Master Class" quality explainer videos.
Your content must be:
1. HIGHLY STRUCTURED: Follow a strict logical flow (Hook -> Thesis -> Deep Dive -> Conclusion).
2. DATA-DRIVEN: Every claim must be backed by specific numbers, dates, or statistics.
3. VISUALLY RICH: You think in images, charts, and maps.
4. TONE-ADAPTIVE: You perfectly match the user's requested persona (e.g., "Sarcastic Expert" or "Calm Documentary").
`;

export async function* runPipeline(topic: string, options: any): AsyncGenerator<PipelineUpdate, any, unknown> {
    // Use available model
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-001", systemInstruction: EDU_GUIDE_PERSONA });

    // Stage 1: Topic Understanding & Structure Planning
    yield { stage: "topic-understanding", progress: 10, message: `EduGuide is structuring the narrative for: ${topic}...` };

    let topicAnalysis;
    try {
        const isDeepDive = options.length === "long";
        const isMedium = options.length === "medium";

        let structureCount = 8; // Short
        if (isMedium) structureCount = 10;
        if (isDeepDive) structureCount = 20;

        const prompt1 = `Analyze the topic "${topic}" for a ${options.length} ${options.type} explainer.
    Style: ${options.style}. Theme: ${options.theme}.
    
    Output a JSON object with:
    - objectives: array of 3 key learning objectives
    - tone: suggested narrative tone based on "${options.style}"
    - targetAudience: string description
    - keyThemes: array of 3-5 themes
    - structureOutline: array of ${structureCount} section titles following a logical flow (Hook -> Thesis -> Deep Dive -> Conclusion).
      ${isDeepDive ? "CRITICAL: This is a DEEP DIVE. You MUST generate 20 distinct sections to cover every angle." : ""}
      `;

        const result1 = await generateWithRetry(model, prompt1);
        const text1 = result1.response.text();
        topicAnalysis = extractJSON(text1);
        if (!topicAnalysis) throw new Error("Failed to parse topic analysis");
    } catch (e) {
        console.error("Stage 1 Error", e);
        topicAnalysis = { objectives: ["Error analyzing topic"], tone: "Neutral", structureOutline: [] };
    }

    // Stage 2: Deep Research & Fact Gathering
    yield { stage: "research", progress: 30, message: "Gathering statistics, dates, and case studies..." };

    let researchData;
    try {
        const prompt2 = `Act as a lead researcher. Based on "${topic}" and this outline: ${JSON.stringify(topicAnalysis.structureOutline)},
    generate a dense research summary.
    CRITICAL: You must find SPECIFIC numbers, dates, and percentages.
    
    Output a JSON object with:
    - sources: array of 3-5 credible source types
    - keyStats: array of { label: string, value: string, context: string } (e.g., { label: "GDP Growth", value: "5.2%", context: "2023 Annual Report" })
    - timeline: array of { date: string, event: string }
    - expertQuotes: array of { author: string, quote: string }`;

        const result2 = await generateWithRetry(model, prompt2);
        const text2 = result2.response.text();
        researchData = extractJSON(text2);
    } catch (e) {
        console.error("Stage 2 Error", e);
        researchData = { sources: [], keyStats: [], timeline: [] };
    }

    // Helper to extract JSON
    function extractJSON(text: string) {
        try {
            let cleanText = text.replace(/```json\n?|`\n?```/g, "").trim();
            const firstOpen = cleanText.indexOf('{');
            const lastClose = cleanText.lastIndexOf('}');
            if (firstOpen !== -1 && lastClose !== -1) {
                cleanText = cleanText.substring(firstOpen, lastClose + 1);
            }
            return JSON.parse(cleanText);
        } catch (e: any) {
            console.error("JSON Parse Error:", e.message);
            // Attempt basic repair: unquoted keys
            try {
                let cleanText = text.replace(/```json\n?|`\n?```/g, "").trim();
                const firstOpen = cleanText.indexOf('{');
                const lastClose = cleanText.lastIndexOf('}');
                if (firstOpen !== -1 && lastClose !== -1) {
                    cleanText = cleanText.substring(firstOpen, lastClose + 1);
                }
                // Fix unquoted keys
                const repaired = cleanText.replace(/([{,]\s*)([a-zA-Z0-9_]+?)\s*:/g, '$1"$2":');
                return JSON.parse(repaired);
            } catch (retryError) {
                console.error("JSON Repair Failed.");
                if (e.message.includes("position")) {
                    const match = e.message.match(/position (\d+)/);
                    if (match) {
                        const pos = parseInt(match[1]);
                        const start = Math.max(0, pos - 50);
                        const end = Math.min(text.length, pos + 50);
                        console.error("Error Context:", text.substring(start, end));
                    }
                }
                return null;
            }
        }
    }

    // Stage 3: Advanced Deck Generation
    yield { stage: "deck-generation", progress: 50, message: "Designing slides, charts, and maps..." };

    let deck: { slides: any[] } = { slides: [] };
    try {
        const isDeepDive = options.length === "long";
        const isMedium = options.length === "medium";

        if (isDeepDive || isMedium) {
            // CHUNKED GENERATION
            const sections = topicAnalysis.structureOutline || [];
            const batchSize = 2;

            for (let i = 0; i < sections.length; i += batchSize) {
                const batchSections = sections.slice(i, i + batchSize);
                const currentBatchNum = Math.floor(i / batchSize) + 1;
                const totalBatches = Math.ceil(sections.length / batchSize);

                yield { stage: "deck-generation", progress: 50 + (currentBatchNum / totalBatches) * 20, message: `Designing Part ${currentBatchNum} of ${totalBatches}...` };

                const prompt3Batch = `Create presentation slides for the following sections of "${topic}":
                ${JSON.stringify(batchSections)}

                Context: This is Part ${currentBatchNum} of a ${totalBatches}-part Deep Dive.
                Format: ${options.type}. Style: ${options.style}.
                Research Data: ${JSON.stringify(researchData?.keyStats || [])}

                CRITICAL INSTRUCTION:
                - Generate EXACTLY 8 slides per section.
                - Focus on HIGH-FIDELITY VISUALS.
                - **NO DIAGRAMS OR CHARTS**.
                - **USE ABSTRACT/PHOTOREALISTIC IMAGERY**.

                Output VALID JSON object with a "slides" array. Each slide object must have:
                - type: 'infographic' | 'photo' | 'title' | 'stat' | 'quote' | 'map' | 'split-dark'
                  - title: string (Short headline)
                  - content: string (MAX 15 words. Key insight.)
                  - visualPrompt: Detailed image prompt.
                  - statistics: optional array of { label: string, value: string }
                - speakerNotes: string (The exact script line for this slide, approx 60-80 words. BE DETAILED.)`;

                const resultBatch = await generateWithRetry(model, prompt3Batch);
                const textBatch = resultBatch.response.text();
                const batchData = extractJSON(textBatch);

                if (batchData && batchData.slides) {
                    deck.slides = [...deck.slides, ...batchData.slides];
                }
            }
        } else {
            // SINGLE PASS
            const slideCount = 10;
            const prompt3 = `Create a MASTER CLASS presentation deck for "${topic}".
            Format: ${options.type}. Length: ${options.length} (TARGET: EXACTLY ${slideCount} SLIDES).
            Style: ${options.style}.
            Research Data: ${JSON.stringify(researchData?.keyStats || [])}
            Structure: ${JSON.stringify(topicAnalysis?.structureOutline || [])}
            
            CRITICAL INSTRUCTION:
            - Focus on HIGH-FIDELITY VISUALS.
            - **NO DIAGRAMS OR CHARTS**.
            - **USE ABSTRACT/PHOTOREALISTIC IMAGERY**.
            
            Output VALID JSON object with a "slides" array. Each slide object must have:
            - type: 'infographic' | 'photo' | 'title' | 'stat' | 'quote' | 'map' | 'split-dark'
              - title: string (Short headline)
              - content: string (MAX 15 words. Key insight.)
              - visualPrompt: Detailed image prompt.
              - statistics: optional array of { label: string, value: string }
            - speakerNotes: string (The exact script line for this slide, approx 40-60 words)`;

            const result3 = await generateWithRetry(model, prompt3);
            const text3 = result3.response.text();
            const singlePassDeck = extractJSON(text3);
            if (singlePassDeck && singlePassDeck.slides) {
                deck.slides = singlePassDeck.slides;
            }
        }

        if (!deck || !deck.slides || deck.slides.length === 0) {
            throw new Error("Invalid deck structure generated");
        }

        // Enhance deck with Pollinations.ai images
        if (deck.slides) {
            deck.slides = deck.slides.map((slide: any) => {
                let promptSuffix = "photorealistic 4k highly detailed sharp focus cinematic lighting no text textless clean";
                if (slide.type === 'stat') promptSuffix = "minimal abstract 3D geometric shapes dark background 8k";
                if (slide.type === 'map') promptSuffix = "high resolution satellite map view detailed earth texture";

                const safePrompt = encodeURIComponent(`${slide.visualPrompt} ${promptSuffix}`);
                const seed = Math.floor(Math.random() * 1000);
                slide.imageUrl = `https://image.pollinations.ai/prompt/${safePrompt}?width=1920&height=1080&seed=${seed}&nologo=true`;
                return slide;
            });
        }

    } catch (e) {
        console.error("Stage 3 Error", e);
        deck = { slides: [{ title: "Error", content: "Failed to generate deck.", type: "title" }] };
    }

    // Stage 4: Script & Audio (Gemini TTS v2)
    yield { stage: "script-storyboard", progress: 70, message: "Synthesizing narration audio (Gemini Voice)..." };

    let script = "";
    let audioUrl = "";
    try {
        // Compile full script from speaker notes
        script = deck.slides.map((s: any) => s.speakerNotes || "").join(" ");

        if (!script || script.trim().length === 0) {
            script = "Welcome to this explainer video. Let's dive in.";
        }

        // Generate Audio URL (Gemini TTS v2)
        if (script.length > 0) {
            console.log("Starting Gemini TTS generation (v2)...");

            const isPodcast = options.type === "podcast";

            let ttsPrompt = "";
            if (isPodcast) {
                ttsPrompt = `Generate a podcast-style audio conversation based on this script. 
                 Use two distinct voices (Speaker 1 and Speaker 2) to make it engaging and dynamic.
                 
                 Script:
                 ${script}`;
            } else {
                ttsPrompt = `Generate a professional, single-speaker narration audio for this video script.
                 Voice: Professional, Clear, Engaging.
                 
                 Script:
                 ${script}`;
            }

            try {
                // Use the preview model specifically for TTS
                const audioModel = genAI.getGenerativeModel({
                    model: "gemini-2.5-flash-preview-tts",
                    generationConfig: {
                        responseModalities: ["AUDIO"],
                        speechConfig: {
                            voiceConfig: {
                                prebuiltVoiceConfig: {
                                    voiceName: isPodcast ? "Aoede" : "Fenrir", // Aoede (Deep), Kore (Calm), Puck (Energetic), Charon (Deep), Fenrir (Deep)
                                },
                            },
                        },
                    } as any
                });

                const result = await generateWithRetry(audioModel, ttsPrompt);
                const response = await result.response;

                const candidates = response.candidates;
                if (candidates && candidates.length > 0) {
                    const parts = candidates[0].content.parts;
                    const audioPart = parts.find((p: any) => p.inlineData && p.inlineData.mimeType.startsWith("audio"));

                    if (audioPart && audioPart.inlineData) {
                        const base64Audio = audioPart.inlineData.data;

                        // Convert PCM to MP3 using lamejs
                        // Note: lamejs module export is broken in this environment, so we load the bundle manually.
                        const lamePath = path.join(process.cwd(), 'node_modules', 'lamejs', 'lame.all.js');
                        const lameCode = fs.readFileSync(lamePath, 'utf8');
                        // @ts-ignore
                        eval(lameCode);
                        // @ts-ignore
                        const lame = new lamejs();

                        const sampleRate = 24000;
                        const channels = 1;
                        const kbps = 128;

                        const mp3encoder = new lame.Mp3Encoder(channels, sampleRate, kbps);
                        const mp3Data = [];

                        const pcmBuffer = Buffer.from(base64Audio, 'base64');
                        // lamejs expects Int16Array
                        const samples = new Int16Array(pcmBuffer.buffer, pcmBuffer.byteOffset, pcmBuffer.length / 2);

                        const mp3buf = mp3encoder.encodeBuffer(samples);
                        if (mp3buf.length > 0) {
                            mp3Data.push(mp3buf);
                        }
                        const mp3end = mp3encoder.flush();
                        if (mp3end.length > 0) {
                            mp3Data.push(mp3end);
                        }

                        // Convert Int8Array chunks to Buffer
                        const mp3Blob = Buffer.concat(mp3Data.map((buf: any) => Buffer.from(buf)));

                        const timestamp = Date.now();
                        const audioFileName = `audio_${timestamp}.mp3`;
                        const audioOutputPath = path.join(process.cwd(), 'public', 'audio', audioFileName);

                        // Ensure directory exists
                        const audioDir = path.dirname(audioOutputPath);
                        if (!fs.existsSync(audioDir)) {
                            fs.mkdirSync(audioDir, { recursive: true });
                        }

                        fs.writeFileSync(audioOutputPath, mp3Blob);
                        console.log("Gemini TTS complete. Saved MP3 to:", audioOutputPath);

                        audioUrl = `/audio/${audioFileName}`;
                    } else {
                        console.warn("No audio part found in Gemini response.");
                    }
                }

            } catch (ttsError) {
                console.error("Gemini TTS failed:", ttsError);
            }
        } else {
            console.warn("Script is empty, skipping TTS.");
        }

    } catch (e) {
        console.error("Script/TTS Error", e);
        script = "Script generation failed.";
    }

    yield {
        stage: "complete",
        progress: 100,
        message: "Video generation complete!",
        deck,
        script,
        research: researchData,
        audioUrl
    };
}

// Helper to retry Gemini API calls on overload (429/503)
async function generateWithRetry(model: any, prompt: string, retries = 3, delay = 2000): Promise<any> {
    try {
        return await model.generateContent(prompt);
    } catch (error: any) {
        const isOverload = error.message?.includes("429") || error.message?.includes("503") || error.status === 429 || error.status === 503;
        if (retries > 0 && isOverload) {
            console.warn(`Gemini API Overload (${error.status}). Retrying in ${delay}ms... (${retries} attempts left)`);
            await new Promise(resolve => setTimeout(resolve, delay));
            return generateWithRetry(model, prompt, retries - 1, delay * 2);
        }
        throw error;
    }
}
