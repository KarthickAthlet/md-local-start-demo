# md-local-start-demo

A tiny server-rendered app for testing MergeDelta's "Local builds only" setup with a start command.

- `npm ci` installs nothing (no dependencies).
- `npm run build` writes `build/app.js`.
- `npm run start` serves the page on `$PORT` (default 3000).

<!-- Temporary MergeDelta v1.13.0 scan verification -->
