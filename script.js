// ── DOM refs ──────────────────────────────────────────────────
const output   = document.getElementById('output');
const cmdInput = document.getElementById('cmd-input');

// ── Helpers ───────────────────────────────────────────────────
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function appendLine(text, cls = 'response') {
  const div = document.createElement('div');
  div.className = `output-line ${cls}`;
  div.textContent = text;
  output.appendChild(div);
  output.scrollTop = output.scrollHeight;
}

// ── Boot sequence ─────────────────────────────────────────────
async function boot() {
  for (const line of BOOT_LINES) {
    await delay(120);
    appendLine(line.text, line.cls);
  }
  cmdInput.focus();
}

// ── Input handler ─────────────────────────────────────────────
cmdInput.addEventListener('keydown', async e => {
  if (e.key !== 'Enter') return;
  const raw = cmdInput.value.trim();
  cmdInput.value = '';
  if (!raw) return;

  appendLine(`user@hackterm:~$ ${raw}`, 'cmd');

  const lower = raw.toLowerCase();

  if (lower === 'clear') {
    output.innerHTML = '';
    return;
  }

  if (lower === 'help') {
    HELP_LINES.forEach(l => appendLine(l, 'system'));
    return;
  }

  const matches = COMMANDS.filter(cmd => cmd.words.some(w => lower.includes(w)));

  if (matches.length > 0) {
    for (const match of matches) {
      appendLine(match.reply, 'success');
      ANIMATIONS[match.animation].fn();
    }
  } else {
    appendLine(pickRandom(SNARKY_REPLIES), 'error');
  }
});

// ── Cat dismiss → refocus ─────────────────────────────────────
document.getElementById('cat-overlay').addEventListener('click', () => {
  document.getElementById('cat-overlay').classList.remove('active');
  cmdInput.focus();
});

// ── Start ─────────────────────────────────────────────────────
boot();
