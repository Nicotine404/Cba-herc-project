import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

const distDir = path.join(__dirname, 'dist');
const serveRoot =
  process.env.NODE_ENV === 'production' && fs.existsSync(distDir)
    ? distDir
    : __dirname;

const staticDirs = ['css', 'js', 'pages', 'assets'];
for (const dir of staticDirs) {
  const dirPath = path.join(serveRoot, dir);
  if (fs.existsSync(dirPath)) {
    app.use(`/${dir}`, express.static(dirPath));
  }
}

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(serveRoot, 'index.html'));
});

app.use((_req, res) => {
  res.status(404).sendFile(path.join(serveRoot, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Aula STEM Bolivia listening on http://0.0.0.0:${PORT}`);
});
