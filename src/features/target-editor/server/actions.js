'use server';

import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

export async function publishAction(cfg) {
  const dir = path.join(process.cwd(), 'src', 'app', '.data');
  const file = path.join(dir, 'targets.json');
  await mkdir(dir, { recursive: true });
  const data = { lastPublishedAt: Date.now(), cfg };
  await writeFile(file, JSON.stringify(data, null, 2), 'utf8');
  return { ok: true };
}
