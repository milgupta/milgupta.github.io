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
     The desktop scene: a blue sun setting into the Pacific.
     It is kept as two registered layers. `base` is everything far away
     (sky, sun, sea, headland, the name). `front` is the shoreline you can
     reach: the bluffs, the palms and the pier. Dragging removes front
     pixels one at a time and each one becomes a grain of sand.
  ------------------------------------------------------------------ */
  const computer = document.getElementById('computer');
  const screen = document.getElementById('screen');
  const sceneCanvas = document.getElementById('scene');
  const subtitle = document.getElementById('subtitle');
  const restoreBtn = document.getElementById('restore');
  const hint = document.getElementById('hint');
  const MAX_GRAINS = 30000;
  let S = null;
  let fl = 0, flTarget = 0;          // flight into the scene, 0 = at the desk

  function buildScene() {
    const box = screen.getBoundingClientRect();
    if (!box.width) return;
    const portrait = box.width < box.height;
    const W = portrait ? 240 : 640;
    const H = Math.round(W * box.height / box.width);
    const N = W * H;
    const hy = Math.round(H * (portrait ? 0.66 : 0.6));
    const r = Math.round(portrait ? W * 0.26 : H * 0.3);
    const cx = Math.round(W * (portrait ? 0.56 : 0.755));
    const cy = hy - Math.round(r * 0.42);
    const k = portrait ? W / 300 : H / 344;

    const layer = () => {
      const cv = document.createElement('canvas');
      cv.width = W; cv.height = H;
      return cv.getContext('2d', { willReadFrequently: true });
    };
    // Far layer mask: red = ink, green = grey haze, blue = the name.
    const c = layer();
    c.globalCompositeOperation = 'lighter';
    // Near layer mask: anything red can be carved away.
    const f = layer();
    f.fillStyle = f.strokeStyle = 'rgb(255,0,0)';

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
      const t = Math.pow(1 - x / hl, 1.25);
      c.lineTo(x, hy - H * 0.105 * t * (0.75 + 0.5 * vnoise(x * 0.045, 2.5)));
    }
    c.lineTo(hl, hy); c.closePath(); c.fill();

    // pier, standing on its pilings
    const px0 = Math.round(W * (portrait ? 0.02 : 0.1)), px1 = Math.round(W * (portrait ? 0.5 : 0.44));
    const deck = hy - Math.round(11 * k);
    const pileW = Math.max(1, Math.round(1.4 * k));
    f.fillRect(px0, deck, px1 - px0, Math.max(2, Math.round(2.4 * k)));
    for (let x = px0 + 2; x < px1; x += Math.round(9 * k)) f.fillRect(x, deck, pileW, hy - deck + 3);
    for (let x = px0; x < px1; x += Math.round(4 * k)) f.fillRect(x, deck - Math.round(3 * k), 1, Math.round(3 * k));
    f.fillRect(px0, deck - Math.round(3 * k), px1 - px0, 1);
    const hw = Math.round(13 * k), hh = Math.round(7 * k);
    f.fillRect(px1 - hw - 2, deck - hh, hw, hh);
    f.beginPath(); f.moveTo(px1 - hw - 5, deck - hh); f.lineTo(px1 - hw / 2 - 2, deck - hh - Math.round(5 * k)); f.lineTo(px1 + 1, deck - hh); f.fill();

    // surfer waiting for a set
    c.fillStyle = c.strokeStyle = 'rgb(255,0,0)';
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
      f.beginPath(); f.moveTo(x0, H + 2);
      const n = 40;
      for (let i = 0; i <= n; i++) {
        const t = i / n, x = x0 + (x1 - x0) * t;
        const y = H - (H - top) * Math.pow(1 - t, 1.4) * (0.8 + 0.4 * vnoise(i * 0.35, seed));
        f.lineTo(x, y);
        if (i % 2 === 0 && t < 0.9) { f.lineTo(x + (x1 > x0 ? 2 : -2) * k, y - (4 + 5 * hash(i, seed)) * k); f.lineTo(x + (x1 > x0 ? 3 : -3) * k, y); }
      }
      f.lineTo(x1, H + 2); f.closePath(); f.fill();
    };
    if (portrait) { bluff(0, W * 0.42, H * 0.8, 11); bluff(W, W * 0.58, H * 0.78, 23); }
    else { bluff(0, W * 0.27, H * 0.79, 11); bluff(W, W * 0.7, H * 0.74, 23); }

    // palms, rooted all the way down so they stand until they are cut
    const plant = (bx, by, tx, ty, s, seed) => {
      palm(f, bx, by, tx, ty, s, seed);
      f.lineWidth = Math.max(1.6, s * 0.075);
      f.beginPath(); f.moveTo(bx, by); f.lineTo(bx, H + 2); f.stroke();
    };
    if (portrait) {
      plant(W * 0.96, H * 0.86, W * 0.87, H * 0.5, W * 0.24, 7);
    } else {
      plant(W * 0.925, H * 0.86, W * 0.868, H * 0.27, H * 0.29, 7);
      plant(W * 1.0, H * 0.8, W * 0.972, H * 0.46, H * 0.19, 19);
      plant(W * 0.03, H * 0.86, W * 0.055, H * 0.585, H * 0.13, 31);
    }

    const d = c.getImageData(0, 0, W, H).data;
    const fd = f.getImageData(0, 0, W, H).data;
    const baseBuf = new Uint32Array(N);
    const lock = new Uint8Array(N);
    const solid = new Uint8Array(N);
    const seaH = H - hy;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x, j = i * 4, th = bayer(x, y);
        if (fd[j] > 110) solid[i] = 1;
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

    // A banner plane, far off. Projects lives on it: the camera flies here.
    const plane = portrait ? { x: Math.round(W * 0.17), y: Math.round(H * 0.43) } : { x: Math.round(W * 0.52), y: Math.round(H * 0.45) };
    {
      const dot = (x, y, col) => { const i = y * W + x; baseBuf[i] = col; lock[i] = 1; };
      const { x, y } = plane;
      for (let n = -4; n <= 3; n++) dot(x + n, y, INK);                 // fuselage
      dot(x + 3, y - 1, INK); dot(x + 3, y - 2, INK); dot(x + 2, y - 1, INK);   // fin
      dot(x - 1, y + 1, BLUE); dot(x, y + 1, BLUE); dot(x + 1, y + 1, BLUE);    // wing
      dot(x - 2, y - 1, BLUE);                                          // cockpit
      dot(x - 5, y - 1, INK); dot(x - 5, y + 1, INK);                   // propeller
      for (let b = 0; b < 4; b++) {                                     // banners on a tow line
        const bx = x + 7 + b * 10;
        dot(bx - 2, y, INK);
        for (let u = 0; u < 7; u++) { dot(bx + u, y - 1, INK); dot(bx + u, y + 1, INK); dot(bx + u, y, PAPER); }
        dot(bx, y, INK); dot(bx + 6, y, INK);
      }
    }

    // Shade the near layer: ink, with a lit rim and scrub on the thick parts.
    const front = new Uint32Array(N);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (!solid[i]) continue;
        const thick = x > 3 && x < W - 4 && solid[i - 3] && solid[i + 3] && (y + 5 >= H || solid[i + 5 * W]);
        let v = 0;
        if (thick) {
          v = 0.3 * smooth(0.5, 0.85, fbm(x * 0.07 / k + 11, y * 0.11 / k + 5));
          const depth = (y > 1 && !solid[i - 2 * W]) ? 0 : (y > 4 && !solid[i - 5 * W]) ? 1 : 2;
          if (depth === 0) v = 0.62; else if (depth === 1) v = Math.max(v, 0.3);
        }
        front[i] = v > bayer(x, y) ? PAPER : INK;
      }
    }

    // What holds the near layer up: the bottom edge and the foot of each piling.
    const anchors = [];
    for (let x = 0; x < W; x++) {
      if (solid[(H - 1) * W + x]) anchors.push((H - 1) * W + x);
      if (x >= px0 && x <= px1 && solid[(hy + 2) * W + x]) anchors.push((hy + 2) * W + x);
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
    S = {
      W, H, N, hy, r, cx, cy, k, portrait, plane, fx: cx, fy: hy, base: baseBuf, lock, stars, ctx, img,
      buf: new Uint32Array(img.data.buffer),
      back: new Uint32Array(N),       // the far layer as it looks right now
      solid, front, anchors,
      gone: new Uint8Array(N),        // 0 standing, 1 removed, 2 about to fall
      seen: new Uint8Array(N), stack: new Int32Array(N),
      bed: new Uint32Array(N),        // settled sand
      floor: new Int16Array(W).fill(H),
      gx: new Float32Array(MAX_GRAINS), gy: new Float32Array(MAX_GRAINS),
      gu: new Float32Array(MAX_GRAINS), gv: new Float32Array(MAX_GRAINS),
      gc: new Uint32Array(MAX_GRAINS), count: 0,
      drops: [], check: false, checked: 0, damaged: false,
      ptr: null, tick: 0,
    };
    // Anything that starts out floating (a stray frond tip) holds itself up.
    for (const i of loosePixels()) S.anchors.push(i);
    restoreBtn.hidden = true;

    const top = nameBottom / H * 100 + (portrait ? 0.8 : 1.6);
    subtitle.style.top = top + '%';
    subtitle.style.left = (nx + 1) / W * 100 + '%';
    // The camera flies toward the point where the sun meets the water.
    if (current) setCamera(current);
    paintBack();
    render();
    field.resample();
  }

  // Layout positions that ignore any transform already on the computer.
  const place = (el) => {
    let x = 0, y = 0;
    for (let n = el; n && n !== document.body; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };
  /* One camera for the whole trip. It starts on the desk and ends on a
     single thing that was already in the picture: the banner plane for
     Projects, the sun for About. `P` is that thing on the page, `A` is
     where it ends up in the window, `Z` is how much bigger it gets. */
  let cam = null;
  function setCamera(name) {
    if (!S) return;
    const cp = place(computer), sp = place(screen), unit = sp.w / S.W;
    const at = name === 'projects' ? S.plane : { x: S.cx, y: S.cy };
    const P = { x: sp.x + (at.x + 0.5) * unit, y: sp.y + (at.y + 0.5) * unit };
    computer.style.transformOrigin = `${P.x - cp.x}px ${P.y - cp.y}px`;
    S.fx = at.x; S.fy = at.y;
    let A, Z;
    if (name === 'projects') {
      // The big plane is 50 art pixels long and the far one is 8.
      const big = planeCanvas.getBoundingClientRect();
      const inView = big.width && big.right > 60 && big.left < innerWidth - 60;
      const bar = airshow.getBoundingClientRect();
      A = inView ? { x: big.left + big.width / 2, y: bar.top + bar.height / 2 } : { x: innerWidth / 2, y: bar.top + bar.height / 2 };
      Z = Math.max(5, Math.min(24, 150 / (8 * unit)));
    } else {
      A = { x: innerWidth / 2, y: innerHeight / 2 };
      Z = Math.max(2, 1.25 * Math.hypot(innerWidth, innerHeight) / (2 * S.r * unit));
    }
    cam = { name, Z, A, T: { x: A.x - (P.x - scrollX), y: A.y - (P.y - scrollY) } };
    drawFrame();
  }
  const ramp = (a, b, x) => smooth(a, b, x);
  function drawFrame() {
    if (!cam) return;
    const e = fl * fl * (3 - 2 * fl), s = Math.exp(Math.log(cam.Z) * e), u = ramp(0, 0.6, fl);
    computer.style.transform = fl > 0 ? `translate3d(${cam.T.x * u}px,${cam.T.y * u}px,0) scale(${s})` : '';
    const arrived = fl >= 1;
    journey.classList.toggle('arrived', arrived);
    if (cam.name === 'projects') {
      // The Projects page rides along as a miniature pinned to the far plane.
      journey.style.transformOrigin = `${cam.A.x}px ${cam.A.y}px`;
      journey.style.transform = arrived ? '' : `translate3d(${-cam.T.x * (1 - u)}px,${-cam.T.y * (1 - u)}px,0) scale(${s / cam.Z})`;
      journey.style.opacity = ramp(0, 0.1, fl);
      journey.style.setProperty('--sky', ramp(0.35, 0.8, e));
    } else {
      journey.style.transform = '';
      journey.style.opacity = ramp(0.72, 1, fl);
    }
    journey.style.setProperty('--arrive', ramp(0.84, 1, fl));
  }
  function drawSky() {
    const W = Math.min(900, Math.ceil(innerWidth / 2)), H = Math.ceil(W * innerHeight / innerWidth);
    backdrop.width = W; backdrop.height = H;
    const ctx = backdrop.getContext('2d'), img = ctx.createImageData(W, H), buf = new Uint32Array(img.data.buffer);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const cloud = fbm(x * 0.006 + 2.3, y * 0.021 + 9.1), wisp = fbm(x * 0.02 + 40, y * 0.07 + 3);
      const v = 0.99 - 0.05 * y / H - 0.34 * smooth(0.5, 0.78, cloud) - 0.1 * smooth(0.55, 0.8, wisp);
      buf[y * W + x] = v < bayer(x, y) ? INK : PAPER;
    }
    ctx.putImageData(img, 0, 0);
  }

  /* The far layer: sea glints, sparkles and the ripple under the cursor. */
  function paintBack() {
    const { W, H, hy, r, cx, cy, k, base, lock, stars, back, ptr, tick } = S;
    back.set(base);
    const seaH = H - hy;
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
        if (n > 0.43 + 0.5 * e * e + 0.12 * t) back[i] = BLUE;
      }
    }
    for (const s of stars) {
      const b = Math.sin(tick * 0.22 + s.p);
      if (b < 0.1) continue;
      const i = s.y * W + s.x;
      back[i] = PAPER;
      if (s.big && b > 0.8) { back[i - 1] = back[i + 1] = back[i - W] = back[i + W] = PAPER; }
    }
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
          if (ring < 1.6 * k && bayer(x, y) < 1 - dp / reach) back[i] = PAPER;
        }
      }
    }
  }

  /* Composite far layer, standing shoreline, settled sand and loose grains.
     In flight the near layer is magnified more than the far one, so the
     shoreline slides out past the edges of the glass before the sun does. */
  function render() {
    const { W, H, N, buf, back, solid, gone, front, bed, gx, gy, gc, count, ctx, img } = S;
    if (fl <= 0) {
      for (let i = 0; i < N; i++) buf[i] = bed[i] || (solid[i] && gone[i] !== 1 ? front[i] : back[i]);
      for (let g = 0; g < count; g++) {
        const x = gx[g] | 0, y = gy[g] | 0;
        if (x >= 0 && x < W && y >= 0 && y < H) buf[y * W + x] = gc[g];
      }
    } else {
      const e = fl * fl * (3 - 2 * fl);
      // By the end the shoreline is behind the camera and only the far layer is left.
      const z = Math.exp(4.6 * e * e), fy = S.fy, cx = S.fx;
      if (fl >= 1) buf.set(back);
      else for (let y = 0; y < H; y++) {
        const row = Math.round(fy + (y - fy) / z) * W;
        for (let x = 0; x < W; x++) {
          const j = row + Math.round(cx + (x - cx) / z), i = y * W + x;
          buf[i] = bed[j] || (solid[j] && gone[j] !== 1 ? front[j] : back[i]);
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  /* ---------- sand ---------- */
  function settle(col, ink) {
    const { W, H, floor, bed } = S;
    col = Math.max(0, Math.min(W - 1, col));
    // Roll downhill until the pile can hold the grain.
    for (let n = 0; n < W; n++) {
      const a = col > 0 ? floor[col - 1] : 0, b = col < W - 1 ? floor[col + 1] : 0;
      if (Math.max(a, b) <= floor[col] + 1) break;
      col += a === b ? (Math.random() < 0.5 ? -1 : 1) : a > b ? -1 : 1;
    }
    if (floor[col] <= 0) return;
    floor[col]--;
    // Dark stone on a dark shore would vanish, so the pile gets some light.
    bed[floor[col] * W + col] = ink === INK && Math.random() < 0.42 ? PAPER : ink;
  }
  function emit(x, y, ink, u, v) {
    if (reduced || S.count === MAX_GRAINS) { settle(Math.round(x), ink); return; }
    const g = S.count++;
    S.gx[g] = x; S.gy[g] = y; S.gu[g] = u; S.gv[g] = v; S.gc[g] = ink;
  }
  function stepSand(now, dt) {
    const { W, H, k, floor, gx, gy, gu, gv, gc, drops, gone, front } = S;
    // Pieces that lost their support let go one pixel at a time.
    if (drops.length) {
      let keep = 0;
      for (let n = 0; n < drops.length; n += 2) {
        const i = drops[n];
        if (drops[n + 1] > now) { drops[keep++] = i; drops[keep++] = drops[n + 1]; continue; }
        if (gone[i] !== 2) continue;
        gone[i] = 1;
        emit(i % W, (i / W) | 0, front[i], (Math.random() - 0.5) * 26 * k, (8 + Math.random() * 40) * k);
      }
      drops.length = keep;
    }
    const drag = Math.exp(-dt * 1.5), g = 620 * k * dt;
    let live = 0;
    for (let n = 0; n < S.count; n++) {
      gu[n] *= drag;
      gv[n] = gv[n] * drag + g;
      let x = gx[n] + gu[n] * dt, y = gy[n] + gv[n] * dt;
      if (x < 0) { x = 0; gu[n] *= -0.35; } else if (x > W - 1) { x = W - 1; gu[n] *= -0.35; }
      if (y < 0) { y = 0; gv[n] *= -0.2; }
      const col = Math.round(x);
      if (y + 1 >= floor[col]) { settle(col, gc[n]); continue; }
      gx[live] = x; gy[live] = y; gu[live] = gu[n]; gv[live] = gv[n]; gc[live++] = gc[n];
    }
    S.count = live;
  }

  /* ---------- carving ---------- */
  // Flood outward from the anchors. Whatever the flood cannot reach has
  // nothing underneath it any more.
  function loosePixels() {
    const { W, H, N, solid, gone, seen, stack, anchors } = S;
    seen.fill(0);
    let top = 0;
    for (const a of anchors) if (!gone[a] && !seen[a]) { seen[a] = 1; stack[top++] = a; }
    while (top) {
      const i = stack[--top], x = i % W, y = (i / W) | 0;
      for (let dy = -1; dy <= 1; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= H) continue;
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= W) continue;
          const j = yy * W + xx;
          if (seen[j] || !solid[j] || gone[j]) continue;
          seen[j] = 1; stack[top++] = j;
        }
      }
    }
    const loose = [];
    for (let i = 0; i < N; i++) if (solid[i] && !gone[i] && !seen[i]) loose.push(i);
    return loose;
  }
  function collapse(now) {
    S.check = false; S.checked = now;
    const loose = loosePixels();
    if (!loose.length) return;
    const { W, k, gone, drops } = S;
    const low = (loose[loose.length - 1] / W) | 0;
    // The break travels upward: the lowest stones go first.
    for (const i of loose) {
      gone[i] = 2;
      drops.push(i, now + (low - ((i / W) | 0)) * 7 / k + Math.random() * 170);
    }
  }
  function erode(a, b) {
    const { W, H, k, solid, gone, front } = S;
    const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy);
    if (!dist) return;
    const ux = dx / dist, uy = dy / dist;
    const radius = (8.5 + Math.min(5, dist * 0.18)) * k, reach = radius + 4 * k;
    const x0 = Math.max(0, Math.floor(Math.min(a.x, b.x) - reach)), x1 = Math.min(W - 1, Math.ceil(Math.max(a.x, b.x) + reach));
    const y0 = Math.max(0, Math.floor(Math.min(a.y, b.y) - reach)), y1 = Math.min(H - 1, Math.ceil(Math.max(a.y, b.y) + reach));
    let changed = false;
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const i = y * W + x;
        if (!solid[i] || gone[i]) continue;
        const px = x - a.x, py = y - a.y;
        const t = Math.max(0, Math.min(dist, px * ux + py * uy));
        const rx = px - ux * t, ry = py - uy * t;
        const edge = radius + (Math.random() - 0.5) * 7 * k;   // a ragged cut
        if (rx * rx + ry * ry > edge * edge) continue;
        gone[i] = 1;
        changed = true;
        if (Math.random() < 0.6) {
          const sp = (30 + Math.random() * Math.random() * 300) * k;
          emit(x, y, front[i],
            ux * (40 * k + sp * 0.5) + (Math.random() - 0.5) * sp * 1.3 + rx / radius * 30 * k,
            uy * sp * 0.4 - sp * (Math.random() * 0.9 + 0.2));
        }
      }
    }
    if (changed) {
      S.check = S.damaged = true;
      restoreBtn.hidden = false;
      hint.hidden = true;
    }
  }
  function restore() {
    if (!S || !S.damaged) return;
    S.gone.fill(0); S.bed.fill(0); S.floor.fill(S.H);
    S.count = 0; S.drops.length = 0;
    S.check = S.damaged = false;
    restoreBtn.hidden = true;
    render();
    field.replay();
  }
  restoreBtn.addEventListener('click', restore);

  const locate = (e) => {
    const b = sceneCanvas.getBoundingClientRect();
    return { x: (e.clientX - b.left) / b.width * S.W, y: (e.clientY - b.top) / b.height * S.H };
  };
  let drag = null;
  screen.addEventListener('pointerdown', (e) => {
    if (!S || e.button !== 0 || !e.isPrimary || e.target.closest('header,nav')) return;
    drag = { id: e.pointerId, last: locate(e), moved: false };
  });
  screen.addEventListener('pointermove', (e) => {
    if (!S) return;
    const p = locate(e);
    S.ptr = p;
    if (!drag || e.pointerId !== drag.id || !(e.buttons & 1)) return;
    const dist = Math.hypot(p.x - drag.last.x, p.y - drag.last.y);
    if (!drag.moved) {
      if (dist < 2) return;
      drag.moved = true;
      try { screen.setPointerCapture(drag.id); } catch { /* pointer already gone */ }
      field.pause();
    }
    if (dist < 0.5) return;
    erode(drag.last, p);
    drag.last = p;
  });
  screen.addEventListener('pointerleave', () => { if (S) S.ptr = null; });
  const release = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const moved = drag.moved;
    drag = null;
    if (moved) { S.check = true; setTimeout(field.resample, 260); }
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);

  /* ---------- one loop for all of it ---------- */
  let lastTick = 0, lastFrame = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.max(0, Math.min(0.04, (now - lastFrame) / 1000));
    lastFrame = now;
    if (!S || document.hidden) return;
    let dirty = false;
    if (fl !== flTarget) {
      fl = reduced ? flTarget : Math.max(0, Math.min(1, fl + (flTarget > fl ? 1 : -1) * dt / 1.5));
      dirty = true;
      drawFrame();
      if (fl === 0) landed();
    }
    if (!reduced && now - lastTick >= 95) { lastTick = now; S.tick++; paintBack(); dirty = true; }
    if (S.check && now - S.checked > 70) { collapse(now); dirty = true; }
    if (S.count || S.drops.length) { stepSand(now, dt); dirty = true; }
    if (drag && drag.moved) dirty = true;
    if (dirty) render();
  }

  /* ------------------------------------------------------------------
     The number field. Wherever the pointer goes, the picture underneath
     is read out as digits: each stroke inverts the pixels it lands on, so
     sky, water and stone keep their shading while they turn into numbers.
  ------------------------------------------------------------------ */
  const GLYPHS = [
    '01110 10001 10011 10101 11001 10001 01110', '00100 01100 00100 00100 00100 00100 01110',
    '01110 10001 00001 00010 00100 01000 11111', '11110 00001 00001 01110 00001 00001 11110',
    '00010 00110 01010 10010 11111 00010 00010', '11111 10000 11110 00001 00001 10001 01110',
    '00110 01000 10000 11110 10001 10001 01110', '11111 00001 00010 00100 01000 01000 01000',
    '01110 10001 10001 01110 10001 10001 01110', '01110 10001 10001 01111 00001 00010 01100',
  ].map((g) => g.split(' ').map((row) => parseInt(row, 2)));
  const CELL_W = 7, CELL_H = 9;       // a 5 x 7 glyph with a pixel of air around it

  // `measure` returns the field size in cells' units, `where` maps a pointer
  // event to those units (or null when the pointer is somewhere it should
  // leave alone), and `path` is the sweep played when nobody is pointing.
  function numberField(canvas, target, measure, where, path) {
    const ctx = canvas.getContext('2d');
    const cells = new Map();
    let cols = 0, rows = 0, frame = 0, focus = null, prev = null, demo = null, paused = true;
    const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };

    function stamp(p, now, age) {
      const c0 = Math.floor(p.x / CELL_W), r0 = Math.floor(p.y / CELL_H);
      for (let j = -3; j <= 3; j++) for (let i = -5; i <= 5; i++) {
        const u = c0 + i, v = r0 + j;
        if (u < 0 || u >= cols || v < 0 || v >= rows) continue;
        const key = v * cols + u;
        // A ragged outline that holds still while the pointer does.
        const edge = hash(u, v);
        if (Math.hypot(i / 5.4, j / 3.3) > 0.52 + 0.5 * edge) continue;
        let cell = cells.get(key);
        if (!cell) cells.set(key, cell = { u, v, n: (Math.random() * 10) | 0, flip: now + 90 + Math.random() * 120, until: 0 });
        cell.until = Math.max(cell.until, now - age + 70 + edge * 150);
      }
    }
    function draw(now) {
      frame = 0;
      if (paused) return;
      if (demo !== null) {
        const t = (now - demo) / 3000;
        focus = t >= 1 ? null : path(t);
        if (t >= 1) demo = null;
      }
      if (focus) {
        if (prev) {
          const d = Math.hypot(focus.x - prev.x, focus.y - prev.y);
          if (d < 110) for (let s = 8; s < d; s += 8) stamp({ x: prev.x + (focus.x - prev.x) * s / d, y: prev.y + (focus.y - prev.y) * s / d }, now, 40);
        }
        stamp(focus, now, 0);
      }
      prev = focus;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const [key, cell] of cells) {
        if (now >= cell.until) { cells.delete(key); continue; }
        if (now >= cell.flip) { cell.n = (Math.random() * 10) | 0; cell.flip = now + 100 + Math.random() * 240; }
        const glyph = GLYPHS[cell.n], x = cell.u * CELL_W + 1, y = cell.v * CELL_H + 1;
        for (let r = 0; r < 7; r++) {
          const bits = glyph[r];
          for (let b = 0; b < 5; b++) if (bits & (16 >> b)) ctx.fillRect(x + b, y + r, 1, 1);
        }
      }
      if (cells.size || demo !== null) wake();
    }
    function track(e) {
      if (paused) return;
      const p = where(e);
      if (!p && !focus && demo === null) return;
      demo = null;
      focus = p;
      wake();
    }
    const leave = () => { focus = demo = null; wake(); };
    target.addEventListener('pointermove', track);
    target.addEventListener('pointerdown', track);
    target.addEventListener('pointerleave', leave);
    target.addEventListener('pointercancel', leave);
    target.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') leave(); });
    addEventListener('blur', leave);
    return {
      pause() {
        paused = true;
        focus = prev = demo = null;
        cells.clear();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      },
      resample() {
        const size = measure();
        if (!size) return;
        canvas.width = size.width; canvas.height = size.height;
        ctx.fillStyle = '#fff';
        cols = Math.ceil(size.width / CELL_W); rows = Math.ceil(size.height / CELL_H);
        cells.clear();
        focus = prev = null;
        paused = false;
      },
      replay() { if (!paused && !reduced && path) { demo = performance.now(); wake(); } },
    };
  }

  // On the desktop the digits sit on the same pixel grid as the artwork.
  const field = numberField(document.getElementById('digits'), screen,
    () => (S && !reduced ? { width: S.W, height: S.H } : null),
    (e) => {
      if (drag && drag.moved) return null;
      return locate(e);
    },
    (t) => (S.portrait
      ? { x: S.W * (0.15 + 0.65 * t), y: S.H * (0.25 + 0.45 * t) }
      : { x: S.W * (0.21 + 0.6 * t), y: S.H * (0.31 + 0.11 * Math.sin(t * Math.PI)) }));

  // The same field follows the pointer across the About and Projects views,
  // staying off anything you can read or click.
  let pageUnit = 1;
  const pageField = numberField(document.getElementById('numbers'), document,
    () => {
      if (reduced || !innerWidth || !innerHeight) return null;
      pageUnit = Math.max(1.5, Math.min(3, innerWidth / 640));
      return { width: Math.ceil(innerWidth / pageUnit), height: Math.ceil(innerHeight / pageUnit) };
    },
    (e) => {
      if (!current || dialog.open || fl < 1) return null;
      if (e.target.closest && e.target.closest('.card,a,button,p,h2,#portrait,#airshow')) return null;
      return { x: e.clientX / pageUnit, y: e.clientY / pageUnit };
    }, null);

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
    journey.classList.toggle('dark', name === 'about');
    journey.style.transform = '';
    journey.hidden = false;
    journey.scrollTop = 0;
    if (name === 'projects') { drawSky(); airX = airshow.clientWidth / 2 - 75; flight.style.transform = `translate3d(${airX}px,0,0)`; }
    document.title = (name === 'about' ? 'About' : 'Projects') + ' · Milan Gupta';
    document.querySelectorAll('header [aria-current]').forEach((b) => b.removeAttribute('aria-current'));
    void journey.offsetWidth;
    document.body.classList.add('travelling');
    field.pause();
    flTarget = 1;
    if (instant || reduced) fl = 1;
    setCamera(name);
    pageField.resample();
    document.getElementById('return').focus({ preventScroll: true });
  }
  function hideView() {
    if (!current) return;
    // Fly back out from wherever the plane has got to.
    journey.scrollTop = 0;
    setCamera(current);
    current = null;
    pageField.pause();
    flTarget = 0;
    document.body.classList.remove('instant');
    document.title = 'Milan Gupta';
    document.getElementById('home').setAttribute('aria-current', 'page');
    if (reduced) { fl = 0; drawFrame(); landed(); }
  }
  function landed() {
    if (current) return;
    cam = null;
    computer.style.transform = '';
    journey.hidden = true;
    document.body.classList.remove('travelling');
    if (S) { S.ptr = null; field.resample(); render(); }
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
  document.getElementById('home').addEventListener('click', () => { if (current) goHome(); else if (S && S.damaged) restore(); else field.replay(); });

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
    dialog.className = id === 'cv' || id === 'email' ? 'small' : '';
    title.textContent = heading || sections[id];
    if (!dialog.open) dialog.showModal();
    document.getElementById(id).scrollTop = 0;
  }
  document.getElementById('close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  const address = ['milangupta2026', 'gmail.com'].join('@');
  document.getElementById('address').textContent = address;
  document.getElementById('compose').href = 'mailto:' + address;
  Object.assign(document.getElementById('cv-mail'), { textContent: address, href: 'mailto:' + address });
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

  /* ------------------------------------------------------------------
     The airshow: a prop plane flies across the Projects sky towing one
     banner per project. Point at it to slow it down, click a banner to
     open that project.
  ------------------------------------------------------------------ */
  const airshow = document.getElementById('airshow');
  const flight = airshow.querySelector('.flight');
  const planeCanvas = flight.querySelector('.plane');
  const banners = PROJECTS.map((p) => {
    const b = document.createElement('button');
    b.className = 'banner';
    b.type = 'button';
    b.tabIndex = -1;                       // the cards below are the keyboard route
    b.textContent = p.name;
    b.append(Object.assign(document.createElement('small'), { textContent: p.line }));
    b.addEventListener('click', () => openProject(p));
    flight.append(b);
    return b;
  });
  function drawPlane(spin) {
    const c = planeCanvas.getContext('2d');
    c.clearRect(0, 0, 50, 20);
    const px = (col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    const P = '#0b0b0b', B = '#2746ff', K = '#f4f3ee';
    px(P, 8, 8, 30, 5); px(P, 5, 9, 3, 3); px(P, 3, 10, 2, 1);          // fuselage and nose
    px(P, 38, 8, 5, 3); px(P, 43, 8, 4, 2);                             // tail boom
    px(P, 44, 2, 3, 6); px(P, 42, 4, 2, 4); px(P, 40, 6, 2, 2);         // fin
    px(P, 41, 9, 8, 1);                                                 // tailplane
    px(B, 13, 5, 7, 3); px(P, 12, 4, 9, 1); px(P, 12, 5, 1, 3); px(P, 20, 5, 1, 3);  // cockpit
    px(B, 14, 11, 16, 3); px(K, 14, 10, 16, 1); px(K, 14, 14, 16, 1);   // wing
    px(B, 24, 9, 12, 1);                                                // stripe
    px(P, 15, 14, 1, 3); px(P, 13, 17, 5, 2); px(K, 15, 18, 1, 1);      // wheel
    px(P, 47, 10, 3, 1);                                                // tow hook
    if (spin) px(P, 2, 3, 1, 15); else { px(P, 2, 8, 1, 5); px(P, 1, 10, 3, 1); }
  }
  drawPlane(true);
  let airX = null, airLast = 0, airSpeed = 70, airSlow = false;
  airshow.addEventListener('pointerenter', () => { airSlow = true; });
  airshow.addEventListener('pointerleave', () => { airSlow = false; });
  airshow.classList.toggle('still', reduced);
  function fly(now) {
    requestAnimationFrame(fly);
    if (reduced || current !== 'projects' || fl < 1 || document.hidden) { airLast = 0; return; }
    const dt = airLast ? Math.min(0.05, (now - airLast) / 1000) : 0;
    airLast = now;
    const span = flight.offsetWidth, room = airshow.clientWidth;
    airSpeed += ((airSlow ? 14 : 70) - airSpeed) * Math.min(1, dt * 5);
    airX -= airSpeed * dt;
    if (airX < -span - 40) airX = room + 40;          // out one side, back in the other
    const t = now / 1000;
    flight.style.transform = `translate3d(${airX.toFixed(1)}px,0,0)`;
    planeCanvas.style.transform = `translateY(${(Math.sin(t * 2.1) * 4).toFixed(1)}px) rotate(${(Math.sin(t * 2.1 + 1) * 1.5).toFixed(2)}deg)`;
    drawPlane(Math.floor(now / 45) % 2 === 0);
    // The banners trail the plane's bob, each a beat behind the last.
    for (let i = 0; i < banners.length; i++) {
      banners[i].style.transform = `translateY(${(Math.sin(t * 2.1 - 0.55 * (i + 1)) * 5).toFixed(1)}px) rotate(${(Math.sin(t * 2.6 - 0.55 * i) * 1.2).toFixed(2)}deg)`;
    }
  }
  requestAnimationFrame(fly);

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
    if (key === 'Escape') { if (dialog.open) dialog.close(); else if (current) goHome(); else restore(); return; }
    const n = Number(key);
    if (n >= 1 && n <= dock.children.length && !current && !dialog.open) dock.children[n - 1].click();
  }
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape') { if (!dialog.open) press('Escape'); return; }
    if (/^[1-6]$/.test(e.key)) press(e.key);
    if (e.key.toLowerCase() === 'r' && !current && !dialog.open) restore();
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
    resizeTimer = setTimeout(() => { buildScene(); if (current) pageField.resample(); }, 120);
  });

  document.querySelectorAll('.pixel').forEach(pixelTitle);
  drawPortrait();
  buildScene();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildScene);
  route();
  requestAnimationFrame(loop);
  // Show what the pointer does before anyone has moved it.
  if (!current) setTimeout(() => { field.replay(); }, 500);
  setTimeout(() => { hint.classList.add('done'); }, 9000);
})();
