import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { renderReadmes } from '../scripts/oriz-md.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const script = join(root, 'scripts', 'oriz-md.mjs');

function withFixture(run) {
  const dir = mkdtempSync(join(tmpdir(), 'repair006-md-'));
  try {
    mkdirSync(join(dir, 'site', 'content', 'study-skills'), { recursive: true });
    writeFileSync(join(dir, 'site', 'oriz-md.json'), JSON.stringify({
      topic: 'learn', name: 'Learning', summary: 'Synthetic guide', linkForm: '/blog/{slug}/', alerts: {},
    }));
    writeFileSync(join(dir, 'site', 'content', 'study-skills', 'sample.md'),
      '---\ntitle: Synthetic sample\ndescription: A local fixture\nupdated: 2026-12-24\n---\n\nA synthetic guide.\n');
    run(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function checkConversionCommand(readme, dir) {
  const command = readme.match(/`(node scripts\/oriz-md\.mjs mdx[^`]*)`/);
  assert.ok(command, 'README advertises a conversion command');
  const args = command[1].split(' ').slice(2);
  const result = spawnSync(process.execPath, [script, ...args], { cwd: dir, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.match(readFileSync(join(dir, 'site', 'content', 'study-skills', 'sample.mdx'), 'utf8'), /A synthetic guide\./);
}

test('the root README conversion command works from the repository root', () => {
  withFixture((dir) => checkConversionCommand(readFileSync(join(root, 'README.md'), 'utf8'), dir));
});

test('the generated root README keeps the working conversion command', () => {
  withFixture((dir) => checkConversionCommand(renderReadmes(dir).get(join(dir, 'README.md')), dir));
});

test('site README verification commands exist in its package manifest', () => {
  const readme = readFileSync(join(root, 'site', 'README.md'), 'utf8');
  const { scripts } = JSON.parse(readFileSync(join(root, 'site', 'package.json'), 'utf8'));
  for (const [, command] of readme.matchAll(/`pnpm (?!install\b)(?:run )?([\w:.-]+)[^`]*`/g)) {
    assert.ok(Object.hasOwn(scripts, command), `undocumented implementation for pnpm ${command}`);
  }
});
