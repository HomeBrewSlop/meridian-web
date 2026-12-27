#!/usr/bin/env node
// meridian-handoff CLI — lets Grok Bots (or any terminal/script) offload heavy tasks
// to Meridian's local Pi harness or direct Muse-Glimmer 30B model to save cloud tokens.

const MERIDIAN_URL = process.env.MERIDIAN_URL || 'http://127.0.0.1:3080';

function usage() {
  console.log(`Usage:
  meridian-handoff [options] "<task>"

Options:
  --bot <handle>       Route to a Meridian bot (chief, reviewer, sysmon, researcher)
  --peer <name>        Dispatch to a connected remote Meridian computer on the Mesh
  --token <grk_...>    Personal Meridian Grok Bridge token (for non-owner accounts; or MERIDIAN_GROK_TOKEN env)
  --direct             Skip Pi tools; run fast direct inference on local Muse-Glimmer 30B
  --effort <level>     Direct mode reasoning effort: low | medium | high | xhigh (default: low)
  --workspace <dir>    Override working directory for Pi tools
  --caller <name>      Caller label shown in Meridian (default: "Grok Bot")
  --json               Print full JSON response instead of plain result text
  --status             Show Meridian status and total Grok tokens saved
  --help               Show this help`);
}

async function main() {
  const args = process.argv.slice(2);
  if (!args.length || args.includes('--help') || args.includes('-h')) {
    usage();
    process.exit(0);
  }

  let bot = '';
  let peer = '';
  let grokToken = process.env.MERIDIAN_GROK_TOKEN || '';
  let mode = 'pi';
  let reasoningEffort = 'low';
  let workspaceDir = '';
  let caller = 'Grok Bot';
  let jsonOut = false;
  let showStatus = false;
  const taskParts = [];

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--bot' && args[i + 1]) bot = args[++i];
    else if (a === '--peer' && args[i + 1]) peer = args[++i];
    else if (a === '--token' && args[i + 1]) grokToken = args[++i];
    else if (a === '--direct') mode = 'direct';
    else if (a === '--effort' && args[i + 1]) reasoningEffort = args[++i];
    else if (a === '--workspace' && args[i + 1]) workspaceDir = args[++i];
    else if (a === '--caller' && args[i + 1]) caller = args[++i];
    else if (a === '--json') jsonOut = true;
    else if (a === '--status') showStatus = true;
    else taskParts.push(a);
  }

  if (showStatus) {
    const res = await fetch(`${MERIDIAN_URL}/api/state`);
    const data = await res.json();
    console.log(JSON.stringify({
      llama: data.status?.llama?.state,
      bots: (data.bots || []).map((b) => `@${b.handle}`),
      handoffs: data.handoffs?.items?.length || 0,
      estimatedTokensSaved: data.handoffs?.totalEstimatedTokensSaved || 0,
    }, null, 2));
    return;
  }

  const task = taskParts.join(' ').trim();
  if (!task) {
    console.error('Error: missing task prompt.');
    process.exit(1);
  }

  const endpoint = peer
    ? `${MERIDIAN_URL}/api/mesh/peers/${encodeURIComponent(peer)}/dispatch`
    : `${MERIDIAN_URL}/api/handoff`;

  const headers = { 'Content-Type': 'application/json' };
  if (grokToken) headers['X-Meridian-Grok-Token'] = grokToken;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({ task, bot: bot || undefined, mode, reasoningEffort, workspaceDir: workspaceDir || undefined, caller, summaryOnly: true }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error(`Meridian handoff failed: ${data.error || res.status}`);
    process.exit(1);
  }

  if (jsonOut) {
    console.log(JSON.stringify(data, null, 2));
  } else {
    console.log(data.result || '');
  }
}

main().catch((err) => {
  console.error(`Cannot reach Meridian at ${MERIDIAN_URL}: ${err.message}`);
  process.exit(1);
});
