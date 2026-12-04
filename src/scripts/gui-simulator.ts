interface SimState {
  filename: string;
  size: string;
  mlkName: string;
  lockedPassphrase: string;
  unlockCount: number;
  saltHex: string;
  isLocking: boolean;
}

const state: SimState = {
  filename: 'passport.pdf',
  size: '1.8 MB',
  mlkName: 'passport.mlk',
  lockedPassphrase: 'correct-horse-battery-99',
  unlockCount: 0,
  saltHex: randomHexBytes(16),
  isLocking: false,
};

function randomHexBytes(count: number): string {
  const bytes = new Uint8Array(count);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join(' ');
}

function baseNameNoExt(filename: string): string {
  const dot = filename.lastIndexOf('.');
  return dot > 0 ? filename.slice(0, dot) : filename;
}

function extLabel(filename: string): string {
  const dot = filename.lastIndexOf('.');
  return dot > 0 ? filename.slice(dot + 1).toUpperCase().slice(0, 4) : 'FILE';
}

function scorePassphrase(pw: string): {
  score: number;
  label: string;
  crack: string;
  colorClass: string;
  barColor: string;
} {
  if (!pw.length) {
    return {
      score: 0,
      label: 'Enter a passphrase',
      crack: 'Offline crack time unavailable',
      colorClass: 'text-ink-muted',
      barColor: 'bg-hairline',
    };
  }

  let charset = 0;
  if (/[a-z]/.test(pw)) charset += 26;
  if (/[A-Z]/.test(pw)) charset += 26;
  if (/[0-9]/.test(pw)) charset += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) charset += 32;

  const uniqueChars = new Set(pw).size;
  const entropy = pw.length * Math.log2(Math.max(charset, 10)) * (uniqueChars / pw.length > 0.45 ? 1 : 0.65);

  if (entropy < 34 || pw.length < 8) {
    return {
      score: 1,
      label: 'Weak passphrase. Add more words.',
      crack: 'Offline crack time, minutes',
      colorClass: 'text-rose',
      barColor: 'bg-rose',
    };
  }
  if (entropy < 54) {
    return {
      score: 2,
      label: 'Fair passphrase. Use more characters.',
      crack: 'Offline crack time, days',
      colorClass: 'text-amber',
      barColor: 'bg-amber',
    };
  }
  if (entropy < 76) {
    return {
      score: 3,
      label: 'Good passphrase',
      crack: 'Offline crack time, decades',
      colorClass: 'text-accent',
      barColor: 'bg-accent',
    };
  }
  return {
    score: 4,
    label: 'Strong passphrase',
    crack: 'Offline crack time, centuries',
    colorClass: 'text-emerald',
    barColor: 'bg-emerald',
  };
}

function initSimulator() {
  const beamWindow = document.getElementById('beam-window');
  const dropzone = document.getElementById('sim-dropzone');
  const fileIcon = document.getElementById('sim-file-icon');
  const fileNameEl = document.getElementById('sim-file-name');
  const fileMetaEl = document.getElementById('sim-file-meta');
  const outputPreviewEl = document.getElementById('sim-output-preview');

  const passInput = document.getElementById('sim-passphrase') as HTMLInputElement | null;
  const toggleMaskBtn = document.getElementById('sim-toggle-mask');
  const strengthLabel = document.getElementById('strength-label');
  const strengthCrack = document.getElementById('strength-crack');
  const strengthBars = document.querySelectorAll<HTMLElement>('#strength-bars [data-seg]');

  const lockBtn = document.getElementById('sim-lock-btn') as HTMLButtonElement | null;
  const lockBtnText = document.getElementById('sim-lock-btn-text');
  const lockSweep = document.getElementById('sim-lock-sweep');
  const progressWrap = document.getElementById('sim-progress-wrap');
  const progressBar = document.getElementById('sim-progress-bar');
  const progressStage = document.getElementById('sim-progress-stage');
  const progressPct = document.getElementById('sim-progress-pct');
  const lockResult = document.getElementById('sim-lock-result');
  const resultMlk = document.getElementById('sim-result-mlk');
  const resultOrig = document.getElementById('sim-result-orig');

  const decryptFileName = document.getElementById('decrypt-file-name');
  const decryptInput = document.getElementById('decrypt-passphrase') as HTMLInputElement | null;
  const decryptAutofill = document.getElementById('decrypt-autofill');
  const unlockBtn = document.getElementById('sim-unlock-btn');
  const decryptFeedback = document.getElementById('decrypt-feedback');

  const inspectFileName = document.getElementById('inspect-file-name');
  const inspectSalt = document.getElementById('inspect-salt');

  const tabs = document.querySelectorAll<HTMLButtonElement>('[data-sim-tab]');
  const panels: Record<string, HTMLElement | null> = {
    encrypt: document.getElementById('panel-encrypt'),
    decrypt: document.getElementById('panel-decrypt'),
    inspect: document.getElementById('panel-inspect'),
  };

  if (!beamWindow || !passInput || !lockBtn) return;

  // #4 Cursor-Tracked 1px Specular Border Beam
  beamWindow.addEventListener('pointermove', (e) => {
    const rect = beamWindow.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    beamWindow.style.setProperty('--beam-x', `${x}px`);
    beamWindow.style.setProperty('--beam-y', `${y}px`);
    beamWindow.style.setProperty('--beam-opacity', '1');
  });

  beamWindow.addEventListener('pointerleave', () => {
    beamWindow.style.setProperty('--beam-opacity', '0');
  });

  // Tab switching
  function switchTab(mode: 'encrypt' | 'decrypt' | 'inspect') {
    tabs.forEach((t) => {
      const active = t.dataset.simTab === mode;
      t.classList.toggle('bg-surface', active);
      t.classList.toggle('text-ink', active);
      t.classList.toggle('text-ink-muted', !active);
    });
    Object.entries(panels).forEach(([key, panel]) => {
      if (!panel) return;
      const isTarget = key === mode;
      panel.classList.toggle('hidden', !isTarget);
      if (isTarget) {
        panel.animate(
          [
            { opacity: 0.4, transform: 'translateY(4px)' },
            { opacity: 1, transform: 'translateY(0px)' },
          ],
          { duration: 180, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
      }
    });
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.simTab as 'encrypt' | 'decrypt' | 'inspect';
      switchTab(mode);
    });
  });

  document.getElementById('sim-goto-inspect')?.addEventListener('click', () => switchTab('inspect'));
  document.getElementById('sim-goto-decrypt')?.addEventListener('click', () => switchTab('decrypt'));

  // File selection (#4 fly-in pulse)
  function selectFile(name: string, size: string) {
    state.filename = name;
    state.size = size;
    state.mlkName = `${baseNameNoExt(name)}.mlk`;
    state.unlockCount = 0;
    state.saltHex = randomHexBytes(16);

    if (fileIcon) fileIcon.textContent = extLabel(name);
    if (fileNameEl) fileNameEl.textContent = name;
    if (fileMetaEl) fileMetaEl.textContent = `${size} · Original file stays untouched`;
    if (outputPreviewEl) outputPreviewEl.textContent = state.mlkName;
    if (decryptFileName) decryptFileName.textContent = state.mlkName;
    if (inspectFileName) inspectFileName.textContent = state.mlkName;
    if (inspectSalt) inspectSalt.textContent = state.saltHex;
    lockResult?.classList.add('hidden');
    decryptFeedback?.classList.add('hidden');

    switchTab('encrypt');

    if (dropzone) {
      dropzone.animate(
        [
          { transform: 'scale(0.985)', borderColor: '#0090ff' },
          { transform: 'scale(1)', borderColor: '#353c4e' },
        ],
        { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
    }
  }

  document.querySelectorAll<HTMLButtonElement>('.sample-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const name = chip.dataset.sampleFile ?? 'passport.pdf';
      const size = chip.dataset.sampleSize ?? '1.8 MB';
      chip.animate(
        [{ transform: 'scale(0.95)' }, { transform: 'scale(1)' }],
        { duration: 160, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
      selectFile(name, size);
    });
    chip.addEventListener('dragstart', (e) => {
      e.dataTransfer?.setData(
        'text/plain',
        JSON.stringify({
          name: chip.dataset.sampleFile ?? 'passport.pdf',
          size: chip.dataset.sampleSize ?? '1.8 MB',
        }),
      );
    });
  });

  if (dropzone) {
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('border-accent', 'bg-accent/8');
    });
    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('border-accent', 'bg-accent/8');
    });
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('border-accent', 'bg-accent/8');
      const raw = e.dataTransfer?.getData('text/plain');
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as { name: string; size: string };
          selectFile(parsed.name, parsed.size);
        } catch {
          // ignore non-sample drops
        }
      }
    });
  }

  // #6 Kinetic Passphrase Meter
  function updateStrength() {
    const val = passInput?.value ?? '';
    const res = scorePassphrase(val);
    if (strengthLabel) {
      strengthLabel.textContent = res.label;
      strengthLabel.className = `font-medium ${res.colorClass}`;
    }
    if (strengthCrack) {
      strengthCrack.textContent = res.crack;
    }
    strengthBars.forEach((bar) => {
      const idx = Number(bar.dataset.seg);
      bar.className = `h-1 rounded-[2px] transition-colors duration-200 ${
        idx <= res.score ? res.barColor : 'bg-hairline'
      }`;
    });
    if (lockBtn) {
      lockBtn.disabled = val.length === 0 || state.isLocking;
    }
  }

  passInput.addEventListener('input', updateStrength);
  updateStrength();

  toggleMaskBtn?.addEventListener('click', () => {
    const isPassword = passInput.type === 'password';
    passInput.type = isPassword ? 'text' : 'password';
    toggleMaskBtn.textContent = isPassword ? 'Hide' : 'Show';
  });

  // Lock sequence (#6 tactile detent)
  lockBtn.addEventListener('click', async () => {
    if (state.isLocking || !passInput.value.length) return;
    state.isLocking = true;
    state.lockedPassphrase = passInput.value;
    state.saltHex = randomHexBytes(16);
    if (inspectSalt) inspectSalt.textContent = state.saltHex;

    lockBtn.disabled = true;
    lockResult?.classList.add('hidden');
    lockSweep?.classList.remove('hidden');
    progressWrap?.classList.remove('hidden');
    if (lockBtnText) lockBtnText.textContent = 'Encrypting...';

    const steps = [
      { pct: 32, label: 'Deriving key with Argon2id (64 MiB)...', delay: 220 },
      { pct: 68, label: 'Encrypting Chunk 0 (hidden filename)...', delay: 200 },
      { pct: 100, label: 'Streaming XChaCha20-Poly1305 chunks...', delay: 220 },
    ];

    for (const s of steps) {
      if (progressBar) progressBar.style.width = `${s.pct}%`;
      if (progressStage) progressStage.textContent = s.label;
      if (progressPct) progressPct.textContent = `${s.pct}%`;
      await new Promise((r) => setTimeout(r, s.delay));
    }

    state.isLocking = false;
    lockBtn.disabled = false;
    lockSweep?.classList.add('hidden');
    progressWrap?.classList.add('hidden');
    if (progressBar) progressBar.style.width = '0%';
    if (lockBtnText) lockBtnText.textContent = 'Lock file';

    if (resultMlk) resultMlk.textContent = state.mlkName;
    if (resultOrig) resultOrig.textContent = state.filename;
    if (decryptFileName) decryptFileName.textContent = state.mlkName;
    if (inspectFileName) inspectFileName.textContent = state.mlkName;

    if (lockResult) {
      lockResult.classList.remove('hidden');
      lockResult.animate(
        [
          { opacity: 0, transform: 'translateY(6px)' },
          { opacity: 1, transform: 'translateY(0px)' },
        ],
        { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
    }
  });

  // Decrypt flow
  decryptAutofill?.addEventListener('click', () => {
    if (decryptInput) {
      decryptInput.value = state.lockedPassphrase;
      decryptInput.focus();
    }
  });

  unlockBtn?.addEventListener('click', () => {
    if (!decryptInput || !decryptFeedback) return;
    const entered = decryptInput.value;
    decryptFeedback.classList.remove(
      'hidden',
      'border-emerald/40',
      'bg-emerald/10',
      'text-emerald',
      'border-rose/40',
      'bg-rose/10',
      'text-rose',
    );

    if (entered === state.lockedPassphrase) {
      state.unlockCount += 1;
      const dot = state.filename.lastIndexOf('.');
      const restored =
        state.unlockCount === 1
          ? state.filename
          : dot > 0
            ? `${state.filename.slice(0, dot)} (${state.unlockCount - 1})${state.filename.slice(dot)}`
            : `${state.filename} (${state.unlockCount - 1})`;

      decryptFeedback.classList.add('border-emerald/40', 'bg-emerald/10', 'text-ink');
      decryptFeedback.innerHTML = `<span class="font-medium text-emerald">Restored <span class="font-mono">${restored}</span>.</span> Malaka verified every 64 KiB chunk against the 56-byte header.`;
    } else {
      decryptFeedback.classList.add('border-rose/40', 'bg-rose/10', 'text-ink');
      decryptFeedback.innerHTML = `<span class="font-medium text-rose">Authentication failed.</span> Wrong passphrase or modified ciphertext. No plaintext was written.`;
    }

    decryptFeedback.animate(
      [
        { opacity: 0, transform: 'translateY(4px)' },
        { opacity: 1, transform: 'translateY(0px)' },
      ],
      { duration: 200, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
  });

  // Hero entrance choreography
  const heroItems = document.querySelectorAll<HTMLElement>('.hero-reveal');
  heroItems.forEach((el, idx) => {
    el.animate(
      [
        { opacity: 0, transform: 'translateY(14px)' },
        { opacity: 1, transform: 'translateY(0px)' },
      ],
      {
        duration: 450,
        delay: idx * 80,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'backwards',
      },
    );
  });
}

initSimulator();
