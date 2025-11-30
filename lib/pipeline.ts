import { GoogleGenerativeAI } from "@google/generative-ai";
import { getAllAudioBase64 } from 'google-tts-api';

export type PipelineStage =
    | "topic-understanding"
    | "research"
    | "deck-generation"
    | "script-storyboard"
    | "video-generation"
    | "export";

export interface PipelineUpdate {
    stage: PipelineStage;
    progress: number;
    message: string;
    data?: any;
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
    // Use available model from list_models.js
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

        const result1 = await model.generateContent(prompt1);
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

        const result2 = await model.generateContent(prompt2);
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
        } catch (e) {
            console.error("JSON Parse Error:", e);
            return null;
        }
    }

    // Stage 3: Advanced Deck Generation
    yield { stage: "deck-generation", progress: 50, message: "Designing slides, charts, and maps..." };

    let deck: { slides: any[] } = { slides: [] };
    try {
        const isDeepDive = options.length === "long";
        const isMedium = options.length === "medium";

        if (isDeepDive || isMedium) {
            // CHUNKED GENERATION FOR DEEP DIVE & MEDIUM
            const sections = topicAnalysis.structureOutline || [];
            const batchSize = 2; // Process 2 sections at a time for better detail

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
                - **NO DIAGRAMS OR CHARTS**: The image generator fails at text.
                - **USE ABSTRACT/PHOTOREALISTIC IMAGERY**.

                Output VALID JSON object with a "slides" array. Each slide object must have:
                - type: 'infographic' | 'photo' | 'title' | 'stat' | 'quote' | 'map' | 'split-dark'
                  - title: string (Short headline)
                  - content: string (MAX 15 words. Key insight.)
                  - visualPrompt: Detailed image prompt.
                  - 'stat': "A minimal abstract 3D background..."
                  - 'map': "A high-resolution satellite map..."
                  - 'infographic': "A clean, modern 3D object..."
                  - 'split-dark': "A dramatic, high-contrast portrait..."
                  - statistics: optional array of { label: string, value: string }
                - speakerNotes: string (The exact script line for this slide, approx 60-80 words. BE DETAILED.)`;

                const resultBatch = await model.generateContent(prompt3Batch);
                const textBatch = resultBatch.response.text();
                const batchData = extractJSON(textBatch);

                if (batchData && batchData.slides) {
                    deck.slides = [...deck.slides, ...batchData.slides];
                }
            }
        } else {
            // SINGLE PASS FOR SHORT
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
              - 'stat': "A minimal abstract 3D background..."
              - 'map': "A high-resolution satellite map..."
              - 'infographic': "A clean, modern 3D object..."
              - 'split-dark': "A dramatic, high-contrast portrait..."
              - statistics: optional array of { label: string, value: string }
            - speakerNotes: string (The exact script line for this slide, approx 40-60 words)`;

            const result3 = await model.generateContent(prompt3);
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
                // Base suffix for all images - emphasizing quality and realism
                let promptSuffix = "photorealistic 4k highly detailed sharp focus cinematic lighting no text textless clean";
                let width = 1280;
                let height = 720;

                if (slide.type === 'infographic' || slide.type === 'stat' || slide.type === 'map') {
                    // Force abstract/clean look for data slides to avoid text generation
                    promptSuffix += " abstract 3D render clean minimalist white background no text no labels no charts no diagrams";
                } else if (slide.type === 'quote') {
                    promptSuffix += " minimal typography portrait photography dark background dramatic lighting";
                } else if (slide.type === 'split-dark') {
                    promptSuffix += " cinematic lighting realistic photography award winning dark mood 8k";
                } else {
                    slide.type = 'photo'; // Default
                    promptSuffix += " cinematic lighting realistic photography award winning 8k masterpiece";
                }

                const encodedPrompt = encodeURIComponent(`${slide.visualPrompt} ${options.style} style ${promptSuffix} `);
                // Use 'flux' model for better quality and realism
                return {
                    ...slide,
                    imageUrl: `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&nologo=true&model=flux`
                };
            });
        }

    } catch (e: any) {
        console.error("Stage 3 Error", e);
        deck = {
            slides: [
                {
                    title: "Generation Error",
                    content: `Failed to generate slides. Error: ${e.message}.`,
                    type: "title",
                    visualPrompt: "Error screen",
                    imageUrl: "https://image.pollinations.ai/prompt/error?width=1280&height=720&nologo=true"
                }
            ]
        };
    }

    // Stage 4: Script & Audio (Using Speaker Notes from Deck)
    yield { stage: "script-storyboard", progress: 70, message: "Synthesizing narration audio..." };

    let script = "";
    let audioUrl = "";
    try {
        // Compile full script from speaker notes
        script = deck.slides.map((s: any) => s.speakerNotes || "").join(" ");

        if (!script || script.trim().length === 0) {
            script = "Welcome to this explainer video. Let's dive in.";
        }

        // Generate Audio URL (TTS) - FULL AUDIO via Base64
        if (script.length > 0) {
            console.log("Starting TTS generation for script length:", script.length);
            const audioBase64List = await getAllAudioBase64(script, {
                lang: 'en',
                slow: false,
                host: 'https://translate.google.com',
                timeout: 20000, // Increased timeout
            });

            console.log("TTS generation complete. Chunks:", audioBase64List.length);

            // Concatenate all base64 strings
            const fullBase64 = audioBase64List.map(item => item.base64).join('');
            console.log("Full Base64 length:", fullBase64.length);

            audioUrl = `data:audio/mp3;base64,${fullBase64}`;
        }

    } catch (e) {
        console.error("Script/TTS Error", e);
        script = "Script generation failed.";
    }

    // Stage 5: Video Generation (Simulated)
    yield { stage: "video-generation", progress: 90, message: "Rendering final explainer..." };
    await new Promise(r => setTimeout(r, 1500));

    // Stage 6: Export
    yield { stage: "export", progress: 100, message: "Finalizing..." };

    const finalData = {
        topicAnalysis,
        researchData,
        deck,
        script,
        videoUrl: "/mock-video.mp4",
        audioUrl
    };

    yield {
        stage: "export",
        progress: 100,
        message: "Generation complete!",
        ...finalData
    };

    return finalData;
}
