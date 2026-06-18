// ── Trigger commands ───────────────────────────────────────────
// Each entry: words[] to match (substring, case-insensitive),
//             animation name (must match a key in ANIMATIONS),
//             reply printed in the terminal after triggering.
const COMMANDS = [
  {
    words: ['matrix', 'neo'],
    animation: 'matrix',
    reply: 'Entering the Matrix... follow the white rabbit.',
  },
  {
    words: ['explode', 'nuke', 'boom'],
    animation: 'glitch',
    reply: 'CRITICAL SYSTEM FAILURE... just kidding. Or am I?',
  },
  {
    words: ['cat', 'meow', 'kitty'],
    animation: 'cat',
    reply: 'Summoning feline overlord...',
  },
  {
    words: ['party', 'confetti', 'celebrate'],
    animation: 'confetti',
    reply: "🎉 It's a party up in here!",
  },
  {
    words: ['stars', 'space', 'warp'],
    animation: 'stars',
    reply: 'Engaging warp drive. Buckle up.',
  },
  {
    words: ['hack', 'sudo', 'root'],
    animation: 'access',
    reply: 'Identity confirmed. Access level: SUPREME OVERLORD.',
  },
  {
    words: ['name', 'whoami', 'identify'],
    animation: 'nametag',
    reply: 'Scanning identity records...',
  },
];

// ── Help text (shown when user types "help") ───────────────────
const HELP_LINES = [
  '',
  '  Available commands:',
  '  ─────────────────────────────────────────────────────',
  '  clear                  — Wipe the evidence',
  "  help                   — You're reading it, genius",
  'Did you really think I was going to show you all the secrets?',
  "That's no fun! Go discover it yourself lazy.",
  '',
];

// ── Fallback replies (when no command matches) ─────────────────
const SNARKY_REPLIES = [
  'Command not found. Have you tried turning it off and on again?',
  'Error 404: Competence not found.',
  'Nice try. This terminal has been hacked by a higher power.',
  'Segmentation fault (core dumped). Classic.',
  'Permission denied. You are not root. You will never be root.',
  "Hmm. That's not a command. That's a cry for help.",
  'Loading... just kidding, nothing happened.',
  'Did you mean: google it?',
  'beep boop that does not compute',
];

// ── Boot sequence lines ────────────────────────────────────────
const BOOT_LINES = [
  { text: 'HackTerm OS v4.2.0 — Secure Shell Interface', cls: 'system' },
  { text: 'Initializing kernel modules...', cls: 'system' },
  { text: 'Loading neural firewall... [OK]', cls: 'system' },
  { text: 'Decrypting user credentials... [OK]', cls: 'system' },
  { text: 'Establishing quantum tunnel... [OK]', cls: 'system' },
  { text: '', cls: 'system' },
  { text: 'Welcome, operative. Type "help" to see available commands.', cls: 'success' },
  { text: '', cls: 'system' },
];
