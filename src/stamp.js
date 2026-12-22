// Adds a content hash to the script and the stylesheet, so that a phone never keeps an old version after a release.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const site = new URL('../site/', import.meta.url), page = new URL('index.html', site);
const hash = f => createHash('sha256').update(readFileSync(new URL(f, site))).digest('hex').slice(0, 8);
writeFileSync(page, readFileSync(page, 'utf8').replace(/(style\.css|main\.js)(\?v=\w+)?"/g, (_, f) => `${f}?v=${hash(f)}"`));
