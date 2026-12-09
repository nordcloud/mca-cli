import test from 'node:test';
import assert from 'node:assert/strict';

import * as config from './config';

test('generate config', () => {
  const args = {
    config: 'test',
    profile: 'test',
    service: ['lambda'],
    region: 'my-home-region',
    stage: 'dev',
    endpoints: ['my-test-param-dev', 'ssm:abc-test-param'],
    include: [],
    exclude: [],
    dry: true,
    verbose: false,
  };
  const conf = new config.ConfigGenerator(args);
  assert.equal(conf.getConfig().cli.version, 1);
  assert.equal(conf.getConfig().cli.profile, 'test');
});

test('generate config without profile or region', () => {
  const args = {
    config: 'test',
    service: ['lambda'],
    stage: 'dev',
    endpoints: ['my-test-param-dev', 'ssm:abc-test-param'],
    include: [],
    exclude: [],
    dry: true,
    verbose: false,
  };
  const conf = new config.ConfigGenerator(args);
  assert.equal(conf.getConfig().cli.version, 1);
  assert.equal(conf.getConfig().cli.profile, '');
});

test('add endpoint', async () => {
  const args = {
    config: 'test',
    service: ['lambda'],
    stage: 'dev',
    endpoints: ['https://events.pagerduty.com/integration/abcb/enqueue'],
    include: [],
    exclude: [],
    dry: true,
    verbose: false,
  };
  const conf = new config.ConfigGenerator(args);
  await conf.setPagerDutyEndpoint(args);
  assert.equal(conf.getConfig().custom.snsTopic?.critical?.endpoints?.length, 1);
});

test('Combine earlier endpoints', async () => {
  const args = {
    config: 'test',
    service: ['lambda'],
    stage: 'dev',
    endpoints: ['https://events.pagerduty.com/integration/abcb/enqueue'],
    include: [],
    exclude: [],
    dry: true,
    verbose: false,
  };
  const conf = new config.ConfigGenerator(args);
  await conf.setPagerDutyEndpoint(args);

  // Add second endpoint
  args.endpoints = ['https://events.pagerduty.com/integration/abcb/enqueue2'];
  await conf.setPagerDutyEndpoint(args);

  assert.equal(conf.getConfig().custom.snsTopic?.critical?.endpoints?.length, 2);
});

test('Combine earlier endpoints should filter out same endpoints', async () => {
  const args = {
    config: 'test',
    service: ['lambda'],
    stage: 'dev',
    endpoints: ['https://events.pagerduty.com/integration/abcb/enqueue'],
    include: [],
    exclude: [],
    dry: true,
    verbose: false,
  };
  const conf = new config.ConfigGenerator(args);
  await conf.setPagerDutyEndpoint(args);

  // Add same endpoints again
  await conf.setPagerDutyEndpoint(args);

  assert.equal(conf.getConfig().custom.snsTopic?.critical?.endpoints?.length, 1);
});
