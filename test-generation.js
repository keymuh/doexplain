const fs = require('fs');

// Native fetch is available in Node 18+

async function testGeneration() {
    console.log("Starting generation test...");
    const response = await fetch('http://localhost:3000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            topic: "The Iceberg Model",
            options: {
                length: "long",
                type: "explainer",
                style: "documentary",
                theme: "dark"
            }
        })
    });

    if (!response.ok) {
        console.error("HTTP Error:", response.status, response.statusText);
        const text = await response.text();
        console.error("Body:", text);
        return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    const logFile = 'response.txt';
    fs.writeFileSync(logFile, ''); // Clear file

    let buffer = "";
    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        buffer += chunk;

        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
            if (line.trim() === "") continue;
            try {
                const json = JSON.parse(line);
                if (json.audioUrl) {
                    console.log("AUDIO URL FOUND! Length:", json.audioUrl.length);
                }
            } catch (e) {
                console.error("Error parsing line:", e);
            }
        }
    }
    console.log("Stream ended. Output saved to " + logFile);
}

testGeneration();
