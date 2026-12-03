// Build step: copies the client script into build/ (the server serves it from there).
import { mkdirSync, copyFileSync } from 'node:fs';
mkdirSync('build', { recursive: true });
copyFileSync('src/app.js', 'build/app.js');
console.log('built build/app.js');
