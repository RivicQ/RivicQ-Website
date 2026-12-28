import assert from 'node:assert/strict';
import { once } from 'node:events';
import { copyFile, mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { createServer as httpServer } from 'node:http';
import { createServer as tcpServer } from 'node:net';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import nodemailer from 'nodemailer';
import passport from 'passport';

const loopback = '127.0.0.1';
const scripts = fileURLToPath(new URL('.', import.meta.url));

test('public pages link to registered routes through the hash router', async () => {
  const source = name => readFile(join(scripts, '..', name), 'utf8');
  const app = await source('App.tsx');
  const routes = new Set([...app.matchAll(/<Route\s+path="([^"]+)"/g)].map(match => match[1]));
  assert.ok(routes.has('/beta-signup'));
  const files = [...app.matchAll(/import\('\.\/(pages\/[^']+)'\)/g)].map(m => m[1] + '.tsx');
  assert.ok(files.includes('pages/Login.tsx') && files.includes('pages/SDK.tsx'));
  for (const file of files) {
    const page = await source(file);
    // /platform is a separate app served by Express.
    for (const [, href] of page.matchAll(/<a\s[^>]*\bhref="(\/[^"]*)"/g)) {
      assert.equal(href, '/platform', file + ' bypasses the hash router');
    }
    for (const [, target] of page.matchAll(/\b(?:to|href)="(\/[^"]*)"/g)) {
      const path = target.split(/[?#]/)[0];
      const matches = routes.has(path) || (routes.has('/blog/:id') && /^\/blog\/[^/]+$/.test(path));
      assert.ok(matches, file + ' links to an unknown route ' + target);
    }
  }
});

async function listen(t, server) {
  server.listen(0, loopback);
  await once(server, 'listening');
  t.after(() => {
    server.close();
    server.closeAllConnections?.();
  });
  return server.address().port;
}

// Each app uses a fresh module and data directory. Never load a developer's .env.
async function startApp(t, settings = {}) {
  const dir = await mkdtemp(join(scripts, '.website-test-'));
  const file = join(dir, 'server.js');
  const previous = process.env;
  t.after(async () => {
    process.env = previous;
    passport.unuse('github');
    await rm(dir, { recursive: true, force: true });
  });
  process.env = {
    NODE_ENV: 'test',
    VITE_FORM_ENDPOINT: '/api/contact',
    ...settings,
  };
  t.mock.method(dotenv, 'config', () => ({ parsed: {} }));
  // The entry point normally listens on all interfaces. Bind the test copy ourselves.
  t.mock.method(express.application, 'listen', () => {});
  await copyFile(join(scripts, '..', 'server.js'), file);
  const { default: app } = await import(pathToFileURL(file).href);
  const port = await listen(t, httpServer(app));
  const request = (path, options = {}) =>
    fetch('http://' + loopback + ':' + port + path, {
      signal: AbortSignal.timeout(5000),
      redirect: 'manual',
      ...options,
    });
  return { request, dataDir: join(dir, 'data') };
}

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

test('missing credentials disable login and leave health available', async t => {
  const { request } = await startApp(t);
  const health = await request('/api/health');
  assert.equal(health.status, 200);
  const data = await health.json();
  assert.equal(data.checks.smtp, 'not-configured');
  assert.equal(data.checks.githubLogin, false);
  assert.equal(data.status, data.checks.build === 'ok' ? 'ok' : 'degraded');
  assert.equal((await request('/api/auth/me')).status, 401);
  for (const path of ['/api/auth/github', '/api/auth/github/callback']) {
    assert.equal((await request(path)).status, 503);
  }
});

const loginSettings = {
  GITHUB_CLIENT_ID: 'offline-client',
  GITHUB_CLIENT_SECRET: 'fixture-only',
  GITHUB_CALLBACK_URL: 'http://localhost:3000/api/auth/github/callback',
};

test('GitHub credentials alone do not enable login without signing configuration', async t => {
  const { request } = await startApp(t, loginSettings);
  assert.equal((await request('/api/auth/github')).status, 503);
});

test('GitHub login starts and both callbacks reach the SPA login route', async t => {
  const { request } = await startApp(t, { ...loginSettings, JWT_SECRET: 'offline-fixture-only' });
  const health = await (await request('/api/health')).json();
  assert.equal(health.checks.githubLogin, true);
  const start = await request('/api/auth/github?redirect=%2Fdashboard');
  assert.equal(start.status, 302);
  const provider = new URL(start.headers.get('location'));
  assert.equal(provider.origin, 'https://github.com');
  assert.equal(provider.pathname, '/login/oauth/authorize');
  assert.equal(provider.searchParams.get('client_id'), loginSettings.GITHUB_CLIENT_ID);
  assert.equal(provider.searchParams.get('redirect_uri'), loginSettings.GITHUB_CALLBACK_URL);

  const callback = '/api/auth/github/callback';
  const cancelled = await request(callback + '?error=access_denied');
  assert.equal(cancelled.status, 302);
  assert.equal(cancelled.headers.get('location'), 'http://localhost:5173/#/login?error=auth_failed');

  // Simulate only the identity provider's success. Keep the app's session handling real.
  passport.use('github', {
    authenticate() {
      this.success({ id: 'offline-user' });
    },
  });
  const state = provider.searchParams.get('state');
  assert.ok(state);
  const response = await request(callback + '?' + new URLSearchParams({ state }));
  assert.equal(response.status, 302);
  const destination = new URL(response.headers.get('location'));
  assert.equal(destination.origin, 'http://localhost:5173');
  assert.equal(destination.search, '');
  const [route, query] = destination.hash.split('?');
  assert.equal(route, '#/login');
  const params = new URLSearchParams(query);
  assert.equal(params.get('redirect'), '/dashboard');
  const token = params.get('token');
  assert.ok(token);
  const account = await request('/api/auth/me', {
    headers: { Authorization: 'Bearer ' + token },
  });
  assert.equal(account.status, 200);
  assert.equal((await account.json()).user.id, 'offline-user');
});

// Small loopback SMTP sink. It accepts synthetic mail in memory and never relays it.
async function mailbox(t) {
  const messages = [];
  const server = tcpServer(socket => {
    socket.setTimeout(5000, () => socket.destroy());
    socket.write('220 localhost ESMTP\r\n');
    let body;
    const lines = createInterface({ input: socket, crlfDelay: Infinity });
    lines.on('line', line => {
      if (body) {
        if (line !== '.') return body.push(line);
        messages.push(body.join('\n'));
        body = undefined;
        socket.write('250 accepted\r\n');
      } else if (/^EHLO /i.test(line)) {
        socket.write('250-localhost\r\n250 AUTH PLAIN\r\n');
      } else if (/^AUTH PLAIN /i.test(line)) {
        socket.write('235 authenticated\r\n');
      } else if (/^(MAIL FROM|RCPT TO):/i.test(line)) {
        socket.write('250 OK\r\n');
      } else if (line === 'DATA') {
        body = [];
        socket.write('354 send message\r\n');
      } else if (line === 'QUIT') {
        socket.end('221 bye\r\n');
      } else {
        socket.write('502 unsupported command\r\n');
      }
    });
  });
  return { messages, port: await listen(t, server) };
}

test('contact form rejects invalid input and delivers one valid inquiry to local SMTP', async t => {
  const { port, messages } = await mailbox(t);
  const { request, dataDir } = await startApp(t, {
    SMTP_HOST: loopback,
    SMTP_PORT: String(port),
    SMTP_USER: 'fixture@example.invalid',
    SMTP_PASS: 'fixture-only',
    SMTP_FROM: 'test@example.invalid',
  });
  const submit = email =>
    request('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test Visitor', email, message: 'Offline inquiry' }),
    });

  assert.equal((await submit('invalid')).status, 400);
  assert.equal(messages.length, 0);
  const result = await submit('visitor@example.invalid');
  assert.equal(result.status, 200);
  assert.equal((await result.json()).success, true);
  assert.equal(messages.length, 1);
  assert.match(messages[0], /^Reply-To: visitor@example\.invalid$/im);
  const files = await readdir(dataDir);
  assert.equal(files.length, 1);
  const leads = JSON.parse(await readFile(join(dataDir, files[0]), 'utf8'));
  assert.equal(leads.length, 1);
  assert.equal(leads[0].message, 'Offline inquiry');
});
