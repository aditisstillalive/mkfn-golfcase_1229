import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const buf = readFileSync(INPUT + '/' + name);
  writeFileSync('/output/' + name.slice(0, -3) + '.out', buf.map(c => c ^ 32 * ((c | 32) - 97 >>> 0 < 26)));
}
;
