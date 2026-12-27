# Meridian Mesh — Pairing Walkthrough (Windows ↔ Apple Silicon Mac)

Connect two or more computers running **Meridian** over your private **Tailscale** tailnet so they can dispatch heavy tasks to each other's GPU (NVIDIA CUDA or Apple Metal), share bots, and sync continuous memory — while keeping every other port (RDP, SMB, SSH) completely closed.

---

## Step 1 — Install Meridian on the Second Computer

### On an Apple Silicon Mac (M1 / M2 / M3 / M4)
- **Option A (Installer):** Download `Meridian-1.1.0-arm64.dmg` from GitHub Releases and drag **Meridian** into **Applications**.
- **Option B (From source):**
  ```bash
  git clone https://github.com/HomeBrewSlop/meridian.git
  cd meridian
  ./install-macos.sh
  ```
- Open **Meridian** → follow the **Setup Wizard** to download the 17 MB Apple Metal `llama-server` and select a local `.gguf` model.

### On another Windows PC
- Run `Meridian-Setup-1.1.0.exe` (or `.\install.ps1` after cloning) and complete the **Setup Wizard**.

---

## Step 2 — Sign In to Tailscale & Enable Serve on the Remote Computer

1. Install **Tailscale** on the second computer and sign into the **same Tailscale account**.
2. Enable Tailscale Serve on the second computer (either in Meridian's **Setup Wizard → Step 3** or by running one command):
   ```bash
   tailscale serve reset
   tailscale serve --bg http://127.0.0.1:3082
   ```
   *(Never use `tailscale funnel` — keep it tailnet-only.)*

---

## Step 3 — Allow `tcp:443` Between Both Computers in Tailscale Policies

Open **Meridian → Mesh → Guided walkthrough →** (Step 2 auto-generates your exact JSON!), or open **https://console.tailscale.com/admin/acls/file** and add a `grants` rule allowing **only `tcp:443`** between your two computers:

```json
{
  "grants": [
    {
      "src": ["<PHONE_1_IP>", "<PHONE_2_IP>"],
      "dst": ["<PC_A_IP>"],
      "ip": ["tcp:443"]
    },
    {
      "src": ["<PC_A_IP>", "<PC_B_IP>"],
      "dst": ["<PC_A_IP>", "<PC_B_IP>"],
      "ip": ["tcp:443"]
    }
  ]
}
```

- All other ports on both machines (RDP `3389`, SMB `445`, SSH `22`, `3080`, `8081`) remain **blocked** at the WireGuard layer.
- Even on port `443`, Meridian's guard on `127.0.0.1:3082` requires your secret `X-Meridian-Peer-Token` and restricts remote peers strictly to `/api/mesh/inbound/*` (your phone-only web UI lock stays intact).

---

## Step 4 — Exchange Pairing Codes Inside Meridian

1. On **Computer B** (e.g. your Mac), open **Meridian → Mesh** and click **Copy** next to **Pairing Code** (`meridian://pair/...`).
2. On **Computer A** (e.g. your Windows RTX 4080 SUPER PC), open **Meridian → Mesh → Guided walkthrough →** (Step 3), paste the code, and click **Verify & Pair**.
3. Step 4 immediately verifies connectivity, latency, and remote GPU/model — and gives you 1-click buttons to **Sync Continuous Memory Now** or **Send Test Ping to Remote GPU**.
4. *(Optional two-way pairing)* Repeat in reverse by copying Computer A's pairing code into Computer B's **Mesh** tab.

---

## Using Paired Computers

- **From Meridian UI**: Open **Mesh** → type a task into any paired computer's **Run Remote** bar, or click **Sync Memory** to merge continuous memories.
- **From Grok Bots (MCP)**: Grok Bots can call `meridian_remote_delegate` with `peer: "<name>"` to offload work to a specific computer.
- **From any terminal**:
  ```bash
  meridian-handoff --peer "MacBook-Pro" "Summarize this project"
  ```
