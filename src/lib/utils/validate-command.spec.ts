import test from 'node:test';
import assert from 'node:assert/strict';
import IsValid, { ArgV } from './validate-command';

const args1: ArgV = {
  _: ['monitoring'],
  command: 'init',
};

const args2: ArgV = {
  _: ['monitoring', 'init'],
};

const args3: ArgV = {
  _: ['monitorin'],
  command: 'init',
};

const args4: ArgV = {
  _: ['monitoring', 'initi'],
};

test('Allow valid commands', () => {
  assert.equal(IsValid(args1), true);
  assert.equal(IsValid(args2), true);
});

test('Deny invalid commands', () => {
  assert.equal(IsValid(args3), false);
  assert.equal(IsValid(args4), false);
});
