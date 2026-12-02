const { spawn, execSync } = require('child_process');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const backendDir = path.join(rootDir, 'backend');
const isWindows = process.platform === 'win32';

const children = [];
let shuttingDown = false;

/**
 * Terminate a child process and its descendants cleanly across platforms.
 * @param {import('child_process').ChildProcess} child
 */
function killTree(child) {
  if (!child || child.killed || child.exitCode !== null) return;
  try {
    if (isWindows) {
      execSync(`taskkill /pid ${child.pid} /T /F`, { stdio: 'ignore' });
    } else {
      process.kill(-child.pid, 'SIGTERM');
    }
  } catch {
    try {
      child.kill('SIGTERM');
    } catch {
      // Process already exited.
    }
  }
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    killTree(child);
  }
  process.exit(exitCode);
}

function startService(name, command, cwd, { env = process.env, stdio = 'inherit' } = {}) {
  const child = spawn(command, {
    cwd,
    env,
    stdio,
    shell: true,
    detached: !isWindows,
  });

  child.on('exit', (code) => {
    if (shuttingDown) return;
    console.log(`\n[${name}] exited with code ${code ?? 0}. Stopping remaining services...`);
    shutdown(code ?? 0);
  });

  children.push(child);
  return child;
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

const backendEnv = { ...process.env };
// Let backend/.env control the API port even if PORT is set for the frontend dev server.
delete backendEnv.PORT;

// Ignore stdin on nodemon so it does not compete with react-scripts interactive prompts.
startService('backend', 'npm run dev', backendDir, {
  env: backendEnv,
  stdio: ['ignore', 'inherit', 'inherit'],
});
startService('frontend', 'npm start', rootDir);
