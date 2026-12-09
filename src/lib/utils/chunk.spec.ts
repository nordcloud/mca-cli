import test from 'node:test';
import assert from 'node:assert/strict';
import chunk from './chunk';

test('Correctly chunk list', () => {
  const arr = [0, 1, 2, 3, 4];
  const res = chunk(arr, 2);
  assert.deepEqual(res, [[0, 1], [2, 3], [4]]);
});
