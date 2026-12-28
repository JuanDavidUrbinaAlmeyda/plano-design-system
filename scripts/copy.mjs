/**
 * Copies Plano into an app, or checks that the app's copy is up to date.
 *   npm run copy -- ../travel-expenses-ai/web/src/plano
 *   npm run copy -- ../travel-expenses-ai/web/src/plano --check
 * Each app keeps its own copy, so it can be cloned and run without this repository.
 */
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const [target, flag] = process.argv.slice(2);
if (!target || path.basename(target) !== 'plano') {
  console.error('Give the path of the app’s "plano" folder.');
  process.exit(1);
}
const to = path.resolve(target);
const from = path.join(root, 'src');
const { version } = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const note = `Plano ${version}. This folder is a copy: change it in plano-design-system and copy it again.\n`;

if (flag === '--check') {
  const read = (dir, file) => readFile(path.join(dir, file), 'utf8').then((t) => t.replaceAll('\r\n', '\n'), () => null);
  const files = new Set([...(await readdir(from)), ...(await readdir(to))]);
  files.delete('COPY.md');
  const different = [];
  for (const file of files) if ((await read(from, file)) !== (await read(to, file))) different.push(file);
  if (different.length) {
    console.error(`Different from Plano ${version}: ${different.join(', ')}`);
    process.exit(1);
  }
  console.log(`Up to date with Plano ${version}`);
} else {
  await rm(to, { recursive: true, force: true });
  await mkdir(to, { recursive: true });
  await cp(from, to, { recursive: true });
  await writeFile(path.join(to, 'COPY.md'), note);
  console.log(`Copied Plano ${version} to ${to}`);
}
