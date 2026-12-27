#!/usr/bin/env node
// Meridian Stdio MCP Server — bridges any MCP client (Grok Bot, Claude, Cursor, etc.)
// to the running Meridian local instance at http://127.0.0.1:3080/mcp

const MERIDIAN_URL = process.env.MERIDIAN_URL || 'http://127.0.0.1:3080';

let buffer = Buffer.alloc(0);

async function forwardRpc(msg) {
  try {
    const res = await fetch(`${MERIDIAN_URL}/mcp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(msg),
    });
    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (text.trim()) {
      process.stdout.write(text.trim() + '\n');
    }
  } catch (err) {
    if (msg && msg.id !== undefined && msg.id !== null) {
      const errResp = {
        jsonrpc: '2.0',
        id: msg.id,
        error: {
          code: -32000,
          message: `Cannot reach Meridian at ${MERIDIAN_URL} (${err.message}). Make sure Meridian is running.`,
        },
      };
      process.stdout.write(JSON.stringify(errResp) + '\n');
    }
  }
}

process.stdin.on('data', (chunk) => {
  buffer = Buffer.concat([buffer, chunk]);
  let nl;
  while ((nl = buffer.indexOf(0x0a)) !== -1) {
    let lineBuf = buffer.subarray(0, nl);
    buffer = buffer.subarray(nl + 1);
    if (lineBuf.length && lineBuf[lineBuf.length - 1] === 0x0d) {
      lineBuf = lineBuf.subarray(0, lineBuf.length - 1);
    }
    const line = lineBuf.toString('utf8').trim();
    if (!line) continue;
    try {
      const msg = JSON.parse(line);
      forwardRpc(msg);
    } catch {}
  }
});

process.stdin.resume();
