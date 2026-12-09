import test from 'node:test';
import assert from 'node:assert/strict';

import match from './match';

test('Validate match', () => {
  const str = 'lambda-dev';
  const inc: string[] = [];
  const excl = ['*dev*'];
  assert.deepEqual(match(str, inc, excl), false);
});

test('Validate match log', () => {
  const str = '/aws/lambda/lambda-dev';
  const inc: string[] = [];
  const excl = ['*dev*'];
  assert.deepEqual(match(str, inc, excl), false);
});

test('Validate log group match with /', () => {
  const str = '/aws/lambda/lambda-dev';
  const inc: string[] = [];
  const excl = ['/aws/*/lambda-dev'];
  assert.deepEqual(match(str, inc, excl), false);
});
