import { spawn } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const dist = resolve('dist');
const output = join(dist, 'resume.pdf');

const candidates = [
  process.env.CHROME_BIN,
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].filter(Boolean);
const chrome = candidates.find(path => existsSync(path));

if (!chrome) {
  console.error('No Chrome or Chromium binary found. Set CHROME_BIN.');
  process.exit(1);
}
if (!existsSync(join(dist, 'resume', 'index.html'))) {
  console.error('dist/resume/index.html is missing. Run "npm run build" first.');
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  let file = join(dist, path);
  if (!file.startsWith(dist)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});

await new Promise(done => server.listen(0, '127.0.0.1', done));
const { port } = server.address();

const status = await new Promise(done => {
  const child = spawn(
    chrome,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--no-pdf-header-footer',
      `--print-to-pdf=${output}`,
      `http://127.0.0.1:${port}/resume/`,
    ],
    { stdio: 'ignore', timeout: 120000 },
  );
  child.on('error', () => done(1));
  child.on('exit', code => done(code ?? 1));
});
server.close();

if (status !== 0 || !existsSync(output)) {
  console.error('Chrome failed to render the resume PDF.');
  process.exit(1);
}

const pages = (readFileSync(output).toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
if (pages !== 1) {
  console.error(`Resume PDF has ${pages} pages, expected exactly 1. Trim the content or tighten the layout.`);
  process.exit(1);
}

console.log(`Wrote ${output} (1 page)`);
