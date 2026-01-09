
const { exec } = require('child_process');

function killPort(port) {
    exec(`netstat -nlp | grep :${port}`, (err, stdout) => {
        if (err || !stdout) return;
        const lines = stdout.split('\n');
        lines.forEach(line => {
            const parts = line.split(/\s+/);
            const pidSlashName = parts.find(p => p.includes('/'));
            if (pidSlashName) {
                const pid = pidSlashName.split('/')[0];
                if (pid && !isNaN(parseInt(pid))) {
                    console.log(`Killing PID ${pid} on port ${port}`);
                    try {
                        process.kill(parseInt(pid), 'SIGKILL');
                    } catch (e) { console.error(e.message); }
                }
            }
        });
    });
}

killPort(3000);
killPort(8081);
