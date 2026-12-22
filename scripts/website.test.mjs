import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import test from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import nodemailer from 'nodemailer';

test('contact mail is composed offline with a reply address', async () => {
  const transport = nodemailer.createTransport({ streamTransport: true, buffer: true });
  const result = await transport.sendMail({
    from: 'sender@example.invalid',
    to: 'inbox@example.invalid',
    replyTo: 'visitor@example.invalid',
    subject: 'Test inquiry',
    html: '<p>Offline test</p>',
  });
  const mail = result.message.toString('utf8');
  assert.match(mail, /^Reply-To: visitor@example\.invalid\r?$/im);
  assert.ok(mail.includes('<p>Offline test</p>'));
});

test('the server reports health and protects account details', { timeout: 20000 }, async t => {
  const server = spawn(process.execPath, ['server.js'], {
    env: {
      PATH: process.env.PATH,
      NODE_ENV: 'test',
      PORT: '39128',
      DOTENV_CONFIG_PATH: '/dev/null',
      SMTP_USER: '',
      SMTP_PASS: '',
      GITHUB_CLIENT_ID: '',
      GITHUB_CLIENT_SECRET: '',
    },
    stdio: ['ignore', 'ignore', 'inherit'],
  });
  t.after(() => {
    server.kill();
  });
  const url = 'http://127.0.0.1:39128';
  let health;
  for (let i = 0; i < 60; i++) {
    await delay(150);
    assert.equal(server.exitCode, null, 'server exited before readiness');
    try {
      health = await fetch(url + '/api/health', { signal: AbortSignal.timeout(1000) });
      break;
    } catch (error) {
      if (error.cause?.code !== 'ECONNREFUSED') throw error;
    }
  }
  assert.equal(health?.status, 200);
  const data = await health.json();
  assert.equal(data.checks.smtp, 'not-configured');
  assert.equal(data.status, data.checks.build === 'ok' ? 'ok' : 'degraded');
  const account = await fetch(url + '/api/auth/me');
  assert.equal(account.status, 401);
  for (const path of ['/api/auth/github', '/api/auth/github/callback']) {
    const response = await fetch(url + path, { redirect: 'manual' });
    assert.equal(response.status, 503);
  }
});
