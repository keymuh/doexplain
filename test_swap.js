const fs = require('fs');
const path = require('path');

// Mock data from previous log: 0, 0, 63, 0, 63, 0...
// 63, 0 -> 0x3F, 0x00
// Little Endian: 0x003F = 63 (Quiet)
// Big Endian: 0x3F00 = 16128 (Loud)

const buffer = Buffer.from([0, 0, 63, 0, 63, 0, 225, 255]);

console.log("Original (LE interpretation):");
for (let i = 0; i < buffer.length; i += 2) {
    console.log(buffer.readInt16LE(i));
}

console.log("\nSwapped (BE to LE conversion):");
const swapped = Buffer.alloc(buffer.length);
for (let i = 0; i < buffer.length; i += 2) {
    swapped.writeInt16LE(buffer.readInt16BE(i), i);
}

for (let i = 0; i < swapped.length; i += 2) {
    console.log(swapped.readInt16LE(i));
}
