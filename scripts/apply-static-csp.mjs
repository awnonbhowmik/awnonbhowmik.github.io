import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'parse5';

export function applyStaticCsp(html) {
  const document = parse(html, { sourceCodeLocationInfo: true });
  const htmlElement = document.childNodes.find((node) => node.tagName === 'html');
  const head = htmlElement.childNodes.find((node) => node.tagName === 'head');
  const headStart = head.sourceCodeLocation?.startTag?.endOffset;
  if (headStart === undefined) throw new Error('Expected an explicit HTML head.');

  const hashes = new Set();
  function collectScriptHashes(node) {
    if (node.tagName === 'script' && !node.attrs.some(({ name }) => name === 'src')) {
      const source = node.childNodes.map((child) => child.value).join('');
      if (source) hashes.add(`'sha256-${createHash('sha256').update(source).digest('base64')}'`);
    }

    node.childNodes?.forEach(collectScriptHashes);
  }
  collectScriptHashes(htmlElement);

  const policy = [
    "default-src 'self'",
    ["script-src 'self'", ...hashes].join(' '),
    "script-src-attr 'none'",
    "style-src 'self'",
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    'frame-src https://www.google.com',
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    'upgrade-insecure-requests',
  ].join('; ');

  // Keep the encoding declaration first so browsers discover it within 1024 bytes.
  const firstElement = head.childNodes.find((node) => node.tagName);
  const insertAt = firstElement?.tagName === 'meta' && firstElement.attrs.some(({ name }) => name === 'charset')
    ? firstElement.sourceCodeLocation.endOffset
    : headStart;
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}">`;
  return html.slice(0, insertAt) + meta + html.slice(insertAt);
}

async function applyToExport(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await applyToExport(path);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      const html = await readFile(path, 'utf8');
      await writeFile(path, applyStaticCsp(html));
    }
  }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await applyToExport('out');
}
