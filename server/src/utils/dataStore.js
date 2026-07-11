import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const SUBMISSIONS_DIR = path.join(DATA_DIR, 'submissions');

const cache = new Map();

// data/*.json dosyasını okur (ilk okumadan sonra bellekte tutar)
export async function loadData(name) {
  if (cache.has(name)) return cache.get(name);
  const raw = await readFile(path.join(DATA_DIR, `${name}.json`), 'utf-8');
  const parsed = JSON.parse(raw);
  cache.set(name, parsed);
  return parsed;
}

// Form gönderimini data/submissions/ altına timestamp'li JSON olarak kaydeder
export async function saveSubmission(type, payload) {
  await mkdir(SUBMISSIONS_DIR, { recursive: true });
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const suffix = randomBytes(3).toString('hex'); // aynı ms'de çakışmayı önle
  const filename = `${type}-${timestamp}-${suffix}.json`;
  const record = {
    type,
    receivedAt: new Date().toISOString(),
    data: payload,
  };
  await writeFile(path.join(SUBMISSIONS_DIR, filename), JSON.stringify(record, null, 2), 'utf-8');
  return filename;
}
