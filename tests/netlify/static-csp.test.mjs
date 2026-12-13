import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { applyStaticCsp } from '../../scripts/apply-static-csp.mjs';

test('adds the script policy to the head before executable content', () => {
  const html = '<!doctype html><html><head><meta charset="utf-8"><script src="/app.js"></script></head>'
    + '<body><script>hydrate();\r\n</script><p>&lt;script&gt;example()&lt;/script&gt;</p></body></html>';
  const output = applyStaticCsp(html);
  const policy = output.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1];
  const hash = createHash('sha256').update('hydrate();\n').digest('base64');

  assert.ok(output.startsWith('<!doctype html><html><head><meta charset="utf-8"><meta http-equiv='));
  assert.ok(policy?.includes(`script-src 'self' 'sha256-${hash}'; script-src-attr 'none'`));
  assert.equal(policy.match(/sha256-/g)?.length, 1);
  assert.ok(policy.includes("object-src 'none'; base-uri 'none'; form-action 'self'"));
  assert.equal(output.replace(/<meta http-equiv="Content-Security-Policy"[^>]+>/, ''), html);
});
