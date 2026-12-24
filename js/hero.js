// The 3D "mo" in the hero. Plain WebGL2: no library and no model file.
// The mesh is a tube swept along the SVG path that's already in the page, so
// if WebGL is missing, the flat drawing simply stays where it is.

(() => {
  const stage = document.getElementById('stage');
  const path = document.getElementById('mo');
  const canvas = stage.querySelector('canvas');
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  const giveUp = () => document.getElementById('modes').remove();
  if (!gl) return giveUp();

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const BOX = { w: 650, h: 320, cx: 325, cy: 195 }; // matches the SVG viewBox
  const SIDES = 20, RADIUS = 20;

  // ---- mesh: 10 floats a vertex (centre, normal, tangent, distance along) ----
  const total = stroke.length;
  // Rings bunch up where the stroke bends tightly, and at the ends to round them off.
  const at = [], CAP = 9, BODY = 700, FINE = 1500;
  const fine = Array.from({ length: FINE + 1 }, (_, i) => stroke.at(total * i / FINE));
  const cost = [0];
  for (let i = 1; i <= FINE; i++) {
    const a = fine[Math.max(0, i - 4)], b = fine[i], c = fine[Math.min(FINE, i + 4)];
    let turn = Math.abs(Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(b.y - a.y, b.x - a.x)) || 0;
    if (turn > Math.PI) turn = 2 * Math.PI - turn;
    const inBody = total * i / FINE > RADIUS && total * i / FINE < total - RADIUS;
    cost.push(cost[i - 1] + (inBody ? 1 + turn * 9 : 0));
  }
  for (let i = 0; i < CAP; i++) at.push(RADIUS * (1 - Math.cos(i / CAP * Math.PI / 2)));
  for (let i = 0, k = 0; i <= BODY; i++) {
    const want = cost[FINE] * i / BODY;
    while (k < FINE - 1 && cost[k + 1] < want) k++;
    const d = total * (k + (want - cost[k]) / (cost[k + 1] - cost[k] || 1)) / FINE;
    at.push(Math.max(RADIUS, Math.min(total - RADIUS, d)));
  }
  for (let i = CAP - 1; i >= 0; i--) at.push(total - at[i]);
  const RINGS = at.length - 1;
  const pts = [];
  for (const d of at) {
    const p = stroke.at(d);
    pts.push([p.x - BOX.cx, BOX.cy - p.y, 0]);
  }
  const unit = v => { const l = Math.hypot(...v) || 1; return v.map(n => n / l); };
  const cross = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]];
  const tangent = i => {
    i = Math.max(4, Math.min(RINGS - 4, i)); // the end rings are too close together to measure
    const a = pts[i - 1], b = pts[i + 1];
    return unit([b[0] - a[0], b[1] - a[1], 0]);
  };
  // Push down-strokes forward and up-strokes back, so the loops pass over each
  // other the way a bent wire would.
  const lift = pts.map((_, i) => -tangent(i)[1] * 17 + (at[i] / total - .5) * 34);
  lift.forEach((z, i) => { pts[i][2] = z; });

  const verts = new Float32Array((RINGS + 1) * (SIDES + 1) * 11);
  let o = 0;
  for (let i = 0; i <= RINGS; i++) {
    const t = tangent(i), n = unit(cross([0, 0, 1], t)), b = cross(t, n);
    for (let j = 0; j <= SIDES; j++) {
      const a = j / SIDES * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      verts.set([...pts[i], n[0]*c + b[0]*s, n[1]*c + b[1]*s, n[2]*c + b[2]*s, ...t, at[i] / total, j / SIDES], o);
      o += 11;
    }
  }
  const index = new Uint16Array(RINGS * SIDES * 6);
  o = 0;
  for (let i = 0; i < RINGS; i++) for (let j = 0; j < SIDES; j++) {
    const a = i * (SIDES + 1) + j, b = a + SIDES + 1;
    index.set([a, a + 1, b, a + 1, b + 1, b], o);
    o += 6;
  }

  // ---- shaders ----
  const VS = `#version 300 es
  layout(location=0) in vec3 centre; layout(location=1) in vec3 normal;
  layout(location=2) in vec3 along;  layout(location=3) in vec2 uv;
  uniform mat3 rot; uniform vec2 scale; uniform float shadow, len, grow;
  out vec3 vN, vP; out vec2 vUV; out float vX;
  const float R = ${RADIUS}.0, D = 1500.0;
  void main(){
    // Round off both ends of the tube. Anything past "grow" isn't written yet.
    float a = 1. - min(uv.x * len / R, 1.), b = 1. - min(max(grow - uv.x, 0.) * len / R, 1.);
    float e = max(a, b), s = sqrt(max(1. - e * e, 0.));
    vec3 n = normalize(normal * s + along * (b - a) + 1e-5);
    vec3 p = rot * (centre + normal * R * s);
    // The shadow is the same mesh, squashed on to a wall behind the letters.
    if (shadow > .5) { float t = p.z + 80.; p += vec3(.34, -.36, -1.) * t; }
    vN = rot * n; vP = p; vUV = uv; vX = centre.x;
    gl_Position = vec4(p.xy * scale, -p.z / D, 1. - p.z / D);
  }`;
  const FS = `#version 300 es
  precision highp float;
  in vec3 vN, vP; in vec2 vUV; in float vX; out vec4 col;
  uniform float shadow, wave; uniform int from, to;
  uniform vec3 page, tubeA, tubeB, shade, line;

  float wire(){
    vec2 q = vUV * vec2(85., 9.), g = abs(fract(q - .5) - .5) / fwidth(q);
    return 1. - smoothstep(.4, 1.4, min(g.x, g.y));
  }
  vec3 sky(vec3 r){                           // a tiny made-up photo studio
    vec3 c = mix(page * .65, mix(page, vec3(1.), .6), smoothstep(-.7, .7, r.y));
    float box = smoothstep(.52,.6,r.y) * smoothstep(-.75,-.65,r.x) * smoothstep(.45,.35,r.x);
    float strip = smoothstep(.72,.78,r.x) * smoothstep(-.5,-.3,r.y) * smoothstep(.6,.4,r.y);
    return c + box * 1.5 + strip * .8;
  }
  void main(){
    int mode = vUV.x < wave ? to : from;
    if (mode == 0 && wire() < .5) discard;
    if (shadow > .5) { col = vec4(shade, 1.) * .8; return; }
    vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
    vec3 v = normalize(vec3(0.,0.,1500.) - vP), l = normalize(vec3(-.45,.75,.6));
    float d = dot(n, l);
    vec3 c, tube = mix(tubeA, tubeB, smoothstep(-290., 290., vX));
    if (mode == 0) c = gl_FrontFacing ? line : mix(line, page, .6);
    else if (mode == 1) c = vec3(.86,.83,.79) * (.5 + .5 * smoothstep(-.7, 1., d)) + .05 * n.y;
    else if (mode == 2) {
      float f = .05 + .95 * pow(1. - max(dot(n, v), 0.), 4.);
      vec3 base = mix(tube * .3, tube * 1.15, smoothstep(-.6, .95, d));
      base += page * max(-n.y, 0.) * .1;       // light bouncing up off the page
      c = mix(base, sky(reflect(-v, n)), clamp(f + .1, 0., .8));
    } else c = tube;
    float edge = abs(vUV.x - wave);
    if (wave > 0. && wave < 1. && edge < .006) c = vec3(1.,.97,.93);
    col = vec4(c, 1.);
  }`;
  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
  };

  let prog, U;
  function setup() {
    prog = gl.createProgram();
    compile(gl.VERTEX_SHADER, VS); compile(gl.FRAGMENT_SHADER, FS);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    U = {};
    for (const n of ['rot', 'scale', 'shadow', 'len', 'grow', 'wave', 'from', 'to']) U[n] = gl.getUniformLocation(prog, n);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
    [[3, 0], [3, 12], [3, 24], [2, 36]].forEach(([size, off], i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, size, gl.FLOAT, false, 44, off);
    });
    gl.uniform1f(U.len, total);
    recolour();
    gl.clearColor(0, 0, 0, 0);
    return true;
  }
  // Colours come from the current theme in index.html.
  function recolour() {
    const css = getComputedStyle(document.documentElement);
    for (const [name, prop] of [['page', '--hero'], ['tubeA', '--tube-a'], ['tubeB', '--tube-b'], ['shade', '--shade'], ['line', '--wire']]) {
      const hex = parseInt(css.getPropertyValue(prop).trim().slice(1), 16);
      gl.uniform3f(gl.getUniformLocation(prog, name), (hex >> 16) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255);
    }
  }
  if (!setup()) return giveUp();

  // ---- state ----
  let W = 1, H = 1, quality = Math.min(devicePixelRatio || 1, 2);
  let yaw = 0, pitch = 0, vYaw = 0, vPitch = 0, aimX = 0, aimY = 0, drag = null;
  let from = 3, to = 3, wave = 1, queue = [];
  let landing = null, grow = 1, turn = 0; // seconds into the opening move, or null
  let raf = 0, last = 0, clock = 0, slow = 0, frames = 0, live = false;

  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; // a bit taller than the stage
    canvas.width = Math.round(W * quality); canvas.height = Math.round(H * quality);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const fit = Math.min(W / BOX.w, stage.clientHeight / BOX.h) * 2;
    gl.uniform2f(U.scale, fit / W, fit / H);
    wake();
  }

  function draw() {
    const scroll = calm.matches ? 0 : Math.min(scrollY / innerHeight, 1);
    const y = yaw - turn * 1.15 + aimX * .3 + (calm.matches ? 0 : Math.sin(clock * .7) * .13);
    const x = pitch + turn * .5 + aimY * .2 + (calm.matches ? 0 : Math.sin(clock * .9 + 1) * .05) + scroll * .9;
    const cy = Math.cos(y), sy = Math.sin(y), cx = Math.cos(x), sx = Math.sin(x);
    gl.uniformMatrix3fv(U.rot, false, [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]);
    gl.uniform1f(U.grow, grow); gl.uniform1f(U.wave, wave); gl.uniform1i(U.from, from); gl.uniform1i(U.to, to);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (grow < .004) return; // pen hasn't touched down yet
    gl.disable(gl.DEPTH_TEST); gl.uniform1f(U.shadow, 1);
    gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    gl.enable(gl.DEPTH_TEST); gl.uniform1f(U.shadow, 0);
    gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
  }

  function step(now) {
    raf = 0;
    const gap = now - last, dt = Math.min(gap / 1000, .04);
    last = now; clock += dt;
    // If the device can't keep up, render fewer pixels rather than fewer frames.
    if (gap < 200) { slow += gap; if (++frames === 40) {
      if (slow / 40 > 21 && quality > 1) { quality = Math.max(1, quality * .75); resize(); }
      slow = frames = 0;
    } }
    if (landing !== null) {
      // Write the letters while they swing round to face the front.
      landing += dt;
      const w = Math.min(landing / 1.7, 1), r = Math.min(landing / 2.4, 1);
      grow = w < .5 ? 4 * w ** 3 : 1 - (2 - 2 * w) ** 3 / 2;
      turn = (1 - r) ** 4;
      if (r === 1) landing = null;
    }
    if (!drag) {
      // Spin freely, then settle facing forward so it's always readable again.
      const home = Math.round(yaw / (Math.PI * 2)) * Math.PI * 2;
      const pull = Math.abs(vYaw) > 5 ? 0 : 9;
      vYaw += ((home - yaw) * pull - vYaw * 1.9) * dt;
      vPitch += (-pitch * 14 - vPitch * 4) * dt;
      yaw += vYaw * dt; pitch += vPitch * dt;
    }
    if (wave < 1) wave = Math.min(1, wave + dt / .85);
    else if (queue.length) { from = to; to = queue.shift(); wave = calm.matches ? 1 : 0; }
    draw();
    const settled = !drag && wave === 1 && !queue.length && Math.abs(vYaw) + Math.abs(vPitch) + Math.abs(pitch) < .01;
    if (!(calm.matches && settled)) wake();
  }
  function wake() {
    if (raf || !live || document.hidden || scrollY > innerHeight) return;
    if (performance.now() - last > 200) last = performance.now();
    raf = requestAnimationFrame(step);
  }

  // ---- input ----
  stage.addEventListener('pointerdown', e => {
    if (e.button) return;
    drag = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    vYaw = vPitch = 0;
    stage.setPointerCapture(e.pointerId); wake();
  });
  stage.addEventListener('pointermove', e => {
    if (drag) {
      const k = 5 / Math.max(320, Math.min(W, 900));
      const dx = (e.clientX - drag.x) * k, dy = (e.clientY - drag.y) * k;
      const dt = Math.max(e.timeStamp - drag.t, 4) / 1000;
      yaw += dx; pitch = Math.max(-1.2, Math.min(1.2, pitch + dy));
      vYaw = vYaw * .6 + dx / dt * .4; vPitch = vPitch * .6 + dy / dt * .4;
      drag = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      wake();
    } else if (e.pointerType === 'mouse' && !calm.matches) {
      aimX = e.offsetX / W - .5; aimY = e.offsetY / H - .5;
    }
  });
  const drop = e => {
    if (!drag) return;
    if (e.timeStamp - drag.t > 80 || calm.matches) vYaw = vPitch = 0;
    vYaw = Math.max(-22, Math.min(22, vYaw)); drag = null; wake();
  };
  stage.addEventListener('pointerup', drop);
  stage.addEventListener('pointercancel', drop);
  document.getElementById('modes').addEventListener('change', e => { queue = [+e.target.value]; wake(); });
  addEventListener('scroll', () => {
    stage.classList.toggle('away', scrollY > innerHeight); // rest the blueprint while it's covered
    wake();
  }, { passive: true });
  addEventListener('themechange', () => { recolour(); if (live) draw(); });
  document.addEventListener('visibilitychange', wake);
  new ResizeObserver(resize).observe(stage);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); live = false; stage.classList.remove('live'); });
  canvas.addEventListener('webglcontextrestored', () => { if (setup()) { live = true; resize(); stage.classList.add('live'); } });

  // The flat drawing waits half a second before writing itself. Get here in time
  // and the 3D letters do the writing. On a slow connection the drawing goes
  // first, then the model takes over from it: flat, wireframe, finished.
  const begin = () => { live = true; resize(); draw(); stage.classList.add('live'); };
  const chosen = +document.querySelector('#modes input:checked').value;
  const writing = path.getAnimations()[0];
  if (calm.matches) { from = to = chosen; begin(); }
  else if (writing && !writing.effect.getComputedTiming().progress) {
    from = to = chosen; landing = grow = 0; turn = 1; begin();
  } else Promise.resolve(writing?.finished).catch(() => {}).then(() => { queue = [0, chosen]; begin(); });
})();
