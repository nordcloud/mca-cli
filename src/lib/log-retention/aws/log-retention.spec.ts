import test from 'node:test';
import assert from 'node:assert/strict';

import { ValidatePrefix } from './update';

test('Validate log groups by prefix', () => {
  const args = {
    prefix: '/aws/lambda/',
    logGroupName: '/aws/lambda/',
  };

  const args2 = {
    prefix: '/aws/lambda/a',
    logGroupName: '/aws/lambda/b',
  };

  assert.equal(ValidatePrefix(args.logGroupName, args.prefix), true);
  assert.equal(ValidatePrefix(args2.logGroupName, args2.prefix), false);
});
