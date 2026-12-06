// Reconstruct source files that are kept compact in Git as gzip/base64 text.
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
for (const name of ['cube', 'twophase']) {
  const encoded = readFileSync(new URL(`./${name}.mjs.gz.b64`, import.meta.url), 'utf8').trim();
  writeFileSync(new URL(`./${name}.mjs`, import.meta.url), gunzipSync(Buffer.from(encoded, 'base64')));
}
