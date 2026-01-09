const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

class AudioService {
    constructor() {
        // Check for available tools
        this.hasSox = false; // Will be checked dynamically or assumed based on installation
        this.hasMpv = false;
    }

    async playAudio(filePath) {
        return new Promise((resolve, reject) => {
            const player = spawn('mpv', ['--no-terminal', filePath]);

            player.on('close', (code) => {
                if (code === 0) resolve();
                else reject(new Error(`mpv exited with code ${code}`));
            });

            player.on('error', (err) => {
                reject(err);
            });
        });
    }

    async recordAudio(outputPath) {
        return new Promise((resolve, reject) => {
            console.log('Recording... Press Ctrl+C to stop (or wait for silence if configured).');
            // Using sox (rec) to record until silence
            // rec output.wav silence 1 0.1 3% 1 3.0 3%
            // This records until 3 seconds of silence.

            const recorder = spawn('rec', [
                outputPath,
                'silence', '1', '0.1', '3%', '1', '2.0', '3%'
            ]);

            // If user wants to stop manually, we might need to handle SIGINT in the parent and kill this process.
            // But for now, let's rely on silence detection.

            recorder.stderr.on('data', (data) => {
                // rec writes progress to stderr
                // console.log(`Recorder: ${data}`); 
            });

            recorder.on('close', (code) => {
                if (code === 0) resolve(outputPath);
                else reject(new Error(`rec exited with code ${code}`));
            });

            recorder.on('error', (err) => {
                console.error('Failed to start recorder:', err);
                reject(err);
            });
        });
    }
}

module.exports = new AudioService();
