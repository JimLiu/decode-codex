import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BT as n,
  Din as r,
  GJt as i,
  Hcn as a,
  KJt as o,
  Nin as s,
  Oin as c,
  Rin as l,
  Ucn as u,
  ZRt as d,
  cfn as f,
  eln as p,
  f7t as m,
  m7t as h,
  sfn as g,
  win as _,
  zT as v,
} from "./app-shared-122c56612a72.js";
import {
  a as y,
  n as b,
  r as x,
  t as S,
} from "./chatgpt_conversation_image-ea0e433caffc.js";
function C(e, t) {
  let n = Math.max(1, e),
    r = Math.max(1, t),
    i = Math.min(100, n),
    a = (n - i) / 2;
  return {
    width: n,
    height: r,
    ...E(n, r),
    paddleX: a,
    paddleTargetX: a,
    paddleWidth: i,
    paddleHeight: 24,
    ballX: n * 0.5,
    ballY: r * 0.53,
    velocityX: 115,
    velocityY: -155,
    ballRadius: 12,
    score: 0,
    lastStepAtMs: null,
    gameOver: !1,
  };
}
function w(e, t) {
  return e.gameOver || !Number.isFinite(t)
    ? e
    : {
        ...e,
        paddleTargetX: D(t - e.paddleWidth / 2, 0, e.width - e.paddleWidth),
      };
}
function T(e, t, n = 0) {
  if (e.gameOver) return e;
  if (e.lastStepAtMs == null) return { ...e, lastStepAtMs: t };
  let r = D((t - e.lastStepAtMs) / 1e3, 0, 0.035),
    i = D(e.paddleTargetX + n * 360 * r, 0, e.width - e.paddleWidth),
    a = 1 - 0.89 ** (r * 60),
    o = {
      ...e,
      paddleTargetX: i,
      paddleX: e.paddleX + (i - e.paddleX) * a,
      ballX: e.ballX + e.velocityX * r,
      ballY: e.ballY + e.velocityY * r,
      lastStepAtMs: t,
    };
  ((o.ballX - o.ballRadius <= 0 || o.ballX + o.ballRadius >= o.width) &&
    ((o.ballX = D(
      o.ballX,
      o.ballRadius,
      Math.max(o.ballRadius, o.width - o.ballRadius),
    )),
    (o.velocityX *= -1),
    (o.score += 1)),
    o.ballY - o.ballRadius <= 0 &&
      ((o.ballY = o.ballRadius),
      (o.velocityY = Math.abs(o.velocityY)),
      (o.score += 1)));
  let s = o.height - o.paddleHeight;
  if (
    o.velocityY > 0 &&
    o.ballY + o.ballRadius >= s &&
    o.ballY - o.ballRadius <= s + o.paddleHeight &&
    o.ballX >= o.paddleX - o.ballRadius &&
    o.ballX <= o.paddleX + o.paddleWidth + o.ballRadius
  ) {
    let e = D(
      (o.ballX - o.paddleX - o.paddleWidth / 2) / (o.paddleWidth / 2),
      -0.9,
      0.9,
    );
    ((o.ballY = s - o.ballRadius),
      (o.velocityY = -Math.min(225, Math.abs(o.velocityY) + 5)),
      (o.velocityX = e * 165),
      (o.score += 1));
  }
  let c = o.bricks.findIndex(
    (e) =>
      e.alive &&
      o.ballX + o.ballRadius >= e.x - o.brickRadius &&
      o.ballX - o.ballRadius <= e.x + o.brickRadius &&
      o.ballY + o.ballRadius >= e.y - o.brickRadius &&
      o.ballY - o.ballRadius <= e.y + o.brickRadius,
  );
  return (
    c !== -1 &&
      ((o.bricks = o.bricks.map((e, t) => (t === c ? { ...e, alive: !1 } : e))),
      (o.velocityY *= -1),
      (o.score += 1)),
    o.bricks.length > 0 &&
      o.bricks.every(
        (e) => !e.alive && o.ballY - o.ballRadius > e.y + o.brickRadius,
      ) &&
      (o.bricks = E(o.width, o.height).bricks),
    o.ballY > o.height + o.ballRadius * 2 && (o.gameOver = !0),
    o
  );
}
function E(e, t) {
  let n = Math.max(8, Math.floor(e / 21)),
    r = Math.max(10, Math.floor(t / 21)),
    i = Math.min(e / n, t / r),
    a = (e - n * i) / 2,
    o = (t - r * i) / 2;
  return {
    brickRadius: i * 0.43,
    bricks: Array.from({ length: n * 5 }, (e, t) => ({
      x: a + ((t % n) + 0.5) * i,
      y: o + (Math.floor(t / n) + 0.5) * i,
      alive: !0,
    })),
  };
}
function D(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
function O(e, t, n) {
  let r = Math.min(t / e.width, n / e.height);
  return {
    scale: r,
    offsetX: (t - e.width * r) / 2,
    offsetY: (n - e.height * r) / 2,
  };
}
function ee(e, t, { width: n, height: r, foregroundColor: i, accentColor: a }) {
  if (n <= 0 || r <= 0) return;
  let { scale: o, offsetX: s, offsetY: c } = O(t, n, r);
  (e.save(),
    e.translate(s, c),
    e.scale(o, o),
    e.beginPath(),
    e.rect(0, 0, t.width, t.height),
    e.clip());
  let l = 40 / 3,
    u = 1.1,
    d = Math.max(1, Math.floor(t.width / l)),
    f = Math.max(1, Math.floor(t.height / l)),
    p = (t.width - (d - 1) * l) / 2,
    m = (t.height - (f - 1) * l) / 2;
  ((e.fillStyle = a), (e.globalAlpha = 0.12), e.beginPath());
  for (let t = 0; t < d; t++) {
    let n = p + t * l;
    for (let t = 0; t < f; t++) {
      let r = m + t * l;
      (e.moveTo(n + u, r), e.arc(n, r, u, 0, Math.PI * 2));
    }
  }
  (e.fill(),
    (e.fillStyle = t.gameOver ? i : a),
    (e.globalAlpha = t.gameOver ? 0.26 : 1),
    e.beginPath());
  for (let n of t.bricks)
    n.alive &&
      (e.moveTo(n.x + t.brickRadius, n.y),
      e.arc(n.x, n.y, t.brickRadius, 0, Math.PI * 2));
  (e.fill(),
    e.beginPath(),
    e.roundRect(
      t.paddleX,
      t.height - t.paddleHeight,
      t.paddleWidth,
      t.paddleHeight,
      t.paddleHeight / 2,
    ),
    e.fill(),
    e.beginPath(),
    e.arc(t.ballX, t.ballY, t.brickRadius, 0, Math.PI * 2),
    e.fill(),
    e.restore());
}
function k(
  e,
  {
    width: t,
    height: n,
    elapsedMs: r,
    progress: i,
    accentColor: a,
    reducedMotion: o,
  },
) {
  if (t < P || n < P) return;
  let s = Math.floor(t / P),
    c = Math.floor(n / P),
    l = (t - (s - 1) * P) / 2,
    u = (n - (c - 1) * P) / 2,
    d = o ? 0 : Math.max(0, r) / 1e3,
    f = (e, t) => (e === 0 || e === s - 1) && (t === 0 || t === c - 1);
  (e.save(), (e.fillStyle = a), (e.globalAlpha = ne), e.beginPath());
  for (let t = 0; t < s; t++) {
    let n = l + t * P;
    for (let r = 0; r < c; r++) {
      if (f(t, r)) continue;
      let i = u + r * P;
      (e.moveTo(n + te, i), e.arc(n, i, te, 0, Math.PI * 2));
    }
  }
  e.fill();
  let p = A(i / ie) ** 1.28,
    m = p * (0.72 - 0.08 * j((p - 0.5) / 0.5)),
    h = M(0.18, 0.82, 3.46, d),
    g = M(0.18, 0.82, 4.87, d),
    _ = M(0.82, 0.18, 4.31, d),
    v = M(0.82, 0.18, 4.42, d),
    y = M(0.35, 0.6, 3.6, d) * F + m,
    b = M(0.43, 0.7, 2.4, d) * F + m,
    x = o ? 0.234 : M(0.105, 0.234, 2.25, d),
    S = M(0.58, 0.82, 2.1, d),
    C = re + 5 * j(i / I),
    w = Math.min(P * 0.48, C / 2);
  for (let t = 0; t < s; t++) {
    let n = l + t * P,
      r = s === 1 ? 0.5 : t / (s - 1);
    for (let i = 0; i < c; i++) {
      if (f(t, i)) continue;
      let a = u + i * P,
        o = c === 1 ? 0.5 : i / (c - 1),
        s = N(y, Math.hypot(r - h, o - g)),
        l = N(b, Math.hypot(r - _, o - v)),
        d = Math.max(s, l),
        m = p * d ** (0.85 + p * 1.1),
        C = w * d ** 1.15 * (x / 0.234);
      C <= 0.2 ||
        ((e.globalAlpha = S + (1 - S) * m * 0.64),
        e.beginPath(),
        e.arc(n, a, C, 0, Math.PI * 2),
        e.fill());
    }
  }
  e.restore();
}
function A(e) {
  return Math.min(1, Math.max(0, e));
}
function j(e) {
  let t = A(e);
  return t * t * (3 - 2 * t);
}
function M(e, t, n, r) {
  let i = (r / n) % 2,
    a = i <= 1 ? i : 2 - i;
  return e + (t - e) * ((1 - Math.cos(a * Math.PI)) / 2);
}
function N(e, t) {
  let n = e * 0.14,
    r = (t - n) / Math.max(e - n, 0.001),
    i = (t - n) / Math.max(e * 0.32, 0.001);
  return (1 - j(r)) * (1 - j(i) * 0.12);
}
var P, te, ne, F, re, I, ie;
function L() {
  return (L = e(() => {
    ((P = 40 / 3),
      (te = 1.1),
      (ne = 0.2),
      (F = 0.5),
      (re = 2),
      (I = 0.7),
      (ie = 0.82));
  }))();
}
function ae(e) {
  return Math.max(95, 190 - e * 7);
}
function oe(e, t) {
  let n = Math.max(8, Math.floor(e)),
    r = Math.max(10, Math.floor(t)),
    i = Math.floor(n / 2),
    a = Math.floor(r / 2),
    o = a * n + i,
    s = [o, o - 1, o - 2, o - 3];
  return {
    columns: n,
    rows: r,
    segments: s,
    previousSegments: s,
    food: a * n + ((i + 4) % n),
    direction: `right`,
    queuedDirection: null,
    score: 0,
    lastStepAtMs: null,
    gameOver: !1,
  };
}
function se(e, t) {
  if (e.gameOver || e.queuedDirection != null || t === e.direction) return e;
  let [n, r] = R[e.direction],
    [i, a] = R[t];
  return n === -i && r === -a ? e : { ...e, queuedDirection: t };
}
function ce(e, t) {
  if (e.gameOver) return e;
  if (e.lastStepAtMs == null)
    return { ...e, previousSegments: e.segments, lastStepAtMs: t };
  if (t - e.lastStepAtMs < ae(e.score)) return e;
  let n = e.queuedDirection ?? e.direction,
    [r, i] = R[n],
    a = e.segments[0],
    o = ((a % e.columns) + r + e.columns) % e.columns,
    s = ((Math.floor(a / e.columns) + i + e.rows) % e.rows) * e.columns + o,
    c = s === e.food,
    l = e.segments.indexOf(s),
    u = {
      ...e,
      direction: n,
      queuedDirection: null,
      previousSegments: e.segments,
      lastStepAtMs: t,
    };
  if (l !== -1 && (c || l < e.segments.length - 1))
    return { ...u, gameOver: !0 };
  let d = [s, ...e.segments];
  if (!c) return (d.pop(), { ...u, segments: d });
  let f = new Set(d),
    p = [];
  for (let t = 0; t < e.columns; t++)
    for (let n = 0; n < e.rows; n++) {
      let r = n * e.columns + t;
      f.has(r) || p.push(r);
    }
  let m =
    p.length > 0 ? (p[Math.floor(Math.random() * p.length)] ?? null) : null;
  return {
    ...u,
    segments: d,
    score: e.score + 1,
    food: m,
    gameOver: m == null,
  };
}
var R;
function z() {
  return (z = e(() => {
    R = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };
  }))();
}
function le(
  e,
  t,
  {
    width: n,
    height: r,
    nowMs: i,
    foregroundColor: a,
    accentColor: o,
    eyeColor: s,
    reducedMotion: c,
  },
) {
  if (n <= 0 || r <= 0) return;
  let l = Math.min(n / t.columns, r / t.rows),
    u = (n - t.columns * l) / 2,
    d = (r - t.rows * l) / 2,
    f = (e) => u + ((e % t.columns) + 0.5) * l,
    p = (e) => d + (Math.floor(e / t.columns) + 0.5) * l,
    m = (t, n) => {
      (e.beginPath(), e.arc(f(t), p(t), n, 0, Math.PI * 2), e.fill());
    },
    h = (e, t) => {
      if (e === 0) return l * 0.43;
      let n = (e - 1) / Math.max(1, t - 2);
      return l * (0.35 - n * 0.085);
    };
  (e.save(), (e.fillStyle = a), (e.globalAlpha = 0.12), e.beginPath());
  let g = Math.max(0.8, l * 0.065);
  for (let n = 0; n < t.columns * t.rows; n++)
    (e.moveTo(f(n) + g, p(n)), e.arc(f(n), p(n), g, 0, Math.PI * 2));
  (e.fill(),
    (e.fillStyle = t.gameOver ? a : o),
    (e.globalAlpha = t.gameOver ? 0.26 : 1),
    t.food != null && m(t.food, l * 0.34));
  let _ = t.previousSegments.length > 0 ? t.previousSegments : t.segments,
    v = new Map(_.map((e, t) => [e, t])),
    y = new Map(t.segments.map((e, t) => [e, t])),
    b =
      c || t.lastStepAtMs == null
        ? 1
        : Math.min(1, Math.max(0, (i - t.lastStepAtMs) / ae(t.score))),
    x = b * b * (3 - 2 * b);
  for (let n of new Set([..._, ...t.segments])) {
    let r = v.get(n),
      i = y.get(n);
    if (i === 0) continue;
    let a = i == null ? 0 : h(i, t.segments.length),
      o = a;
    r !== 0 && (o = r == null ? 0 : h(r, _.length));
    let s = o * o,
      c = Math.sqrt(s + (a * a - s) * x);
    if (c <= 0.01) continue;
    let l = r === 0 ? (i ?? 0) : (r ?? i ?? 0),
      u = l + ((i ?? r ?? 0) - l) * x;
    ((e.globalAlpha = t.gameOver ? 0.26 : Math.max(0.5, 1 - u * 0.055)),
      m(n, c));
  }
  let S = t.segments[0];
  ((e.globalAlpha = t.gameOver ? 0.26 : 1), m(S, h(0, t.segments.length)));
  let C = 0,
    w = 0;
  switch (t.direction) {
    case `right`:
      C = 1;
      break;
    case `left`:
      C = -1;
      break;
    case `down`:
      w = 1;
      break;
    case `up`:
      w = -1;
  }
  let T = l * 0.1,
    E = Math.max(1.1, l * 0.055),
    D = l * (t.gameOver ? 0.16 : 0.115);
  ((e.globalAlpha = 1),
    (e.fillStyle = s),
    (e.strokeStyle = a),
    (e.lineWidth = Math.max(1.2, l * 0.065)),
    (e.lineCap = `round`));
  for (let n of [-1, 1]) {
    let r = f(S) + C * T - w * D * n,
      i = p(S) + w * T + C * D * n;
    if ((e.beginPath(), t.gameOver)) {
      let t = E * 1.65;
      (e.moveTo(r - t, i - t),
        e.lineTo(r + t, i + t),
        e.moveTo(r + t, i - t),
        e.lineTo(r - t, i + t),
        e.stroke());
    } else (e.arc(r, i, E, 0, Math.PI * 2), e.fill());
  }
  e.restore();
}
function ue() {
  return (ue = e(() => {
    z();
  }))();
}
function de(e) {
  let t = (0, _e.c)(131),
    {
      game: n,
      startedAtMs: r,
      reducedMotion: i,
      reserveHeaderSpace: o,
      insetStart: s,
      startLabel: c,
      controlsLabel: l,
      renderStatus: u,
      renderOverlay: d,
      getColors: f,
      getProgress: p,
      shouldIgnoreKeyboardShortcut: m,
      keyboardShortcutCaptureAttribute: h,
      onGameShown: g,
      onGameOpened: _,
      onGameEngaged: v,
      onGameCompleted: y,
      onGameSessionEnded: b,
      startButtonClassName: x,
    } = e,
    S = s === void 0 || s,
    E = (0, B.useId)(),
    D = (0, B.useRef)(null),
    A = (0, B.useRef)(null),
    j = (0, B.useRef)(null),
    M = (0, B.useRef)(null),
    N = (0, B.useRef)(null),
    P = (0, B.useRef)(null),
    te = (0, B.useRef)(!1),
    ne;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = new Set()), (t[0] = ne))
    : (ne = t[0]);
  let F = (0, B.useRef)(ne),
    re = (0, B.useRef)(null),
    I = (0, B.useRef)(null),
    ie = (0, B.useRef)(void 0),
    [L, ae] = (0, B.useState)(!1),
    [R, z] = (0, B.useState)(null),
    [ue, de] = (0, B.useState)(0),
    [H, Se] = (0, B.useState)(!1),
    [U, Ce] = (0, B.useState)(!1),
    [we] = (0, B.useState)(Date.now),
    W = R != null,
    G = r ?? we,
    K;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = function (e) {
        (e && I.current?.pointerId !== e.pointerId) ||
          (clearTimeout(ie.current), (ie.current = void 0));
      }),
      (t[1] = K))
    : (K = t[1]);
  let q = K,
    Te;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = function () {
        (q(), (I.current = null), F.current.clear());
      }),
      (t[2] = Te))
    : (Te = t[2]);
  let J = Te,
    Ee;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ee = function (e, t, n, r) {
        let i = N.current;
        if (i?.type === `brick_breaker`) {
          let t = e.getBoundingClientRect(),
            {
              scale: a,
              offsetX: o,
              offsetY: s,
            } = O(i.state, t.width, t.height),
            c = (n - t.left - o) / a,
            l = (r - t.top - s) / a,
            {
              paddleX: u,
              paddleWidth: d,
              paddleHeight: f,
              height: p,
            } = i.state;
          if (c < u - 10 || c > u + d + 10 || l < p - f - 10 || l > p + 10)
            return;
          (F.current.clear(), (i.state = w(i.state, c)));
        }
        (e.setPointerCapture(t), (I.current = { pointerId: t, x: n, y: r }));
      }),
      (t[3] = Ee))
    : (Ee = t[3]);
  let De = Ee,
    Oe;
  t[4] !== y || t[5] !== b
    ? ((Oe = function (e) {
        let t = P.current;
        t && ((P.current = null), e && y?.(t.id, e), b?.(t.id));
      }),
      (t[4] = y),
      (t[5] = b),
      (t[6] = Oe))
    : (Oe = t[6]);
  let Y = Oe,
    ke;
  t[7] === Y
    ? (ke = t[8])
    : ((ke = function () {
        let e = D.current?.parentElement?.contains(document.activeElement);
        (Y(),
          (N.current = null),
          J(),
          ae(!1),
          z(null),
          Se(!1),
          Ce(!1),
          e &&
            requestAnimationFrame(() =>
              M.current?.focus({ preventScroll: !0 }),
            ));
      }),
      (t[7] = Y),
      (t[8] = ke));
  let Ae = ke,
    je;
  t[9] !== n || t[10] !== _
    ? ((je = function (e) {
        let t = e !== void 0 && e ? I.current : null;
        J();
        let r = D.current;
        if (n === `` || !r || N.current || !r.clientWidth || !r.clientHeight)
          return;
        N.current =
          n === `snake`
            ? {
                type: `snake`,
                state: oe(
                  Math.floor(r.clientWidth / 21),
                  Math.floor(r.clientHeight / 21),
                ),
              }
            : {
                type: `brick_breaker`,
                state: C(r.clientWidth, r.clientHeight),
              };
        let i = crypto.randomUUID();
        ((P.current = { id: i, engaged: !1 }),
          t && (r.setPointerCapture(t.pointerId), (I.current = t)),
          de(0),
          z(null),
          Se(!1),
          Ce(!1),
          ae(!0),
          r.focus({ preventScroll: !0 }),
          _(i));
      }),
      (t[9] = n),
      (t[10] = _),
      (t[11] = je))
    : (je = t[11]);
  let X = je,
    Z;
  t[12] === v
    ? (Z = t[13])
    : ((Z = function () {
        let e = P.current;
        !e ||
          e.engaged ||
          N.current?.state.gameOver ||
          ((e.engaged = !0), v(e.id));
      }),
      (t[12] = v),
      (t[13] = Z));
  let Q = Z,
    Me = (0, B.useEffectEvent)(Ae),
    Ne = (0, B.useEffectEvent)(Y),
    Pe;
  t[14] === g ? (Pe = t[15]) : ((Pe = () => g?.()), (t[14] = g), (t[15] = Pe));
  let Fe = (0, B.useEffectEvent)(Pe),
    Ie;
  t[16] === X ? (Ie = t[17]) : ((Ie = () => X()), (t[16] = X), (t[17] = Ie));
  let Le = (0, B.useEffectEvent)(Ie),
    Re = (0, B.useEffectEvent)(p),
    ze = (0, B.useEffectEvent)(m),
    Be;
  t[18] === Ne
    ? (Be = t[19])
    : ((Be = () => () => {
        (q(), Ne());
      }),
      (t[18] = Ne),
      (t[19] = Be));
  let Ve;
  (t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ve = []), (t[20] = Ve))
    : (Ve = t[20]),
    (0, B.useEffect)(Be, Ve));
  let He;
  t[21] !== Me || t[22] !== H || t[23] !== i
    ? ((He = () => {
        if (!H) return;
        let e = setTimeout(() => Ce(!0), 1500),
          t = setTimeout(Me, 1500 + (i ? 0 : 500));
        return () => {
          (clearTimeout(e), clearTimeout(t));
        };
      }),
      (t[21] = Me),
      (t[22] = H),
      (t[23] = i),
      (t[24] = He))
    : (He = t[24]);
  let Ue;
  (t[25] !== H || t[26] !== i
    ? ((Ue = [H, i]), (t[25] = H), (t[26] = i), (t[27] = Ue))
    : (Ue = t[27]),
    (0, B.useEffect)(He, Ue));
  let We;
  t[28] !== Y ||
  t[29] !== U ||
  t[30] !== n ||
  t[31] !== G ||
  t[32] !== f ||
  t[33] !== Re ||
  t[34] !== L ||
  t[35] !== W ||
  t[36] !== i ||
  t[37] !== ze ||
  t[38] !== Fe ||
  t[39] !== Le
    ? ((We = () => {
        let e = D.current,
          t = A.current,
          r = j.current,
          a = t?.getContext(`2d`),
          o = r?.getContext(`2d`);
        if (!e || !t || !r || !a || !o) return;
        let s = 0,
          c,
          l = !0,
          u = !1,
          d = 0,
          p = 0,
          m = 0,
          h = re.current ?? performance.now();
        re.current = h;
        let g = (t) => {
            if (((s = 0), (c = void 0), document.hidden || !l)) return;
            let r = !W && document.hasFocus(),
              u = 33.333333333333336;
            if (
              (i && !L
                ? (u = 1e3)
                : L && n === `brick_breaker` && (u = 16.666666666666668),
              t - m >= u)
            ) {
              m = t;
              let n = f(getComputedStyle(e));
              if (
                ((!L || U) &&
                  (a.clearRect(0, 0, d, p),
                  k(a, {
                    width: d,
                    height: p,
                    elapsedMs: t - h,
                    progress: Re(Date.now() - G),
                    accentColor: n.accentColor,
                    reducedMotion: i,
                  })),
                L && N.current)
              ) {
                let e = N.current,
                  a = F.current.has(`ArrowLeft`) || F.current.has(`KeyA`),
                  s = F.current.has(`ArrowRight`) || F.current.has(`KeyD`),
                  c = 0;
                a !== s && (c = a ? -1 : 1);
                let l = e;
                (r &&
                  (l =
                    e.type === `snake`
                      ? { type: `snake`, state: ce(e.state, t) }
                      : { type: `brick_breaker`, state: T(e.state, t, c) }),
                  (N.current = l),
                  l.state.score !== e.state.score && de(l.state.score),
                  l.state.gameOver &&
                    !e.state.gameOver &&
                    (J(),
                    Y(
                      l.type === `snake` && l.state.food == null
                        ? `won`
                        : `lost`,
                    ),
                    Se(!0)),
                  o.clearRect(0, 0, d, p));
                let u = {
                  width: d,
                  height: p,
                  nowMs: t,
                  ...n,
                  reducedMotion: i,
                };
                l.type === `snake` ? le(o, l.state, u) : ee(o, l.state, u);
              }
            }
            !L && i
              ? (c = setTimeout(() => g(performance.now()), 1e3))
              : (!L || U || r) && (s = requestAnimationFrame(g));
          },
          _ = function () {
            (cancelAnimationFrame(s),
              clearTimeout(c),
              u &&
                l &&
                !document.hidden &&
                !te.current &&
                ((te.current = !0), Fe()),
              N.current && (N.current.state.lastStepAtMs = null),
              (document.hidden || !l || W || !document.hasFocus()) && J(),
              (m = -1 / 0),
              g(performance.now()));
          },
          v,
          y = () => {
            (v?.removeEventListener(`change`, y),
              (v = window.matchMedia(
                `(resolution: ${window.devicePixelRatio}dppx)`,
              )),
              v.addEventListener(`change`, y),
              (d = e.clientWidth),
              (p = e.clientHeight));
            let n = Math.min(window.devicePixelRatio || 1, 2);
            for (let [e, i] of [
              [t, a],
              [r, o],
            ])
              ((e.width = Math.round(d * n)),
                (e.height = Math.round(p * n)),
                i.setTransform(n, 0, 0, n, 0, 0));
            _();
          },
          b = new ResizeObserver(y),
          x = new MutationObserver(() => {
            s === 0 && _();
          }),
          S = new IntersectionObserver((e) => {
            ((u = !0), (l = e.some(ge)), _());
          }),
          C = (t) => {
            if (
              L ||
              document.hidden ||
              !l ||
              t.key !== ` ` ||
              t.altKey ||
              t.ctrlKey ||
              t.metaKey ||
              t.shiftKey ||
              t.defaultPrevented ||
              t.repeat ||
              t.isComposing ||
              t.keyCode === 229 ||
              ze(t)
            )
              return;
            let n = t.target;
            if (
              !(n instanceof HTMLElement) ||
              n.isContentEditable ||
              n.closest(be) ||
              n.closest(xe) ||
              e.closest(xe)
            )
              return;
            let r = e.getBoundingClientRect(),
              i = Math.max(0, r.left),
              a = Math.min(window.innerWidth, r.right),
              o = Math.max(0, r.top),
              s = Math.min(window.innerHeight, r.bottom);
            a <= i ||
              s <= o ||
              !e.contains(
                document.elementFromPoint((i + a) / 2, (o + s) / 2),
              ) ||
              (t.preventDefault(), Le());
          };
        (b.observe(e), S.observe(e));
        for (let t = e; t; t = t.parentElement)
          x.observe(t, {
            attributes: !0,
            attributeFilter: [`class`, `style`, `data-chat-theme`],
          });
        return (
          document.addEventListener(`visibilitychange`, _),
          window.addEventListener(`blur`, _),
          window.addEventListener(`focus`, _),
          n !== `` && !L && window.addEventListener(`keydown`, C),
          y(),
          () => {
            (cancelAnimationFrame(s),
              clearTimeout(c),
              b.disconnect(),
              S.disconnect(),
              x.disconnect(),
              v?.removeEventListener(`change`, y),
              document.removeEventListener(`visibilitychange`, _),
              window.removeEventListener(`blur`, _),
              window.removeEventListener(`focus`, _),
              window.removeEventListener(`keydown`, C));
          }
        );
      }),
      (t[28] = Y),
      (t[29] = U),
      (t[30] = n),
      (t[31] = G),
      (t[32] = f),
      (t[33] = Re),
      (t[34] = L),
      (t[35] = W),
      (t[36] = i),
      (t[37] = ze),
      (t[38] = Fe),
      (t[39] = Le),
      (t[40] = We))
    : (We = t[40]);
  let Ge;
  (t[41] !== U ||
  t[42] !== n ||
  t[43] !== G ||
  t[44] !== f ||
  t[45] !== L ||
  t[46] !== W ||
  t[47] !== i
    ? ((Ge = [n, L, W, U, i, G, f]),
      (t[41] = U),
      (t[42] = n),
      (t[43] = G),
      (t[44] = f),
      (t[45] = L),
      (t[46] = W),
      (t[47] = i),
      (t[48] = Ge))
    : (Ge = t[48]),
    (0, B.useEffect)(We, Ge));
  let Ke;
  t[49] !== Q || t[50] !== W
    ? ((Ke = function (e) {
        let t = N.current;
        t?.type === `snake` && !W && ((t.state = se(t.state, e)), Q());
      }),
      (t[49] = Q),
      (t[50] = W),
      (t[51] = Ke))
    : (Ke = t[51]);
  let qe = Ke,
    Je;
  t[52] !== Ae ||
  t[53] !== H ||
  t[54] !== L ||
  t[55] !== Q ||
  t[56] !== W ||
  t[57] !== qe
    ? ((Je = function (e) {
        if (!(!L || e.altKey || e.ctrlKey || e.metaKey)) {
          if (e.key === ` ` || e.key === `Escape`) {
            if ((e.preventDefault(), e.stopPropagation(), e.repeat)) return;
            (J(), e.key === `Escape` ? Ae() : H || z(he));
            return;
          }
          if (N.current?.type === `brick_breaker`)
            ve[e.code] &&
              (e.preventDefault(),
              e.stopPropagation(),
              !W && !H && (F.current.add(e.code), Q()));
          else {
            let t = ye[e.key];
            t && (e.preventDefault(), e.stopPropagation(), qe(t));
          }
        }
      }),
      (t[52] = Ae),
      (t[53] = H),
      (t[54] = L),
      (t[55] = Q),
      (t[56] = W),
      (t[57] = qe),
      (t[58] = Je))
    : (Je = t[58]);
  let Ye = Je,
    Xe;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = function (e) {
        N.current?.type === `brick_breaker` &&
          ve[e.code] &&
          (F.current.delete(e.code), e.preventDefault(), e.stopPropagation());
      }),
      (t[59] = Xe))
    : (Xe = t[59]);
  let Ze = Xe,
    Qe;
  t[60] !== H || t[61] !== L || t[62] !== Q || t[63] !== R
    ? ((Qe = function (e) {
        L &&
          R !== `manual` &&
          !H &&
          e.isPrimary &&
          e.button === 0 &&
          (e.currentTarget.focus({ preventScroll: !0 }),
          De(e.currentTarget, e.pointerId, e.clientX, e.clientY),
          N.current?.type === `brick_breaker` &&
            I.current?.pointerId === e.pointerId &&
            Q());
      }),
      (t[60] = H),
      (t[61] = L),
      (t[62] = Q),
      (t[63] = R),
      (t[64] = Qe))
    : (Qe = t[64]);
  let $e = Qe,
    et;
  t[65] !== Q || t[66] !== qe
    ? ((et = function (e) {
        let t = I.current;
        if (!t || t.pointerId !== e.pointerId) return;
        let n = N.current;
        if (n?.type === `brick_breaker`) {
          let t = e.currentTarget.getBoundingClientRect(),
            { scale: r, offsetX: i } = O(n.state, t.width, t.height),
            a = (e.clientX - t.left - i) / r;
          ((n.state = w(n.state, a)), Q());
          return;
        }
        let r = e.clientX - t.x,
          i = e.clientY - t.y;
        if (Math.max(Math.abs(r), Math.abs(i)) < 12) return;
        let a;
        ((a =
          Math.abs(r) > Math.abs(i)
            ? r > 0
              ? `right`
              : `left`
            : i > 0
              ? `down`
              : `up`),
          qe(a),
          (I.current = { pointerId: e.pointerId, x: e.clientX, y: e.clientY }));
      }),
      (t[65] = Q),
      (t[66] = qe),
      (t[67] = et))
    : (et = t[67]);
  let tt = et,
    nt;
  t[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((nt = function (e) {
        I.current?.pointerId === e.pointerId && (I.current = null);
      }),
      (t[68] = nt))
    : (nt = t[68]);
  let rt = nt,
    it = S ? `px-3` : `pe-3`,
    at = o && `pt-14`,
    ot;
  t[69] !== it || t[70] !== at
    ? ((ot = a(`absolute inset-0 flex flex-col pb-3`, it, at)),
      (t[69] = it),
      (t[70] = at),
      (t[71] = ot))
    : (ot = t[71]);
  let st;
  t[72] === L
    ? (st = t[73])
    : ((st = (e) => {
        e.currentTarget.contains(e.relatedTarget) || (J(), L && z(me));
      }),
      (t[72] = L),
      (t[73] = st));
  let ct = L ? `application` : `group`,
    lt = L ? l : void 0,
    ut = L ? E : void 0,
    dt = L ? 0 : -1,
    ft = L || void 0,
    pt;
  t[74] !== h || t[75] !== ft
    ? ((pt = { [h]: ft }), (t[74] = h), (t[75] = ft), (t[76] = pt))
    : (pt = t[76]);
  let mt = n !== `` && `touch-none`,
    ht;
  t[77] === mt
    ? (ht = t[78])
    : ((ht = a(
        `relative min-h-0 flex-1 rounded-2xl outline-none select-none`,
        mt,
      )),
      (t[77] = mt),
      (t[78] = ht));
  let gt;
  t[79] !== H || t[80] !== L
    ? ((gt = () => {
        L && !H && z(pe);
      }),
      (t[79] = H),
      (t[80] = L),
      (t[81] = gt))
    : (gt = t[81]);
  let _t;
  t[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_t = (e) => {
        e.target === e.currentTarget && rt(e);
      }),
      (t[82] = _t))
    : (_t = t[82]);
  let vt = L && !U && `invisible`,
    yt;
  t[83] === vt
    ? (yt = t[84])
    : ((yt = a(`pointer-events-none absolute inset-0 size-full`, vt)),
      (t[83] = vt),
      (t[84] = yt));
  let $;
  t[85] === yt
    ? ($ = t[86])
    : (($ = (0, V.jsx)(`canvas`, { ref: A, "aria-hidden": !0, className: yt })),
      (t[85] = yt),
      (t[86] = $));
  let bt = !i && `transition-opacity duration-500`,
    xt = L && !U ? `opacity-100` : `opacity-0`,
    St;
  t[87] !== bt || t[88] !== xt
    ? ((St = a(`pointer-events-none absolute inset-0 size-full`, bt, xt)),
      (t[87] = bt),
      (t[88] = xt),
      (t[89] = St))
    : (St = t[89]);
  let Ct;
  t[90] === St
    ? (Ct = t[91])
    : ((Ct = (0, V.jsx)(`canvas`, {
        ref: j,
        "aria-hidden": !0,
        className: St,
      })),
      (t[90] = St),
      (t[91] = Ct));
  let wt;
  t[92] !== n || t[93] !== L || t[94] !== x || t[95] !== X || t[96] !== c
    ? ((wt =
        n !== `` &&
        !L &&
        (0, V.jsx)(`button`, {
          ref: M,
          type: `button`,
          className: a(`absolute inset-0 rounded-2xl outline-none`, x),
          "aria-label": c,
          onClick: () => X(),
          onPointerDown: (e) => {
            e.isPrimary &&
              e.button === 0 &&
              (e.currentTarget.focus({ preventScroll: !0 }),
              q(),
              (I.current = {
                pointerId: e.pointerId,
                x: e.clientX,
                y: e.clientY,
              }),
              (ie.current = setTimeout(() => X(!0), 500)));
          },
          onPointerMove: (e) => {
            let t = I.current;
            t &&
              t.pointerId === e.pointerId &&
              Math.hypot(e.clientX - t.x, e.clientY - t.y) > 12 &&
              q();
          },
          onPointerUp: q,
          onPointerCancel: q,
          onPointerLeave: q,
          onContextMenu: fe,
        })),
      (t[92] = n),
      (t[93] = L),
      (t[94] = x),
      (t[95] = X),
      (t[96] = c),
      (t[97] = wt))
    : (wt = t[97]);
  let Tt;
  t[98] !== Ye ||
  t[99] !== $e ||
  t[100] !== tt ||
  t[101] !== ct ||
  t[102] !== lt ||
  t[103] !== ut ||
  t[104] !== dt ||
  t[105] !== pt ||
  t[106] !== ht ||
  t[107] !== gt ||
  t[108] !== $ ||
  t[109] !== Ct ||
  t[110] !== wt
    ? ((Tt = (0, V.jsxs)(`div`, {
        ref: D,
        role: ct,
        "aria-label": lt,
        "aria-describedby": ut,
        tabIndex: dt,
        ...pt,
        "data-testid": `image-gen-loading-game-board`,
        className: ht,
        onKeyDown: Ye,
        onKeyUp: Ze,
        onFocus: gt,
        onPointerDown: $e,
        onPointerMove: tt,
        onPointerUp: rt,
        onPointerCancel: rt,
        onLostPointerCapture: _t,
        children: [$, Ct, wt],
      })),
      (t[98] = Ye),
      (t[99] = $e),
      (t[100] = tt),
      (t[101] = ct),
      (t[102] = lt),
      (t[103] = ut),
      (t[104] = dt),
      (t[105] = pt),
      (t[106] = ht),
      (t[107] = gt),
      (t[108] = $),
      (t[109] = Ct),
      (t[110] = wt),
      (t[111] = Tt))
    : (Tt = t[111]);
  let Et;
  t[112] !== U || t[113] !== L || t[114] !== d
    ? ((Et = d?.(!L || U)),
      (t[112] = U),
      (t[113] = L),
      (t[114] = d),
      (t[115] = Et))
    : (Et = t[115]);
  let Dt;
  t[116] !== H ||
  t[117] !== L ||
  t[118] !== W ||
  t[119] !== u ||
  t[120] !== ue ||
  t[121] !== E
    ? ((Dt =
        L &&
        (0, V.jsx)(`span`, {
          id: E,
          role: `status`,
          "aria-live": `polite`,
          children: u({ score: ue, paused: W, gameOver: H }),
        })),
      (t[116] = H),
      (t[117] = L),
      (t[118] = W),
      (t[119] = u),
      (t[120] = ue),
      (t[121] = E),
      (t[122] = Dt))
    : (Dt = t[122]);
  let Ot;
  t[123] === Dt
    ? (Ot = t[124])
    : ((Ot = (0, V.jsx)(`div`, { className: `sr-only`, children: Dt })),
      (t[123] = Dt),
      (t[124] = Ot));
  let kt;
  return (
    t[125] !== ot ||
    t[126] !== st ||
    t[127] !== Tt ||
    t[128] !== Et ||
    t[129] !== Ot
      ? ((kt = (0, V.jsxs)(`div`, {
          role: `group`,
          className: ot,
          onBlur: st,
          children: [Tt, Et, Ot],
        })),
        (t[125] = ot),
        (t[126] = st),
        (t[127] = Tt),
        (t[128] = Et),
        (t[129] = Ot),
        (t[130] = kt))
      : (kt = t[130]),
    kt
  );
}
function fe(e) {
  return e.preventDefault();
}
function pe(e) {
  return e === `blur` ? null : e;
}
function me(e) {
  return e ?? `blur`;
}
function he(e) {
  return e == null ? `manual` : null;
}
function ge(e) {
  return e.isIntersecting;
}
var _e, B, V, ve, ye, be, xe;
function H() {
  return (H = e(() => {
    ((_e = g()),
      u(),
      (B = f()),
      L(),
      z(),
      ue(),
      (V = p()),
      (ve = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 }),
      (ye = {
        ArrowUp: `up`,
        w: `up`,
        W: `up`,
        ArrowRight: `right`,
        d: `right`,
        D: `right`,
        ArrowDown: `down`,
        s: `down`,
        S: `down`,
        ArrowLeft: `left`,
        a: `left`,
        A: `left`,
      }),
      (be = [
        `input, textarea, select, button, a[href], summary, audio, video, [contenteditable]`,
        `[role='button'], [role='link'], [role='textbox'], [role='searchbox'], [role='combobox']`,
        `[role='checkbox'], [role='radio'], [role='switch'], [role='slider'], [role='spinbutton']`,
        `[role='tab'], [role='menu'], [role='listbox'], [role='tree'], [role='grid']`,
      ].join(`, `)),
      (xe = `dialog, [role='dialog'], [role='alertdialog'], [popover], [inert]`));
  }))();
}
function Se(e) {
  let t = Math.max(0, e / 45e3);
  for (let e = 1; e < U.length; e += 1) {
    let n = U[e - 1],
      r = U[e];
    if (t <= r[0]) {
      let e = (t - n[0]) / (r[0] - n[0]);
      return Math.floor(n[1] + e * (r[1] - n[1]));
    }
  }
  return Math.min(99, Math.floor(90 + 10 * (1 - Math.exp(-1.5 * (t - 1)))));
}
var U;
function Ce() {
  return (Ce = e(() => {
    U = [
      [0, 3],
      [0.1, 25],
      [0.55, 58],
      [0.85, 88],
      [1, 90],
    ];
  }))();
}
function we(e) {
  let t = (0, G.c)(23),
    {
      startedAtMs: r,
      showHeadline: i,
      showProgress: a,
      isGif: o,
      imageCount: c,
    } = e,
    l = o !== void 0 && o,
    u = n(),
    d;
  t[0] === r ? (d = t[1]) : ((d = () => W(r)), (t[0] = r), (t[1] = d));
  let [f, p] = (0, K.useState)(d),
    m = l ? `gif` : f.stage,
    [h, g] = (0, K.useState)(m);
  u && h !== m && g(m);
  let v, y;
  (t[2] === r
    ? ((v = t[3]), (y = t[4]))
    : ((v = () => {
        let e = setInterval(() => {
          let e = W(r);
          p((t) => (t.progress === e.progress && t.stage === e.stage ? t : e));
        }, 500);
        return () => clearInterval(e);
      }),
      (y = [r]),
      (t[2] = r),
      (t[3] = v),
      (t[4] = y)),
    (0, K.useEffect)(v, y));
  let b = i
      ? `absolute inset-x-6 top-6 text-size-chat browser:text-base`
      : `sr-only`,
    x = h !== m || void 0,
    S;
  t[5] === m ? (S = t[6]) : ((S = () => g(m)), (t[5] = m), (t[6] = S));
  let C;
  t[7] !== h || t[8] !== c
    ? ((C =
        h === `gif`
          ? (0, q.jsx)(s, {
              id: `codex.chatGptConversation.imageGeneration.loadingGames.creatingGifs.count`,
              defaultMessage: `{count, plural, one {Creating GIF} other {Creating GIFs}}`,
              description: `Short reassuring loading headline in a ChatGPT conversation while the image tool creates animated GIF images. GIFs are looping animations; keep this status concise. Placeholder {count} is the number of GIFs being generated and controls singular or plural grammar.`,
              values: { count: c },
            })
          : (0, q.jsx)(s, { ...Object.values(J)[h] })),
      (t[7] = h),
      (t[8] = c),
      (t[9] = C))
    : (C = t[9]);
  let w;
  t[10] !== x || t[11] !== S || t[12] !== C
    ? ((w = (0, q.jsx)(`span`, {
        className: `inline-block opacity-100 transition-opacity duration-500 ease-linear data-changing:opacity-0`,
        "data-changing": x,
        onTransitionEnd: S,
        children: C,
      })),
      (t[10] = x),
      (t[11] = S),
      (t[12] = C),
      (t[13] = w))
    : (w = t[13]);
  let T;
  t[14] !== b || t[15] !== w
    ? ((T = (0, q.jsx)(`span`, { className: b, children: w })),
      (t[14] = b),
      (t[15] = w),
      (t[16] = T))
    : (T = t[16]);
  let E;
  t[17] !== f || t[18] !== a
    ? ((E =
        a &&
        (0, q.jsx)(`span`, {
          className: `absolute end-3.5 bottom-3.5 flex h-7 min-w-14 items-center justify-center rounded-full bg-surface-elevated-secondary px-2 font-medium text-image-generation-text tabular-nums shadow-lg ring-[0.5px] ring-border`,
          children: (0, q.jsx)(_, {
            value: f.progress / 100,
            style: `percent`,
          }),
        })),
      (t[17] = f),
      (t[18] = a),
      (t[19] = E))
    : (E = t[19]);
  let D;
  return (
    t[20] !== T || t[21] !== E
      ? ((D = (0, q.jsxs)(`div`, {
          className: `pointer-events-none absolute inset-0 z-10 text-sm text-secondary select-none`,
          children: [T, E],
        })),
        (t[20] = T),
        (t[21] = E),
        (t[22] = D))
      : (D = t[22]),
    D
  );
}
function W(e) {
  let t = Date.now() - e;
  return {
    progress: Se(t),
    stage: Math.max(0, Te.filter((e) => t >= e).length - 1),
  };
}
var G, K, q, Te, J;
function Ee() {
  return (Ee = e(() => {
    ((G = g()),
      (K = f()),
      c(),
      v(),
      Ce(),
      (q = p()),
      (Te = [0, 1e4, 2e4, 25e3, 3e4, 35e3, 4e4, 5e4]),
      (J = r({
        0: {
          id: `codex.chatGptConversation.imageGeneration.loadingGames.creatingImage`,
          defaultMessage: `Creating image`,
          description: `Initial loading headline above the optional mini-game while a requested image is generating. Keep this status short and reassuring.`,
        },
        1: {
          id: `codex.chatGptConversation.imageGeneration.loadingGames.sketchingItOut`,
          defaultMessage: `Sketching it out`,
          description: `Rotating loading headline above the optional image-generation mini-game. Means creating an initial rough sketch of the requested image; keep the tone casual and progressive.`,
        },
        2: {
          id: `codex.chatGptConversation.imageGeneration.loadingGames.makingTheFirstDraft`,
          defaultMessage: `Making the first draft`,
          description: `Rotating loading headline above the optional image-generation mini-game. Means shaping the requested image into an initial draft; keep this status short and reassuring.`,
        },
        3: {
          id: `codex.chatGptConversation.imageGeneration.loadingGames.settingTheScene`,
          defaultMessage: `Setting the scene`,
          description: `Rotating loading headline above the optional image-generation mini-game. Means establishing the requested image's background and composition.`,
        },
        4: {
          id: `codex.chatGptConversation.imageGeneration.loadingGames.polishingDetails`,
          defaultMessage: `Polishing details`,
          description: `Rotating loading headline above the optional image-generation mini-game. Means refining small details in the requested image; keep the tone casual and progressive.`,
        },
        5: {
          id: `codex.chatGptConversation.imageGeneration.loadingGames.finishingUp`,
          defaultMessage: `Finishing up`,
          description: `Rotating loading headline above the optional image-generation mini-game. A casual way to say that image generation is nearly complete and still being finished.`,
        },
        6: {
          id: `codex.chatGptConversation.imageGeneration.loadingGames.addingFinalTouches`,
          defaultMessage: `Adding final touches`,
          description: `Rotating loading headline above the optional image-generation mini-game. Means making small final adjustments to the requested image; keep the tone casual and progressive.`,
        },
        7: {
          id: `codex.chatGptConversation.imageGeneration.loadingGames.oneLastTweak`,
          defaultMessage: `One last tweak…`,
          description: `Final rotating loading headline above the optional image-generation mini-game. Playful fragment suggesting one small adjustment remains. The ellipsis is intentional.`,
        },
      })));
  }))();
}
function De(e) {
  let r = (0, je.c)(31),
    {
      game: a,
      messageId: o,
      startedAtMs: s,
      aspectRatio: c,
      showHeadline: u,
      isGif: d,
      imageCount: f,
    } = e,
    p = c === void 0 ? 1 : c,
    m = u === void 0 || u,
    g = d !== void 0 && d,
    _ = f === void 0 ? 1 : f,
    v = h(i),
    y = l(),
    C = n(),
    [w] = (0, X.useState)(Date.now),
    T = s ?? w,
    E;
  r[0] !== a || r[1] !== y
    ? ((E =
        a === `snake`
          ? y.formatMessage({
              id: `codex.chatGptConversation.imageGeneration.loadingGames.startSnake`,
              defaultMessage: `Play Snake while your image is generating`,
              description: `Screen-reader label for the button covering the image generation waiting animation. Activating it starts the Snake mini-game while the image generates. This label is not displayed visually.`,
            })
          : y.formatMessage({
              id: `codex.chatGptConversation.imageGeneration.loadingGames.startBrickBreaker`,
              defaultMessage: `Play Brick Breaker while your image is generating`,
              description: `Screen-reader label for the button covering the image generation waiting animation. Activating it starts the Brick Breaker mini-game while the image generates. This label is not displayed visually.`,
            })),
      (r[0] = a),
      (r[1] = y),
      (r[2] = E))
    : (E = r[2]);
  let D = E,
    O;
  r[3] !== a || r[4] !== y
    ? ((O =
        a === `snake`
          ? y.formatMessage({
              id: `codex.chatGptConversation.imageGeneration.loadingGames.snakeControls`,
              defaultMessage: `Snake. Use arrow keys, WASD, or swipe to move. Press Space to pause or resume, or Escape to exit.`,
              description: `Screen-reader instructions for the Snake game in the image generation loading card. Arrow keys, WASD, Space, and Escape refer to keyboard keys. Swiping on the board also steers the snake.`,
            })
          : y.formatMessage({
              id: `codex.chatGptConversation.imageGeneration.loadingGames.brickBreakerControls`,
              defaultMessage: `Brick Breaker. Drag the paddle, or hold Left, Right, A, or D to move. Press Space to pause or resume, or Escape to exit.`,
              description: `Screen-reader instructions for Brick Breaker in the image generation loading card. Left and Right mean arrow keys; A, D, Space, and Escape are keyboard keys. The paddle can also be dragged with a mouse or finger.`,
            })),
      (r[3] = a),
      (r[4] = y),
      (r[5] = O))
    : (O = r[5]);
  let ee = O,
    k;
  r[6] === p ? (k = r[7]) : ((k = { aspectRatio: p }), (r[6] = p), (r[7] = k));
  let A;
  r[8] !== T || r[9] !== _ || r[10] !== g || r[11] !== m
    ? ((A = (e) =>
        (0, Z.jsx)(we, {
          startedAtMs: T,
          showHeadline: m,
          showProgress: e,
          isGif: g,
          imageCount: _,
        })),
      (r[8] = T),
      (r[9] = _),
      (r[10] = g),
      (r[11] = m),
      (r[12] = A))
    : (A = r[12]);
  let j, M;
  r[13] !== a || r[14] !== o || r[15] !== v
    ? ((M = (e) => {
        t(v, x, {
          appSource:
            S.CHATGPT_CONVERSATION_IMAGE_LOADING_EXPERIENCE_APP_SOURCE_CODEX,
          imageGenerationLoadingStyle: a,
          messageId: o,
          gameSessionId: e,
        });
      }),
      (j = (e) => {
        t(v, b, {
          appSource:
            S.CHATGPT_CONVERSATION_IMAGE_LOADING_EXPERIENCE_APP_SOURCE_CODEX,
          imageGenerationLoadingStyle: a,
          messageId: o,
          gameSessionId: e,
        });
      }),
      (r[13] = a),
      (r[14] = o),
      (r[15] = v),
      (r[16] = j),
      (r[17] = M))
    : ((j = r[16]), (M = r[17]));
  let N;
  r[18] !== ee ||
  r[19] !== a ||
  r[20] !== T ||
  r[21] !== C ||
  r[22] !== m ||
  r[23] !== D ||
  r[24] !== j ||
  r[25] !== A ||
  r[26] !== M
    ? ((N = (0, Z.jsx)(
        de,
        {
          game: a,
          startedAtMs: T,
          reducedMotion: C,
          reserveHeaderSpace: m,
          startLabel: D,
          controlsLabel: ee,
          renderStatus: Ae,
          renderOverlay: A,
          getColors: ke,
          getProgress: Y,
          shouldIgnoreKeyboardShortcut: Oe,
          keyboardShortcutCaptureAttribute: `data-codex-shortcut-capture`,
          startButtonClassName: `cursor-interaction`,
          onGameOpened: M,
          onGameEngaged: j,
        },
        a,
      )),
      (r[18] = ee),
      (r[19] = a),
      (r[20] = T),
      (r[21] = C),
      (r[22] = m),
      (r[23] = D),
      (r[24] = j),
      (r[25] = A),
      (r[26] = M),
      (r[27] = N))
    : (N = r[27]);
  let P;
  return (
    r[28] !== N || r[29] !== k
      ? ((P = (0, Z.jsx)(`div`, {
          className: `relative w-full max-w-[400px] overflow-hidden rounded-2xl text-default`,
          style: k,
          children: N,
        })),
        (r[28] = N),
        (r[29] = k),
        (r[30] = P))
      : (P = r[30]),
    P
  );
}
function Oe(e) {
  return (
    e.target instanceof HTMLElement &&
    !!e.target.closest(
      `[data-codex-shortcut-capture], [data-codex-composer], [data-codex-terminal]`,
    )
  );
}
function Y(e) {
  return Se(e) / 100;
}
function ke(e) {
  return {
    foregroundColor: e.color,
    accentColor: e.getPropertyValue(`--color-image-generation-accent`).trim(),
    eyeColor: e.getPropertyValue(`--color-image-generation-foreground`).trim(),
  };
}
function Ae({ score: e, paused: t, gameOver: n }) {
  return n
    ? (0, Z.jsx)(s, {
        id: `codex.chatGptConversation.imageGeneration.loadingGames.gameOver`,
        defaultMessage: `Game over · {score}`,
        description: `Screen-reader announcement when a mini-game in ChatGPT's image generation loading card ends. The score placeholder is the final number of points.`,
        values: { score: e },
      })
    : t
      ? (0, Z.jsx)(s, {
          id: `codex.chatGptConversation.imageGeneration.loadingGames.pausedScore`,
          defaultMessage: `Paused · {score}`,
          description: `Screen-reader announcement when a mini-game in ChatGPT's image generation loading card is paused. The score placeholder is the current number of points.`,
          values: { score: e },
        })
      : (0, Z.jsx)(s, {
          id: `codex.chatGptConversation.imageGeneration.loadingGames.score`,
          defaultMessage: `Score: {score}`,
          description: `Screen-reader announcement of the score while a mini-game is played in the image generation loading card. The score placeholder is the current number of points.`,
          values: { score: e },
        });
}
var je, X, Z;
function Q() {
  return (Q = e(() => {
    ((je = g()),
      y(),
      H(),
      m(),
      (X = f()),
      c(),
      v(),
      d(),
      o(),
      Ee(),
      Ce(),
      (Z = p()));
  }))();
}
Q();
export { De as ImageGenLoadingGames };
//# sourceMappingURL=image-gen-loading-games-40ba21c50550.js.map
