import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  GJt as n,
  KJt as r,
  Stn as i,
  Umt as a,
  Wmt as o,
  ZA as s,
  _7t as c,
  cfn as l,
  eln as u,
  f7t as d,
  m7t as f,
  rdn as p,
  sfn as m,
  tdn as h,
  xj as g,
  xtn as _,
  y7t as v,
  zT as y,
} from "./app-shared-122c56612a72.js";
import {
  $In as b,
  H5 as x,
  HIn as S,
  I5 as ee,
  K5 as C,
  ZIn as te,
  q5 as w,
} from "./app-initial-69cd8dbddec5.js";
import {
  d as ne,
  l as T,
  n as re,
  s as E,
  t as ie,
} from "./codex-micro-mini-games-283caccdca13.js";
function ae(e, t = ``) {
  let n = O(
    (e?.items ?? []).flatMap((e) =>
      e.type === `agentMessage` ? k(o(e.text, void 0), e.id) : [],
    ),
    de,
  );
  return n.key.length > 0 || t.trim().length === 0
    ? n
    : O(k(o(t, void 0), `home-title`), fe);
}
function D(e) {
  return e ? 20 : 10;
}
function O(e, t) {
  let n = [],
    r = 0;
  for (let t = e.length - 1; t >= 0 && !(r >= le); --t) {
    let i = e[t];
    if (i == null) continue;
    let a = oe(i.glyphs, ue - r);
    a.some(M) && (n.unshift({ glyphs: a }), (r += a.filter(M).length));
  }
  return {
    blocks: n,
    fontSize: t,
    key:
      n.length === 0
        ? ``
        : `${t}:${n
            .flatMap((e) => e.glyphs)
            .map((e) => `${e.id}:${e.character}`)
            .join(`|`)}`,
  };
}
function k(e, t, n = ``) {
  return e.flatMap((e, r) => {
    let i = `${t}:${n}${r}`;
    return se(e)
      ? e.items.flatMap((e, t) => j(A(e.tokens), `${i}:item:${t}`))
      : ce(e)
        ? [e.header, ...e.rows].flatMap((e, t) =>
            j(
              e.flatMap((e, t) => [
                ...(t === 0 ? [] : [{ bonus: !1, text: ` ` }]),
                ...A(e.tokens),
              ]),
              `${i}:row:${t}`,
            ),
          )
        : e.type === `blockquote` && `tokens` in e && Array.isArray(e.tokens)
          ? k(e.tokens, t, `${n}${r}:`)
          : e.type === `code` && `text` in e
            ? j([{ bonus: !0, text: e.text }], i)
            : e.type === `space` ||
                e.type === `hr` ||
                e.type === `def` ||
                e.type === `html` ||
                e.type === `image`
              ? []
              : `tokens` in e && Array.isArray(e.tokens)
                ? j(A(e.tokens, e.type === `heading`), i)
                : `text` in e && typeof e.text == `string`
                  ? j([{ bonus: !1, text: e.text }], i)
                  : [];
  });
}
function A(e, t = !1) {
  return e.flatMap((e) =>
    e.type === `image`
      ? []
      : e.type === `br`
        ? [{ bonus: !1, text: ` ` }]
        : `tokens` in e && Array.isArray(e.tokens)
          ? A(e.tokens, t || e.type === `strong` || e.type === `codespan`)
          : `text` in e && typeof e.text == `string`
            ? [{ bonus: t || e.type === `codespan`, text: e.text }]
            : [],
  );
}
function j(e, t) {
  let n = !0,
    r = e.flatMap((e, r) =>
      Array.from(pe.segment(e.text)).flatMap(({ index: i, segment: a }) => {
        let o = /\s/u.test(a);
        if (o && n) return [];
        n = o;
        let s = o ? ` ` : a;
        return [
          {
            bonus: e.bonus || (!o && /[^\p{L}\p{N}]/u.test(s)),
            character: s,
            id: `${t}:${r}:${i}`,
          },
        ];
      }),
    );
  return (
    r.at(-1)?.character === ` ` && r.pop(),
    r.some(M) ? [{ glyphs: r }] : []
  );
}
function oe(e, t) {
  if (e.filter(M).length <= t) return e;
  let n = 0,
    r = e.length;
  for (; r > 0 && n < t; ) {
    --r;
    let t = e[r];
    t != null && M(t) && (n += 1);
  }
  let i = e.findIndex((e, t) => t >= r && /\s/u.test(e.character));
  return e.slice(i === -1 ? r : i + 1);
}
function M(e) {
  return !/\s/u.test(e.character);
}
function se(e) {
  return e.type === `list` && `items` in e && Array.isArray(e.items);
}
function ce(e) {
  return (
    e.type === `table` &&
    `header` in e &&
    Array.isArray(e.header) &&
    `rows` in e &&
    Array.isArray(e.rows)
  );
}
var le, ue, de, fe, pe;
function N() {
  return (N = e(() => {
    (a(),
      (le = 50),
      (ue = 120),
      (de = 13),
      (fe = 28),
      (pe = new Intl.Segmenter(void 0, { granularity: `grapheme` })));
  }))();
}
function me({ animateEntrance: e = !0, height: t, level: n, width: r }) {
  return {
    animatesEntrance: e,
    asteroids: be(n, r, t),
    bullets: [],
    elapsedSeconds: 0,
    height: t,
    joystick: { angle: 0, distance: 0 },
    level: n,
    score: 0,
    ship: { angle: 0.75, radius: Ne, x: r / 2, y: t / 2 },
    status: `playing`,
    width: r,
  };
}
function he(e) {
  if (e.status !== `playing`) return;
  let t = e.ship.angle * Math.PI * 2,
    n = Math.cos(t),
    r = Math.sin(t);
  e.bullets.push({
    radius: Ae,
    velocityX: n * je,
    velocityY: r * je,
    x: e.ship.x + n * Me,
    y: e.ship.y + r * Me,
  });
}
function ge(e, t) {
  e.joystick = t;
}
function _e(e, t) {
  if (e.status === `lost`) return;
  let n = e.elapsedSeconds;
  e.elapsedSeconds += Math.max(0, t);
  let r = e.animatesEntrance ? L : 0,
    i = Math.min(Math.max(0, e.elapsedSeconds - Math.max(n, r)), 0.05);
  for (; i > 0 && e.status === `playing`; ) {
    let t = Math.min(Ie, i);
    (Se(e, t), (i -= t));
  }
}
function ve(e, { height: t, width: n }) {
  let r = n / e.width,
    i = t / e.height;
  ((e.ship.x *= r), (e.ship.y *= i));
  for (let t of e.asteroids) ((t.x *= r), (t.y *= i));
  for (let t of e.bullets) ((t.x *= r), (t.y *= i));
  ((e.height = t), (e.width = n));
}
function ye(e) {
  return e.animatesEntrance ? F(e.elapsedSeconds / L, 0, 1) : 1;
}
function be(e, t, n) {
  let r = e.blocks.flatMap((e) => e.glyphs).filter(M),
    i = r.length > 0 ? r : Le,
    a = Math.max(Math.ceil(i.length / Ee), 1);
  return i
    .filter((e, t) => t % a === 0)
    .slice(0, Ee)
    .map((e, r) => xe(e, r, t, n));
}
function xe(e, t, n, r) {
  let i = t % 4,
    a = ((Math.floor(t / 4) * 47 + i * 23) % 100) / 100,
    o = 24 + (t % 4) * 5,
    s = e.bonus ? ke : Oe;
  return i === 0
    ? { ...e, radius: s, velocityX: 0, velocityY: o, x: P(n, a), y: -s }
    : i === 1
      ? { ...e, radius: s, velocityX: -o, velocityY: 0, x: n + s, y: P(r, a) }
      : i === 2
        ? { ...e, radius: s, velocityX: 0, velocityY: -o, x: P(n, a), y: r + s }
        : { ...e, radius: s, velocityX: o, velocityY: 0, x: -s, y: P(r, a) };
}
function P(e, t) {
  let n = Math.max(e / 2 - Pe - De, 0),
    r = t * n * 2;
  return r <= n ? De + r : e / 2 + Pe + r - n;
}
function Se(e, t) {
  let { joystick: n } = e;
  if (n.distance >= Fe) {
    e.ship.angle = n.angle;
    let r = Math.min(n.distance, 1),
      i = n.angle * Math.PI * 2;
    ((e.ship.x = F(
      e.ship.x + Math.cos(i) * I * r * t,
      e.ship.radius,
      e.width - e.ship.radius,
    )),
      (e.ship.y = F(
        e.ship.y + Math.sin(i) * I * r * t,
        e.ship.radius,
        e.height - e.ship.radius,
      )));
  }
  for (let n of e.bullets) ((n.x += n.velocityX * t), (n.y += n.velocityY * t));
  e.bullets = e.bullets.filter((t) => Ce(e, t));
  for (let n = e.asteroids.length - 1; n >= 0; --n) {
    let r = e.asteroids[n];
    if (r == null) continue;
    ((r.x += r.velocityX * t),
      (r.y += r.velocityY * t),
      r.x < -r.radius
        ? (r.x = e.width + r.radius)
        : r.x > e.width + r.radius && (r.x = -r.radius),
      r.y < -r.radius
        ? (r.y = e.height + r.radius)
        : r.y > e.height + r.radius && (r.y = -r.radius));
    let i = e.bullets.findIndex((e) => we(e, r));
    if (i !== -1) {
      ((e.asteroids[n] = xe(r, n, e.width, e.height)),
        e.bullets.splice(i, 1),
        (e.score += D(r.bonus)));
      continue;
    }
    if (Te(e, r)) {
      e.status = `lost`;
      return;
    }
  }
}
function Ce(e, t) {
  return (
    t.x >= -t.radius &&
    t.x <= e.width + t.radius &&
    t.y >= -t.radius &&
    t.y <= e.height + t.radius
  );
}
function we(e, t) {
  let n = e.x - t.x,
    r = e.y - t.y;
  return n * n + r * r <= (e.radius + t.radius) ** 2;
}
function Te(e, t) {
  let n = e.ship.x - t.x,
    r = e.ship.y - t.y;
  return n * n + r * r <= (e.ship.radius + t.radius) ** 2;
}
function F(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
var Ee, De, Oe, ke, Ae, je, Me, Ne, Pe, I, Fe, Ie, Le, L;
function Re() {
  return (Re = e(() => {
    (N(),
      (Ee = 18),
      (De = 10),
      (Oe = 7),
      (ke = 9),
      (Ae = 2),
      (je = 320),
      (Me = 9),
      (Ne = 6),
      (Pe = 19),
      (I = 180),
      (Fe = 0.08),
      (Ie = 1 / 120),
      (Le = Array.from(`CODEX`, (e, t) => ({
        bonus: !1,
        character: e,
        id: `fallback:${t}`,
      }))),
      (L = 0.28));
  }))();
}
function R(e) {
  return 1 - (1 - e) ** 3;
}
function z(e, t) {
  return `${t}px ${getComputedStyle(e).fontFamily}`;
}
function B(e, t, n, r, i) {
  ((e.fillStyle = getComputedStyle(t).color),
    (e.globalAlpha = 0.5 * r),
    (e.font = z(t, 11)),
    (e.textAlign = `left`),
    (e.textBaseline = `alphabetic`),
    e.fillText(
      `${String(n).padStart(5, `0`)}${i == null ? `` : `  ${i}`}`,
      8,
      176,
    ));
}
function V() {
  return (V = e(() => {}))();
}
function H(e) {
  let n = (0, ze.c)(17),
    { onFrame: r, onResize: a, playing: o, reducedMotion: s } = e,
    c = o === void 0 || o,
    l = (0, U.useRef)(null),
    u = (0, U.useEffectEvent)(r),
    d = (0, U.useEffectEvent)(a),
    f = t(),
    p = s ?? f,
    m = c && !p,
    h = !1;
  if (c) {
    let e;
    (n[0] === p
      ? (e = n[1])
      : ((e = p ? { opacity: 0 } : { height: 0, opacity: 0 }),
        (n[0] = p),
        (n[1] = e)),
      (h = e));
  }
  let g;
  n[2] !== m || n[3] !== u || n[4] !== d || n[5] !== c
    ? ((g = () => {
        let e = l.current,
          t = e?.getContext(`2d`);
        if (e == null || t == null) return;
        let n = 0,
          r = null,
          i = new ResizeObserver(() => {
            let n = e.clientWidth;
            if (n <= 0) return;
            let r = window.devicePixelRatio;
            ((e.width = Math.round(n * r)),
              (e.height = Math.round(192 * r)),
              t.setTransform(r, 0, 0, r, 0, 0),
              d(t, e, n, m));
          });
        i.observe(e);
        let a = (i) => {
          let o = r == null ? 0 : (i - r) / 1e3;
          ((r = i), u(t, e, o, i) && (n = window.requestAnimationFrame(a)));
        };
        return (
          c && (n = window.requestAnimationFrame(a)),
          () => {
            (i.disconnect(), window.cancelAnimationFrame(n));
          }
        );
      }),
      (n[2] = m),
      (n[3] = u),
      (n[4] = d),
      (n[5] = c),
      (n[6] = g))
    : (g = n[6]);
  let _;
  (n[7] !== m || n[8] !== c
    ? ((_ = [m, c]), (n[7] = m), (n[8] = c), (n[9] = _))
    : (_ = n[9]),
    (0, U.useEffect)(g, _));
  let v;
  n[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = { height: 192, opacity: 1 }), (n[10] = v))
    : (v = n[10]);
  let y = p ? 0.12 : Be,
    b;
  n[11] === y
    ? (b = n[12])
    : ((b = { duration: y, ease: Ve }), (n[11] = y), (n[12] = b));
  let x;
  n[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, W.jsx)(`canvas`, {
        ref: l,
        "aria-hidden": !0,
        className: `pointer-events-none block h-48 w-full text-secondary`,
      })),
      (n[13] = x))
    : (x = n[13]);
  let S;
  return (
    n[14] !== h || n[15] !== b
      ? ((S = (0, W.jsx)(i.div, {
          initial: h,
          animate: v,
          className: `w-full overflow-hidden`,
          "data-feature": `game-surface`,
          transition: b,
          children: x,
        })),
        (n[14] = h),
        (n[15] = b),
        (n[16] = S))
      : (S = n[16]),
    S
  );
}
var ze, U, W, Be, Ve;
function G() {
  return (G = e(() => {
    ((ze = m()),
      _(),
      (U = l()),
      y(),
      V(),
      (W = u()),
      (Be = 0.28),
      (Ve = [0.23, 1, 0.32, 1]));
  }))();
}
function He(e) {
  let t = (0, We.c)(14),
    { playing: n, reducedMotion: r, level: i, onExit: a } = e,
    o = n === void 0 || n,
    s = (0, K.useRef)(null),
    c,
    l;
  (t[0] === o
    ? ((c = t[1]), (l = t[2]))
    : ((c = () => {
        let e = s.current;
        !o && e != null && ge(e, { angle: 0, distance: 0 });
      }),
      (l = [o]),
      (t[0] = o),
      (t[1] = c),
      (t[2] = l)),
    (0, K.useEffect)(c, l));
  let u;
  (t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (e) => {
        let { event: t } = e,
          n = s.current;
        n != null && ge(n, t);
      }),
      (t[3] = u))
    : (u = t[3]),
    p(`codex-micro-joystick-event`, u));
  let d;
  (t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (e) => {
        let { event: t } = e,
          n = s.current;
        n != null && T(t) && he(n);
      }),
      (t[4] = d))
    : (d = t[4]),
    p(`codex-micro-hid-event`, d));
  let f;
  t[5] === i
    ? (f = t[6])
    : ((f = function (e, t, n, r) {
        (s.current == null
          ? (s.current = me({
              animateEntrance: r,
              height: 192,
              level: i,
              width: n,
            }))
          : (s.current.width !== n || s.current.height !== 192) &&
            ve(s.current, { height: 192, width: n }),
          Ue(e, s.current, t));
      }),
      (t[5] = i),
      (t[6] = f));
  let m = f,
    h;
  t[7] === a
    ? (h = t[8])
    : ((h = function (e, t, n) {
        let r = s.current;
        return (
          r == null || (_e(r, n), Ue(e, r, t), r.status !== `lost` || (a(), !1))
        );
      }),
      (t[7] = a),
      (t[8] = h));
  let g = h,
    _;
  return (
    t[9] !== g || t[10] !== m || t[11] !== o || t[12] !== r
      ? ((_ = (0, Ge.jsx)(H, {
          onFrame: g,
          onResize: m,
          playing: o,
          reducedMotion: r,
        })),
        (t[9] = g),
        (t[10] = m),
        (t[11] = o),
        (t[12] = r),
        (t[13] = _))
      : (_ = t[13]),
    _
  );
}
function Ue(e, t, n) {
  let r = getComputedStyle(n).color,
    i = R(ye(t));
  (e.clearRect(0, 0, t.width, t.height),
    (e.fillStyle = r),
    (e.font = z(n, t.level.fontSize)),
    (e.textAlign = `center`),
    (e.textBaseline = `middle`));
  for (let n of t.asteroids)
    ((e.globalAlpha = (n.bonus ? 0.85 : 0.55) * i),
      e.fillText(n.character, n.x, n.y));
  e.globalAlpha = 0.95 * i;
  for (let n of t.bullets)
    (e.beginPath(), e.arc(n.x, n.y, n.radius, 0, Math.PI * 2), e.fill());
  (B(e, n, t.score, i),
    (e.globalAlpha = 0.95 * i),
    e.save(),
    e.translate(t.ship.x, t.ship.y),
    e.rotate(t.ship.angle * Math.PI * 2),
    e.beginPath(),
    e.moveTo(9, 0),
    e.lineTo(-6, -5),
    e.lineTo(-3, 0),
    e.lineTo(-6, 5),
    e.closePath(),
    e.fill(),
    e.restore(),
    (e.globalAlpha = 1));
}
var We, K, Ge;
function Ke() {
  return (Ke = e(() => {
    ((We = m()), (K = l()), h(), Re(), G(), V(), E(), (Ge = u()));
  }))();
}
function qe({
  animateEntrance: e = !0,
  height: t,
  level: n,
  measureText: r,
  width: i,
}) {
  let a = $e(n, i, 0, e, r),
    o = ut(i, a.length);
  return {
    animatesEntrance: e,
    ball: {
      radius: vt,
      velocityX: 105,
      velocityY: -145,
      x: i / 2,
      y: t - X - Y - vt - 6,
    },
    combo: 0,
    completedAtSeconds: null,
    elapsedSeconds: 0,
    glyphs: a,
    height: t,
    lastHitAtSeconds: null,
    level: n,
    measureText: r,
    nextLevelUpdateAtSeconds: null,
    pendingLevel: null,
    paddle: { height: Y, width: o, x: i / 2, y: t - X - Y / 2 },
    score: 0,
    status: `playing`,
    width: i,
  };
}
function Je(e, t, n) {
  if (e.status === `lost`) return;
  let r = e.elapsedSeconds;
  if (
    ((e.elapsedSeconds += Math.max(0, t)),
    e.lastHitAtSeconds != null &&
      e.elapsedSeconds - e.lastHitAtSeconds > yt &&
      ((e.combo = 0), (e.lastHitAtSeconds = null)),
    e.pendingLevel != null &&
      e.nextLevelUpdateAtSeconds != null &&
      e.elapsedSeconds >= e.nextLevelUpdateAtSeconds &&
      (rt(e, e.pendingLevel),
      (e.pendingLevel = null),
      (e.nextLevelUpdateAtSeconds = null)),
    e.status === `cleared`)
  ) {
    for (let n of e.glyphs) n.falling && nt(n, Math.min(t, 0.05));
    return;
  }
  let i = e.animatesEntrance ? bt : 0,
    a = Math.min(Math.max(0, e.elapsedSeconds - Math.max(r, i)), 0.05);
  if (a === 0) return;
  let o = a;
  for (; o > 0 && e.status === `playing`; ) {
    let t = Math.min(_t, o);
    (tt(e, t, n), (o -= t));
  }
}
function Ye(e, { height: t, measureText: n, width: r }) {
  let i = r / e.width,
    a = t / e.height,
    o = new Map(e.glyphs.map((e) => [e.id, e])),
    s = $e(e.level, r, e.elapsedSeconds, e.animatesEntrance, n).map((e) => {
      let t = o.get(e.id);
      return t == null
        ? e
        : t.falling
          ? { ...t, x: t.x * i, y: t.y * a }
          : { ...e, appearsAtSeconds: t.appearsAtSeconds };
    }),
    c = new Set(s.map((e) => e.id));
  (s.push(
    ...e.glyphs
      .filter((e) => e.falling && !c.has(e.id))
      .map((e) => ({ ...e, x: e.x * i, y: e.y * a })),
  ),
    (e.ball.x = q(e.ball.x * i, e.ball.radius, r - e.ball.radius)),
    (e.ball.y = q(e.ball.y * a, e.ball.radius, t - e.ball.radius)),
    (e.glyphs = s),
    (e.height = t),
    (e.measureText = n),
    (e.paddle.width = ut(r, s.length)),
    (e.paddle.x = q(
      e.paddle.x * i,
      e.paddle.width / 2,
      r - e.paddle.width / 2,
    )),
    (e.paddle.y = t - X - e.paddle.height / 2),
    (e.width = r));
}
function Xe(e, t) {
  if (e.level.key === t.key) {
    ((e.pendingLevel = null), (e.nextLevelUpdateAtSeconds = null));
    return;
  }
  e.pendingLevel?.key !== t.key &&
    ((e.pendingLevel = t),
    (e.nextLevelUpdateAtSeconds ??= e.elapsedSeconds + ht));
}
function Ze(e) {
  return e.animatesEntrance ? q(e.elapsedSeconds / bt, 0, 1) : 1;
}
function Qe(e, t) {
  return e.animatesEntrance
    ? q((e.elapsedSeconds - t.appearsAtSeconds) / pt, 0, 1)
    : 1;
}
function $e(e, t, n, r, i) {
  let a = new Map(),
    o = (e, t) => {
      let n = a.get(e);
      if (n != null) return n;
      let r = i(e, t);
      return (a.set(e, r), r);
    };
  return it(e, t - 16, o)
    .slice(-4)
    .flatMap((i, a) => {
      let s = (t - ot(i, e.fontSize, o)) / 2;
      return i.flatMap((t) => {
        let i = Math.max(o(t.character, e.fontSize), 4),
          c = /\s/u.test(t.character)
            ? []
            : [
                {
                  appearsAtSeconds: r ? n + a * mt : n - pt,
                  bonus: t.bonus,
                  character: t.character,
                  falling: !1,
                  height: Math.max(dt, e.fontSize + 3),
                  id: t.id,
                  velocityX: 0,
                  velocityY: 0,
                  width: i,
                  x: s,
                  y: ft + a * (Math.max(dt, e.fontSize + 3) + J),
                },
              ];
        return ((s += i + J), c);
      });
    });
}
function et(e, t) {
  let n = q(e.ball.x, t.x - 1, t.x + t.width + 1),
    r = q(e.ball.y, t.y - 1, t.y + t.height + 1),
    i = e.ball.x - n,
    a = e.ball.y - r;
  return i * i + a * a <= e.ball.radius * e.ball.radius;
}
function tt(e, t, n) {
  let r = e.paddle.width / 2;
  e.paddle.x = q(e.paddle.x + q(n, -1, 1) * 440 * t, r, e.width - r);
  let i = e.ball;
  ((i.x += i.velocityX * t),
    (i.y += i.velocityY * t),
    i.x - i.radius <= 0 && i.velocityX < 0
      ? ((i.x = i.radius), (i.velocityX *= -1))
      : i.x + i.radius >= e.width &&
        i.velocityX > 0 &&
        ((i.x = e.width - i.radius), (i.velocityX *= -1)),
    i.y - i.radius <= 0 &&
      i.velocityY < 0 &&
      ((i.y = i.radius), (i.velocityY *= -1)));
  let a = e.paddle.y - e.paddle.height / 2;
  i.velocityY > 0 &&
    i.y + i.radius >= a &&
    i.y - i.radius <= e.paddle.y + e.paddle.height / 2 &&
    Math.abs(i.x - e.paddle.x) <= r + i.radius &&
    ((i.y = a - i.radius),
    (i.velocityY = -Math.abs(i.velocityY)),
    (i.velocityX += ((i.x - e.paddle.x) / r) * Math.abs(i.velocityY) * 0.45));
  for (let n of e.glyphs) {
    if (n.falling) {
      nt(n, t);
      continue;
    }
    if (!(Qe(e, n) < 1 || !et(e, n))) {
      ((n.falling = !0),
        (n.velocityX = i.velocityX * 0.18),
        (n.velocityY = -55),
        (e.combo =
          e.lastHitAtSeconds != null &&
          e.elapsedSeconds - e.lastHitAtSeconds <= yt
            ? Math.min(e.combo + 1, 5)
            : 1),
        (e.lastHitAtSeconds = e.elapsedSeconds),
        (e.score += D(n.bonus) * e.combo),
        (i.velocityY *= -1),
        lt(e),
        e.pendingLevel == null &&
          e.glyphs.every((e) => e.falling) &&
          ((e.status = `cleared`), (e.completedAtSeconds = e.elapsedSeconds)));
      break;
    }
  }
  i.y - i.radius > e.height &&
    ((e.status = `lost`), (e.completedAtSeconds = e.elapsedSeconds));
}
function nt(e, t) {
  ((e.velocityY += 420 * t),
    (e.x += e.velocityX * t),
    (e.y += e.velocityY * t));
}
function rt(e, t) {
  let n = new Map(e.glyphs.map((e) => [e.id, e]));
  ((e.level = t),
    (e.glyphs = $e(
      t,
      e.width,
      e.elapsedSeconds,
      e.animatesEntrance,
      e.measureText,
    ).map((e) => {
      let t = n.get(e.id);
      return t?.character === e.character ? t : e;
    })),
    e.status === `cleared` &&
      e.glyphs.some((e) => !e.falling) &&
      ((e.status = `playing`), (e.completedAtSeconds = null)));
}
function it(e, t, n) {
  let r = [];
  for (let i of e.blocks) {
    let a = [];
    for (let o of at(i.glyphs)) {
      let i = a.length === 0 ? ct(o) : o;
      for (
        a.length > 0 && ot([...a, ...i], e.fontSize, n) > t
          ? (r.push(a), (a = ct(i)))
          : a.push(...i);
        ot(a, e.fontSize, n) > t;

      ) {
        let i = st(a, t, e.fontSize, n);
        (r.push(a.slice(0, i)), (a = ct(a.slice(i))));
      }
    }
    a.length > 0 && r.push(a);
  }
  return r;
}
function at(e) {
  let t = [],
    n = [];
  for (let r of e)
    /\s/u.test(r.character) && n.some(M) ? (t.push(n), (n = [r])) : n.push(r);
  return (n.some(M) && t.push(n), t);
}
function ot(e, t, n) {
  return e.reduce((e, r) => e + Math.max(n(r.character, t), 4) + J, -1);
}
function st(e, t, n, r) {
  let i = 0;
  for (let [a, o] of e.entries())
    if (((i += Math.max(r(o.character, n), 4) + J), i > t))
      return Math.max(a, 1);
  return e.length;
}
function ct(e) {
  let t = e.findIndex(M);
  return t === -1 ? [] : e.slice(t);
}
function lt(e) {
  let t = Math.hypot(e.ball.velocityX, e.ball.velocityY);
  if (t === 0 || t >= gt) return;
  let n = Math.min(t * 1.015, gt) / t;
  ((e.ball.velocityX *= n), (e.ball.velocityY *= n));
}
function ut(e, t) {
  return q(e * (0.3 - Math.min(t / 120, 1) * 0.1), 52, 96);
}
function q(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
var dt, J, ft, pt, mt, ht, gt, _t, Y, X, vt, yt, bt;
function xt() {
  return (xt = e(() => {
    (N(),
      (dt = 16),
      (J = 1),
      (ft = 8),
      (pt = 0.19),
      (mt = 0.03),
      (ht = 0.2),
      (gt = 240),
      (_t = 1 / 120),
      (Y = 6),
      (X = 12),
      (vt = 5),
      (yt = 1.5),
      (bt = 0.28));
  }))();
}
function St(e) {
  let t = (0, Et.c)(14),
    { playing: n, reducedMotion: r, level: i, onExit: a } = e,
    o = n === void 0 || n,
    s = (0, Z.useRef)(null),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { expiresAt: 0, value: 0 }), (t[0] = c))
    : (c = t[0]);
  let l = (0, Z.useRef)(c),
    u;
  (t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (e) => {
        let { event: t } = e;
        l.current = {
          expiresAt: globalThis.performance.now() + At,
          value: Ct(t),
        };
      }),
      (t[1] = u))
    : (u = t[1]),
    p(`codex-micro-joystick-event`, u));
  let d, f;
  (t[2] === i
    ? ((d = t[3]), (f = t[4]))
    : ((d = () => {
        let e = s.current;
        e != null && Xe(e, i);
      }),
      (f = [i]),
      (t[2] = i),
      (t[3] = d),
      (t[4] = f)),
    (0, Z.useEffect)(d, f));
  let m;
  t[5] === i
    ? (m = t[6])
    : ((m = function (e, t, n, r) {
        let a = (n, r) => ((e.font = z(t, r)), e.measureText(n).width);
        (s.current == null
          ? (s.current = qe({
              animateEntrance: r,
              height: 192,
              level: i,
              measureText: a,
              width: n,
            }))
          : (s.current.width !== n || s.current.height !== 192) &&
            Ye(s.current, { height: 192, measureText: a, width: n }),
          wt(e, s.current, t));
      }),
      (t[5] = i),
      (t[6] = m));
  let h = m,
    g;
  t[7] === a
    ? (g = t[8])
    : ((g = function (e, t, n, r) {
        let i = s.current;
        return (
          i == null ||
          (Je(i, n, r < l.current.expiresAt ? l.current.value : 0),
          wt(e, i, t),
          i.status === `lost` ||
          (i.status === `cleared` &&
            i.completedAtSeconds != null &&
            i.elapsedSeconds - i.completedAtSeconds >= kt)
            ? (a(), !1)
            : !0)
        );
      }),
      (t[7] = a),
      (t[8] = g));
  let _ = g,
    v;
  return (
    t[9] !== _ || t[10] !== h || t[11] !== o || t[12] !== r
      ? ((v = (0, Dt.jsx)(H, {
          onFrame: _,
          onResize: h,
          playing: o,
          reducedMotion: r,
        })),
        (t[9] = _),
        (t[10] = h),
        (t[11] = o),
        (t[12] = r),
        (t[13] = v))
      : (v = t[13]),
    v
  );
}
function Ct(e) {
  return e.distance < 0.08
    ? 0
    : Math.cos(e.angle * Math.PI * 2) * Math.min(e.distance / 0.7, 1);
}
function wt(e, t, n) {
  let r = getComputedStyle(n).color,
    i = R(Tt((Ze(t) - 0.55) / 0.45, 0, 1));
  (e.clearRect(0, 0, t.width, t.height),
    (e.fillStyle = r),
    (e.font = z(n, t.level.fontSize)),
    (e.textBaseline = `top`));
  for (let n of t.glyphs) {
    let r = R(Qe(t, n));
    ((e.globalAlpha = (n.falling ? 0.7 : n.bonus ? 0.65 : 0.5) * r),
      e.fillText(n.character, n.x, n.y + (1 - r) * Ot));
  }
  (B(e, n, t.score, i, `×${Math.max(t.combo, 1)}`),
    (e.globalAlpha = 0.95 * i),
    e.beginPath(),
    e.roundRect(
      t.paddle.x - t.paddle.width / 2,
      t.paddle.y - t.paddle.height / 2,
      t.paddle.width,
      t.paddle.height,
      t.paddle.height / 2,
    ),
    e.fill(),
    (e.globalAlpha = i),
    (e.shadowBlur = 10),
    (e.shadowColor = r),
    e.beginPath(),
    e.arc(t.ball.x, t.ball.y, t.ball.radius, 0, Math.PI * 2),
    e.fill(),
    (e.shadowBlur = 0),
    (e.globalAlpha = 1));
}
function Tt(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
var Et, Z, Dt, Ot, kt, At;
function jt() {
  return (jt = e(() => {
    ((Et = m()),
      (Z = l()),
      h(),
      xt(),
      G(),
      V(),
      (Dt = u()),
      (Ot = 8),
      (kt = 0.8),
      (At = 600));
  }))();
}
function Mt(e) {
  let t = (192 - Q.inset * 2) / Q.rows;
  return Math.max(6, Math.floor((e - Q.inset * 2) / t));
}
function Nt({ columns: e, level: t, random: n = Math.random, rows: r }) {
  let i = { x: Math.floor(e / 2), y: Math.floor(r / 2) },
    a = {
      body: [i, { x: i.x - 1, y: i.y }, { x: i.x - 2, y: i.y }],
      columns: e,
      direction: `right`,
      food: { bonus: !1, character: `•`, x: 0, y: 0 },
      foodCollected: 0,
      foodGlyphs: Ht(t),
      inputState: `waiting-for-neutral`,
      nextDirection: `right`,
      random: n,
      rows: r,
      score: 0,
      status: `playing`,
      stepAccumulatorSeconds: 0,
    };
  return (Vt(a), a);
}
function Pt(e, t) {
  if (e.status !== `playing` || e.inputState !== `moving`) return;
  let n = Gt(e);
  ((e.stepAccumulatorSeconds = Math.min(
    e.stepAccumulatorSeconds + Math.max(0, t),
    n,
  )),
    e.stepAccumulatorSeconds >= n && ((e.stepAccumulatorSeconds = 0), Rt(e)));
}
function Ft(e, t) {
  if (e.status !== `playing`) return;
  if (e.inputState === `waiting-for-neutral`) {
    t.distance < qt && (e.inputState = `waiting-for-direction`);
    return;
  }
  let n = C(t, Kt);
  if (n != null) {
    if (n === e.nextDirection) {
      e.inputState = `moving`;
      return;
    }
    Ut(n, e.direction) || ((e.inputState = `moving`), (e.nextDirection = n));
  }
}
function It(e, t) {
  e.foodGlyphs = Ht(t);
}
function Lt(e, t) {
  if (t <= e.columns) return;
  let n = Math.floor(t / 2) - Math.floor(e.columns / 2);
  e.columns = t;
  for (let t of e.body) t.x += n;
  e.food.x += n;
}
function Rt(e) {
  e.direction = e.nextDirection;
  let t = zt(e);
  if (Bt(e, t)) {
    e.status = `lost`;
    return;
  }
  let n = Wt(t, e.food);
  if ((e.body.unshift(t), n)) {
    ((e.foodCollected += 1), (e.score += D(e.food.bonus)), Vt(e));
    return;
  }
  e.body.pop();
}
function zt(e) {
  let t = e.body[0];
  switch (e.direction) {
    case `up`:
      return { x: t.x, y: t.y - 1 };
    case `right`:
      return { x: t.x + 1, y: t.y };
    case `down`:
      return { x: t.x, y: t.y + 1 };
    case `left`:
      return { x: t.x - 1, y: t.y };
  }
}
function Bt(e, t) {
  return (
    t.x < 0 ||
    t.x >= e.columns ||
    t.y < 0 ||
    t.y >= e.rows ||
    (Wt(t, e.food) ? e.body : e.body.slice(0, -1)).some((e) => Wt(e, t))
  );
}
function Vt(e) {
  let t = [];
  for (let n = 0; n < e.rows; n += 1)
    for (let r = 0; r < e.columns; r += 1)
      e.body.some((e) => e.x === r && e.y === n) || t.push({ x: r, y: n });
  let n = t[Math.floor(e.random() * t.length)];
  n != null &&
    (e.food = {
      ...(e.foodGlyphs[e.foodCollected % e.foodGlyphs.length] ?? {
        bonus: !1,
        character: `•`,
      }),
      ...n,
    });
}
function Ht(e) {
  let t = e.blocks
    .flatMap((e) => e.glyphs)
    .filter(M)
    .map(({ bonus: e, character: t }) => ({ bonus: e, character: t }));
  return t.length > 0 ? t : [{ bonus: !1, character: `•` }];
}
function Ut(e, t) {
  switch (t) {
    case `up`:
      return e === `down`;
    case `right`:
      return e === `left`;
    case `down`:
      return e === `up`;
    case `left`:
      return e === `right`;
  }
}
function Wt(e, t) {
  return e.x === t.x && e.y === t.y;
}
function Gt(e) {
  return Math.max(Yt, Jt - e.foodCollected * Xt);
}
var Q, Kt, qt, Jt, Yt, Xt;
function Zt() {
  return (Zt = e(() => {
    (w(),
      V(),
      N(),
      (Q = { inset: 8, rows: 12 }),
      (Kt = 0.65),
      (qt = 0.35),
      (Jt = 0.16),
      (Yt = 0.08),
      (Xt = 0.006));
  }))();
}
function Qt(e) {
  let t = (0, en.c)(13),
    { playing: n, reducedMotion: r, level: i, onExit: a } = e,
    o = n === void 0 || n,
    s = (0, tn.useRef)(null),
    c;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (e) => {
        let { event: t } = e,
          n = s.current;
        n != null && Ft(n, t);
      }),
      (t[0] = c))
    : (c = t[0]),
    p(`codex-micro-joystick-event`, c));
  let l, u;
  (t[1] === i
    ? ((l = t[2]), (u = t[3]))
    : ((l = () => {
        let e = s.current;
        e != null && It(e, i);
      }),
      (u = [i]),
      (t[1] = i),
      (t[2] = l),
      (t[3] = u)),
    (0, tn.useEffect)(l, u));
  let d;
  t[4] === i
    ? (d = t[5])
    : ((d = function (e, t, n) {
        let r = Mt(n),
          a = (s.current ??= Nt({ columns: r, level: i, rows: Q.rows }));
        (Lt(a, r), $t(e, a, t, n));
      }),
      (t[4] = i),
      (t[5] = d));
  let f = d,
    m;
  t[6] === a
    ? (m = t[7])
    : ((m = function (e, t, n) {
        let r = s.current;
        return (
          r == null ||
          (Pt(r, n),
          $t(e, r, t, t.clientWidth),
          r.status === `playing` || (a(), !1))
        );
      }),
      (t[6] = a),
      (t[7] = m));
  let h = m,
    g;
  return (
    t[8] !== h || t[9] !== f || t[10] !== o || t[11] !== r
      ? ((g = (0, nn.jsx)(H, {
          onFrame: h,
          onResize: f,
          playing: o,
          reducedMotion: r,
        })),
        (t[8] = h),
        (t[9] = f),
        (t[10] = o),
        (t[11] = r),
        (t[12] = g))
      : (g = t[12]),
    g
  );
}
function $t(e, t, n, r) {
  let i = Math.min((r - Q.inset * 2) / t.columns, (192 - Q.inset * 2) / t.rows),
    a = (r - i * t.columns) / 2,
    o = (192 - i * t.rows) / 2,
    s = getComputedStyle(n).color;
  (e.clearRect(0, 0, r, 192),
    (e.fillStyle = s),
    (e.font = z(n, Math.min(16, i * 0.9))),
    (e.textAlign = `center`),
    (e.textBaseline = `middle`),
    (e.globalAlpha = t.food.bonus ? 0.95 : 0.7),
    e.fillText(
      t.food.character,
      a + (t.food.x + 0.5) * i,
      o + (t.food.y + 0.5) * i,
    ),
    (e.shadowColor = s));
  for (let [n, r] of t.body.entries()) {
    let t = n === 0 ? 1 : 2;
    ((e.globalAlpha = Math.max(0.34, 0.92 - n * 0.06)),
      (e.shadowBlur = n === 0 ? 10 : 0),
      e.beginPath(),
      e.roundRect(
        a + r.x * i + t,
        o + r.y * i + t,
        i - t * 2,
        i - t * 2,
        Math.max(2, (i - t * 2) / 3),
      ),
      e.fill());
  }
  ((e.shadowBlur = 0),
    B(e, n, t.score, 1),
    (e.globalAlpha = 1),
    (e.textAlign = `start`));
}
var en, tn, nn;
function rn() {
  return (rn = e(() => {
    ((en = m()), (tn = l()), h(), G(), V(), Zt(), (nn = u()));
  }))();
}
function an(e) {
  let t = (0, on.c)(24),
    {
      composerInput: r,
      conversationId: i,
      isSideChat: a,
      playing: o,
      showPendingRequest: s,
    } = e,
    l = o === void 0 || o,
    u = f(n),
    d = f(S),
    p;
  t[0] === d.value
    ? (p = t[1])
    : ((p = te(d.value)), (t[0] = d.value), (t[1] = p));
  let m = p,
    h = v(re),
    { status: _ } = v(ee),
    y = h?.composerId === m,
    b = c(g, y ? i : null),
    x = !a && !s && (_ === `connected` || (y && _ !== `not-detected`)),
    C = l && _ === `connected`,
    w;
  t[2] === u
    ? (w = t[3])
    : ((w = function () {
        ie(u);
      }),
      (t[2] = u),
      (t[3] = w));
  let T = w,
    E,
    D;
  if (
    (t[4] !== x || t[5] !== m || t[6] !== r || t[7] !== u
      ? ((E = () => {
          if (x)
            return ne(m, r, () => {
              u.get(re)?.composerId === m && ie(u);
            });
        }),
        (D = [x, m, r, u]),
        (t[4] = x),
        (t[5] = m),
        (t[6] = r),
        (t[7] = u),
        (t[8] = E),
        (t[9] = D))
      : ((E = t[8]), (D = t[9])),
    (0, sn.useEffect)(E, D),
    !x || !y)
  )
    return null;
  let O;
  t[10] === b
    ? (O = t[11])
    : ((O = ae(
        b,
        document
          .querySelector(`[data-feature='game-source']`)
          ?.textContent?.trim() ?? ``,
      )),
      (t[10] = b),
      (t[11] = O));
  let k = O;
  switch (h.game) {
    case `asteroids`: {
      let e;
      return (
        t[12] !== T || t[13] !== C || t[14] !== k
          ? ((e = (0, $.jsx)(He, { level: k, onExit: T, playing: C })),
            (t[12] = T),
            (t[13] = C),
            (t[14] = k),
            (t[15] = e))
          : (e = t[15]),
        e
      );
    }
    case `brick-breaker`: {
      let e;
      return (
        t[16] !== T || t[17] !== C || t[18] !== k
          ? ((e = (0, $.jsx)(St, { level: k, onExit: T, playing: C })),
            (t[16] = T),
            (t[17] = C),
            (t[18] = k),
            (t[19] = e))
          : (e = t[19]),
        e
      );
    }
    case `snake`: {
      let e;
      return (
        t[20] !== T || t[21] !== C || t[22] !== k
          ? ((e = (0, $.jsx)(Qt, { level: k, onExit: T, playing: C })),
            (t[20] = T),
            (t[21] = C),
            (t[22] = k),
            (t[23] = e))
          : (e = t[23]),
        e
      );
    }
  }
}
var on, sn, $;
function cn() {
  return (cn = e(() => {
    ((on = m()),
      d(),
      (sn = l()),
      s(),
      x(),
      r(),
      b(),
      Ke(),
      jt(),
      N(),
      E(),
      rn(),
      ($ = u()));
  }))();
}
cn();
export { an as CodexMicroMiniGameComposer };
//# sourceMappingURL=codex-micro-mini-game-composer-4da43d0685e4.js.map
