const { getAllAudioBase64 } = require('google-tts-api');
const fs = require('fs');
const path = require('path');

async function testLongTTS() {
    console.log("Generating long script...");
    // Simulate 160 slides * 60 words = 9600 words (This is HUGE)
    // Let's try a realistic 15 min script: ~2200 words (150 wpm * 15)
    const word = "test ";
    const script = word.repeat(2500); // ~2500 words

    console.log(`Script length: ${script.length} characters`);

    try {
        console.time("TTS Generation");
        const audioBase64List = await getAllAudioBase64(script, {
            lang: 'en',
            slow: false,
            host: 'https://translate.google.com',
            timeout: 60000, // 60 seconds timeout
            splitPunct: ',.?!'
        });
        console.timeEnd("TTS Generation");

        console.log(`Generated ${audioBase64List.length} chunks.`);

        const fullBase64 = audioBase64List.map(item => item.base64).join('');
        console.log(`Total Base64 Length: ${fullBase64.length}`);

        // Check if it's too big for Node buffer
        const buffer = Buffer.from(fullBase64, 'base64');
        console.log(`Total Size in Bytes: ${buffer.length} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);

        // Try writing to file to verify validity
        const outputPath = path.join(__dirname, 'test_audio.mp3');
        fs.writeFileSync(outputPath, buffer);
        console.log(`Saved to ${outputPath}`);

    } catch (e) {
        console.error("TTS Failed:", e);
    }
}

testLongTTS();
