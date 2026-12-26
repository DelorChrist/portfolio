import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function loadEnvFile(filePath) {
  const vars = {};
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim();
    vars[key] = val;
  }
  return vars;
}

const stageDir = process.argv[2];
if (!stageDir || !fs.existsSync(stageDir)) {
  console.error('Dossier stage manquant.');
  process.exit(1);
}

const envPath = path.join(rootDir, '.env.deploy');
const cfg = loadEnvFile(envPath);

if (!cfg.FTP_HOST || !cfg.FTP_USER || !cfg.FTP_PASSWORD || !cfg.FTP_REMOTE_DIR || cfg.FTP_PASSWORD.includes('VOTRE_MOT_DE_PASSE')) {
  console.error('Veuillez renseigner FTP_HOST, FTP_USER, FTP_PASSWORD et FTP_REMOTE_DIR dans .env.deploy');
  process.exit(1);
}

let ftp;
try {
  ftp = await import('basic-ftp');
} catch {
  console.error('Le paquet "basic-ftp" n est pas installe. Lance: npm install -D basic-ftp');
  process.exit(1);
}

const client = new ftp.Client(30000);
client.ftp.verbose = false;

try {
  console.log(`Connexion FTP a ${cfg.FTP_HOST}...`);
  await client.access({
    host: cfg.FTP_HOST,
    port: Number(cfg.FTP_PORT || 21),
    user: cfg.FTP_USER,
    password: cfg.FTP_PASSWORD,
    secure: true,
    secureOptions: { rejectUnauthorized: false },
  });

  const remoteDir = cfg.FTP_REMOTE_DIR.replace(/\/+$/, '');
  await client.ensureDir(remoteDir);

  console.log(`Envoi des fichiers vers ${remoteDir}...`);
  await client.uploadFromDir(stageDir, remoteDir);

  // Touch tmp/restart.txt so o2switch Passenger/LiteSpeed restarts the Node.js app automatically
  const tmpLocal = path.join(stageDir, 'restart.txt');
  fs.writeFileSync(tmpLocal, `restarted at ${new Date().toISOString()}\n`);
  await client.ensureDir(`${remoteDir}/tmp`);
  await client.uploadFrom(tmpLocal, `${remoteDir}/tmp/restart.txt`);
  fs.unlinkSync(tmpLocal);

  console.log('Upload termine et redemarrage Passenger declenche (tmp/restart.txt).');

  if (cfg.LIVE_URL) {
    const healthUrl = `${cfg.LIVE_URL.replace(/\/+$/, '')}/api/health`;
    await new Promise((r) => setTimeout(r, 3000));
    try {
      const res = await fetch(healthUrl);
      console.log(`Verification ${healthUrl} -> HTTP ${res.status}`);
    } catch (err) {
      console.log(`Verification ${healthUrl} ignoree: ${err.message}`);
    }
  }
} finally {
  client.close();
}
