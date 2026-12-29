// Meridian Download Website — OS Detection, Interactive Feature Demos & Copy Helpers

const RELEASE_BASE = 'https://github.com/HomeBrewSlop/meridian-web/releases/download/v1.5.0';
const WIN_EXE = `${RELEASE_BASE}/Meridian-Setup-1.5.0.exe`;
const MAC_DMG = `${RELEASE_BASE}/Meridian-1.5.0-arm64.dmg`;

const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
}

// Detect visitor OS for 1-click Hero download button
function initPlatformDetect() {
  const ua = navigator.userAgent || '';
  const isMac = /Macintosh|Mac OS X/i.test(ua);
  const heroBtn = $('heroPrimaryDownload');
  const heroLbl = $('heroPrimaryLabel');
  const navBtn = $('navDownloadBtn');

  if (isMac) {
    if (heroBtn) heroBtn.href = MAC_DMG;
    if (heroLbl) heroLbl.textContent = 'Download for Apple Silicon (.dmg)';
    if (navBtn) navBtn.textContent = 'Download for Mac';
    $('dlCardWin')?.classList.remove('featured');
    $('dlCardMac')?.classList.add('featured');
    if ($('macRecBadge')) $('macRecBadge').textContent = 'Recommended · v1.5.0';
  } else {
    if (heroBtn) heroBtn.href = WIN_EXE;
    if (heroLbl) heroLbl.textContent = 'Download for Windows (.exe)';
    if ($('winRecBadge')) $('winRecBadge').textContent = 'Recommended · v1.5.0';
  }
}

// Interactive AI Hub demo data (supports simulating a live turn to watch % tick up!)
const demoUsage = [
  { id: 'gemini', name: 'Google Gemini', color: '#4285f4', pct: 22.4, spent: 5.6, budget: 25, tokens: 1840000, source: 'Metered Monthly Budget' },
  { id: 'antigravity', name: 'Google Antigravity', color: '#a8c7fa', pct: 18.0, spent: 5.4, budget: 30, tokens: 920000, source: 'Gemini Interactions v1beta' },
  { id: 'anthropic', name: 'Anthropic Claude', color: '#d97757', pct: 41.2, spent: 10.3, budget: 25, tokens: 1120000, source: 'Live Rate Window: 12%' },
  { id: 'openrouter', name: 'OpenRouter', color: '#c58af9', pct: 64.0, spent: 12.8, budget: 20, tokens: 2450000, source: 'Live Credit API' },
  { id: 'openai', name: 'OpenAI', color: '#10a37f', pct: 9.5, spent: 2.38, budget: 25, tokens: 480000, source: 'Org Costs API' },
  { id: 'xai', name: 'xAI Grok', color: '#e3e3e3', pct: 11.0, spent: 2.2, budget: 20, tokens: 390000, source: 'Metered Monthly Budget' },
];

function sev(pct) {
  return pct >= 85 ? 'high' : pct >= 60 ? 'warn' : 'ok';
}

const DEMOS = {
  harness: {
    model: 'Muse-Glimmer 1.5 30B · Native Engine',
    tag: 'CUDA',
    render() {
      return `
        <div class="chat-bubble-user">Check the latest llama.cpp release notes on the web and verify our local workspace config.</div>
        <div class="chat-assistant-block">
          <div class="chat-av">M</div>
          <div class="chat-body">
            <div class="row-gap"><span class="mini-badge accent">Skill: Release Auditor</span><span class="mini-badge online">Meridian Native Engine</span></div>
            <div class="tool-card">
              <div class="tool-head" onclick="this.nextElementSibling.classList.toggle('hidden')">
                <span><code>web_search</code> "llama.cpp github releases"</span>
                <span class="mini-badge online">Done · 0.4s</span>
              </div>
              <div class="tool-output">1. Releases · ggml-org/llama.cpp · GitHub
   https://github.com/ggml-org/llama.cpp/releases</div>
            </div>
            <div class="tool-card">
              <div class="tool-head" onclick="this.nextElementSibling.classList.toggle('hidden')">
                <span><code>ask_user</code> Interactive clickable clarification</span>
                <span class="mini-badge online">Answered</span>
              </div>
              <div class="tool-output">Q1: Update local llama-server binary now?
→ (Recommended) Yes, back up current binary and update</div>
            </div>
            <div>
              <strong>Done.</strong> Native tools (<code>read</code>, <code>edit</code>, <code>bash</code>, <code>web_search</code>, <code>web_scrape</code>, <code>ask_user</code>, <code>save_skill</code>) run directly in-process with instant <strong>Hard Stop</strong> (<code>Esc×2</code>) and <strong>Interrupt / Queue next</strong> controls.
            </div>
          </div>
        </div>
      `;
    },
  },

  models: {
    model: 'Model Chooser & Downloader',
    tag: '16GB GPU',
    render() {
      return `
        <div class="demo-card" style="border-color:rgba(129,201,149,.35)">
          <div class="row-between">
            <span><strong>Detected Rig:</strong> RTX 4080 SUPER · 16 GB VRAM · 32 GB RAM · 495 GB free</span>
            <span class="mini-badge online">High-End (16GB)</span>
          </div>
          <p>Sweet spot for fast replies &amp; large context: <strong>8B–14B dense or 30B-A3B MoE · 64K–128K ctx</strong></p>
        </div>
        <div class="demo-grid-2">
          <div class="demo-card" style="border-color:rgba(129,201,149,.4)">
            <div class="row-between"><h4>Qwen3 8B (Ultra-Fast 128K)</h4><span class="mini-badge online">Top Pick</span></div>
            <p>~111 tok/s · 128K ctx · 5.0 GB · Q4_K_M · 100% GPU offloaded.</p>
          </div>
          <div class="demo-card">
            <div class="row-between"><h4>Qwen3 8B Abliterated</h4><span class="mini-badge accent">Uncensored</span></div>
            <p>~111 tok/s · 128K ctx · 5.0 GB · Q4_K_M · Filterable uncensored catalog.</p>
          </div>
          <div class="demo-card">
            <div class="row-between"><h4>Gemma 3 12B Instruct</h4><span class="mini-badge online">Perfect Fit</span></div>
            <p>~75 tok/s · 128K ctx · 7.3 GB · Ultra-lean sliding-window KV cache.</p>
          </div>
          <div class="demo-card">
            <div class="row-between"><h4>Hugging Face Search / URL</h4><span class="mini-badge">Resumable</span></div>
            <p>Search any GGUF repo, inspect quantizations with live VRAM fit badges, and 1-click Load &amp; Switch.</p>
          </div>
        </div>
      `;
    },
  },

  portals: {
    model: 'Web Portals & Auto-Skills',
    tag: 'SUBSCRIPTIONS',
    render() {
      return `
        <div class="demo-grid-2">
          <div class="demo-card" style="border-color:rgba(168,199,250,.35)">
            <div class="row-between"><h4>Embedded Web Portals</h4><span class="mini-badge online">Persistent Login</span></div>
            <p>Sign in once to <strong>Gemini</strong>, <strong>Claude</strong>, <strong>ChatGPT</strong>, <strong>Grok</strong>, and <strong>Perplexity</strong> using your existing subscriptions—with 1-click <strong>Copy Chat Context</strong> and dedicated <strong>Pop Out</strong> windows.</p>
          </div>
          <div class="demo-card" style="border-color:rgba(197,138,249,.35)">
            <div class="row-between"><h4>Automatic Skills</h4><span class="mini-badge accent">Auto-learned</span></div>
            <p>Meridian automatically distills reusable multi-step workflows from completed chats into <code>.data/skills/</code> and auto-injects matching skills into future prompts.</p>
          </div>
        </div>
        <div class="demo-card">
          <div class="row-between"><span><strong>Active Saved Skills:</strong> Release Checklist · GPU Diagnostics · Security Audit</span><span class="mini-badge online">Auto-Match On</span></div>
          <p>View, edit Markdown instructions, toggle enable/disable, or delete any skill from the sidebar Skills manager.</p>
        </div>
      `;
    },
  },

  aihub: {
    model: 'Gemini 4 Carbon · AI Hub',
    tag: 'GOOGLE',
    render() {
      const cards = demoUsage
        .map((p) => {
          const s = sev(p.pct);
          return `
            <div class="demo-card">
              <div class="row-between">
                <span class="row-gap"><span class="tab-dot" style="background:${p.color}"></span><strong>${p.name}</strong></span>
                <span class="pct-big ${s}">${p.pct.toFixed(1)}%</span>
              </div>
              <div class="usage-track"><div class="usage-fill ${s}" style="width:${Math.min(100, p.pct)}%"></div></div>
              <div class="row-between muted-xs">
                <span>$${p.spent.toFixed(2)} / $${p.budget.toFixed(2)} · ${(p.tokens / 1000).toFixed(0)}k tok</span>
                <span class="mini-badge">${p.source}</span>
              </div>
            </div>
          `;
        })
        .join('');
      return `
        <div class="row-between">
          <div>
            <strong>Live AI Integrations &amp; Usage %</strong>
            <div class="muted-xs">Tracks live OpenRouter/DeepSeek/OpenAI APIs, Anthropic rate windows, and per-turn Gemini &amp; Antigravity spend.</div>
          </div>
          <button id="simTurnBtn" class="pill-btn tonal" style="height:32px;font-size:12px" type="button">+ Simulate Gemini Turn</button>
        </div>
        <div class="demo-grid-2">${cards}</div>
      `;
    },
    bind() {
      const btn = $('simTurnBtn');
      if (btn) {
        btn.addEventListener('click', () => {
          const g = demoUsage[0];
          g.spent = Math.min(g.budget, g.spent + 1.45);
          g.tokens += 180000;
          g.pct = Math.min(100, (g.spent / g.budget) * 100);
          renderDemo('aihub');
          const topPill = $('mockTopbarUsage');
          if (topPill) topPill.innerHTML = `<span class="status-dot ${sev(g.pct) === 'ok' ? 'online' : sev(g.pct)}"></span><span>Gemini · ${g.pct.toFixed(1)}%</span>`;
          showToast(`Gemini usage updated live → ${g.pct.toFixed(1)}%`);
        });
      }
    },
  },

  bots: {
    model: 'System Monitor (@sysmon)',
    tag: 'BOT',
    render() {
      return `
        <div class="chat-bubble-user"><code>@sysmon</code> run Hourly GPU Check and flag if VRAM exceeds 14 GB.</div>
        <div class="chat-assistant-block">
          <div class="chat-av" style="background:rgba(129,201,149,.16);color:#81c995;border-color:rgba(129,201,149,.35)">S</div>
          <div class="chat-body">
            <div class="row-gap"><span class="mini-badge accent">Scheduled Routine · Every 60m</span><span class="mini-badge online">OK</span></div>
            <div class="tool-card">
              <div class="tool-head"><span><code>bash</code> nvidia-smi --query-gpu=memory.used,memory.total,utilization.gpu,temperature.gpu</span><span class="mini-badge online">Done</span></div>
              <div class="tool-output">11420 MiB, 16376 MiB, 14 %, 52 C</div>
            </div>
            <div class="demo-grid-2">
              <div class="demo-card"><h4>Chief of Staff <code>@chief</code></h4><p>Workspace planner with read/bash/edit/write &amp; daily status brief.</p></div>
              <div class="demo-card"><h4>Code Reviewer <code>@reviewer</code></h4><p>Read-only security &amp; bug auditor — never edits files.</p></div>
            </div>
          </div>
        </div>
      `;
    },
  },

  memory: {
    model: 'Continuous Memory & Auto-Handoff',
    tag: 'AUTO 80%',
    render() {
      return `
        <div class="demo-card" style="border-color:rgba(129,201,149,.35)">
          <div class="row-between">
            <span><strong>Zero-Input Automatic Context Handoff</strong> · Monitors active model window</span>
            <span class="mini-badge online">Auto 80%</span>
          </div>
          <p>Automatically detects each model’s context limit (32K–1M tokens) and hands off to a fresh <code>(Part N)</code> context with a lossless brief before overflow—no user input needed.</p>
        </div>
        <div class="demo-grid-2">
          <div class="demo-card">
            <h4>Shared Global Memory (<code>global-memory.md</code>)</h4>
            <p>• Primary workstation: Windows 11 + RTX 4080 SUPER (16 GB VRAM)</p>
            <p>• Always write concise TypeScript / ESM modules with zero external bloat</p>
            <p>• Keep Tailscale access locked strictly to phone IPs on tcp:443</p>
          </div>
          <div class="demo-card">
            <h4>Per-Bot Role Memory (<code>memory.md</code>)</h4>
            <p><strong>@reviewer:</strong> Default to read-only audits; cite exact file paths &amp; lines.</p>
            <p><strong>@chief:</strong> Track active project milestones inside <code>C:\\Projects\\workspace</code>.</p>
          </div>
        </div>
      `;
    },
  },

  grok: {
    model: 'Grok Bot Token-Saver Bridge',
    tag: 'MCP',
    render() {
      return `
        <div class="kpi-strip">
          <div class="kpi-tile"><small>Grok Handoffs</small><strong>47</strong></div>
          <div class="kpi-tile"><small>Est. Grok Tokens Saved</small><strong style="color:var(--ok)">~184,200</strong></div>
          <div class="kpi-tile"><small>Avg Local Turn</small><strong>4.8s</strong></div>
        </div>
        <pre class="demo-code"># Streamable HTTP MCP Endpoint (Owner loopback or per-user grk_ token)
POST http://127.0.0.1:3080/mcp   →  meridian_delegate_task | meridian_local_llm | meridian_usage

# Or delegate directly from any Grok Bot shell:
meridian-handoff --bot reviewer "Audit auth.mjs and summarize any token edge cases"</pre>
        <div class="demo-card">
          <div class="row-between">
            <span><strong>Recent Handoff:</strong> Summarize 14-file diff &amp; run syntax checks</span>
            <span class="mini-badge online">Done · ~6,400 tok saved</span>
          </div>
          <p>Grok Bot sent a 2-line prompt, Meridian ran its native engine locally across all 14 files, and returned a 4-bullet summary — cutting cloud token usage by 94%.</p>
        </div>
      `;
    },
  },

  mesh: {
    model: 'Meridian Mesh + Phone Lock',
    tag: 'TAILSCALE',
    render() {
      return `
        <div class="demo-grid-2">
          <div class="demo-card" style="border-color:rgba(129,201,149,.35)">
            <div class="row-between"><h4>Desktop RTX 4080 SUPER</h4><span class="mini-badge online">Online · Local</span></div>
            <p>Windows 11 · Muse-Glimmer 30B CUDA · Serving phone-only Tailscale HTTPS on <code>tcp:443</code>.</p>
          </div>
          <div class="demo-card" style="border-color:rgba(168,199,250,.35)">
            <div class="row-between"><h4>MacBook Pro M4 Max</h4><span class="mini-badge online">Online · 18ms</span></div>
            <p>macOS Apple Silicon Metal · Paired via <code>meridian://pair/...</code> · Ready for remote GPU tasks &amp; memory sync.</p>
          </div>
        </div>
        <pre class="demo-code">// Auto-generated Tailscale Policy — blocks RDP, SMB &amp; SSH, allows ONLY Meridian HTTPS
{
  "grants": [
    { "src": ["100.64.0.10", "100.64.0.11"], "dst": ["100.64.0.20"], "ip": ["tcp:443"] },
    { "src": ["100.64.0.20", "100.64.0.30"], "dst": ["100.64.0.20", "100.64.0.30"], "ip": ["tcp:443"] }
  ]
}</pre>
      `;
    },
  },

  auth: {
    model: 'Google Sign-In · Multi-User',
    tag: 'OAUTH 2.0',
    render() {
      return `
        <div class="demo-grid-2">
          <div class="demo-card" style="text-align:center;align-items:center;justify-content:center;padding:22px">
            <img src="./icon.png" alt="" style="width:44px;height:44px;border-radius:12px" />
            <h4>Sign in to Meridian</h4>
            <p>OAuth 2.0 + PKCE · 30-day HttpOnly cookie</p>
            <div class="google-mock-btn" style="margin-top:6px">
              <svg viewBox="0 0 24 24" width="16" height="16"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
              <span>Continue with Google</span>
            </div>
          </div>
          <div class="demo-card">
            <h4>Strict Per-Account Isolation</h4>
            <p>• <strong>Admin:</strong> Full hardware, Mesh, Updates &amp; Owner Grok Bots control.</p>
            <p>• <strong>Allowlisted Members:</strong> Share your local GPU with completely isolated chats, bots, memory &amp; personal <code>grk_...</code> Grok token.</p>
            <p>• <strong>Instant Revocation:</strong> Removing an email ends active sessions immediately.</p>
          </div>
        </div>
      `;
    },
  },
};

function renderDemo(key) {
  const demo = DEMOS[key] || DEMOS.harness;
  document.querySelectorAll('.demo-tab').forEach((t) => {
    const active = t.dataset.demo === key;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  if ($('mockModelName')) $('mockModelName').textContent = demo.model;
  if ($('mockModelTag')) $('mockModelTag').textContent = demo.tag;
  const stage = $('demoStage');
  if (stage) {
    stage.innerHTML = demo.render();
    if (typeof demo.bind === 'function') demo.bind();
    if (key === 'aihub') hydrateSiteNumbers(stage);
  }
}

// NumberFlow rolling odometer digits for live AI Hub demo
function hydrateSiteNumbers(root) {
  if (!root || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  root.querySelectorAll('.pct-big').forEach((el) => {
    const text = el.textContent.trim();
    if (!/\d/.test(text)) return;
    el.classList.add('nf-root');
    el.textContent = '';
    for (const ch of text) {
      if (/\d/.test(ch)) {
        const wrap = document.createElement('span');
        wrap.className = 'nf-digit';
        const track = document.createElement('span');
        track.className = 'nf-track';
        for (let i = 0; i <= 9; i++) {
          const c = document.createElement('span');
          c.className = 'nf-cell';
          c.textContent = String(i);
          track.appendChild(c);
        }
        const d = Number(ch);
        track.style.transform = `translate3d(0, -${((d + 7) % 10) * 10}%, 0)`;
        requestAnimationFrame(() => { track.style.transform = `translate3d(0, -${d * 10}%, 0)`; });
        wrap.appendChild(track);
        el.appendChild(wrap);
      } else {
        const lit = document.createElement('span');
        lit.textContent = ch;
        el.appendChild(lit);
      }
    }
  });
}

// React-Bits SpotlightCard radial pointer glow
if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
  let activeSpotCard = null;
  document.addEventListener('pointermove', (e) => {
    const card = e.target?.closest?.('.bento-card, .dl-card, .dl-tool-card, .step-card') || null;
    if (activeSpotCard && activeSpotCard !== card) activeSpotCard.style.removeProperty('--spot-op');
    activeSpotCard = card;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    card.style.setProperty('--spot-op', '1');
  }, { passive: true });
}

document.querySelectorAll('.demo-tab').forEach((btn) => {
  btn.addEventListener('click', () => renderDemo(btn.dataset.demo));
});
document.querySelectorAll('[data-jump]').forEach((el) => {
  el.addEventListener('click', () => renderDemo(el.dataset.jump));
});
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const target = $(btn.dataset.copy);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      showToast('Copied command to clipboard');
    } catch {
      showToast('Copy failed — select text manually');
    }
  });
});

initPlatformDetect();
renderDemo('harness');
