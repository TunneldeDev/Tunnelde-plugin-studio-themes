import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inspectArchive, packagePlugin, verifyArchive } from '@tunnelde/plugin-sdk/tools';

const root = new URL('..', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('tunnelde-plugin.json', root), 'utf8'));
const colorKeys = [
  'background',
  'activityBar',
  'sidebar',
  'titleBar',
  'tabBar',
  'editor',
  'panel',
  'statusBar',
  'terminalBackground',
  'terminalForeground',
  'terminalCursor',
].sort();
const legacyThemes = new Set(['cobalt-dusk', 'cobalt-contrast', 'porcelain']);

function luminance(hex) {
  const channels = [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16) / 255);
  return channels
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4))
    .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
}

function contrast(first, second) {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

test('manifest exposes twelve complete, distinct dark and light palettes', async () => {
  assert.equal(manifest.version, '1.22.0');
  assert.equal(manifest.themes.length, 12);
  assert.deepEqual(
    {
      dark: manifest.themes.filter((theme) => theme.appearance === 'dark').length,
      light: manifest.themes.filter((theme) => theme.appearance === 'light').length,
    },
    { dark: 8, light: 4 },
  );
  assert.equal(new Set(manifest.themes.map((theme) => theme.id)).size, manifest.themes.length);
  assert.equal(new Set(manifest.themes.map((theme) => theme.name)).size, manifest.themes.length);

  const readme = await readFile(new URL('README.md', root), 'utf8');
  for (const theme of manifest.themes) {
    assert.match(theme.id, /^[a-z0-9][a-z0-9_-]{0,63}$/);
    assert.ok(theme.name.trim());
    assert.ok(['dark', 'light'].includes(theme.appearance));
    assert.match(theme.accent, /^#[\da-f]{6}$/i);
    assert.deepEqual(Object.keys(theme.colors).sort(), colorKeys);
    for (const value of Object.values(theme.colors)) assert.match(value, /^#[\da-f]{6}$/i);
    if (!legacyThemes.has(theme.id)) {
      assert.equal(theme.accent, theme.accent.toLowerCase());
      for (const value of Object.values(theme.colors)) assert.equal(value, value.toLowerCase());
    }
    assert.ok(readme.includes(`**${theme.name}**`), `${theme.name} is documented`);
    assert.ok(
      contrast(theme.colors.terminalForeground, theme.colors.terminalBackground) >= 4.5,
      `${theme.name} terminal contrast`,
    );
  }
});

test('independent archive has a root manifest, notices, matching identity and checksum', async (t) => {
  const output = await mkdtemp(join(tmpdir(), 'tunnelde-plugin-test-'));
  t.after(() => rm(output, { recursive: true, force: true }));
  const entry = await packagePlugin({ output });
  const bytes = await readFile(join(output, `${entry.id}-${entry.version}.zip`));
  const manifest = verifyArchive(bytes, entry);
  assert.equal(manifest.id, entry.id);
  assert.equal(entry.version, '1.22.0');
  assert.ok(inspectArchive(bytes).has('THIRD_PARTY_NOTICES.md'));
  assert.deepEqual(await packagePlugin({ output }), entry);
});
