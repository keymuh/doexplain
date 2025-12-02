const fs = require('fs');

const buffer = fs.readFileSync('test_output.bin');
console.log(`Buffer length: ${buffer.length}`);

console.log("First 20 bytes (Hex):");
console.log(buffer.subarray(0, 20).toString('hex').match(/../g).join(' '));

// Check for smoothness
console.log("\nAnalyzing smoothness (assuming Little Endian):");
let jumps = 0;
for (let i = 0; i < 100; i += 2) {
    const val1 = buffer.readInt16LE(i);
    const val2 = buffer.readInt16LE(i + 2);
    const diff = Math.abs(val1 - val2);
    if (diff > 5000) { // Arbitrary threshold for "big jump"
        jumps++;
    }
    // console.log(`${val1} -> ${val2} (diff: ${diff})`);
}
console.log(`Big jumps (LE): ${jumps}`);

console.log("\nAnalyzing smoothness (assuming Big Endian):");
jumps = 0;
for (let i = 0; i < 100; i += 2) {
    const val1 = buffer.readInt16BE(i);
    const val2 = buffer.readInt16BE(i + 2);
    const diff = Math.abs(val1 - val2);
    if (diff > 5000) {
        jumps++;
    }
    // console.log(`${val1} -> ${val2} (diff: ${diff})`);
}
console.log(`Big jumps (BE): ${jumps}`);
