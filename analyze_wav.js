const fs = require('fs');
const path = require('path');

const audioDir = path.join(process.cwd(), 'public', 'audio');
const files = fs.readdirSync(audioDir);
// Get the most recent wav file
const wavFiles = files.filter(f => f.endsWith('.wav')).sort((a, b) => {
    return fs.statSync(path.join(audioDir, b)).mtimeMs - fs.statSync(path.join(audioDir, a)).mtimeMs;
});

if (wavFiles.length === 0) {
    console.log("No WAV files found.");
    process.exit(0);
}

const latestFile = wavFiles[0];
const filePath = path.join(audioDir, latestFile);
console.log(`Analyzing: ${latestFile}`);

const buffer = fs.readFileSync(filePath);
console.log(`File size: ${buffer.length} bytes`);

// Parse WAV header
const riff = buffer.toString('ascii', 0, 4);
const fileSize = buffer.readUInt32LE(4);
const wave = buffer.toString('ascii', 8, 12);
const fmt = buffer.toString('ascii', 12, 16);
const pcm = buffer.readUInt16LE(20);
const channels = buffer.readUInt16LE(22);
const sampleRate = buffer.readUInt32LE(24);
const byteRate = buffer.readUInt32LE(28);
const blockAlign = buffer.readUInt16LE(32);
const bitsPerSample = buffer.readUInt16LE(34);

console.log(`RIFF: ${riff}`);
console.log(`WAVE: ${wave}`);
console.log(`Format: ${pcm} (1 = PCM)`);
console.log(`Channels: ${channels}`);
console.log(`Sample Rate: ${sampleRate}`);
console.log(`Bits Per Sample: ${bitsPerSample}`);

// Check for data chunk
let offset = 36;
let chunkId = buffer.toString('ascii', offset, offset + 4);
while (chunkId !== 'data' && offset < buffer.length) {
    const chunkSize = buffer.readUInt32LE(offset + 4);
    offset += 8 + chunkSize;
    chunkId = buffer.toString('ascii', offset, offset + 4);
}

if (chunkId === 'data') {
    const dataSize = buffer.readUInt32LE(offset + 4);
    console.log(`Data Chunk Found at offset ${offset}`);
    console.log(`Data Size: ${dataSize} bytes`);

    // Check samples from the middle of the file
    const dataStart = offset + 8;
    const middleOffset = dataStart + Math.floor(dataSize / 2);
    console.log(`Checking 50 samples from offset ${middleOffset}:`);
    let nonZeroCount = 0;
    for (let i = 0; i < 50; i++) {
        if (middleOffset + i * 2 < buffer.length) {
            const sample = buffer.readInt16LE(middleOffset + i * 2);
            console.log(sample);
            if (sample !== 0) nonZeroCount++;
        }
    }
    console.log(`Non-zero samples in this batch: ${nonZeroCount}`);
} else {
    console.log("No data chunk found!");
}
