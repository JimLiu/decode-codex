import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as n,
  COt as r,
  D$ as i,
  Den as a,
  EOt as o,
  ET as s,
  FE as c,
  GJt as l,
  GS as u,
  Gjt as d,
  Gx as f,
  Hcn as p,
  IE as m,
  KJt as h,
  KS as g,
  L7t as _,
  LE as v,
  ME as y,
  Nin as b,
  Oin as x,
  Ott as S,
  P$ as C,
  PE as w,
  QT as T,
  Qmt as E,
  RE as D,
  Rin as ee,
  TT as O,
  UPt as k,
  US as A,
  Ucn as j,
  Uin as te,
  Ux as ne,
  W7t as re,
  WS as ie,
  Wjt as M,
  XT as ae,
  YPt as N,
  YS as P,
  ZS as oe,
  Zmt as se,
  _7t as F,
  cfn as I,
  eC as L,
  eln as R,
  f7t as z,
  hyt as B,
  jen as V,
  k7t as H,
  kAt as U,
  ktt as ce,
  l$t as W,
  m7t as le,
  nS as ue,
  oS as G,
  olt as K,
  rS as de,
  sfn as q,
  slt as fe,
  tC as J,
  tS as pe,
  vyt as Y,
  y7t as me,
} from "./app-shared-122c56612a72.js";
import {
  BJt as he,
  Br as ge,
  LJt as _e,
  Qu as ve,
  RYt as ye,
  Zu as be,
  a2t as xe,
  eyn as Se,
  iIn as Ce,
  o2t as we,
  oIn as Te,
  tyn as Ee,
  zYt as De,
  zr as Oe,
} from "./app-initial-69cd8dbddec5.js";
import { Cp as ke, Sp as Ae } from "./app-primary-1a9a7a89414a.js";
import {
  a as je,
  i as Me,
  n as Ne,
  o as Pe,
  r as Fe,
} from "./pull-request-readonly-comment-171adbb4c41f.js";
import {
  i as Ie,
  r as Le,
  s as Re,
  t as ze,
} from "./pull-request-actions-f432cd136d63.js";
import {
  n as Be,
  r as Ve,
} from "./pull-request-code-review-navigation-ff70a8a1db12.js";
import {
  c as He,
  i as Ue,
  l as We,
  s as Ge,
} from "./pull-request-detail-model-96f9ca58cc1d.js";
import { n as Ke, t as qe } from "./arrow-curved-right-64c583e22ef6.js";
function Je(e, t, n) {
  e.set($e, B(t), n);
}
function Ye(e, t, n) {
  e.set(et, B(t), n);
}
function Xe(e, t, n) {
  e.set(tt, B(t), n);
}
function Ze(e, t, n) {
  e.set(nt, B(t), n);
}
function Qe(e, t) {
  e.set(rt, t);
}
var $e, et, tt, nt, rt;
function it() {
  return (it = e(() => {
    (z(),
      h(),
      C(),
      Y(),
      ($e = _(l, (e) => `all`)),
      (et = _(l, (e) => `open`)),
      (tt = _(l, (e) => null)),
      (nt = _(l, (e) => ``)),
      (rt = re(i, () => `summary`)));
  }))();
}
function at(e) {
  if (ct(e))
    return mt(e.href)
      ? (ft(
          e,
          ot({
            alt: e.text,
            block: !1,
            mediaKind: `image`,
            raw: e.raw,
            title: e.title,
            url: e.href,
          }),
        ),
        !0)
      : !1;
  if (ut(e)) {
    let t = e.tokens[0];
    if (e.tokens.length === 1 && lt(t) && ht(t.href))
      return (
        ft(
          e,
          ot({
            alt: t.text === t.href ? `` : t.text,
            block: !0,
            mediaKind: `video`,
            raw: e.raw,
            title: t.title ?? null,
            url: t.href,
          }),
        ),
        !0
      );
  }
  if (st(e)) {
    let t = dt(e);
    return t != null && (ft(e, ot({ ...t, block: e.block })), !0);
  }
  if (e.type === `table`) {
    let t = !1;
    return (
      vt.walkTokens([e], (n) => {
        n !== e && (t = at(n) || t);
      }),
      t
    );
  }
  return !(`tokens` in e) || !Array.isArray(e.tokens)
    ? !1
    : e.tokens.reduce((e, t) => at(t) || e, !1);
}
function ot({ alt: e, block: t, mediaKind: n, raw: r, title: i, url: a }) {
  let o = { alt: e, kind: n, src: a };
  return (
    i != null && (o.title = i),
    { type: `codexDirective`, raw: r, name: _t, attributes: o, block: t }
  );
}
function st(e) {
  return (
    e.type === `html` &&
    `block` in e &&
    typeof e.block == `boolean` &&
    `text` in e &&
    typeof e.text == `string`
  );
}
function ct(e) {
  return (
    e.type === `image` &&
    `href` in e &&
    typeof e.href == `string` &&
    `text` in e &&
    typeof e.text == `string` &&
    `title` in e &&
    (e.title == null || typeof e.title == `string`)
  );
}
function lt(e) {
  return (
    e?.type === `link` &&
    `href` in e &&
    typeof e.href == `string` &&
    `text` in e &&
    typeof e.text == `string` &&
    `tokens` in e &&
    Array.isArray(e.tokens)
  );
}
function ut(e) {
  return (
    e.type === `paragraph` &&
    `text` in e &&
    typeof e.text == `string` &&
    `tokens` in e &&
    Array.isArray(e.tokens)
  );
}
function dt(e) {
  let t = e.raw.match(
    /^[ \t]*<(?:img|video)\b(?:[^>"']|"[^"]*"|'[^']*')*>/i,
  )?.[0];
  if (t == null) return null;
  let n = (0, gt.parse)(t).querySelector(`img, video`);
  if (n == null) return null;
  let r = n.tagName === `VIDEO` ? `video` : `image`;
  if (r === `image` && !e.block) return null;
  let i = n.getAttribute(`src`);
  return i == null || !mt(i)
    ? null
    : {
        alt: n.getAttribute(`alt`) ?? ``,
        mediaKind: r,
        raw: t,
        title: n.getAttribute(`title`) ?? null,
        url: i,
      };
}
function ft(e, t) {
  for (let t of Reflect.ownKeys(e)) Reflect.deleteProperty(e, t);
  Object.assign(e, t);
}
function pt(e) {
  let t = e.toLowerCase();
  return (
    t.includes(`github.com/user-attachments/assets/`) ||
    t.includes(`user-images.githubusercontent.com/`) ||
    t.includes(`private-user-images.githubusercontent.com/`)
  );
}
function mt(e) {
  try {
    let t = new URL(e);
    return (
      t.protocol === `https:` &&
      ((t.hostname === `github.com` &&
        t.pathname.startsWith(`/user-attachments/assets/`)) ||
        t.hostname === `user-images.githubusercontent.com` ||
        t.hostname === `private-user-images.githubusercontent.com`)
    );
  } catch {
    return !1;
  }
}
function ht(e) {
  if (!mt(e)) return !1;
  let t = new URL(e);
  return (
    (t.hostname === `github.com` &&
      t.pathname.startsWith(`/user-attachments/assets/`)) ||
    /\.(?:mov|mp4|webm)$/i.test(t.pathname)
  );
}
var gt, _t, vt, yt;
function bt() {
  return (bt = e(() => {
    (V(),
      (gt = te()),
      E(),
      (_t = `pull-request-media`),
      (vt = new a(se)),
      (yt = {
        extensions: [
          {
            name: `pullRequestMedia`,
            level: `block`,
            tokenizer(e) {
              if (!pt(e)) return;
              let t = vt.lexer(e)[0];
              return t != null && at(t) ? t : void 0;
            },
          },
        ],
      }));
  }))();
}
function xt(e) {
  let t = (0, Dt.c)(27),
    n,
    r,
    i,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
    : (({ request: o, children: n, directives: r, extensions: i, ...a } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o));
  let s;
  t[6] === i
    ? (s = t[7])
    : ((s = i == null ? At : [yt, ...i]), (t[6] = i), (t[7] = s));
  let c = s;
  if (o == null) {
    let e;
    t[8] === n ? (e = t[9]) : ((e = ke(n)), (t[8] = n), (t[9] = e));
    let o;
    return (
      t[10] !== r || t[11] !== i || t[12] !== a || t[13] !== e
        ? ((o = (0, X.jsx)(St, {
            ...a,
            directives: r,
            extensions: i,
            children: e,
          })),
          (t[10] = r),
          (t[11] = i),
          (t[12] = a),
          (t[13] = e),
          (t[14] = o))
        : (o = t[14]),
      o
    );
  }
  let l;
  t[15] === r
    ? (l = t[16])
    : ((l = { ...r, [_t]: Tt }), (t[15] = r), (t[16] = l));
  let u;
  t[17] === n ? (u = t[18]) : ((u = ke(n)), (t[17] = n), (t[18] = u));
  let d;
  t[19] !== c || t[20] !== a || t[21] !== l || t[22] !== u
    ? ((d = (0, X.jsx)(St, {
        ...a,
        directives: l,
        extensions: c,
        children: u,
      })),
      (t[19] = c),
      (t[20] = a),
      (t[21] = l),
      (t[22] = u),
      (t[23] = d))
    : (d = t[23]);
  let f;
  return (
    t[24] !== o || t[25] !== d
      ? ((f = (0, X.jsx)(kt, { value: o, children: d })),
        (t[24] = o),
        (t[25] = d),
        (t[26] = f))
      : (f = t[26]),
    f
  );
}
function St(e) {
  let t = (0, Dt.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsx)(X.Fragment, {
              children: (0, X.jsx)(Oe, { ...e, allowPlayableMedia: !1 }),
            }),
            null,
          ],
        })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Ct(e) {
  let t = (0, Dt.c)(19),
    { request: n, alt: r, className: i, mediaKind: a, title: o, url: s } = e,
    l;
  t[0] !== n || t[1] !== s
    ? ((l = { ...n, url: s }), (t[0] = n), (t[1] = s), (t[2] = l))
    : (l = t[2]);
  let { data: u, isLoading: d } = F(he, l);
  ee();
  let [f, m] = (0, Ot.useState)(null);
  if (d) {
    let e;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(c, { className: `icon-sm` })), (t[3] = e))
      : (e = t[3]);
    let n;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, X.jsxs)(`div`, {
            className: `inline-flex min-h-24 min-w-40 items-center justify-center gap-2 rounded-md bg-primary-ghost-hover px-4 py-3 text-sm text-codex-description`,
            role: `status`,
            children: [
              e,
              (0, X.jsx)(`span`, {
                className: `sr-only`,
                children: (0, X.jsx)(b, {
                  id: `codex.pullRequests.media.loading`,
                  defaultMessage: `Loading GitHub media…`,
                  description: `Loading label for a pull request media attachment`,
                }),
              }),
            ],
          })),
          (t[4] = n))
        : (n = t[4]),
      n
    );
  }
  if (f === s || u?.status !== `success` || !Et(u.mimeType, a)) {
    let e;
    return (
      t[5] === s
        ? (e = t[6])
        : ((e = (0, X.jsx)(wt, { url: s })), (t[5] = s), (t[6] = e)),
      e
    );
  }
  let { contentsBase64: h, mimeType: g } = u;
  if (a === `video` && !g.startsWith(`image/`)) {
    let e;
    return (
      t[7] === s
        ? (e = t[8])
        : ((e = (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(X.Fragment, {
                children: (0, X.jsx)(wt, { url: s, openExternally: !0 }),
              }),
              null,
            ],
          })),
          (t[7] = s),
          (t[8] = e)),
      e
    );
  }
  let _;
  t[9] === i
    ? (_ = t[10])
    : ((_ = p(
        `block h-auto max-h-[min(70vh,40rem)] max-w-full rounded-md object-contain shadow-md`,
        i,
      )),
      (t[9] = i),
      (t[10] = _));
  let v = `data:${g};base64,${h}`,
    y;
  t[11] === s ? (y = t[12]) : ((y = () => m(s)), (t[11] = s), (t[12] = y));
  let x;
  return (
    t[13] !== r || t[14] !== _ || t[15] !== v || t[16] !== y || t[17] !== o
      ? ((x = (0, X.jsx)(`img`, {
          alt: r,
          className: _,
          loading: `lazy`,
          src: v,
          title: o,
          onError: y,
        })),
        (t[13] = r),
        (t[14] = _),
        (t[15] = v),
        (t[16] = y),
        (t[17] = o),
        (t[18] = x))
      : (x = t[18]),
    x
  );
}
function wt(e) {
  let t = (0, Dt.c)(7),
    { url: n, openExternally: r } = e,
    i = r !== void 0 && r,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, X.jsx)(`span`, {
        role: `status`,
        children: (0, X.jsx)(b, {
          id: `codex.pullRequests.media.unavailable`,
          defaultMessage: `Preview unavailable`,
          description: `Message shown when a pull request media attachment cannot be previewed`,
        }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] !== i || t[2] !== n
    ? ((o = (e) => {
        Ee({
          event: e,
          href: n,
          initiator: `open_in_browser_bridge`,
          openTarget: i ? `external-browser` : void 0,
        });
      }),
      (t[1] = i),
      (t[2] = n),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, X.jsx)(b, {
        id: `codex.pullRequests.media.openInGitHub`,
        defaultMessage: `Open in GitHub`,
        description: `Button label for opening a pull request attachment on GitHub`,
      })),
      (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] === o
      ? (c = t[6])
      : ((c = (0, X.jsxs)(`div`, {
          className: `my-3 flex min-h-24 min-w-40 flex-col items-center justify-center gap-2 rounded-lg bg-primary-ghost-hover px-4 py-3 text-sm text-codex-description`,
          children: [
            a,
            (0, X.jsx)(y, { color: `outline`, onClick: o, children: s }),
          ],
        })),
        (t[5] = o),
        (t[6] = c)),
    c
  );
}
function Tt(e) {
  let t = (0, Dt.c)(6),
    { attributes: n } = e,
    r = (0, Ot.useContext)(kt),
    i = n.kind,
    a = n.src;
  if (r == null || (i !== `image` && i !== `video`) || typeof a != `string`)
    return null;
  let o = typeof n.alt == `string` ? n.alt : ``,
    s = typeof n.title == `string` ? n.title : void 0,
    c;
  return (
    t[0] !== i || t[1] !== r || t[2] !== o || t[3] !== s || t[4] !== a
      ? ((c = (0, X.jsx)(Ct, {
          request: r,
          alt: o,
          className: `my-3`,
          mediaKind: i,
          title: s,
          url: a,
        })),
        (t[0] = i),
        (t[1] = r),
        (t[2] = o),
        (t[3] = s),
        (t[4] = a),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function Et(e, t) {
  return (
    e.startsWith(`image/`) ||
    e === `application/octet-stream` ||
    e.startsWith(`${t}/`)
  );
}
var Dt, Ot, X, kt, At;
function jt() {
  return (jt = e(() => {
    ((Dt = q()),
      j(),
      z(),
      (Ot = I()),
      x(),
      w(),
      Se(),
      m(),
      Ae(),
      ge(),
      _e(),
      bt(),
      (X = R()),
      (kt = (0, Ot.createContext)(null)),
      (At = [yt]));
  }))();
}
function Mt(e) {
  let t = (0, Pt.c)(21),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ ref: i, value: a, onKeyDown: n, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o = (0, Ft.useRef)(null),
    c;
  t[5] === a.length
    ? (c = t[6])
    : ((c = (e, t) => Nt(t, a.length > 0)), (t[5] = a.length), (t[6] = c));
  let l = f(c),
    u;
  t[7] === a.length
    ? (u = t[8])
    : ((u = () => {
        o.current != null && Nt(o.current, a.length > 0);
      }),
      (t[7] = a.length),
      (t[8] = u));
  let d;
  (t[9] === a ? (d = t[10]) : ((d = [a]), (t[9] = a), (t[10] = d)),
    (0, Ft.useLayoutEffect)(u, d));
  let p;
  t[11] !== l || t[12] !== i
    ? ((p = s(i, o, l)), (t[11] = l), (t[12] = i), (t[13] = p))
    : (p = t[13]);
  let m;
  t[14] === n
    ? (m = t[15])
    : ((m = (e) => {
        (n?.(e),
          !e.defaultPrevented &&
            !e.nativeEvent.isComposing &&
            (e.metaKey || e.ctrlKey) &&
            e.key === `Enter` &&
            (e.preventDefault(), e.currentTarget.form?.requestSubmit()));
      }),
      (t[14] = n),
      (t[15] = m));
  let h;
  return (
    t[16] !== r || t[17] !== p || t[18] !== m || t[19] !== a
      ? ((h = (0, It.jsx)(`textarea`, {
          ...r,
          ref: p,
          className: `block min-h-7 w-full min-w-0 flex-1 resize-none overflow-y-auto bg-transparent px-0 pt-2.5 pb-0 text-base leading-7 text-default outline-none placeholder:text-tertiary`,
          rows: 1,
          value: a,
          onKeyDown: m,
        })),
        (t[16] = r),
        (t[17] = p),
        (t[18] = m),
        (t[19] = a),
        (t[20] = h))
      : (h = t[20]),
    h
  );
}
function Nt(e, t) {
  if (!t) {
    e.style.removeProperty(`height`);
    return;
  }
  ((e.style.height = `auto`),
    (e.style.height = `${Math.min(e.scrollHeight, Lt)}px`));
}
var Pt, Ft, It, Lt;
function Rt() {
  return (Rt = e(() => {
    ((Pt = q()), (Ft = I()), ne(), O(), (It = R()), (Lt = 192));
  }))();
}
var zt;
function Bt() {
  return (Bt = e(() => {
    (z(),
      ye(),
      h(),
      d(),
      o(),
      (zt = H(l, ({ request: e, source: t }) => ({
        enabled: e.scope === `mentions` || e.query.length > 0,
        queryFn: async ({ signal: n }) => {
          let r = await De(`gh-user-search`, e, { signal: n, source: t });
          if (r.status === `error`) throw Error(r.error);
          return r.users;
        },
        queryKey: r(`gh-user-search`, e),
        retry: !1,
        staleTime: M.ONE_MINUTE,
      }))));
  }))();
}
function Vt(e) {
  let t = (0, Kt.c)(119),
    {
      ariaLabel: n,
      autoFocus: r,
      body: i,
      disabled: a,
      placeholder: o,
      request: s,
      source: c,
      onBodyChange: l,
    } = e,
    u = ee(),
    d = (0, Jt.useId)(),
    f = (0, Jt.useRef)(null),
    p = (0, Jt.useRef)(null),
    [m, h] = (0, Jt.useState)(-1),
    [g, _] = (0, Jt.useState)(null),
    v = g?.query ?? ``,
    y = we(v, Xt),
    x = g != null && !a,
    S;
  t[0] === s
    ? (S = t[1])
    : ((S = { ...s, query: ``, scope: `mentions` }), (t[0] = s), (t[1] = S));
  let C;
  t[2] !== c || t[3] !== S
    ? ((C = { request: S, source: c }), (t[2] = c), (t[3] = S), (t[4] = C))
    : (C = t[4]);
  let w;
  t[5] === x ? (w = t[6]) : ((w = { enabled: x }), (t[5] = x), (t[6] = w));
  let { data: T, isError: E, isLoading: D } = F(zt, C, w),
    O = x && v.length >= 2 && y === v,
    k;
  t[7] !== y || t[8] !== s
    ? ((k = { ...s, query: y, scope: `mentions` }),
      (t[7] = y),
      (t[8] = s),
      (t[9] = k))
    : (k = t[9]);
  let A;
  t[10] !== c || t[11] !== k
    ? ((A = { request: k, source: c }), (t[10] = c), (t[11] = k), (t[12] = A))
    : (A = t[12]);
  let j;
  t[13] === O ? (j = t[14]) : ((j = { enabled: O }), (t[13] = O), (t[14] = j));
  let { data: te, isError: ne, isLoading: re } = F(zt, A, j),
    ie,
    M,
    ae,
    N,
    P,
    oe,
    se,
    I,
    L,
    R,
    z,
    B,
    V,
    H,
    U,
    ce,
    W,
    le,
    G,
    K,
    q,
    fe;
  if (
    t[15] !== g ||
    t[16] !== n ||
    t[17] !== r ||
    t[18] !== i ||
    t[19] !== O ||
    t[20] !== ne ||
    t[21] !== re ||
    t[22] !== te ||
    t[23] !== a ||
    t[24] !== m ||
    t[25] !== u ||
    t[26] !== d ||
    t[27] !== v ||
    t[28] !== x ||
    t[29] !== l ||
    t[30] !== E ||
    t[31] !== D ||
    t[32] !== T ||
    t[33] !== o
  ) {
    let e = T?.filter((e) => {
      let { login: t } = e;
      return t.toLowerCase().includes(v.toLowerCase());
    });
    P =
      T == null && (!O || te == null)
        ? void 0
        : (0, qt.default)([...(e ?? []), ...(O ? (te ?? []) : [])], Wt);
    let s = (P?.length ?? 0) > 0,
      c = D || (v.length >= 2 && (!O || re)),
      h = E || (O && ne),
      y = x && (v.length !== 1 || s),
      S;
    t[56] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((S = (e) => {
          let t = Gt(e),
            n = p.current;
          if (
            t != null &&
            n != null &&
            t.from === n.from &&
            t.query.startsWith(n.query)
          ) {
            _(null);
            return;
          }
          ((p.current = null), _(t));
        }),
        (t[56] = S))
      : (S = t[56]);
    let C = S,
      w;
    t[57] === g
      ? (w = t[58])
      : ((w = () => {
          ((p.current = g), _(null));
        }),
        (t[57] = g),
        (t[58] = w));
    let ee = w,
      k;
    (t[59] !== g || t[60] !== i || t[61] !== l
      ? ((k = (e) => {
          if (g == null) return;
          let t = i.slice(g.to),
            n = t === `` ? ` ` : ``,
            r = `@${e.login}${n}`,
            a = `${i.slice(0, g.from)}${r}${t}`,
            o = g.from + r.length;
          (l(a),
            (p.current = {
              from: g.from,
              query: e.login,
              to: g.from + e.login.length + 1,
            }),
            _(null),
            requestAnimationFrame(() => {
              (f.current?.focus(), f.current?.setSelectionRange(o, o));
            }));
        }),
        (t[59] = g),
        (t[60] = i),
        (t[61] = l),
        (t[62] = k))
      : (k = t[62]),
      (N = k));
    let A = null;
    if (!s) {
      if (c) {
        let e;
        (t[63] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Yt.jsx)(b, {
              id: `pullRequestsPage.detail.commentInput.mentions.loading`,
              defaultMessage: `Searching GitHub users…`,
              description: `Loading message shown while searching for GitHub users to mention`,
            })),
            (t[63] = e))
          : (e = t[63]),
          (A = e));
      } else if (h) {
        let e;
        (t[64] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Yt.jsx)(b, {
              id: `pullRequestsPage.detail.commentInput.mentions.error`,
              defaultMessage: `Couldn’t search GitHub users`,
              description: `Error shown when GitHub user mention suggestions fail to load`,
            })),
            (t[64] = e))
          : (e = t[64]),
          (A = e));
      } else if (P != null) {
        let e;
        (t[65] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Yt.jsx)(b, {
              id: `pullRequestsPage.detail.commentInput.mentions.empty`,
              defaultMessage: `No GitHub users found`,
              description: `Empty state shown when no GitHub users match a mention query`,
            })),
            (t[65] = e))
          : (e = t[65]),
          (A = e));
      }
    }
    ((ae = pe), (le = y));
    let j = y && s && m >= 0 ? `${d}-option-${m}` : void 0,
      F = y && s ? d : void 0,
      J;
    t[66] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((J = () => _(null)), (t[66] = J))
      : (J = t[66]);
    let Y;
    t[67] === l
      ? (Y = t[68])
      : ((Y = (e) => {
          (l(e.currentTarget.value), C(e.currentTarget));
        }),
        (t[67] = l),
        (t[68] = Y));
    let me;
    t[69] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((me = (e) => {
          C(e.currentTarget);
        }),
        (t[69] = me))
      : (me = t[69]);
    let he;
    t[70] !== ee || t[71] !== s || t[72] !== y
      ? ((he = (e) => {
          if (!e.nativeEvent.isComposing) {
            if ((e.metaKey || e.ctrlKey) && e.key === `Enter`) {
              (e.preventDefault(), ee(), e.currentTarget.form?.requestSubmit());
              return;
            }
            if (y && !s && (e.key === `ArrowDown` || e.key === `ArrowUp`)) {
              e.preventDefault();
              return;
            }
            e.key === `Escape` &&
              y &&
              (e.preventDefault(), e.stopPropagation(), ee());
          }
        }),
        (t[70] = ee),
        (t[71] = s),
        (t[72] = y),
        (t[73] = he))
      : (he = t[73]);
    let ge;
    (t[74] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ge = (e) => {
          C(e.currentTarget);
        }),
        (t[74] = ge))
      : (ge = t[74]),
      t[75] !== n ||
      t[76] !== r ||
      t[77] !== i ||
      t[78] !== a ||
      t[79] !== o ||
      t[80] !== j ||
      t[81] !== F ||
      t[82] !== Y ||
      t[83] !== he
        ? ((G = (0, Yt.jsx)(ue, {
            asChild: !0,
            children: (0, Yt.jsx)(Mt, {
              ref: f,
              "aria-activedescendant": j,
              "aria-autocomplete": `list`,
              "aria-controls": F,
              "aria-haspopup": `listbox`,
              "aria-label": n,
              autoFocus: r,
              disabled: a,
              placeholder: o,
              value: i,
              onBlur: J,
              onChange: Y,
              onFocus: me,
              onKeyDown: he,
              onSelect: ge,
            }),
          })),
          (t[75] = n),
          (t[76] = r),
          (t[77] = i),
          (t[78] = a),
          (t[79] = o),
          (t[80] = j),
          (t[81] = F),
          (t[82] = Y),
          (t[83] = he),
          (t[84] = G))
        : (G = t[84]),
      (M = de),
      (z = `start`),
      (B = `z-50 w-[var(--radix-popover-trigger-width)]`),
      (V = `top`),
      (H = 8),
      (U = !0),
      (ce = Ut),
      (W = Ht),
      (ie = be),
      (se = y),
      (I = d),
      (L = v),
      (R = !0),
      t[85] === A
        ? (K = t[86])
        : ((K =
            A == null
              ? null
              : (0, Yt.jsx)(`span`, { role: `status`, children: A })),
          (t[85] = A),
          (t[86] = K)),
      (q = `github-users`),
      (fe = c && !s),
      (oe =
        P?.slice(0, 10).map((e) => ({
          ariaLabel: u.formatMessage(
            {
              id: `pullRequestsPage.detail.commentInput.mentions.select`,
              defaultMessage: `Mention @{login}`,
              description: `Accessible label for selecting a GitHub user mention suggestion`,
            },
            { login: e.login },
          ),
          content: (0, Yt.jsxs)(`span`, {
            className: `flex min-w-0 items-center gap-2`,
            children: [
              (0, Yt.jsx)(`img`, {
                alt: ``,
                className: `size-6 shrink-0 rounded-full bg-white object-cover`,
                src: e.avatarUrl,
              }),
              (0, Yt.jsx)(`span`, {
                className: `truncate`,
                children: (0, Yt.jsx)(b, {
                  id: `pullRequestsPage.detail.commentInput.mentions.login`,
                  defaultMessage: `@{login}`,
                  description: `GitHub login shown in a user mention suggestion`,
                  values: { login: e.login },
                }),
              }),
            ],
          }),
          key: e.login,
        })) ?? []),
      (t[15] = g),
      (t[16] = n),
      (t[17] = r),
      (t[18] = i),
      (t[19] = O),
      (t[20] = ne),
      (t[21] = re),
      (t[22] = te),
      (t[23] = a),
      (t[24] = m),
      (t[25] = u),
      (t[26] = d),
      (t[27] = v),
      (t[28] = x),
      (t[29] = l),
      (t[30] = E),
      (t[31] = D),
      (t[32] = T),
      (t[33] = o),
      (t[34] = ie),
      (t[35] = M),
      (t[36] = ae),
      (t[37] = N),
      (t[38] = P),
      (t[39] = oe),
      (t[40] = se),
      (t[41] = I),
      (t[42] = L),
      (t[43] = R),
      (t[44] = z),
      (t[45] = B),
      (t[46] = V),
      (t[47] = H),
      (t[48] = U),
      (t[49] = ce),
      (t[50] = W),
      (t[51] = le),
      (t[52] = G),
      (t[53] = K),
      (t[54] = q),
      (t[55] = fe));
  } else
    ((ie = t[34]),
      (M = t[35]),
      (ae = t[36]),
      (N = t[37]),
      (P = t[38]),
      (oe = t[39]),
      (se = t[40]),
      (I = t[41]),
      (L = t[42]),
      (R = t[43]),
      (z = t[44]),
      (B = t[45]),
      (V = t[46]),
      (H = t[47]),
      (U = t[48]),
      (ce = t[49]),
      (W = t[50]),
      (le = t[51]),
      (G = t[52]),
      (K = t[53]),
      (q = t[54]),
      (fe = t[55]));
  let J;
  t[87] !== oe || t[88] !== K || t[89] !== q || t[90] !== fe
    ? ((J = [{ emptyState: K, id: q, isLoading: fe, items: oe }]),
      (t[87] = oe),
      (t[88] = K),
      (t[89] = q),
      (t[90] = fe),
      (t[91] = J))
    : (J = t[91]);
  let Y;
  t[92] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (e, t) => h(t)), (t[92] = Y))
    : (Y = t[92]);
  let me;
  t[93] !== N || t[94] !== P
    ? ((me = (e) => {
        let t = P?.find((t) => t.login === e.key);
        t != null && N(t);
      }),
      (t[93] = N),
      (t[94] = P),
      (t[95] = me))
    : (me = t[95]);
  let he;
  t[96] !== ie ||
  t[97] !== se ||
  t[98] !== I ||
  t[99] !== L ||
  t[100] !== R ||
  t[101] !== J ||
  t[102] !== me
    ? ((he = (0, Yt.jsx)(ie, {
        isActive: se,
        listboxId: I,
        query: L,
        selectOnTab: R,
        sections: J,
        onHighlight: Y,
        onSelect: me,
      })),
      (t[96] = ie),
      (t[97] = se),
      (t[98] = I),
      (t[99] = L),
      (t[100] = R),
      (t[101] = J),
      (t[102] = me),
      (t[103] = he))
    : (he = t[103]);
  let ge;
  t[104] !== M ||
  t[105] !== z ||
  t[106] !== B ||
  t[107] !== V ||
  t[108] !== H ||
  t[109] !== U ||
  t[110] !== ce ||
  t[111] !== W ||
  t[112] !== he
    ? ((ge = (0, Yt.jsx)(M, {
        align: z,
        className: B,
        side: V,
        sideOffset: H,
        unstyled: U,
        onCloseAutoFocus: ce,
        onOpenAutoFocus: W,
        children: he,
      })),
      (t[104] = M),
      (t[105] = z),
      (t[106] = B),
      (t[107] = V),
      (t[108] = H),
      (t[109] = U),
      (t[110] = ce),
      (t[111] = W),
      (t[112] = he),
      (t[113] = ge))
    : (ge = t[113]);
  let _e;
  return (
    t[114] !== ae || t[115] !== le || t[116] !== G || t[117] !== ge
      ? ((_e = (0, Yt.jsxs)(ae, { open: le, children: [G, ge] })),
        (t[114] = ae),
        (t[115] = le),
        (t[116] = G),
        (t[117] = ge),
        (t[118] = _e))
      : (_e = t[118]),
    _e
  );
}
function Ht(e) {
  return e.preventDefault();
}
function Ut(e) {
  return e.preventDefault();
}
function Wt(e) {
  let { login: t } = e;
  return t.toLowerCase();
}
function Gt(e) {
  let { selectionEnd: t, selectionStart: n, value: r } = e;
  if (n !== t) return null;
  let i = /(^|[^A-Za-z0-9_-])@([A-Za-z0-9_-]*)$/.exec(r.slice(0, n));
  if (i == null) return null;
  let a = i[2] ?? ``,
    o = /^[A-Za-z0-9_-]*/.exec(r.slice(n))?.[0];
  return { from: n - a.length - 1, query: a, to: n + (o?.length ?? 0) };
}
var Kt, qt, Jt, Yt, Xt;
function Zt() {
  return (Zt = e(() => {
    ((Kt = q()),
      (qt = t(U(), 1)),
      z(),
      (Jt = I()),
      x(),
      ve(),
      G(),
      xe(),
      Bt(),
      Rt(),
      (Yt = R()),
      (Xt = 500));
  }))();
}
function Qt(e) {
  let t = (0, $t.c)(80),
    {
      authorAvatar: n,
      autoFocus: r,
      initialBody: i,
      isEditing: a,
      isPending: o,
      isReply: s,
      provider: c,
      request: l,
      replyToAuthorLogin: u,
      source: d,
      onDirtyChange: f,
      onCancel: p,
      onSubmit: m,
    } = e,
    h = r !== void 0 && r,
    g = i === void 0 ? `` : i,
    _ = a !== void 0 && a,
    b = s !== void 0 && s,
    x = ee(),
    [S, C] = (0, en.useState)(g),
    [w, T] = (0, en.useState)(null),
    E;
  t[0] === S ? (E = t[1]) : ((E = S.trim()), (t[0] = S), (t[1] = E));
  let D = E,
    O,
    k;
  (t[2] !== S.length || t[3] !== f
    ? ((O = () => (
        f?.(S.length > 0),
        () => {
          f?.(!1);
        }
      )),
      (k = [S.length, f]),
      (t[2] = S.length),
      (t[3] = f),
      (t[4] = O),
      (t[5] = k))
    : ((O = t[4]), (k = t[5])),
    (0, en.useEffect)(O, k));
  let A, j;
  if (_) {
    let e;
    (t[6] === x
      ? (e = t[7])
      : ((e = x.formatMessage({
          id: `pullRequestsPage.detail.commentEditInput.submit`,
          defaultMessage: `Save changes`,
          description: `Accessible label for saving an edited pull request comment`,
        })),
        (t[6] = x),
        (t[7] = e)),
      (A = e));
    let n;
    (t[8] === x
      ? (n = t[9])
      : ((n = x.formatMessage({
          id: `pullRequestsPage.detail.commentEditInput.ariaLabel`,
          defaultMessage: `Edit pull request comment`,
          description: `Accessible label for editing a pull request comment`,
        })),
        (t[8] = x),
        (t[9] = n)),
      (j = n));
  } else if (b) {
    let e;
    (t[10] === x
      ? (e = t[11])
      : ((e = x.formatMessage({
          id: `pullRequestsPage.detail.commentReplyInput.submit`,
          defaultMessage: `Post reply`,
          description: `Accessible label for posting a pull request activity reply`,
        })),
        (t[10] = x),
        (t[11] = e)),
      (A = e));
    let n;
    (t[12] === x
      ? (n = t[13])
      : ((n = x.formatMessage({
          id: `pullRequestsPage.detail.commentReplyInput.ariaLabel`,
          defaultMessage: `Pull request reply`,
          description: `Accessible label for the pull request detail reply composer`,
        })),
        (t[12] = x),
        (t[13] = n)),
      (j = n));
  } else {
    let e;
    (t[14] === x
      ? (e = t[15])
      : ((e = x.formatMessage({
          id: `pullRequestsPage.detail.commentInput.submit`,
          defaultMessage: `Post comment`,
          description: `Accessible label for posting a pull request detail comment`,
        })),
        (t[14] = x),
        (t[15] = e)),
      (A = e));
    let n;
    (t[16] !== x || t[17] !== c
      ? ((n =
          c === `gitlab`
            ? x.formatMessage({
                id: `gitlabMergeRequest.commentInput.ariaLabel`,
                defaultMessage: `Merge request comment`,
                description: `Accessible label for writing a GitLab merge request comment`,
              })
            : x.formatMessage({
                id: `pullRequestsPage.detail.commentInput.ariaLabel`,
                defaultMessage: `Pull request comment`,
                description: `Accessible label for the pull request detail comment composer`,
              })),
        (t[16] = x),
        (t[17] = c),
        (t[18] = n))
      : (n = t[18]),
      (j = n));
  }
  let te;
  t[19] !== h ||
  t[20] !== S ||
  t[21] !== j ||
  t[22] !== x ||
  t[23] !== o ||
  t[24] !== b ||
  t[25] !== c ||
  t[26] !== u ||
  t[27] !== l ||
  t[28] !== d
    ? ((te =
        c === `gitlab`
          ? (0, Z.jsx)(Mt, {
              "aria-label": j,
              autoFocus: h,
              disabled: o,
              placeholder: x.formatMessage({
                id: `pullRequestsPage.detail.commentInput.placeholder`,
                defaultMessage: `Leave a comment`,
                description: `Placeholder shown in the pull request detail comment composer`,
              }),
              value: S,
              onChange: (e) => {
                (C(e.currentTarget.value), T(null));
              },
            })
          : (0, Z.jsx)(Vt, {
              ariaLabel: j,
              autoFocus: h,
              body: S,
              disabled: o,
              placeholder: b
                ? x.formatMessage(
                    {
                      id: `pullRequestsPage.detail.commentReplyInput.placeholder`,
                      defaultMessage: `Reply to {author}`,
                      description: `Placeholder shown when replying to a pull request activity comment`,
                    },
                    {
                      author:
                        u ??
                        x.formatMessage({
                          id: `pullRequestsPage.detail.commentReplyInput.unknownAuthor`,
                          defaultMessage: `comment`,
                          description: `Fallback reply target label for the pull request activity reply composer`,
                        }),
                    },
                  )
                : x.formatMessage({
                    id: `pullRequestsPage.detail.commentInput.placeholder`,
                    defaultMessage: `Leave a comment`,
                    description: `Placeholder shown in the pull request detail comment composer`,
                  }),
              request: l,
              source: d,
              onBodyChange: (e) => {
                (C(e), T(null));
              },
            })),
      (t[19] = h),
      (t[20] = S),
      (t[21] = j),
      (t[22] = x),
      (t[23] = o),
      (t[24] = b),
      (t[25] = c),
      (t[26] = u),
      (t[27] = l),
      (t[28] = d),
      (t[29] = te))
    : (te = t[29]);
  let ne = te,
    re;
  t[30] !== x || t[31] !== _ || t[32] !== o || t[33] !== p
    ? ((re =
        p == null
          ? null
          : (0, Z.jsx)(ae, {
              delayDuration: 250,
              tooltipContent: _
                ? x.formatMessage({
                    id: `pullRequestsPage.detail.commentEditInput.cancelTooltip`,
                    defaultMessage: `Cancel editing`,
                    description: `Tooltip for closing a pull request comment editor`,
                  })
                : x.formatMessage({
                    id: `pullRequestsPage.detail.commentReplyInput.cancelTooltip`,
                    defaultMessage: `Cancel reply`,
                    description: `Tooltip for closing a pull request activity reply composer`,
                  }),
              children: (0, Z.jsx)(y, {
                "aria-label": x.formatMessage({
                  id: `pullRequestsPage.detail.commentReplyInput.cancel`,
                  defaultMessage: `Cancel`,
                  description: `Button label for closing a pull request activity reply composer`,
                }),
                color: `ghost`,
                disabled: o,
                size: `composerSm`,
                uniform: !0,
                onClick: p,
                children: (0, Z.jsx)(v, { "aria-hidden": !1, asset: ce }),
              }),
            })),
      (t[30] = x),
      (t[31] = _),
      (t[32] = o),
      (t[33] = p),
      (t[34] = re))
    : (re = t[34]);
  let ie = D.length === 0,
    M;
  t[35] === o
    ? (M = t[36])
    : ((M = o ? null : (0, Z.jsx)(v, { "aria-hidden": !1, asset: K })),
      (t[35] = o),
      (t[36] = M));
  let N;
  t[37] !== o || t[38] !== A || t[39] !== ie || t[40] !== M
    ? ((N = (0, Z.jsx)(y, {
        "aria-label": A,
        color: `primary`,
        disabled: ie,
        loading: o,
        size: `composerSm`,
        type: `submit`,
        uniform: !0,
        children: M,
      })),
      (t[37] = o),
      (t[38] = A),
      (t[39] = ie),
      (t[40] = M),
      (t[41] = N))
    : (N = t[41]);
  let P;
  t[42] !== A || t[43] !== N
    ? ((P = (0, Z.jsx)(ae, {
        delayDuration: 250,
        tooltipContent: A,
        children: N,
      })),
      (t[42] = A),
      (t[43] = N),
      (t[44] = P))
    : (P = t[44]);
  let oe;
  t[45] !== P || t[46] !== re
    ? ((oe = (0, Z.jsxs)(Z.Fragment, { children: [re, P] })),
      (t[45] = P),
      (t[46] = re),
      (t[47] = oe))
    : (oe = t[47]);
  let se = oe,
    F = _ || b ? `inline` : `default`,
    I;
  t[48] === ne
    ? (I = t[49])
    : ((I = (0, Z.jsx)(Ce.Input, { layout: `multiline`, children: ne })),
      (t[48] = ne),
      (t[49] = I));
  let L;
  t[50] === n
    ? (L = t[51])
    : ((L = (0, Z.jsx)(Ce.FooterInlineControls, {
        gap: `normal`,
        children: n,
      })),
      (t[50] = n),
      (t[51] = L));
  let R;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, Z.jsx)(Ce.FooterAction, { children: null })), (t[52] = R))
    : (R = t[52]);
  let z;
  t[53] === se
    ? (z = t[54])
    : ((z = (0, Z.jsx)(Ce.FooterControls, {
        children: (0, Z.jsx)(Ce.FooterActions, { children: se }),
      })),
      (t[53] = se),
      (t[54] = z));
  let B;
  t[55] !== L || t[56] !== z
    ? ((B = (0, Z.jsxs)(Ce.Footer, { children: [L, R, z] })),
      (t[55] = L),
      (t[56] = z),
      (t[57] = B))
    : (B = t[57]);
  let V;
  t[58] !== I || t[59] !== B
    ? ((V = (0, Z.jsxs)(Ce.Body, { children: [I, B] })),
      (t[58] = I),
      (t[59] = B),
      (t[60] = V))
    : (V = t[60]);
  let H;
  t[61] !== F || t[62] !== V
    ? ((H = (0, Z.jsx)(Ce, {
        layout: `multiline`,
        radiusVariant: `compact`,
        surfaceVariant: F,
        children: V,
      })),
      (t[61] = F),
      (t[62] = V),
      (t[63] = H))
    : (H = t[63]);
  let U = H,
    W;
  t[64] !== S ||
  t[65] !== x ||
  t[66] !== _ ||
  t[67] !== o ||
  t[68] !== m ||
  t[69] !== c ||
  t[70] !== D
    ? ((W = async function (e) {
        if ((e.preventDefault(), !(D.length === 0 || o))) {
          T(null);
          try {
            (await m(_ ? S : D), C(``));
          } catch (e) {
            let t = e,
              n =
                c === `gitlab`
                  ? x.formatMessage({
                      id: `gitlabMergeRequest.commentInput.error`,
                      defaultMessage: `GitLab could not post this comment`,
                      description: `Fallback error for a GitLab merge request comment`,
                    })
                  : x.formatMessage({
                      id: `pullRequestsPage.detail.commentInput.error`,
                      defaultMessage: `GitHub could not post this comment`,
                      description: `Fallback error for a pull request comment`,
                    });
            T(c !== `gitlab` && t instanceof Error ? t.message : n);
          }
        }
      }),
      (t[64] = S),
      (t[65] = x),
      (t[66] = _),
      (t[67] = o),
      (t[68] = m),
      (t[69] = c),
      (t[70] = D),
      (t[71] = W))
    : (W = t[71]);
  let le = W,
    ue;
  t[72] === le
    ? (ue = t[73])
    : ((ue = (e) => {
        le(e);
      }),
      (t[72] = le),
      (t[73] = ue));
  let G;
  t[74] === w
    ? (G = t[75])
    : ((G =
        w == null
          ? null
          : (0, Z.jsx)(`div`, {
              className: `px-1 text-sm text-chart-red`,
              role: `alert`,
              children: w,
            })),
      (t[74] = w),
      (t[75] = G));
  let de;
  return (
    t[76] !== U || t[77] !== ue || t[78] !== G
      ? ((de = (0, Z.jsxs)(`form`, {
          className: `flex w-full flex-col gap-2`,
          onSubmit: ue,
          children: [U, G],
        })),
        (t[76] = U),
        (t[77] = ue),
        (t[78] = G),
        (t[79] = de))
      : (de = t[79]),
    de
  );
}
var $t, en, Z;
function tn() {
  return (tn = e(() => {
    (($t = q()),
      fe(),
      S(),
      (en = I()),
      x(),
      Te(),
      w(),
      D(),
      T(),
      Rt(),
      Zt(),
      (Z = R()));
  }))();
}
function nn(e) {
  let t = (0, on.c)(42),
    {
      account: n,
      editTarget: r,
      initialBody: i,
      pullRequest: a,
      replyToAuthorLogin: o,
      replyToReviewThreadId: s,
      source: c,
      workspaceRequest: l,
      onDirtyChange: u,
      onCancel: d,
      onSuccess: f,
    } = e,
    p = c === void 0 ? `pull_requests_page` : c,
    m;
  t[0] !== n || t[1] !== a
    ? ((m = { account: n, pullRequest: a }), (t[0] = n), (t[1] = a), (t[2] = m))
    : (m = t[2]);
  let h = F(r == null ? Le : null, m),
    g = r?.nodeId,
    _;
  t[3] !== n || t[4] !== a
    ? ((_ = { account: n, pullRequest: a }), (t[3] = n), (t[4] = a), (t[5] = _))
    : (_ = t[5]);
  let v;
  t[6] !== g || t[7] !== _
    ? ((v = { nodeId: g, request: _ }), (t[6] = g), (t[7] = _), (t[8] = v))
    : (v = t[8]);
  let y = F(Ie, v),
    [b, x] = (0, sn.useState)(null),
    S;
  t[9] !== n.hostname || t[10] !== n.login
    ? ((S = Pe(n.login, 48, n.hostname)),
      (t[9] = n.hostname),
      (t[10] = n.login),
      (t[11] = S))
    : (S = t[11]);
  let C = S,
    w = r == null && (s != null || i != null),
    T;
  t[12] !== n.login || t[13] !== C || t[14] !== b
    ? ((T = (0, Q.jsx)(Me, {
        children:
          C == null || C === b
            ? (0, Q.jsx)(`span`, {
                className: `flex size-6 items-center justify-center rounded-full border border-border/20 bg-surface-secondary/60 text-xs font-semibold text-default`,
                children: n.login.slice(0, 1).toUpperCase(),
              })
            : (0, Q.jsx)(`img`, {
                alt: n.login,
                className: `size-6 rounded-full bg-white object-cover`,
                src: C,
                onError: () => {
                  x(C);
                },
              }),
      })),
      (t[12] = n.login),
      (t[13] = C),
      (t[14] = b),
      (t[15] = T))
    : (T = t[15]);
  let E = w || r != null,
    D = r != null,
    ee = h ?? y,
    O;
  t[16] !== n || t[17] !== a
    ? ((O = { account: n, pullRequest: a }),
      (t[16] = n),
      (t[17] = a),
      (t[18] = O))
    : (O = t[18]);
  let k;
  t[19] !== n ||
  t[20] !== y ||
  t[21] !== r ||
  t[22] !== h ||
  t[23] !== f ||
  t[24] !== a ||
  t[25] !== s ||
  t[26] !== p ||
  t[27] !== l
    ? ((k = async (e) => {
        if (r != null) {
          (await y.mutateAsync({
            account: n,
            action: `update`,
            body: e,
            commentType: r.commentType,
            nodeId: r.nodeId,
            pullRequest: a,
            source: p,
            workspaceRequest: l,
          }),
            f?.());
          return;
        }
        await h?.mutateAsync({
          body: e,
          onSuccess: f,
          replyToReviewThreadId: s ?? null,
          source: p,
          workspaceRequest: l,
        });
      }),
      (t[19] = n),
      (t[20] = y),
      (t[21] = r),
      (t[22] = h),
      (t[23] = f),
      (t[24] = a),
      (t[25] = s),
      (t[26] = p),
      (t[27] = l),
      (t[28] = k))
    : (k = t[28]);
  let A;
  return (
    t[29] !== i ||
    t[30] !== w ||
    t[31] !== d ||
    t[32] !== u ||
    t[33] !== o ||
    t[34] !== p ||
    t[35] !== ee.isPending ||
    t[36] !== O ||
    t[37] !== k ||
    t[38] !== T ||
    t[39] !== E ||
    t[40] !== D
      ? ((A = (0, Q.jsx)(Qt, {
          authorAvatar: T,
          autoFocus: E,
          initialBody: i,
          isEditing: D,
          isPending: ee.isPending,
          isReply: w,
          request: O,
          replyToAuthorLogin: o,
          source: p,
          onDirtyChange: u,
          onCancel: d,
          onSubmit: k,
        })),
        (t[29] = i),
        (t[30] = w),
        (t[31] = d),
        (t[32] = u),
        (t[33] = o),
        (t[34] = p),
        (t[35] = ee.isPending),
        (t[36] = O),
        (t[37] = k),
        (t[38] = T),
        (t[39] = E),
        (t[40] = D),
        (t[41] = A))
      : (A = t[41]),
    A
  );
}
function rn(e) {
  let t = (0, on.c)(11),
    {
      account: n,
      comment: r,
      initialBody: i,
      onDirtyChange: a,
      onOpenChange: o,
      pullRequest: s,
      source: c,
      workspaceRequest: l,
    } = e,
    [u, d] = (0, sn.useState)(!1);
  if (r.reviewThreadId == null && i == null) return null;
  let f;
  return (
    t[0] !== n ||
    t[1] !== r.authorLogin ||
    t[2] !== r.reviewThreadId ||
    t[3] !== i ||
    t[4] !== u ||
    t[5] !== a ||
    t[6] !== o ||
    t[7] !== s ||
    t[8] !== c ||
    t[9] !== l
      ? ((f =
          u || i != null
            ? (0, Q.jsx)(nn, {
                account: n,
                initialBody: i,
                pullRequest: s,
                replyToAuthorLogin: r.authorLogin,
                replyToReviewThreadId: r.reviewThreadId,
                source: c,
                workspaceRequest: l,
                onDirtyChange: a,
                onCancel: () => {
                  (a?.(!1), o?.(!1), d(!1));
                },
                onSuccess: () => {
                  (a?.(!1), o?.(!1), d(!1));
                },
              })
            : (0, Q.jsxs)(y, {
                color: `ghost`,
                size: `default`,
                onClick: () => {
                  (o?.(!0), d(!0));
                },
                children: [
                  (0, Q.jsx)(qe, { "aria-hidden": !0, className: `icon-sm` }),
                  (0, Q.jsx)(`span`, {
                    className: `ps-1`,
                    children: (0, Q.jsx)(b, {
                      id: `pullRequestDetail.comment.reply`,
                      defaultMessage: `Reply`,
                      description: `Button to reply to a pull request review comment`,
                    }),
                  }),
                ],
              })),
        (t[0] = n),
        (t[1] = r.authorLogin),
        (t[2] = r.reviewThreadId),
        (t[3] = i),
        (t[4] = u),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l),
        (t[10] = f))
      : (f = t[10]),
    f
  );
}
function an(e) {
  let t = (0, on.c)(24),
    {
      account: n,
      action: r,
      onResolved: i,
      pullRequest: a,
      reviewThreadId: o,
      source: s,
      workspaceRequest: c,
    } = e,
    l;
  t[0] !== n || t[1] !== a
    ? ((l = { account: n, pullRequest: a }), (t[0] = n), (t[1] = a), (t[2] = l))
    : (l = t[2]);
  let u = F(Re, l),
    d = u.isPending && u.variables?.reviewThreadId === o,
    f;
  t[3] !== r ||
  t[4] !== u ||
  t[5] !== i ||
  t[6] !== o ||
  t[7] !== s ||
  t[8] !== c
    ? ((f = () => {
        u.mutate({
          action: r,
          onResolved: i,
          reviewThreadId: o,
          source: s,
          workspaceRequest: c,
        });
      }),
      (t[3] = r),
      (t[4] = u),
      (t[5] = i),
      (t[6] = o),
      (t[7] = s),
      (t[8] = c),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] === r
    ? (p = t[11])
    : ((p =
        r === `resolve`
          ? (0, Q.jsx)(b, {
              id: `pullRequestDetail.comment.resolve`,
              defaultMessage: `Resolve`,
              description: `Button that resolves a pull request code review thread`,
            })
          : (0, Q.jsx)(b, {
              id: `pullRequestDetail.comment.unresolve`,
              defaultMessage: `Unresolve`,
              description: `Button that reopens a resolved pull request code review thread`,
            })),
      (t[10] = r),
      (t[11] = p));
  let m;
  t[12] !== u.isPending || t[13] !== d || t[14] !== f || t[15] !== p
    ? ((m = (0, Q.jsx)(y, {
        color: `ghost`,
        disabled: u.isPending,
        loading: d,
        size: `default`,
        onClick: f,
        children: p,
      })),
      (t[12] = u.isPending),
      (t[13] = d),
      (t[14] = f),
      (t[15] = p),
      (t[16] = m))
    : (m = t[16]);
  let h;
  t[17] !== u.error || t[18] !== u.variables?.reviewThreadId || t[19] !== o
    ? ((h =
        u.error == null || u.variables?.reviewThreadId !== o
          ? null
          : (0, Q.jsx)(`div`, {
              className: `text-sm text-danger`,
              role: `alert`,
              children:
                u.error instanceof Error
                  ? (0, Q.jsx)(b, {
                      id: `pullRequestDetail.comment.reviewThreadUpdateError`,
                      defaultMessage: `Could not update this review thread: {error}`,
                      description: `Error displayed when resolving or reopening a pull request review thread fails`,
                      values: { error: u.error.message },
                    })
                  : (0, Q.jsx)(b, {
                      id: `pullRequestDetail.comment.reviewThreadUpdateUnknownError`,
                      defaultMessage: `Could not update this review thread`,
                      description: `Fallback error displayed when resolving or reopening a pull request review thread fails without an error message`,
                    }),
            })),
      (t[17] = u.error),
      (t[18] = u.variables?.reviewThreadId),
      (t[19] = o),
      (t[20] = h))
    : (h = t[20]);
  let g;
  return (
    t[21] !== m || t[22] !== h
      ? ((g = (0, Q.jsxs)(`div`, {
          className: `flex flex-col items-start gap-1`,
          children: [m, h],
        })),
        (t[21] = m),
        (t[22] = h),
        (t[23] = g))
      : (g = t[23]),
    g
  );
}
var on, sn, Q;
function cn() {
  return (cn = e(() => {
    ((on = q()), z(), (sn = I()), x(), w(), Ke(), je(), ze(), tn(), (Q = R()));
  }))();
}
function ln(e) {
  let t = (0, un.c)(39),
    {
      account: r,
      commentType: i,
      nodeId: a,
      pullRequest: o,
      source: s,
      workspaceRequest: c,
      onClose: d,
    } = e,
    f = le(l),
    p = ee(),
    m;
  t[0] !== r || t[1] !== o
    ? ((m = { account: r, pullRequest: o }), (t[0] = r), (t[1] = o), (t[2] = m))
    : (m = t[2]);
  let h;
  t[3] !== a || t[4] !== m
    ? ((h = { nodeId: a, request: m }), (t[3] = a), (t[4] = m), (t[5] = h))
    : (h = t[5]);
  let _ = F(Ie, h),
    v;
  t[6] !== _.isPending || t[7] !== d
    ? ((v = (e) => {
        !e && !_.isPending && d();
      }),
      (t[6] = _.isPending),
      (t[7] = d),
      (t[8] = v))
    : (v = t[8]);
  let x;
  t[9] !== r ||
  t[10] !== i ||
  t[11] !== p ||
  t[12] !== _ ||
  t[13] !== a ||
  t[14] !== d ||
  t[15] !== o ||
  t[16] !== f ||
  t[17] !== s ||
  t[18] !== c
    ? ((x = (e) => {
        (e.preventDefault(),
          !_.isPending &&
            _.mutateAsync({
              account: r,
              action: `delete`,
              commentType: i,
              nodeId: a,
              pullRequest: o,
              source: s,
              workspaceRequest: c,
            })
              .then(d)
              .catch((e) => {
                f.get(N).danger(
                  e.message ||
                    p.formatMessage({
                      id: `pullRequestDetail.comment.deleteError`,
                      defaultMessage: `GitHub could not delete this comment`,
                      description: `Fallback error displayed when deleting a pull request comment fails`,
                    }),
                  {
                    errorAnalytics: {
                      toastId: `pullRequestDetail.comment.deleteError`,
                    },
                  },
                );
              }));
      }),
      (t[9] = r),
      (t[10] = i),
      (t[11] = p),
      (t[12] = _),
      (t[13] = a),
      (t[14] = d),
      (t[15] = o),
      (t[16] = f),
      (t[17] = s),
      (t[18] = c),
      (t[19] = x))
    : (x = t[19]);
  let S;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, $.jsx)(L, {
        children: (0, $.jsx)(b, {
          id: `pullRequestDetail.comment.deleteTitle`,
          defaultMessage: `Delete comment`,
          description: `Title for the pull request comment deletion confirmation`,
        }),
      })),
      (t[20] = S))
    : (S = t[20]);
  let C;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, $.jsx)(g, {
        children: (0, $.jsx)(u, {
          title: S,
          subtitle: (0, $.jsx)(n, {
            children: (0, $.jsx)(b, {
              id: `pullRequestDetail.comment.deleteDescription`,
              defaultMessage: `This comment will be permanently deleted from GitHub`,
              description: `Explanation in the pull request comment deletion confirmation`,
            }),
          }),
        }),
      })),
      (t[21] = C))
    : (C = t[21]);
  let w;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, $.jsx)(b, {
        id: `pullRequestDetail.comment.deleteCancel`,
        defaultMessage: `Cancel`,
        description: `Button to cancel deleting a pull request comment`,
      })),
      (t[22] = w))
    : (w = t[22]);
  let T;
  t[23] !== _.isPending || t[24] !== d
    ? ((T = (0, $.jsx)(y, {
        color: `secondary`,
        disabled: _.isPending,
        onClick: d,
        children: w,
      })),
      (t[23] = _.isPending),
      (t[24] = d),
      (t[25] = T))
    : (T = t[25]);
  let E;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, $.jsx)(b, {
        id: `pullRequestDetail.comment.deleteConfirm`,
        defaultMessage: `Delete comment`,
        description: `Button to permanently delete a pull request comment`,
      })),
      (t[26] = E))
    : (E = t[26]);
  let D;
  t[27] === _.isPending
    ? (D = t[28])
    : ((D = (0, $.jsx)(y, {
        color: `dangerSolid`,
        loading: _.isPending,
        type: `submit`,
        children: E,
      })),
      (t[27] = _.isPending),
      (t[28] = D));
  let O;
  t[29] !== D || t[30] !== T
    ? ((O = (0, $.jsx)(g, { children: (0, $.jsxs)(ie, { children: [T, D] }) })),
      (t[29] = D),
      (t[30] = T),
      (t[31] = O))
    : (O = t[31]);
  let k;
  t[32] !== _.isPending || t[33] !== O || t[34] !== x
    ? ((k = (0, $.jsxs)(A, {
        as: `form`,
        "aria-busy": _.isPending,
        onSubmit: x,
        children: [C, O],
      })),
      (t[32] = _.isPending),
      (t[33] = O),
      (t[34] = x),
      (t[35] = k))
    : (k = t[35]);
  let j;
  return (
    t[36] !== k || t[37] !== v
      ? ((j = (0, $.jsx)(oe, {
          open: !0,
          showDialogClose: !1,
          onOpenChange: v,
          children: k,
        })),
        (t[36] = k),
        (t[37] = v),
        (t[38] = j))
      : (j = t[38]),
    j
  );
}
var un, $;
function dn() {
  return (dn = e(() => {
    ((un = q()), z(), x(), w(), J(), P(), k(), ze(), h(), ($ = R()));
  }))();
}
function fn(e) {
  let t = (0, mn.c)(102),
    {
      account: n,
      comment: r,
      commentAttachment: a,
      inline: o,
      isFixActive: s,
      metadataAccessory: c,
      onReviewThreadResolved: l,
      pullRequest: u,
      source: d,
      workspaceRequest: f,
    } = e,
    m = o !== void 0 && o,
    h = s !== void 0 && s,
    g = le(i),
    _ = me(We),
    [v, y] = (0, gn.useState)(!1),
    [x, S] = (0, gn.useState)(null),
    [C, w] = (0, gn.useState)(null),
    [T, E] = (0, gn.useState)(!1),
    [D, ee] = (0, gn.useState)(null),
    O;
  t[0] !== r.nodeId || t[1] !== r.replies || t[2] !== C
    ? ((O =
        C != null &&
        (C === r.nodeId || !!r.replies?.some((e) => e.nodeId === C))),
      (t[0] = r.nodeId),
      (t[1] = r.replies),
      (t[2] = C),
      (t[3] = O))
    : (O = t[3]);
  let k = O,
    A = _ && n != null && u != null && !h && !k,
    j = A && !T,
    te = r.path ?? a?.position.path ?? null,
    ne;
  t[4] === te
    ? (ne = t[5])
    : ((ne = te == null ? null : hn.default.posix.basename(te)),
      (t[4] = te),
      (t[5] = ne));
  let re = ne,
    ie;
  t[6] !== r || t[7] !== a
    ? ((ie = Ue(r, a)), (t[6] = r), (t[7] = a), (t[8] = ie))
    : (ie = t[8]);
  let M = ie,
    ae;
  t[9] !== r.originalLine || t[10] !== r.originalStartLine || t[11] !== M
    ? ((ae =
        M == null || r.originalLine == null
          ? M
          : {
              ...M,
              line: r.originalLine,
              start_line: r.originalStartLine ?? r.originalLine,
            }),
      (t[9] = r.originalLine),
      (t[10] = r.originalStartLine),
      (t[11] = M),
      (t[12] = ae))
    : (ae = t[12]);
  let N = ae,
    P;
  t[13] !== r.authorAvatarUrl ||
  t[14] !== r.authorLogin ||
  t[15] !== r.reviewThreadId ||
  t[16] !== a
    ? ((P =
        a == null
          ? void 0
          : {
              ...a,
              authorAvatarUrl: r.authorAvatarUrl,
              authorLogin: r.authorLogin,
              reviewThreadId: r.reviewThreadId,
            }),
      (t[13] = r.authorAvatarUrl),
      (t[14] = r.authorLogin),
      (t[15] = r.reviewThreadId),
      (t[16] = a),
      (t[17] = P))
    : (P = t[17]);
  let oe =
      r.isResolved === !0 ||
      (!m && r.authorType != null && r.authorType !== `User`),
    se = m ? null : r.diffHunk,
    F = m ? null : re,
    I;
  t[18] === r.isResolved
    ? (I = t[19])
    : ((I =
        r.isResolved === !0
          ? (0, _n.jsx)(b, {
              id: `pullRequestDetail.comment.resolved`,
              defaultMessage: `Resolved`,
              description: `Status shown on a resolved pull request code review thread`,
            })
          : void 0),
      (t[18] = r.isResolved),
      (t[19] = I));
  let L;
  t[20] !== n ||
  t[21] !== j ||
  t[22] !== A ||
  t[23] !== _ ||
  t[24] !== r ||
  t[25] !== h ||
  t[26] !== T ||
  t[27] !== c ||
  t[28] !== l ||
  t[29] !== u ||
  t[30] !== D ||
  t[31] !== d ||
  t[32] !== f
    ? ((L =
        c != null ||
        (_ && n != null && u != null && (r.reviewThreadId != null || D != null))
          ? (0, _n.jsxs)(`div`, {
              className: `flex w-full items-start gap-2`,
              children: [
                (0, _n.jsxs)(`div`, {
                  className: p(
                    `flex min-w-0 flex-wrap items-start gap-2`,
                    (T || h) && `flex-1`,
                  ),
                  children: [
                    T ? null : c,
                    A
                      ? (0, _n.jsx)(rn, {
                          account: n,
                          comment: r,
                          initialBody: D ?? void 0,
                          onDirtyChange: y,
                          onOpenChange: (e) => {
                            (E(e), e || ee(null));
                          },
                          pullRequest: u,
                          source: d,
                          workspaceRequest: f,
                        })
                      : null,
                  ],
                }),
                j &&
                r.reviewThreadId != null &&
                (r.isResolved === !0
                  ? r.viewerCanUnresolve === !0
                  : r.viewerCanResolve === !0)
                  ? (0, _n.jsx)(an, {
                      account: n,
                      action: r.isResolved === !0 ? `unresolve` : `resolve`,
                      pullRequest: u,
                      reviewThreadId: r.reviewThreadId,
                      source: d,
                      workspaceRequest: f,
                      onResolved: l,
                    })
                  : null,
              ],
            })
          : void 0),
      (t[20] = n),
      (t[21] = j),
      (t[22] = A),
      (t[23] = _),
      (t[24] = r),
      (t[25] = h),
      (t[26] = T),
      (t[27] = c),
      (t[28] = l),
      (t[29] = u),
      (t[30] = D),
      (t[31] = d),
      (t[32] = f),
      (t[33] = L))
    : (L = t[33]);
  let R;
  t[34] !== j ||
  t[35] !== r.nodeId ||
  t[36] !== r.type ||
  t[37] !== r.viewerCanDelete
    ? ((R =
        j && r.type !== `review` && r.nodeId != null && r.viewerCanDelete === !0
          ? () => S(r.nodeId ?? null)
          : void 0),
      (t[34] = j),
      (t[35] = r.nodeId),
      (t[36] = r.type),
      (t[37] = r.viewerCanDelete),
      (t[38] = R))
    : (R = t[38]);
  let z;
  t[39] === j
    ? (z = t[40])
    : ((z = j ? (e) => S(e.nodeId ?? null) : void 0), (t[39] = j), (t[40] = z));
  let B;
  t[41] !== j || t[42] !== r.nodeId || t[43] !== r.viewerCanUpdate
    ? ((B =
        j && r.nodeId != null && r.viewerCanUpdate === !0
          ? () => w(r.nodeId ?? null)
          : void 0),
      (t[41] = j),
      (t[42] = r.nodeId),
      (t[43] = r.viewerCanUpdate),
      (t[44] = B))
    : (B = t[44]);
  let V;
  t[45] === j
    ? (V = t[46])
    : ((V = j ? (e) => w(e.nodeId ?? null) : void 0), (t[45] = j), (t[46] = V));
  let H;
  t[47] !== n ||
  t[48] !== m ||
  t[49] !== M ||
  t[50] !== u ||
  t[51] !== g ||
  t[52] !== d
    ? ((H =
        m || n == null || u == null || M == null || d === `pull_request_board`
          ? void 0
          : () => {
              (Qe(g, `code`), Ve(g, { account: n, pullRequest: u }, M));
            }),
      (t[47] = n),
      (t[48] = m),
      (t[49] = M),
      (t[50] = u),
      (t[51] = g),
      (t[52] = d),
      (t[53] = H))
    : (H = t[53]);
  let U;
  t[54] !== j || t[55] !== r.body
    ? ((U = j
        ? () => {
            (E(!0),
              ee(
                `${r.body
                  .split(
                    `
`,
                  )
                  .map(pn).join(`
`)}\n\n`,
              ));
          }
        : void 0),
      (t[54] = j),
      (t[55] = r.body),
      (t[56] = U))
    : (U = t[56]);
  let ce = v || k,
    W = !m && M != null,
    ue = m ? `inline` : `default`,
    G = r.url ?? void 0,
    K;
  t[57] !== n ||
  t[58] !== r.nodeId ||
  t[59] !== r.rawBody ||
  t[60] !== r.type ||
  t[61] !== C ||
  t[62] !== u ||
  t[63] !== d ||
  t[64] !== f
    ? ((K = (e, t, i) => {
        let a = t ? i?.nodeId : r.nodeId;
        return C != null && a === C && n != null && u != null
          ? (0, _n.jsx)(`div`, {
              className: t ? void 0 : `ps-11.5 pe-3 pt-2 pb-2.5`,
              children: (0, _n.jsx)(nn, {
                account: n,
                editTarget: {
                  commentType: t ? `review_comment` : r.type,
                  nodeId: a,
                },
                initialBody: (t ? i?.rawBody : r.rawBody) ?? e,
                pullRequest: u,
                source: d,
                workspaceRequest: f,
                onCancel: () => w(null),
                onSuccess: () => w(null),
              }),
            })
          : (0, _n.jsx)(xt, {
              request:
                n != null && u != null ? { account: n, pullRequest: u } : null,
              allowBasicHtml: !0,
              textStyle: { kind: `small` },
              className: `[&_details]:mt-3 [&_details]:rounded-[14px] [&_details]:border [&_details]:border-border/16 [&_details]:bg-surface-secondary/40 [&_details]:px-3.5 [&_details]:py-3 [&_summary]:cursor-interaction [&_summary]:font-medium [&_summary]:text-default`,
              cwd: null,
              children: e,
            });
      }),
      (t[57] = n),
      (t[58] = r.nodeId),
      (t[59] = r.rawBody),
      (t[60] = r.type),
      (t[61] = C),
      (t[62] = u),
      (t[63] = d),
      (t[64] = f),
      (t[65] = K))
    : (K = t[65]);
  let de;
  t[66] !== r.authorAvatarUrl ||
  t[67] !== r.authorLogin ||
  t[68] !== r.body ||
  t[69] !== r.createdAt ||
  t[70] !== r.replies ||
  t[71] !== N ||
  t[72] !== M ||
  t[73] !== F ||
  t[74] !== I ||
  t[75] !== L ||
  t[76] !== R ||
  t[77] !== z ||
  t[78] !== B ||
  t[79] !== V ||
  t[80] !== H ||
  t[81] !== U ||
  t[82] !== ce ||
  t[83] !== W ||
  t[84] !== ue ||
  t[85] !== G ||
  t[86] !== K ||
  t[87] !== P ||
  t[88] !== oe ||
  t[89] !== se
    ? ((de = (0, _n.jsx)(Ne, {
        authorAvatarUrl: r.authorAvatarUrl,
        authorLogin: r.authorLogin,
        body: r.body,
        comment: P,
        createdAt: r.createdAt,
        defaultCollapsed: oe,
        diffHunk: se,
        diffHunkPosition: N,
        fileName: F,
        headerAccessory: I,
        metadataAccessory: L,
        onDelete: R,
        onDeleteReply: z,
        onEdit: B,
        onEditReply: V,
        onOpenFile: H,
        onQuoteReply: U,
        preventCollapse: ce,
        position: M,
        replies: r.replies,
        showDiffLocation: W,
        surfaceVariant: ue,
        url: G,
        renderBody: K,
      })),
      (t[66] = r.authorAvatarUrl),
      (t[67] = r.authorLogin),
      (t[68] = r.body),
      (t[69] = r.createdAt),
      (t[70] = r.replies),
      (t[71] = N),
      (t[72] = M),
      (t[73] = F),
      (t[74] = I),
      (t[75] = L),
      (t[76] = R),
      (t[77] = z),
      (t[78] = B),
      (t[79] = V),
      (t[80] = H),
      (t[81] = U),
      (t[82] = ce),
      (t[83] = W),
      (t[84] = ue),
      (t[85] = G),
      (t[86] = K),
      (t[87] = P),
      (t[88] = oe),
      (t[89] = se),
      (t[90] = de))
    : (de = t[90]);
  let q = de;
  if (x == null || n == null || u == null) return q;
  let fe =
      x === r.nodeId && r.type === `comment` ? `comment` : `review_comment`,
    J;
  t[91] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = () => S(null)), (t[91] = J))
    : (J = t[91]);
  let pe;
  t[92] !== n ||
  t[93] !== x ||
  t[94] !== u ||
  t[95] !== d ||
  t[96] !== fe ||
  t[97] !== f
    ? ((pe = (0, _n.jsx)(ln, {
        account: n,
        commentType: fe,
        nodeId: x,
        pullRequest: u,
        source: d,
        workspaceRequest: f,
        onClose: J,
      })),
      (t[92] = n),
      (t[93] = x),
      (t[94] = u),
      (t[95] = d),
      (t[96] = fe),
      (t[97] = f),
      (t[98] = pe))
    : (pe = t[98]);
  let Y;
  return (
    t[99] !== q || t[100] !== pe
      ? ((Y = (0, _n.jsxs)(_n.Fragment, { children: [q, pe] })),
        (t[99] = q),
        (t[100] = pe),
        (t[101] = Y))
      : (Y = t[101]),
    Y
  );
}
function pn(e) {
  return `> ${e}`;
}
var mn, hn, gn, _n;
function vn() {
  return (vn = e(() => {
    ((mn = q()),
      j(),
      z(),
      (hn = t(W(), 1)),
      (gn = I()),
      x(),
      Fe(),
      Be(),
      it(),
      He(),
      C(),
      jt(),
      cn(),
      dn(),
      Ge(),
      (_n = R()));
  }))();
}
export {
  Ze as S,
  rt as _,
  cn as a,
  Ye as b,
  zt as c,
  jt as d,
  it as f,
  nt as g,
  tt as h,
  an as i,
  Bt as l,
  et as m,
  vn as n,
  Qt as o,
  $e as p,
  nn as r,
  tn as s,
  fn as t,
  xt as u,
  Qe as v,
  Xe as x,
  Je as y,
};
//# sourceMappingURL=pull-request-comment-61ee9eebcae7.js.map
