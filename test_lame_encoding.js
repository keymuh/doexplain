const fs = require('fs');
const path = require('path');
const lamePath = path.join(__dirname, 'node_modules', 'lamejs', 'lame.all.js');
const lameCode = fs.readFileSync(lamePath, 'utf8');
eval(lameCode);
const lame = new lamejs(); // lame.all.js usually exposes 'lamejs' global or similar

// Create dummy PCM data (1 second of silence + 1 second of sine wave)
const sampleRate = 24000;
const duration = 2; // seconds
const numSamples = sampleRate * duration;
const pcmBuffer = new Int16Array(numSamples);

// Generate 440Hz sine wave
for (let i = 0; i < numSamples; i++) {
    if (i < sampleRate) {
        pcmBuffer[i] = 0; // Silence
    } else {
        const t = i / sampleRate;
        pcmBuffer[i] = Math.sin(2 * Math.PI * 440 * t) * 32767;
    }
}

console.log("Encoding PCM to MP3...");
const channels = 1;
const kbps = 128;
console.log("Lame exports:", lame);
console.log("Global lamejs:", lamejs);
const mp3encoder = new lamejs.Mp3Encoder(channels, sampleRate, kbps);
const mp3Data = [];

const mp3buf = mp3encoder.encodeBuffer(pcmBuffer);
if (mp3buf.length > 0) {
    mp3Data.push(mp3buf);
}
const mp3end = mp3encoder.flush();
if (mp3end.length > 0) {
    mp3Data.push(mp3end);
}

const mp3Blob = Buffer.concat(mp3Data.map(buf => Buffer.from(buf)));
console.log(`MP3 created! Size: ${mp3Blob.length} bytes`);

fs.writeFileSync('test_lame_output.mp3', mp3Blob);
console.log("Saved to test_lame_output.mp3");
