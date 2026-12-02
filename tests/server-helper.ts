import { spawn, type ChildProcess } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import path from 'node:path';
export async function startTestServer(extra: Record<string, string> = {}) {
  const testRoot = path.resolve('output/tests');
  await mkdir(testRoot, { recursive: true });
  const directory = await mkdtemp(path.join(testRoot, 'ocean-'));
  const child = spawn(process.execPath, ['scripts/start.mjs'], { cwd: process.cwd(), windowsHide: true, env: { ...process.env, NODE_ENV: 'production', HOST: '127.0.0.1', PORT: '0', PUBLIC_SITE_URL: 'http://localhost:3000', DATA_DIRECTORY: directory, TRUST_PROXY: 'false', RESEND_API_KEY: '', PUBLIC_TURNSTILE_SITE_KEY: '', CLOUDFLARE_TURNSTILE_SECRET_KEY: '', ...extra }, stdio: ['ignore', 'pipe', 'pipe'] });
  const base = await new Promise<string>((resolve, reject) => {
    let output = '';
    let errors = '';
    const timer = setTimeout(() => { child.kill(); reject(new Error('Test server startup timed out')); }, 15000);
    child.stderr?.on('data', chunk => { errors += chunk.toString(); });
    child.stdout?.on('data', chunk => { output += chunk.toString(); const match = output.match(/http:\/\/127\.0\.0\.1:\d+/); if (match) { clearTimeout(timer); resolve(match[0]); } });
    child.once('error', error => { clearTimeout(timer); reject(error); });
    child.once('exit', code => { clearTimeout(timer); if (!output.includes('http://')) reject(new Error(`Test server exited (${code}): ${errors}`)); });
  });
  return { base, directory, child, async stop() {
    await stopChild(child);
    // Recursive cleanup is constrained to the test workspace we created.
    const relative = path.relative(testRoot, directory);
    if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Unsafe test cleanup path');
    await rm(directory, { recursive: true, force: true });
  } };
}
async function stopChild(child: ChildProcess) {
  if (child.exitCode !== null) return;
  const stopped = once(child, 'exit');
  child.kill();
  await stopped;
}
