import test from 'node:test';
import assert from 'node:assert/strict';
import * as generator from './generator';

test('generatePath returns path as string', () => {
  assert.ok(typeof generator.generatePath('test', 'dev') === 'string');
});

test('generatePath returns path as string without profile', () => {
  assert.ok(typeof generator.generatePath('test') === 'string');
});
