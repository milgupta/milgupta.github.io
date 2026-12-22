(() => {
  'use strict';

  /* ------------------------------------------------------------------
     Content
  ------------------------------------------------------------------ */
  const GH = 'https://github.com/milgupta/';
  const PROJECTS = [
    {
      name: 'Electrance',
      line: 'Free music studio in the browser',
      body: 'A full electronic music studio in a browser tab: arranger, piano-roll sequencer, synth editor and WAV/MIDI export. It started as a high school project about accessibility, so it also has gesture-control tools that let people with limited mobility play notes and control the computer with hand movements. 73K+ users across 14 countries, featured in the San Diego Business Journal.',
      tech: ['JavaScript', 'Web Audio', 'Tone.js', 'Python', 'OpenCV', 'MediaPipe'],
      links: [['Open the studio', 'https://electrance.xyz'], ['GitHub', GH + 'electrance-studio']],
    },
    {
      name: 'Suited Poker',
      line: 'Poker trainer for beginners',
      body: "A training app for players who are past the rules and stuck on the rest. No-limit hold'em drills are graded on EV loss rather than right or wrong, an AI coach explains each spot in plain English, and there is a guided curriculum, a daily challenge and a table simulator against bots with different playing styles.",
      tech: ['TypeScript', 'Next.js', 'Supabase', 'Stripe'],
      links: [['Visit site', 'https://suitedpoker.vercel.app'], ['GitHub', GH + 'suitedpoker']],
    },
    {
      name: 'Body Fix',
      line: 'Stretching and pain relief app for iOS',
      body: 'Personalized stretching and pain relief routines for the lower back, neck, hips and more. 150 stretches and 50+ routines, free on iOS.',
      tech: ['Swift', 'SwiftUI'],
      links: [['Visit site', 'https://getbodyfix.vercel.app']],
    },
    {
      name: 'Hootly',
      line: 'AI study platform that cites its sources',
      body: 'Upload your slides, notes or lectures and Hootly builds notes, flashcards, quizzes and a tutor that cites its sources, all from your own course materials, in about a minute.',
      tech: ['TypeScript'],
      links: [['Visit site', 'https://hootly.vercel.app']],
    },
    {
      name: 'owner memory',
      line: 'An agent that does an accounting handover',
      body: "When an accounting practice is sold, the retiring owner's knowledge about each client usually leaves with him. Drop in the PDF he left for a client and a Claude agent writes down what he knew with the page each fact came from, checks the first month after the sale, fixes the bookings his rules settle, and drafts a question to the client for everything else. An independent student project on an invented practice.",
      tech: ['Python', 'Claude'],
      links: [['Live demo', 'https://milgupta.github.io/owner-memory/'], ['GitHub', GH + 'owner-memory']],
    },
    {
      name: 'foodline',
      line: 'Camera footage in, Line Loss Report out',
      body: 'Overhead footage of a food assembly line goes in and a Line Loss Report comes out: trays per minute, every stoppage with what it cost, the top losses and what to change. Runs on a laptop by counting trays crossing a line and measuring the gaps between them.',
      tech: ['Python', 'Computer vision'],
      links: [['GitHub', GH + 'foodline']],
    },
    {
      name: 'HelixVault',
      line: 'A wallet recovery phrase, stored in DNA',
      body: "Encrypts a crypto wallet's recovery phrase, writes it into synthetic DNA strands, and gets it back from noisy, incomplete sequencing reads. A Monte Carlo study then measures how often recovery works under different lab error rates, and how much redundancy that costs.",
      tech: ['Python', 'Reed-Solomon', 'ChaCha20', 'Monte Carlo'],
      links: [['GitHub', GH + 'helixvault']],
    },
    {
      name: 'llmledger',
      line: 'Where is the LLM money going?',
      body: 'A self-hosted proxy that sits between your code and the OpenAI and Anthropic APIs, forwards every call untouched, and records spend, latency and prompt regressions per feature, user and model. One Node process with no runtime dependencies and a dashboard it serves itself.',
      tech: ['TypeScript', 'Node.js', 'SQLite'],
      links: [['GitHub', GH + 'llmledger']],
    },
    {
      name: 'pgbranch',
      line: 'A Postgres database per pull request',
      body: 'Every pull request gets its own Postgres database, copied from an anonymised snapshot and cleaned up when the PR closes.',
      tech: ['TypeScript', 'Postgres'],
      links: [['GitHub', GH + 'pgbranch']],
    },
    {
      name: 'hookreplay',
      line: 'Self-hosted webhook debugger',
      body: 'Capture webhooks, inspect them, replay them to localhost and retry failed deliveries, all on your own machine.',
      tech: ['TypeScript'],
      links: [['GitHub', GH + 'hookreplay']],
    },
    {
      name: 'HEATLINE',
      line: 'Night pursuit driving game',
      body: 'You are driving a stolen prototype out of the city with interceptors on your tail. Get through five districts and jump the bridge before it finishes opening. Plays in the browser with keyboard or gamepad.',
      tech: ['JavaScript', 'Browser game'],
      links: [['Play it', 'https://milgupta.github.io/heatline/'], ['GitHub', GH + 'heatline']],
    },
    {
      name: 'ENCORE',
      line: 'Time-loop murder mystery inside one song',
      body: 'You are the new stagehand at a sold-out arena show. The singer dies during the encore, and then the same ninety seconds start again. Everyone else repeats; you keep what you learned. The whole show is synthesised live with the Web Audio API, so the song is the clock.',
      tech: ['JavaScript', 'Web Audio'],
      links: [['Play it', 'https://milgupta.github.io/encore/'], ['GitHub', GH + 'encore']],
    },
    {
      name: 'Dysarthria detection',
      line: 'First-author machine learning paper',
      body: "A machine learning model that detects dysarthria, a motor speech disorder, from recordings of speech with 95% accuracy. Published as a first-author paper in a peer-reviewed Springer Nature journal and presented at CSCE '25 in Las Vegas.",
      tech: ['Python', 'CNNs', 'Signal processing'],
      links: [],
    },
  ];

  /* ------------------------------------------------------------------
     Dither toolkit
  ------------------------------------------------------------------ */
  const INK = 0xff0b0b0b, PAPER = 0xffeef3f4, BLUE = 0xffff4627; // ABGR
  const FONT = '"Helvetica Neue",Helvetica,Arial,sans-serif';
  const B8 = [
    0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26,
    12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
    3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25,
    15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
  ];
  const bayer = (x, y) => (B8[(y & 7) * 8 + (x & 7)] + 0.5) / 64;
  const hash = (x, y) => {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const vnoise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const fbm = (x, y) => vnoise(x, y) * 0.5 + vnoise(x * 2.1, y * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3) * 0.2;
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* A palm drawn as a silhouette: tapered trunk, drooping feathered fronds. */
  function palm(c, bx, by, tx, ty, s, seed) {
    const r = rng(seed);
    const mx = (bx + tx) / 2 + (bx - tx) * 0.45, my = (by + ty) / 2;
    const q = (t) => [
      (1 - t) * (1 - t) * bx + 2 * (1 - t) * t * mx + t * t * tx,
      (1 - t) * (1 - t) * by + 2 * (1 - t) * t * my + t * t * ty,
    ];
    c.lineCap = 'round';
    for (let i = 0; i < 28; i++) {
      const a = q(i / 28), b = q((i + 1) / 28);
      c.lineWidth = Math.max(1.6, s * 0.075 * (1 - 0.55 * (i / 28)));
      c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
    }
    const angles = [-3.05, -2.65, -2.25, -1.85, -1.45, -1.1, -0.75, -0.4, -0.05, 0.3, 3.45];
    for (const ang of angles) {
      const len = s * (0.8 + r() * 0.35);
      const ex = tx + Math.cos(ang) * len, ey = ty + Math.sin(ang) * len * 0.7 + len * 0.42;
      const cx = tx + Math.cos(ang) * len * 0.55, cy = ty + Math.sin(ang) * len * 0.9 - len * 0.22;
      const p = (t) => [
        (1 - t) * (1 - t) * tx + 2 * (1 - t) * t * cx + t * t * ex,
        (1 - t) * (1 - t) * ty + 2 * (1 - t) * t * cy + t * t * ey,
      ];
      c.lineWidth = Math.max(1.2, s * 0.022);
      c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(cx, cy, ex, ey); c.stroke();
      c.lineWidth = Math.max(1, s * 0.014);
      for (let t = 0.1; t <= 1; t += 0.045) {
        const a = p(t), b = p(Math.min(1, t + 0.02));
        let dx = b[0] - a[0], dy = b[1] - a[1];
        const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
        const l = len * 0.2 * Math.sin(Math.PI * Math.min(1, t * 1.05)) + 1.5;
        c.beginPath();
        c.moveTo(a[0], a[1]); c.lineTo(a[0] - dy * l * 0.7 + dx * l * 0.5, a[1] + dx * l * 0.7 + l * 0.75);
        c.moveTo(a[0], a[1]); c.lineTo(a[0] + dy * l * 0.7 + dx * l * 0.5, a[1] - dx * l * 0.7 + l * 0.75);
        c.stroke();
      }
    }
    c.beginPath(); c.arc(tx, ty, Math.max(1.5, s * 0.05), 0, 7); c.fill();
  }

  /* ------------------------------------------------------------------
     The desktop scene: a blue sun setting into the Pacific
  ------------------------------------------------------------------ */
  const screen = document.getElementById('screen');
  const sceneCanvas = document.getElementById('scene');
  const subtitle = document.getElementById('subtitle');
  let S = null;

  function buildScene() {
    const box = screen.getBoundingClientRect();
    if (!box.width) return;
    const portrait = box.width < box.height;
    const W = portrait ? 240 : 640;
    const H = Math.round(W * box.height / box.width);
    const hy = Math.round(H * (portrait ? 0.66 : 0.6));
    const r = Math.round(portrait ? W * 0.26 : H * 0.3);
    const cx = Math.round(W * (portrait ? 0.56 : 0.755));
    const cy = hy - Math.round(r * 0.42);
    const k = portrait ? W / 300 : H / 344;

    // Silhouettes go to a mask: red = ink, green = grey haze, blue = the name.
    const m = document.createElement('canvas');
    m.width = W; m.height = H;
    const c = m.getContext('2d', { willReadFrequently: true });
    c.globalCompositeOperation = 'lighter';

    // name
    const lines = portrait ? ['Milan', 'Gupta'] : ['Milan Gupta'];
    const target = W * (portrait ? 0.6 : 0.53);
    c.font = `bold 100px ${FONT}`;
    if ('letterSpacing' in c) c.letterSpacing = '-3.5px';
    const widest = Math.max(...lines.map((l) => c.measureText(l).width));
    const size = 100 * target / widest;
    c.font = `bold ${size}px ${FONT}`;
    if ('letterSpacing' in c) c.letterSpacing = `${-size * 0.035}px`;
    const nx = Math.round(W * (portrait ? 0.075 : 0.064));
    const menu = H * (portrait ? 0.056 : 0.07);
    let base = Math.round(menu + H * (portrait ? 0.035 : 0.06) + size * 0.73);
    c.fillStyle = 'rgb(0,0,255)';
    c.textBaseline = 'alphabetic';
    for (const l of lines) { c.fillText(l, nx, base); base += Math.round(size * 0.9); }
    base -= Math.round(size * 0.9);
    const nameBottom = base + size * 0.24;
    const nameTop = menu;
    const nameRight = nx + target + 8;
    if ('letterSpacing' in c) c.letterSpacing = '0px';

    // far headland
    c.fillStyle = 'rgb(0,255,0)';
    c.beginPath(); c.moveTo(0, hy);
    const hl = W * (portrait ? 0.5 : 0.36);
    for (let x = 0; x <= hl; x += 2) {
      const f = Math.pow(1 - x / hl, 1.25);
      c.lineTo(x, hy - H * 0.105 * f * (0.75 + 0.5 * vnoise(x * 0.045, 2.5)));
    }
    c.lineTo(hl, hy); c.closePath(); c.fill();

    // pier
    c.fillStyle = c.strokeStyle = 'rgb(255,0,0)';
    const px0 = Math.round(W * (portrait ? 0.02 : 0.1)), px1 = Math.round(W * (portrait ? 0.5 : 0.44));
    const deck = hy - Math.round(11 * k);
    c.fillRect(px0, deck, px1 - px0, Math.max(2, Math.round(2 * k)));
    for (let x = px0 + 2; x < px1; x += Math.round(9 * k)) c.fillRect(x, deck, 1, hy - deck + 3);
    for (let x = px0; x < px1; x += Math.round(4 * k)) c.fillRect(x, deck - Math.round(3 * k), 1, Math.round(3 * k));
    c.fillRect(px0, deck - Math.round(3 * k), px1 - px0, 1);
    const hw = Math.round(13 * k), hh = Math.round(7 * k);
    c.fillRect(px1 - hw - 2, deck - hh, hw, hh);
    c.beginPath(); c.moveTo(px1 - hw - 5, deck - hh); c.lineTo(px1 - hw / 2 - 2, deck - hh - Math.round(5 * k)); c.lineTo(px1 + 1, deck - hh); c.fill();

    // surfer waiting for a set
    const sx = cx - r * 0.2, sy = hy + (H - hy) * 0.2;
    c.beginPath(); c.ellipse(sx, sy, 12 * k, 1.5 * k, -0.04, 0, 7); c.fill();
    c.beginPath(); c.roundRect(sx - 2.2 * k, sy - 9 * k, 4.4 * k, 9 * k, 2 * k); c.fill();
    c.beginPath(); c.arc(sx + 0.3 * k, sy - 11.6 * k, 2.3 * k, 0, 7); c.fill();
    c.lineWidth = 1.5 * k;
    c.beginPath(); c.moveTo(sx + 1 * k, sy - 7 * k); c.lineTo(sx + 5 * k, sy - 1.5 * k); c.stroke();

    // gulls
    c.lineWidth = 1;
    const gulls = portrait ? [[0.2, 0.5, 5], [0.3, 0.53, 4], [0.13, 0.545, 3]] : [[0.36, 0.5, 6], [0.405, 0.535, 5], [0.33, 0.56, 4]];
    for (const [gx, gy, gs] of gulls) {
      const x = W * gx, y = H * gy, s = gs * k;
      c.beginPath(); c.moveTo(x - s, y - s * 0.35); c.quadraticCurveTo(x - s * 0.4, y - s * 0.6, x, y);
      c.quadraticCurveTo(x + s * 0.4, y - s * 0.6, x + s, y - s * 0.35); c.stroke();
    }

    // bluffs in the foreground
    const bluff = (x0, x1, top, seed) => {
      c.beginPath(); c.moveTo(x0, H + 2);
      const n = 40;
      for (let i = 0; i <= n; i++) {
        const t = i / n, x = x0 + (x1 - x0) * t;
        const y = H - (H - top) * Math.pow(1 - t, 1.4) * (0.8 + 0.4 * vnoise(i * 0.35, seed));
        c.lineTo(x, y);
        if (i % 2 === 0 && t < 0.9) { c.lineTo(x + (x1 > x0 ? 2 : -2) * k, y - (4 + 5 * hash(i, seed)) * k); c.lineTo(x + (x1 > x0 ? 3 : -3) * k, y); }
      }
      c.lineTo(x1, H + 2); c.closePath(); c.fill();
    };
    if (portrait) { bluff(0, W * 0.4, H * 0.82, 11); bluff(W, W * 0.6, H * 0.8, 23); }
    else { bluff(0, W * 0.2, H * 0.83, 11); bluff(W, W * 0.76, H * 0.8, 23); }

    // palms
    if (portrait) {
      palm(c, W * 0.96, H * 0.86, W * 0.87, H * 0.5, W * 0.24, 7);
    } else {
      palm(c, W * 0.925, H * 0.86, W * 0.868, H * 0.27, H * 0.29, 7);
      palm(c, W * 1.0, H * 0.8, W * 0.972, H * 0.46, H * 0.19, 19);
      palm(c, W * 0.03, H * 0.86, W * 0.055, H * 0.585, H * 0.13, 31);
    }

    const d = c.getImageData(0, 0, W, H).data;
    const baseBuf = new Uint32Array(W * H);
    const lock = new Uint8Array(W * H);
    const seaH = H - hy;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x, j = i * 4, th = bayer(x, y);
        if (d[j + 2] > 118 || d[j] > 110) { baseBuf[i] = INK; lock[i] = 1; continue; }
        if (d[j + 1] > 110) { baseBuf[i] = 0.46 + 0.2 * (y / hy - 0.8) < th ? INK : PAPER; lock[i] = 1; continue; }
        if (y < hy) {
          const dist = Math.hypot(x - cx, y - cy);
          if (dist < r) { baseBuf[i] = BLUE; continue; }
          if (Math.abs(dist - r * 1.085) < 0.75) { baseBuf[i] = BLUE; continue; }
          const ty = y / hy;
          let v = 1.02 - 0.3 * Math.pow(ty, 1.7);
          const cloud = fbm(x * 0.011 / k + 3.1, y * 0.045 / k + 7.7);
          v -= smooth(0.46, 0.7, cloud) * 0.6 * smooth(0.3, 0.6, ty);
          if (x < nameRight && y > nameTop && y < nameBottom + 14 * k) v = Math.max(v, 1.02 - smooth(nameBottom, nameBottom + 14 * k, y) * 0.3);
          const glow = dist / r;
          if (glow < 1.5) v += 0.12 * (1.5 - glow);
          baseBuf[i] = v < th ? INK : PAPER;
        } else {
          const t = (y - hy) / seaH;
          let v = 0.6 - 0.6 * Math.pow(t, 0.75);
          v += 0.22 * Math.sin(y * (1.9 - 1.1 * t) / k + vnoise(x * 0.03 / k, y * 0.35) * 6) * (1 - t * 0.7);
          if (t < 0.02) v -= 0.3;
          baseBuf[i] = v < th ? INK : PAPER;
        }
      }
    }

    // sparkles inside the sun
    const stars = [];
    const rr = rng(99);
    while (stars.length < (portrait ? 26 : 46)) {
      const a = rr() * 6.283, q = Math.sqrt(rr()) * r * 0.92;
      const x = Math.round(cx + Math.cos(a) * q), y = Math.round(cy + Math.sin(a) * q);
      if (y < hy - 2 && x > 1 && x < W - 2 && y > 1 && !lock[y * W + x]) stars.push({ x, y, p: rr() * 6.283, big: rr() < 0.3 });
    }

    sceneCanvas.width = W; sceneCanvas.height = H;
    const ctx = sceneCanvas.getContext('2d');
    const img = ctx.createImageData(W, H);
    const buf = new Uint32Array(img.data.buffer);
    S = { W, H, hy, r, cx, cy, k, base: baseBuf, lock, stars, ctx, img, buf, ptr: null, tick: 0 };

    const top = nameBottom / H * 100 + (portrait ? 0.8 : 1.6);
    subtitle.style.top = top + '%';
    subtitle.style.left = (nx + 1) / W * 100 + '%';
    drawScene();
  }

  function drawScene() {
    const { W, H, hy, r, cx, cy, k, base, lock, stars, ctx, img, buf, ptr, tick } = S;
    buf.set(base);
    const seaH = H - hy;
    // the sun's reflection, broken into moving glints
    for (let y = hy + 1; y < H; y++) {
      const t = (y - hy) / seaH;
      const hw = r * (0.28 + 0.8 * t);
      const x0 = Math.max(0, Math.floor(cx - hw)), x1 = Math.min(W - 1, Math.ceil(cx + hw));
      const fx = (0.24 - 0.15 * t) / k;
      for (let x = x0; x <= x1; x++) {
        const i = y * W + x;
        if (lock[i]) continue;
        const e = Math.abs(x - cx) / hw;
        const n = vnoise(x * fx + tick * 0.07, y * 0.9 + tick * 0.045);
        if (n > 0.43 + 0.5 * e * e + 0.12 * t) buf[i] = BLUE;
      }
    }
    for (const s of stars) {
      const b = Math.sin(tick * 0.22 + s.p);
      if (b < 0.1) continue;
      const i = s.y * W + s.x;
      buf[i] = PAPER;
      if (s.big && b > 0.8) { buf[i - 1] = buf[i + 1] = buf[i - W] = buf[i + W] = PAPER; }
    }
    // the sun shimmers where the cursor touches it
    if (ptr && Math.hypot(ptr.x - cx, ptr.y - cy) < r * 1.25) {
      const reach = r * 0.85;
      const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(hy - 1, Math.ceil(cy + r));
      for (let y = y0; y <= y1; y++) {
        for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(W - 1, cx + r); x++) {
          const i = y * W + x;
          if (lock[i] || Math.hypot(x - cx, y - cy) >= r) continue;
          const dp = Math.hypot(x - ptr.x, y - ptr.y);
          if (dp > reach) continue;
          const ring = ((dp - tick * 1.1) % (11 * k) + 11 * k) % (11 * k);
          if (ring < 1.6 * k && bayer(x, y) < 1 - dp / reach) buf[i] = PAPER;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  let last = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    if (!S || document.hidden || document.body.classList.contains('travelling')) return;
    if (now - last < 95) return;
    last = now;
    S.tick++;
    drawScene();
  }
  screen.addEventListener('pointermove', (e) => {
    if (!S) return;
    const b = sceneCanvas.getBoundingClientRect();
    S.ptr = { x: (e.clientX - b.left) / b.width * S.W, y: (e.clientY - b.top) / b.height * S.H };
  });
  screen.addEventListener('pointerleave', () => { if (S) S.ptr = null; });

  /* ------------------------------------------------------------------
     Full-screen views
  ------------------------------------------------------------------ */
  const journey = document.getElementById('journey');
  const backdrop = journey.querySelector('.backdrop');
  const views = { about: document.getElementById('about-view'), projects: document.getElementById('projects-view') };
  let current = null;

  function drawBackdrop(kind) {
    const W = Math.min(640, Math.ceil(innerWidth / 3)), H = Math.ceil(W * innerHeight / innerWidth);
    backdrop.width = W; backdrop.height = H;
    const ctx = backdrop.getContext('2d');
    const img = ctx.createImageData(W, H);
    const buf = new Uint32Array(img.data.buffer);
    const wide = innerWidth > 820;
    if (kind === 'about') {
      const hy = Math.round(H * 0.82);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const th = bayer(x, y);
        let v = 1.05;
        if (y >= hy && wide) {
          const t = (y - hy) / (H - hy);
          v = 0.92 - 0.6 * t + 0.2 * Math.sin(y * (1.8 - t) + vnoise(x * 0.03, y * 0.35) * 6) * (0.4 + 0.6 * t);
        } else if (wide) {
          const cloud = fbm(x * 0.012 + 9.2, y * 0.05 + 1.3);
          v -= smooth(0.5, 0.72, cloud) * 0.42 * smooth(0.5, 0.8, x / W) * smooth(0.02, 0.2, y / hy) * (1 - smooth(0.45, 0.7, y / hy));
        }
        buf[y * W + x] = v < th ? INK : PAPER;
      }
    } else {
      const hy = Math.round(H * 0.64);
      const mr = Math.min(W, H) * 0.085, mx = W * 0.86, my = H * 0.125;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const th = bayer(x, y), i = y * W + x;
        if (y < hy) {
          const dm = Math.hypot(x - mx, y - my);
          if (dm < mr || Math.abs(dm - mr * 1.12) < 0.7) { buf[i] = BLUE; continue; }
          if (hash(x, y) < 0.0022 * (1 - y / hy * 0.6)) { buf[i] = PAPER; continue; }
          const ridge = hy - H * 0.16 * Math.pow(Math.max(0, 1 - x / (W * 0.45)), 1.3) * (0.7 + 0.6 * vnoise(x * 0.04, 4.2));
          if (y > ridge) { buf[i] = INK; continue; }
          const v = 0.16 * Math.pow(y / hy, 4) + 0.07 * smooth(0.5, 0.75, fbm(x * 0.012, y * 0.05)) * (y / hy);
          buf[i] = v < th ? INK : PAPER;
        } else {
          const t = (y - hy) / (H - hy);
          const e = Math.abs(x - mx) / (mr * (0.7 + 2 * t));
          if (e < 1 && vnoise(x * (0.25 - 0.15 * t), y * 0.9) > 0.5 + 0.45 * e * e) { buf[i] = BLUE; continue; }
          const v = 0.1 - 0.09 * t + 0.1 * Math.sin(y * (1.8 - t) + vnoise(x * 0.03, y * 0.35) * 6);
          buf[i] = v < th ? INK : PAPER;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  function showView(name, instant) {
    if (dialog.open) dialog.close();
    document.body.classList.toggle('instant', !!instant);
    current = name;
    for (const [n, el] of Object.entries(views)) el.hidden = n !== name;
    journey.classList.toggle('dark', name === 'projects');
    journey.hidden = false;
    journey.scrollTop = 0;
    drawBackdrop(name);
    document.title = (name === 'about' ? 'About' : 'Projects') + ' · Milan Gupta';
    document.querySelectorAll('header [aria-current]').forEach((b) => b.removeAttribute('aria-current'));
    void journey.offsetWidth;
    document.body.classList.add('travelling');
    document.getElementById('return').focus({ preventScroll: true });
  }
  function hideView() {
    if (!current) return;
    current = null;
    document.body.classList.remove('instant');
    document.body.classList.remove('travelling');
    document.title = 'Milan Gupta';
    document.getElementById('home').setAttribute('aria-current', 'page');
    setTimeout(() => { if (!current) journey.hidden = true; }, reduced ? 0 : 480);
  }
  function route(e) {
    const h = location.hash.slice(1);
    if (views[h]) showView(h, !e); else hideView();
  }
  function goHome() {
    if (location.hash) history.pushState('', '', location.pathname + location.search);
    route();
  }
  addEventListener('hashchange', route);
  addEventListener('popstate', route);
  document.getElementById('return').addEventListener('click', goHome);
  document.getElementById('home').addEventListener('click', goHome);

  /* Headings set in chunky pixels, like the name on the desktop. */
  function pixelTitle(el) {
    const text = el.textContent.trim();
    const cv = document.createElement('canvas');
    let c = cv.getContext('2d');
    const size = 30;
    c.font = `bold ${size}px ${FONT}`;
    const w = Math.ceil(c.measureText(text).width) + 4;
    cv.width = w; cv.height = Math.ceil(size * 1.12);
    c = cv.getContext('2d');
    c.font = `bold ${size}px ${FONT}`;
    c.textBaseline = 'alphabetic';
    c.fillText(text, 2, Math.round(size * 0.84));
    const img = c.getImageData(0, 0, cv.width, cv.height);
    const buf = new Uint32Array(img.data.buffer);
    const col = el.classList.contains('light') ? 0xffffffff : INK;
    for (let i = 0; i < buf.length; i++) buf[i] = (buf[i] >>> 24) > 120 ? col : 0;
    c.putImageData(img, 0, 0);
    cv.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<span class="sr-only">${text}</span>`;
    el.append(cv);
  }

  /* The portrait: a dithered headshot in front of the same blue sun. */
  function drawPortrait() {
    const cv = document.getElementById('portrait');
    const W = (cv.width = 284), H = (cv.height = 292);
    const c = cv.getContext('2d');
    const img = c.createImageData(W, H);
    const buf = new Uint32Array(img.data.buffer);
    const cx = W / 2, cy = 132, r = 120, rr = rng(5);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d < r || Math.abs(d - r * 1.085) < 0.8) buf[y * W + x] = BLUE;
    }
    for (let n = 0; n < 60; n++) {
      const a = rr() * 6.283, q = Math.sqrt(rr()) * r * 0.94;
      const x = Math.round(cx + Math.cos(a) * q), y = Math.round(cy + Math.sin(a) * q), i = y * W + x;
      buf[i] = PAPER;
      if (rr() < 0.25) buf[i - 1] = buf[i + 1] = buf[i - W] = buf[i + W] = PAPER;
    }
    c.putImageData(img, 0, 0);
    const face = new Image();
    face.onload = () => { c.imageSmoothingEnabled = false; c.drawImage(face, Math.round((W - face.width) / 2), H - face.height); };
    face.src = 'assets/portrait.png';
  }

  /* ------------------------------------------------------------------
     Windows
  ------------------------------------------------------------------ */
  const dialog = document.querySelector('dialog');
  const title = document.getElementById('window-title');
  const sections = { cv: 'CV', email: 'Email', project: 'Project' };
  function openWindow(id, heading) {
    for (const s of Object.keys(sections)) document.getElementById(s).hidden = s !== id;
    dialog.className = id === 'cv' ? 'wide' : id === 'email' ? 'small' : '';
    title.textContent = heading || sections[id];
    if (!dialog.open) dialog.showModal();
    document.getElementById(id).scrollTop = 0;
  }
  document.getElementById('close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  const address = ['milangupta2026', 'gmail.com'].join('@');
  document.getElementById('address').textContent = address;
  document.getElementById('compose').href = 'mailto:' + address;
  const copy = document.getElementById('copy');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(address); copy.textContent = 'Copied'; }
    catch { copy.textContent = 'Select the address above'; }
    setTimeout(() => { copy.textContent = 'Copy address'; }, 1600);
  });

  function openProject(p) {
    const s = document.getElementById('project');
    s.querySelector('h3').textContent = p.name;
    s.querySelector('.lede').textContent = p.line;
    s.querySelector('.body').textContent = p.body;
    const tech = document.getElementById('project-skills');
    tech.replaceChildren(...p.tech.map((t) => Object.assign(document.createElement('li'), { textContent: t })));
    const links = document.getElementById('project-links');
    links.replaceChildren(...p.links.map(([label, href]) =>
      Object.assign(document.createElement('a'), { className: 'action', textContent: label + ' ↗', href, target: '_blank', rel: 'noopener noreferrer' })));
    links.hidden = !p.links.length;
    openWindow('project', p.name);
  }

  const FOLDER = '<svg viewBox="0 0 44 44" aria-hidden="true"><rect x="2" y="2" width="40" height="40" rx="8" fill="#2746ff" stroke="#111" stroke-width="2.5"/><path d="M9 14h9.500l3 3.500H35V33H9z" fill="#fff"/><path d="M9 21.500h26" stroke="#2746ff" stroke-width="2"/></svg>';
  const cards = document.getElementById('cards');
  for (const p of PROJECTS) {
    const b = document.createElement('button');
    b.className = 'card';
    b.type = 'button';
    b.setAttribute('aria-haspopup', 'dialog');
    b.innerHTML = `${FOLDER}<span></span><span class="arrow" aria-hidden="true">↗</span>`;
    const label = b.children[1];
    label.textContent = p.name;
    label.append(Object.assign(document.createElement('small'), { textContent: p.line }));
    b.addEventListener('click', () => openProject(p));
    cards.append(b);
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-open]');
    if (!el) return;
    const what = el.dataset.open;
    if (views[what]) { if (dialog.open) dialog.close(); location.hash = what; }
    else openWindow(what);
  });

  /* ------------------------------------------------------------------
     Keyboard, on screen and off
  ------------------------------------------------------------------ */
  const dock = document.getElementById('dock');
  function press(key) {
    const cap = document.querySelector(`.key[data-key="${key}"]`);
    if (cap) { cap.classList.add('down'); setTimeout(() => cap.classList.remove('down'), 120); }
    if (key === 'Escape') { if (dialog.open) dialog.close(); else goHome(); return; }
    const n = Number(key);
    if (n >= 1 && n <= dock.children.length && !current && !dialog.open) dock.children[n - 1].click();
  }
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape') { if (!dialog.open) press('Escape'); return; }
    if (/^[1-6]$/.test(e.key)) press(e.key);
  });
  document.querySelectorAll('.key[data-key]').forEach((kcap) => kcap.addEventListener('click', () => press(kcap.dataset.key)));

  /* ------------------------------------------------------------------
     Clock and start-up
  ------------------------------------------------------------------ */
  const time = document.querySelector('time');
  function clock() {
    const now = new Date();
    const day = now.toLocaleDateString('en-US', { weekday: 'short' });
    const t = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    time.textContent = `${day}  ${t}`;
    time.dateTime = now.toISOString();
  }
  clock();
  setInterval(clock, 10000);

  let resizeTimer;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { buildScene(); if (current) drawBackdrop(current); }, 120);
  });

  document.querySelectorAll('.pixel').forEach(pixelTitle);
  drawPortrait();
  buildScene();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildScene);
  route();
  if (!reduced) requestAnimationFrame(loop);
})();
