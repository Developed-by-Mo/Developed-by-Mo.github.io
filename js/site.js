// Everything that isn't the 3D: the forgery game, videos, and small niceties.
(() => {
  const $ = id => document.getElementById(id);

  // ---- can you forge my signature? ----
  const pad = $('pad'), paper = $('paper'), ctx = paper.getContext('2d');
  const verdict = $('verdict'), score = $('score'), forge = $('forge');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const real = Array.from({ length: 241 }, (_, i) => {
    const p = stroke.at(stroke.length * i / 240);
    return [p.x, p.y - 45];
  });
  const VIEW_W = 650, VIEW_H = 300;
  let strokes = [], pen = null, timer = 0, raf = 0, armed = false;

  const verdicts = [
    [92, 'That would fool me.'],
    [80, 'That would get past most people.'],
    [65, 'Passable, in bad lighting.'],
    [45, 'The bank would have questions.'],
    [20, 'Not quite.'],
    [0, 'That’s not my signature.'],
  ];

  function line(points, width, colour, upTo = points.length) {
    if (!points.length) return;
    ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(...points[0]);
    for (let i = 1; i < upTo - 1; i++) {
      const [x, y] = points[i], [nx, ny] = points[i + 1];
      ctx.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
    }
    ctx.lineTo(...points[Math.max(0, upTo - 1)]);
    ctx.stroke();
  }
  function clear() {
    const k = paper.width / VIEW_W;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, paper.width, paper.height);
    ctx.setTransform(k, 0, 0, k, 0, 0);
  }
  const css = getComputedStyle(document.documentElement);
  let INK, GHOST; // from the current theme
  const recolour = () => { INK = css.getPropertyValue('--ink'); GHOST = css.getPropertyValue('--accent'); };
  recolour();
  let render = () => {};
  const paint = () => { clear(); render(); };
  addEventListener('themechange', () => { recolour(); paint(); });

  function signIt() {
    let n = calm ? real.length : 1;
    render = () => line(real, 7, INK, Math.round(n));
    cancelAnimationFrame(raf);
    const tick = () => { n = Math.min(n + 3.4, real.length); paint(); if (n < real.length) raf = requestAnimationFrame(tick); };
    tick();
  }

  // Points spaced evenly along the ink, however fast or slow it was drawn.
  function resample(lines, gap) {
    const out = [];
    for (const l of lines) {
      out.push(l[0]);
      let left = gap;
      for (let i = 1; i < l.length; i++) {
        let [ax, ay] = l[i - 1]; const [bx, by] = l[i];
        let d = Math.hypot(bx - ax, by - ay);
        while (d >= left) {
          ax += (bx - ax) * left / d; ay += (by - ay) * left / d;
          out.push([ax, ay]); d = Math.hypot(bx - ax, by - ay); left = gap;
        }
        left -= d;
      }
    }
    return out;
  }
  const bounds = p => {
    const x = p.map(q => q[0]), y = p.map(q => q[1]);
    const l = Math.min(...x), r = Math.max(...x), t = Math.min(...y), b = Math.max(...y);
    return { w: r - l, h: b - t, cx: (l + r) / 2, cy: (t + b) / 2 };
  };
  const inkLength = lines => lines.reduce((sum, l) =>
    sum + l.reduce((s, p, i) => i ? s + Math.hypot(p[0] - l[i-1][0], p[1] - l[i-1][1]) : 0, 0), 0);

  // Size and position don't count, only shape: line the two up, then measure how
  // far each point is from the other drawing, in both directions.
  function judge(lines) {
    const target = bounds(real), mine = resample(lines, 4), m = bounds(mine);
    const k = Math.hypot(target.w, target.h) / (Math.hypot(m.w, m.h) || 1);
    const fit = ([x, y]) => [(x - m.cx) * k + target.cx, (y - m.cy) * k + target.cy];
    const a = resample(lines.map(l => l.map(fit)), 8);
    const away = (p, set) => { let best = 1e9; for (const q of set) best = Math.min(best, (p[0]-q[0])**2 + (p[1]-q[1])**2); return Math.sqrt(best); };
    const mean = (p, q) => p.reduce((s, v) => s + away(v, q), 0) / p.length;
    const off = Math.max(mean(a, real), mean(real, a));
    const ratio = inkLength(lines) * k / inkLength([real]);
    const waste = Math.max(0, Math.abs(Math.log(ratio)) - .16);
    const pct = 100 * Math.exp(-((Math.max(0, off - 2.5) / 17) ** 1.35)) * Math.exp(-waste * 1.6);
    return { pct: Math.round(pct), lines: lines.map(l => l.map(fit)) };
  }

  function start() {
    armed = true; strokes = []; clearTimeout(timer); cancelAnimationFrame(raf);
    pad.classList.add('armed'); score.textContent = '';
    verdict.textContent = 'Your turn. Sign it, then lift your pen.';
    forge.textContent = 'Clear';
    render = () => strokes.forEach(s => line(s, 7, INK)); paint();
  }
  function finish() {
    if (inkLength(strokes) < 60) { start(); return; }
    armed = false; pad.classList.remove('armed');
    const result = judge(strokes);
    render = () => { line(real, 13, GHOST); result.lines.forEach(s => line(s, 6, INK)); };
    paint();
    verdict.textContent = verdicts.find(v => result.pct >= v[0])[1] + ' Mine is the thick line.';
    score.textContent = result.pct + '% match';
    forge.textContent = 'Try again';
  }
  const at = e => { const r = paper.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * VIEW_W, (e.clientY - r.top) / r.height * VIEW_H]; };

  paper.addEventListener('pointerdown', e => {
    if (!armed || e.button) return;
    clearTimeout(timer); pen = [at(e)]; strokes.push(pen);
    paper.setPointerCapture(e.pointerId); paint();
  });
  paper.addEventListener('pointermove', e => {
    if (!pen) return;
    for (const c of e.getCoalescedEvents?.() ?? [e]) pen.push(at(c));
    paint();
  });
  const lift = () => { if (!pen) return; pen = null; timer = setTimeout(finish, 1100); };
  paper.addEventListener('pointerup', lift);
  paper.addEventListener('pointercancel', lift);
  forge.addEventListener('click', start);
  new ResizeObserver(() => {
    paper.width = Math.round(paper.clientWidth * Math.min(devicePixelRatio, 2));
    paper.height = Math.round(paper.width * VIEW_H / VIEW_W); paint();
  }).observe(paper);
  new IntersectionObserver((seen, io) => { if (seen[0].isIntersecting) { io.disconnect(); if (!armed) signIt(); } }, { threshold: .6 }).observe(paper);

  // ---- videos: YouTube is only contacted if you press play ----
  document.querySelectorAll('[data-yt]').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const box = document.createElement('div'), frame = document.createElement('iframe');
    box.className = 'film';
    frame.src = `https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&playsinline=1&rel=0`;
    frame.title = a.dataset.title; frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    box.append(frame); a.replaceWith(box); frame.focus();
  }));

  // ---- copy the email ----
  const copy = $('copy');
  if (navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText('mostafasalama.my@gmail.com'); copy.textContent = 'Copied'; }
      catch { copy.textContent = 'Couldn’t copy'; }
      setTimeout(() => { copy.textContent = 'Copy'; }, 1800);
    });
  }

  // ---- what this visit really cost, measured when you reach the footer ----
  new IntersectionObserver((seen, io) => {
    if (!seen[0].isIntersecting) return;
    io.disconnect();
    const all = [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')]
      .filter(r => new URL(r.name).origin === location.origin);
    const kb = Math.round(all.reduce((sum, r) => sum + r.transferSize, 0) / 1024);
    $('weight').textContent = kb > 2
      ? `Written by hand, without a framework. This visit used ${kb} KB of your data.`
      : 'Written by hand, without a framework. This visit came out of your cache.';
  }).observe($('weight'));

  // ---- work offline after the first visit ----
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
  }
})();
