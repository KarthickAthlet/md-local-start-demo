// A tiny server-rendered page. Listens on the PORT environment variable (MergeDelta sets it).
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const port = Number(process.env.PORT || 3000);
const page = () => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Local start demo</title>
  <meta name="description" content="A small server-rendered page used to test MergeDelta local-build onboarding.">
  <style>body{font-family:system-ui,sans-serif;max-width:40rem;margin:2rem auto;padding:0 1rem;line-height:1.5}</style>
</head>
<body>
  <main>
    <h1>Local start demo</h1>
    <p>Rendered by <code>npm run start</code> for the local-build demo.</p>
    <p id="clock">Loading…</p>
  </main>
  <script src="/app.js" defer></script>
</body>
</html>`;

createServer((req, res) => {
  if (req.url === '/app.js') {
    res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8' });
    res.end(readFileSync('build/app.js'));
    return;
  }
  if (req.url === '/' || req.url?.startsWith('/?')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(page());
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
}).listen(port, () => console.log(`listening on ${port}`));
