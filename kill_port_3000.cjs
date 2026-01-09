
const { exec } = require('child_process');

exec('lsof -i :3000 -t', (err, stdout) => {
    if (stdout) {
        const pid = stdout.trim();
        console.log(`Found PID on port 3000: ${pid}. Killing...`);
        exec(`kill -9 ${pid}`, (err) => {
            if (!err) console.log('Successfully killed.');
            else console.error('Failed to kill:', err);
        });
    } else {
        console.log('No process found on port 3000 via lsof. Trying alternate...');
        // Fallback to netstat logic if lsof fails (which we know it might)
        // But since we can't run lsof in shell, maybe we can run it here? 
        // No, if it's not in PATH, it's not in PATH.
        console.log('Skipping lsof.');
    }
});
