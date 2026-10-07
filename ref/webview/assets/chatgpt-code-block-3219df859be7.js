const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chatgpt-code-block-editor-e73d27b7e49e.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./chatgpt-code-block-editor-12aa8c5d123b.js",
      "./dist-83074df72a1b.js",
      "./dist-c49309ceeb35.js",
      "./dist-33bbf047d197.js",
      "./text-file-editor-search-panel-a96657bdcd4d.js",
      "./text-file-editor-search-panel-875fcdb810ae.css",
      "./chatgpt-code-block-editor-theme-33d09d3241db.js",
      "./chatgpt-code-block-highlighting-6ab4e3b2e289.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./languages-b1f6088dcb8b.js",
      "./preview-9c37cad34e41.js",
      "./preview-1d44bfe36f6d.js",
      "./image-2e0d9ab34797.js",
      "./chunk-ZW26E7AF-c8fea83f7f61.js",
      "./visualization-theme-5e6eb0bf8790.js",
      "./chart-colors-7214911051c2.js",
      "./entry-582ce2638eec.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $rt as r,
  $un as i,
  A4 as a,
  BS as o,
  BT as s,
  Bvt as c,
  D$ as l,
  D6 as u,
  E6 as d,
  FE as f,
  Fh as p,
  GJt as m,
  Gvt as h,
  HMt as g,
  Hcn as _,
  IE as v,
  K4 as y,
  KJt as b,
  Let as x,
  ME as S,
  MKt as C,
  Nin as w,
  Nw as T,
  Oin as E,
  P$ as D,
  PE as O,
  Ph as k,
  Pw as A,
  QT as j,
  Qrt as ee,
  Qun as M,
  Rin as te,
  TE as N,
  UPt as P,
  Ucn as F,
  VS as I,
  WMt as ne,
  XT as re,
  YMt as L,
  YPt as ie,
  ZRt as R,
  _7t as ae,
  _E as z,
  a5 as oe,
  aS as se,
  cE as B,
  cfn as V,
  eln as H,
  f7t as U,
  hE as ce,
  iS as W,
  j4 as le,
  lE as ue,
  m7t as de,
  mg as fe,
  nMt as pe,
  o5 as me,
  oMt as he,
  oS as G,
  pg as ge,
  q4 as _e,
  rS as ve,
  sVt as ye,
  sfn as K,
  tS as q,
  vtt as J,
  wE as be,
  wqt as xe,
  y7t as Se,
  zT as Y,
} from "./app-shared-122c56612a72.js";
import { n as Ce, r as we } from "./dist-c49309ceeb35.js";
import {
  $fn as Te,
  Akn as Ee,
  BC as De,
  Fqt as Oe,
  G1t as ke,
  Gfn as Ae,
  Ha as je,
  Ii as Me,
  Jln as Ne,
  Nqt as Pe,
  Ri as Fe,
  Ss as Ie,
  Ua as Le,
  W1t as Re,
  Wxn as ze,
  Yln as Be,
  ao as Ve,
  i3t as He,
  io as Ue,
  n3t as We,
  nc as Ge,
  oo as Ke,
  p8t as qe,
  r3t as Je,
  ro as Ye,
  so as Xe,
  t3t as Ze,
  tc as Qe,
  xs as $e,
  zC as et,
} from "./app-initial-69cd8dbddec5.js";
import {
  Gr as tt,
  Jr as nt,
  Kr as rt,
  Qr as it,
  Wr as at,
  Xr as ot,
  Yr as st,
  Zr as ct,
  qr as lt,
} from "./app-primary-1a9a7a89414a.js";
import { n as ut, t as dt } from "./link-copied-toast-6adfe4dfed19.js";
import { n as ft, t as pt } from "./inline-667f3ab7a373.js";
import {
  c as mt,
  l as ht,
} from "./visualization-sandbox-config-6b6f7f81aeb3.js";
import {
  n as gt,
  t as _t,
} from "./chatgpt-code-block-highlighting-6ab4e3b2e289.js";
import {
  i as vt,
  n as yt,
  r as bt,
  t as xt,
} from "./languages-b1f6088dcb8b.js";
import { n as St, t as Ct } from "./document-card-483afa786869.js";
import {
  i as wt,
  n as Tt,
  r as Et,
  t as Dt,
} from "./chatgpt-mermaid-preview-actions-1f054fe15f9c.js";
function Ot(e) {
  let t = (0, kt.c)(18),
    { document: n } = e,
    r = de(l),
    i = ae(nt, n),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, At.jsx)(x, { className: `text-info` })), (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] !== n || t[2] !== i || t[3] !== r
    ? ((o =
        i == null
          ? null
          : (0, At.jsx)(S, {
              color: `primary`,
              size: `toolbar`,
              onClick: () => {
                let e = r.get(st, n);
                e != null &&
                  (r.set(lt, i.document, { before: i.before, after: e }),
                  tt(r, i.document));
              },
              children: (0, At.jsx)(w, {
                id: `chatgpt.latex.reviewConversationRevision`,
                defaultMessage: `Review revision`,
                description: `Offers a LaTeX document returned in chat as a proposed replacement for the document used in that request, requiring review before applying it.`,
              }),
            })),
      (t[1] = n),
      (t[2] = i),
      (t[3] = r),
      (t[4] = o))
    : (o = t[4]);
  let s;
  t[5] !== n || t[6] !== r
    ? ((s = () => tt(r, n)), (t[5] = n), (t[6] = r), (t[7] = s))
    : (s = t[7]);
  let c;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, At.jsx)(w, {
        id: `chatgpt.latex.openDocument`,
        defaultMessage: `Open document`,
        description: `Opens a generated LaTeX document in an editor beside the current ChatGPT conversation.`,
      })),
      (t[8] = c))
    : (c = t[8]);
  let u;
  t[9] === s
    ? (u = t[10])
    : ((u = (0, At.jsx)(S, {
        color: `secondary`,
        size: `toolbar`,
        onClick: s,
        children: c,
      })),
      (t[9] = s),
      (t[10] = u));
  let d;
  t[11] !== o || t[12] !== u
    ? ((d = (0, At.jsxs)(`div`, {
        className: `flex flex-wrap gap-2`,
        children: [o, u],
      })),
      (t[11] = o),
      (t[12] = u),
      (t[13] = d))
    : (d = t[13]);
  let f;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, At.jsx)(`p`, {
        className: `px-4 pb-4 text-sm text-secondary select-none`,
        children: (0, At.jsx)(w, {
          id: `chatgpt.latex.documentCard.description`,
          defaultMessage: `LaTeX document · Edit, preview, and download PDF`,
          description: `Description of a LaTeX document card in a ChatGPT conversation. LaTeX and PDF are format names.`,
        }),
      })),
      (t[14] = f))
    : (f = t[14]);
  let p;
  return (
    t[15] !== n.title || t[16] !== d
      ? ((p = (0, At.jsx)(Ct, {
          icon: a,
          title: n.title,
          actions: d,
          children: f,
        })),
        (t[15] = n.title),
        (t[16] = d),
        (t[17] = p))
      : (p = t[17]),
    p
  );
}
var kt, At;
function jt() {
  return (jt = e(() => {
    ((kt = K()), U(), E(), O(), J(), D(), St(), rt(), at(), (At = H()));
  }))();
}
function Mt(e, t, n) {
  if (n.length === 0) return;
  let r = e[e.length - 1];
  r?.className === t ? (r.text += n) : e.push({ className: t, text: n });
}
function Nt(e) {
  return e.length === 0 ? [] : [{ className: null, text: e }];
}
function Pt(e, t, n, r) {
  if (n >= r) return [];
  let i = [],
    a = n;
  return (
    Ce(
      t,
      _t,
      (t, n, r) => {
        i.length > Lt ||
          (t > a && Mt(i, null, e.slice(a, t)),
          n > t && Mt(i, r, e.slice(t, n)),
          (a = n));
      },
      n,
      r,
    ),
    i.length > Lt
      ? Nt(e.slice(n, r))
      : (a < r && Mt(i, null, e.slice(a, r)),
        i.length > Lt ? Nt(e.slice(n, r)) : i)
  );
}
var Ft, It, Lt, Rt;
function zt() {
  return (zt = e(() => {
    (we(),
      gt(),
      vt(),
      (Ft = 500),
      (It = 65536),
      (Lt = 1e4),
      (Rt = class {
        code = ``;
        language;
        languageSupport = null;
        languageRequestId = 0;
        parsedCode = null;
        renderState = { code: ``, highlightedSegments: [], pending: !0 };
        languagePending = !1;
        timeout = null;
        listeners = new Set();
        getSnapshot = () => this.renderState;
        subscribe = (e) => (
          this.listeners.add(e),
          () => {
            (this.listeners.delete(e),
              this.listeners.size === 0 &&
                (this.cancelScheduledHighlight(),
                this.languageRequestId++,
                (this.language = void 0)));
          }
        );
        setInput(e, t, n) {
          let r = t !== this.language;
          if (((this.code = e), (this.language = t), r)) {
            ((this.parsedCode = null),
              this.cancelScheduledHighlight(),
              (this.languageSupport = t == null ? null : yt(t)));
            let e = ++this.languageRequestId;
            ((this.languagePending = t != null && this.languageSupport == null),
              t != null &&
                this.languageSupport == null &&
                xt(t).then((t) => {
                  e === this.languageRequestId &&
                    ((this.languageSupport = t),
                    (this.languagePending = !1),
                    this.highlightAllCode());
                }),
              this.highlightAllCode());
            return;
          }
          this.parser == null ||
          !n ||
          !e.startsWith(this.renderState.code) ||
          this.renderState.code.length === 0
            ? this.highlightAllCode()
            : e !== this.renderState.code &&
              this.timeout == null &&
              (this.timeout = setTimeout(() => {
                ((this.timeout = null), this.flushStreamingHighlights());
              }, Ft));
        }
        get parser() {
          return this.code.length <= It
            ? (this.languageSupport?.language.parser ?? null)
            : null;
        }
        cancelScheduledHighlight() {
          this.timeout != null &&
            (clearTimeout(this.timeout), (this.timeout = null));
        }
        updateRenderState(e) {
          this.renderState = {
            code: this.code,
            highlightedSegments: e,
            pending: this.languagePending,
          };
          for (let e of this.listeners) e();
        }
        highlightAllCode() {
          this.cancelScheduledHighlight();
          let e = this.parser;
          if (e == null) {
            ((this.parsedCode = null), this.updateRenderState(Nt(this.code)));
            return;
          }
          let t = e.parse(this.code);
          ((this.parsedCode = this.code),
            this.updateRenderState(Pt(this.code, t, 0, this.code.length)));
        }
        flushStreamingHighlights() {
          let e = this.parser,
            t = this.code,
            n = this.renderState.code.length;
          if (e == null || t.length <= n) {
            this.highlightAllCode();
            return;
          }
          let r = e.parse(t),
            i = this.parsedCode != null && t.startsWith(this.parsedCode);
          if (((this.parsedCode = t), !i || n === 0)) {
            this.updateRenderState(Pt(t, r, 0, t.length));
            return;
          }
          let a = this.renderState.highlightedSegments.map((e) => ({ ...e }));
          for (let e of Pt(t, r, n, t.length))
            if ((Mt(a, e.className, e.text), a.length > Lt)) {
              this.updateRenderState(Nt(t));
              return;
            }
          this.updateRenderState(a);
        }
      }));
  }))();
}
function Bt(e) {
  let t = (0, Ut.c)(35),
    {
      className: n,
      code: r,
      language: i,
      isStreaming: a,
      isFullscreen: o,
      wrapLines: s,
    } = e,
    c = a !== void 0 && a,
    l = o !== void 0 && o,
    u = s !== void 0 && s,
    [d] = (0, Wt.useState)(Ht),
    f = (0, Wt.useSyncExternalStore)(d.subscribe, d.getSnapshot, d.getSnapshot),
    p,
    m;
  (t[0] !== r || t[1] !== d || t[2] !== c || t[3] !== i
    ? ((p = () => {
        d.setInput(r, i ?? null, c);
      }),
      (m = [r, d, c, i]),
      (t[0] = r),
      (t[1] = d),
      (t[2] = c),
      (t[3] = i),
      (t[4] = p),
      (t[5] = m))
    : ((p = t[4]), (m = t[5])),
    (0, Wt.useEffect)(p, m));
  let h;
  t[6] !== r || t[7] !== f.code || t[8] !== f.highlightedSegments
    ? ((h = r.startsWith(f.code) ? f.highlightedSegments : []),
      (t[6] = r),
      (t[7] = f.code),
      (t[8] = f.highlightedSegments),
      (t[9] = h))
    : (h = t[9]);
  let g = h,
    v;
  t[10] !== r || t[11] !== f.code
    ? ((v = r.startsWith(f.code) ? r.slice(f.code.length) : r),
      (t[10] = r),
      (t[11] = f.code),
      (t[12] = v))
    : (v = t[12]);
  let y = v,
    b;
  t[13] === n
    ? (b = t[14])
    : ((b = _(`relative z-0 flex max-w-full`, n)), (t[13] = n), (t[14] = b));
  let x = f.pending || f.code !== r ? `` : void 0,
    S = u ? `overflow-x-hidden` : `overflow-x-auto`,
    C;
  t[15] === S
    ? (C = t[16])
    : ((C = _(
        `chatgpt-code-scrollport flex w-full items-stretch overscroll-x-contain`,
        S,
      )),
      (t[15] = S),
      (t[16] = C));
  let w = l ? `pt-3` : `pt-0`,
    T = u
      ? `min-w-0 whitespace-pre-wrap wrap-anywhere`
      : `min-w-max whitespace-pre`,
    E;
  t[17] !== w || t[18] !== T
    ? ((E = _(
        `m-0 flex-1 cursor-text px-4 pb-3 font-mono text-size-code text-default md:px-5`,
        je.ViewerContent,
        w,
        T,
      )),
      (t[17] = w),
      (t[18] = T),
      (t[19] = E))
    : (E = t[19]);
  let D;
  t[20] === g ? (D = t[21]) : ((D = g.map(Vt)), (t[20] = g), (t[21] = D));
  let O;
  t[22] !== D || t[23] !== y
    ? ((O = (0, Gt.jsxs)(`code`, { children: [D, y] })),
      (t[22] = D),
      (t[23] = y),
      (t[24] = O))
    : (O = t[24]);
  let k;
  t[25] !== E || t[26] !== O
    ? ((k = (0, Gt.jsx)(`pre`, { className: E, children: O })),
      (t[25] = E),
      (t[26] = O),
      (t[27] = k))
    : (k = t[27]);
  let A;
  t[28] !== C || t[29] !== k
    ? ((A = (0, Gt.jsx)(`div`, { className: C, children: k })),
      (t[28] = C),
      (t[29] = k),
      (t[30] = A))
    : (A = t[30]);
  let j;
  return (
    t[31] !== A || t[32] !== b || t[33] !== x
      ? ((j = (0, Gt.jsx)(`div`, {
          className: b,
          dir: `ltr`,
          "data-search-result-pending": x,
          children: A,
        })),
        (t[31] = A),
        (t[32] = b),
        (t[33] = x),
        (t[34] = j))
      : (j = t[34]),
    j
  );
}
function Vt(e, t) {
  return (0, Gt.jsx)(
    `span`,
    { className: e.className ?? void 0, children: e.text },
    t,
  );
}
function Ht() {
  return new Rt();
}
var Ut, Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    ((Ut = K()), F(), (Wt = V()), zt(), Le(), (Gt = H()));
  }))();
}
function qt(e) {
  let t = (0, Xt.c)(72),
    {
      className: n,
      autoFocus: r,
      code: i,
      language: a,
      isFullscreen: o,
      isReadonly: c,
      isStreaming: l,
      isPreviewing: u,
      useFixedInlineHeight: d,
      wrapLines: f,
      editorRef: p,
      editorStateRef: m,
      onChange: h,
      onBlur: g,
    } = e,
    v = r === void 0 || r,
    y = te(),
    b = s(),
    x = (0, X.useRef)(null),
    S = (0, X.useRef)(!0),
    C = (0, X.useRef)(l),
    w = (0, X.useRef)(i),
    T = (0, X.useRef)(!1),
    E = (0, X.useRef)(null),
    D = (0, X.useRef)(null),
    [O, k] = (0, X.useState)(null),
    [A, j] = (0, X.useState)(!1);
  !l && (O != null || A) && (k(null), j(!1));
  let ee = O != null && O !== i && !A,
    M;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = function () {
        ((S.current = !0), (T.current = !1), (D.current = null));
      }),
      (t[0] = M))
    : (M = t[0]);
  let N = M,
    P;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = function () {
        (E.current != null &&
          (window.cancelAnimationFrame(E.current), (E.current = null)),
          (D.current = null));
      }),
      (t[1] = P))
    : (P = t[1]);
  let F = P,
    I;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = function () {
        let e = x.current;
        return e == null
          ? (N(), !0)
          : Yt(e)
            ? (T.current && ((e.scrollTop = Jt(e)), F()), N(), !0)
            : ((S.current = !1), !1);
      }),
      (t[2] = I))
    : (I = t[2]);
  let ne = I,
    re;
  t[3] === i
    ? (re = t[4])
    : ((re = function () {
        ne() ? (k(null), j(!1)) : k((e) => e ?? i);
      }),
      (t[3] = i),
      (t[4] = re));
  let L = re,
    ie;
  t[5] === L
    ? (ie = t[6])
    : ((ie = function () {
        if (E.current != null) return;
        function e(t) {
          E.current = null;
          let n = x.current;
          if (n == null || !T.current) {
            D.current = null;
            return;
          }
          let r = Jt(n),
            i = r - n.scrollTop;
          if (Yt(n)) {
            ((n.scrollTop = r), L());
            return;
          }
          let a = D.current ?? t - 16,
            o = Math.min(en, Math.max(0, t - a));
          D.current = t;
          let s = i * (1 - Math.exp(-o / $t)),
            c = Math.sign(i) * Math.min(Math.abs(i), 1);
          ((n.scrollTop += Math.abs(s) < 1 ? c : s),
            (E.current = window.requestAnimationFrame(e)));
        }
        E.current = window.requestAnimationFrame(e);
      }),
      (t[5] = L),
      (t[6] = ie));
  let R = ie,
    ae;
  t[7] !== b || t[8] !== R
    ? ((ae = function () {
        let e = x.current;
        if (e != null && E.current == null) {
          if (b) {
            ((e.scrollTop = Jt(e)), N());
            return;
          }
          R();
        }
      }),
      (t[7] = b),
      (t[8] = R),
      (t[9] = ae))
    : (ae = t[9]);
  let z = ae,
    oe;
  t[10] === L
    ? (oe = t[11])
    : ((oe = function () {
        (j(!1), (T.current = !1), F(), L());
      }),
      (t[10] = L),
      (t[11] = oe));
  let se = oe,
    B;
  t[12] !== L || t[13] !== z
    ? ((B = function () {
        x.current != null && (j(!0), (T.current = !0), F(), z(), L());
      }),
      (t[12] = L),
      (t[13] = z),
      (t[14] = B))
    : (B = t[14]);
  let V = B,
    H;
  t[15] !== i || t[16] !== l || t[17] !== z
    ? ((H = () => {
        let e = C.current,
          t = w.current !== i;
        if (((C.current = l), (w.current = i), !l)) {
          let n = x.current;
          (n != null &&
            e &&
            (T.current || (t && S.current)) &&
            (n.scrollTop = Jt(n)),
            F(),
            N());
          return;
        }
        let n = x.current;
        if (n == null) {
          (N(), F());
          return;
        }
        (T.current
          ? z()
          : (F(), t && S.current && (n.scrollTop = n.scrollHeight)),
          ne());
      }),
      (t[15] = i),
      (t[16] = l),
      (t[17] = z),
      (t[18] = H))
    : (H = t[18]);
  let U = (0, X.useEffectEvent)(H),
    ce = (0, X.useEffectEvent)(F),
    W;
  t[19] === U
    ? (W = t[20])
    : ((W = () => {
        U();
      }),
      (t[19] = U),
      (t[20] = W));
  let le;
  (t[21] !== i || t[22] !== l
    ? ((le = [i, l]), (t[21] = i), (t[22] = l), (t[23] = le))
    : (le = t[23]),
    (0, X.useLayoutEffect)(W, le));
  let ue;
  t[24] === ce
    ? (ue = t[25])
    : ((ue = () => () => {
        ce();
      }),
      (t[24] = ce),
      (t[25] = ue));
  let de;
  (t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = []), (t[26] = de))
    : (de = t[26]),
    (0, X.useLayoutEffect)(ue, de));
  let fe;
  t[27] !== i || t[28] !== o || t[29] !== l || t[30] !== a || t[31] !== f
    ? ((fe = (0, Z.jsx)(Bt, {
        code: i,
        language: a,
        isStreaming: l,
        isFullscreen: o,
        wrapLines: f,
      })),
      (t[27] = i),
      (t[28] = o),
      (t[29] = l),
      (t[30] = a),
      (t[31] = f),
      (t[32] = fe))
    : (fe = t[32]);
  let pe = fe,
    me = o && `flex h-full min-h-0 w-full flex-col`,
    he = !o && d && `[container-type:inline-size]`,
    G;
  t[33] !== me || t[34] !== he
    ? ((G = _(`relative`, me, he)), (t[33] = me), (t[34] = he), (t[35] = G))
    : (G = t[35]);
  let ge = o && `flex h-full min-h-0 w-full flex-col overflow-y-auto`,
    _e = !o && u && `absolute inset-0 overflow-hidden`,
    ve = !o && d && je.InlineCodePane,
    ye = !o && d && `w-full overflow-x-hidden`,
    K = o && !u && `mx-auto grow`,
    q;
  t[36] !== n ||
  t[37] !== ge ||
  t[38] !== _e ||
  t[39] !== ve ||
  t[40] !== ye ||
  t[41] !== K
    ? ((q = _(ge, _e, ve, ye, K, n)),
      (t[36] = n),
      (t[37] = ge),
      (t[38] = _e),
      (t[39] = ve),
      (t[40] = ye),
      (t[41] = K),
      (t[42] = q))
    : (q = t[42]);
  let J = l ? se : void 0,
    be = l ? L : void 0,
    xe = l ? se : void 0,
    Se = l ? se : void 0,
    Y;
  t[43] !== v ||
  t[44] !== i ||
  t[45] !== p ||
  t[46] !== m ||
  t[47] !== o ||
  t[48] !== c ||
  t[49] !== a ||
  t[50] !== g ||
  t[51] !== h ||
  t[52] !== pe ||
  t[53] !== f
    ? ((Y = c
        ? pe
        : (0, Z.jsx)(X.Suspense, {
            fallback: (0, Z.jsxs)(Z.Fragment, {
              children: [
                (0, Z.jsx)(`span`, {
                  hidden: !0,
                  "data-search-result-pending": !0,
                }),
                pe,
              ],
            }),
            children: (0, Z.jsx)(Zt, {
              ref: p,
              className: o ? `h-full` : void 0,
              autoFocus: v,
              code: i,
              language: a,
              editorStateRef: m,
              wrapLines: f,
              onChange: h,
              onBlur: g,
            }),
          })),
      (t[43] = v),
      (t[44] = i),
      (t[45] = p),
      (t[46] = m),
      (t[47] = o),
      (t[48] = c),
      (t[49] = a),
      (t[50] = g),
      (t[51] = h),
      (t[52] = pe),
      (t[53] = f),
      (t[54] = Y))
    : (Y = t[54]);
  let Ce;
  t[55] !== q ||
  t[56] !== J ||
  t[57] !== be ||
  t[58] !== xe ||
  t[59] !== Se ||
  t[60] !== Y
    ? ((Ce = (0, Z.jsx)(`div`, {
        ref: x,
        className: q,
        onPointerDown: J,
        onScroll: be,
        onTouchMove: xe,
        onWheel: Se,
        children: Y,
      })),
      (t[55] = q),
      (t[56] = J),
      (t[57] = be),
      (t[58] = xe),
      (t[59] = Se),
      (t[60] = Y),
      (t[61] = Ce))
    : (Ce = t[61]);
  let we;
  t[62] === y
    ? (we = t[63])
    : ((we = y.formatMessage({
        id: `chatgpt.codeBlocks.editorPane.scrollToBottom`,
        defaultMessage: `Scroll to bottom`,
        description: `Accessible label for the button that returns to the latest code while ChatGPT is still generating a code block`,
      })),
      (t[62] = y),
      (t[63] = we));
  let Te = l && ee,
    Ee;
  t[64] !== V || t[65] !== we || t[66] !== Te
    ? ((Ee = (0, Z.jsx)(et, {
        className: `bottom-4`,
        label: we,
        show: Te,
        onClick: V,
      })),
      (t[64] = V),
      (t[65] = we),
      (t[66] = Te),
      (t[67] = Ee))
    : (Ee = t[67]);
  let De;
  return (
    t[68] !== G || t[69] !== Ce || t[70] !== Ee
      ? ((De = (0, Z.jsxs)(`div`, { className: G, children: [Ce, Ee] })),
        (t[68] = G),
        (t[69] = Ce),
        (t[70] = Ee),
        (t[71] = De))
      : (De = t[71]),
    De
  );
}
function Jt(e) {
  return Math.max(0, e.scrollHeight - e.clientHeight);
}
function Yt(e) {
  return Math.max(0, Jt(e) - e.scrollTop) <= Qt;
}
var Xt, X, Z, Zt, Qt, $t, en;
function tn() {
  return (tn = e(() => {
    ((Xt = K()),
      F(),
      (X = V()),
      E(),
      be(),
      De(),
      Y(),
      Kt(),
      Le(),
      (Z = H()),
      i(),
      (Zt = N(
        async () =>
          (
            await M(
              async () => {
                let { ChatGptCodeBlockEditor: e } = await import(
                  `./chatgpt-code-block-editor-e73d27b7e49e.js`
                );
                return { ChatGptCodeBlockEditor: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14,
              ]),
              import.meta.url,
            )
          ).ChatGptCodeBlockEditor,
        {
          suspendToParent: !0,
          errorFallback: ({ code: e, language: t, wrapLines: n }) =>
            (0, Z.jsx)(Bt, { code: e, language: t, wrapLines: n }),
        },
      )),
      (Qt = 3),
      ($t = 75),
      (en = 64));
  }))();
}
function nn(e) {
  let t = (0, rn.c)(42),
    {
      codeBlockIndex: n,
      codeBlockType: r,
      language: i,
      messageId: a,
      serverConversationId: o,
      userEditedCodeBlock: s,
    } = e,
    l = de(m),
    u = te(),
    d = (0, an.useId)(),
    [f, p] = (0, an.useState)(``),
    [h, g] = (0, an.useState)(!1),
    [_, v] = (0, an.useState)(!1),
    [y, b] = (0, an.useState)(!1),
    x;
  t[0] === u
    ? (x = t[1])
    : ((x = u.formatMessage({
        id: `chatgpt.codeBlocks.feedback.open`,
        defaultMessage: `Give feedback`,
        description: `Accessible label and visible action text for opening or submitting written feedback about a chart or interactive app shown in a ChatGPT code block`,
      })),
      (t[0] = u),
      (t[1] = x));
  let C = x;
  if (y) return null;
  let T;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Q.jsx)(ce, { icon: { 16: oe, 20: me } })), (t[2] = T))
    : (T = t[2]);
  let E;
  t[3] === C
    ? (E = t[4])
    : ((E = (0, Q.jsx)(se, {
        asChild: !0,
        children: (0, Q.jsx)(S, {
          "aria-label": C,
          color: `ghostActive`,
          size: `imageToolbar`,
          uniform: !0,
          children: T,
        }),
      })),
      (t[3] = C),
      (t[4] = E));
  let D;
  t[5] !== n ||
  t[6] !== r ||
  t[7] !== f ||
  t[8] !== _ ||
  t[9] !== i ||
  t[10] !== a ||
  t[11] !== l ||
  t[12] !== o ||
  t[13] !== s
    ? ((D = (e) => {
        e.preventDefault();
        let t = f.trim();
        t &&
          !_ &&
          (v(!0),
          c
            .safePost(`/conversation/message/code-blocks/feedback`, {
              requestBody: {
                code_block_index: String(n),
                code_block_type: r,
                conversation_id: o,
                feedback: t,
                language: i,
                message_id: a,
                user_edited_code_block: s,
              },
            })
            .then(() => {
              (b(!0),
                g(!1),
                l.get(ie).success(
                  (0, Q.jsx)(w, {
                    id: `chatgpt.codeBlocks.feedback.success`,
                    defaultMessage: `Your feedback has been submitted`,
                    description: `Success toast shown after submitting written feedback about a chart or interactive app generated in a ChatGPT code block`,
                  }),
                ));
            })
            .catch(() => {
              l.get(ie).danger(
                (0, Q.jsx)(w, {
                  id: `chatgpt.codeBlocks.feedback.error`,
                  defaultMessage: `Couldn’t submit feedback`,
                  description: `Error toast shown when written feedback about a chart or interactive app generated in a ChatGPT code block cannot be submitted`,
                }),
                {
                  errorAnalytics: {
                    toastId: `chatgpt.codeBlocks.feedback.error`,
                  },
                },
              );
            })
            .finally(() => v(!1)));
      }),
      (t[5] = n),
      (t[6] = r),
      (t[7] = f),
      (t[8] = _),
      (t[9] = i),
      (t[10] = a),
      (t[11] = l),
      (t[12] = o),
      (t[13] = s),
      (t[14] = D))
    : (D = t[14]);
  let O;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Q.jsx)(W, {
        children: (0, Q.jsx)(w, {
          id: `chatgpt.codeBlocks.feedback.title`,
          defaultMessage: `This is a visualization, a new feature we’re testing`,
          description: `Heading of a feedback popover that explains a chart or interactive app in a ChatGPT code block is an experimental visualization`,
        }),
      })),
      (t[15] = O))
    : (O = t[15]);
  let k;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Q.jsx)(w, {
        id: `chatgpt.codeBlocks.feedback.description`,
        defaultMessage: `Tell us what’s working and what’s not about this visualization. The more specific the feedback, the better.`,
        description: `Field label asking a ChatGPT user to describe positive or negative feedback about a chart or interactive app shown inside a code block`,
      })),
      (t[16] = k))
    : (k = t[16]);
  let A;
  t[17] === d
    ? (A = t[18])
    : ((A = (0, Q.jsx)(`label`, { htmlFor: d, children: k })),
      (t[17] = d),
      (t[18] = A));
  let j;
  t[19] === u
    ? (j = t[20])
    : ((j = u.formatMessage({
        id: `chatgpt.codeBlocks.feedback.placeholder`,
        defaultMessage: `What did you like or dislike about this visualization?`,
        description: `Placeholder for the multiline feedback field about a chart or interactive app shown in a ChatGPT code block`,
      })),
      (t[19] = u),
      (t[20] = j));
  let ee;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (e) => p(e.target.value)), (t[21] = ee))
    : (ee = t[21]);
  let M;
  t[22] !== f || t[23] !== d || t[24] !== j
    ? ((M = (0, Q.jsx)(Ne, {
        autoFocus: !0,
        id: d,
        name: `block-feedback-text`,
        placeholder: j,
        rows: 3,
        value: f,
        onChange: ee,
      })),
      (t[22] = f),
      (t[23] = d),
      (t[24] = j),
      (t[25] = M))
    : (M = t[25]);
  let N;
  t[26] !== f || t[27] !== _
    ? ((N = !f.trim() || _), (t[26] = f), (t[27] = _), (t[28] = N))
    : (N = t[28]);
  let P;
  t[29] !== C || t[30] !== _ || t[31] !== N
    ? ((P = (0, Q.jsx)(S, {
        color: `secondary`,
        disabled: N,
        loading: _,
        size: `compact`,
        type: `submit`,
        children: C,
      })),
      (t[29] = C),
      (t[30] = _),
      (t[31] = N),
      (t[32] = P))
    : (P = t[32]);
  let F;
  t[33] !== M || t[34] !== P || t[35] !== D || t[36] !== A
    ? ((F = (0, Q.jsx)(ve, {
        align: `end`,
        side: `top`,
        children: (0, Q.jsxs)(`form`, {
          className: `flex flex-col gap-2 p-2`,
          onSubmit: D,
          children: [O, A, M, P],
        }),
      })),
      (t[33] = M),
      (t[34] = P),
      (t[35] = D),
      (t[36] = A),
      (t[37] = F))
    : (F = t[37]);
  let I;
  return (
    t[38] !== h || t[39] !== F || t[40] !== E
      ? ((I = (0, Q.jsxs)(q, { open: h, onOpenChange: g, children: [E, F] })),
        (t[38] = h),
        (t[39] = F),
        (t[40] = E),
        (t[41] = I))
      : (I = t[41]),
    I
  );
}
var rn, an, Q;
function on() {
  return (on = e(() => {
    ((rn = K()),
      U(),
      (an = V()),
      E(),
      h(),
      O(),
      J(),
      G(),
      z(),
      Be(),
      P(),
      b(),
      (Q = H()));
  }))();
}
function sn({ spec: e, mode: t }) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        background: white;
      }

      #vis {
        width: 100%;
        height: 100%;
        overflow: auto;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 8px;
        box-sizing: border-box;
      }

      #vis > .vega-embed {
        max-width: 100%;
        max-height: 100%;
      }

      #vis svg,
      #vis canvas {
        max-width: 100%;
        max-height: 100%;
      }

      pre {
        margin: 0;
        padding: 16px;
        white-space: pre-wrap;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
        font-size: 12px;
      }
    </style>
    <script src="${cn}"><\/script>
    <script src="${ln}"><\/script>
    <script src="${un}"><\/script>
  </head>
  <body>
    <div id="vis"></div>
    <script>
      (() => {
        const container = document.getElementById("vis");
        if (!container) return;

        const showError = (message) => {
          container.innerHTML = "<pre>" + message + "</pre>";
        };

        if (typeof window.vegaEmbed !== "function") {
          showError("Vega runtime failed to load.");
          return;
        }

        let spec;
        try {
          spec = JSON.parse(decodeURIComponent(${JSON.stringify(encodeURIComponent(e))}));
        } catch (error) {
          showError("Invalid Vega spec JSON.");
          console.error(error);
          return;
        }

        const mode = ${JSON.stringify(t)};
        const schemaByMode = {
          vega: "https://vega.github.io/schema/vega/v5.json",
          "vega-lite": "https://vega.github.io/schema/vega-lite/v5.json",
        };

        if (
          spec &&
          typeof spec === "object" &&
          !Object.prototype.hasOwnProperty.call(spec, "$schema")
        ) {
          spec.$schema = schemaByMode[mode];
        }

        window
          .vegaEmbed("#vis", spec, {
            mode,
            actions: false,
            renderer: "svg",
          })
          .catch((error) => {
            showError("Unable to render Vega chart.");
            console.error(error);
          });
      })();
    <\/script>
  </body>
</html>`;
}
var cn, ln, un;
function dn() {
  return (dn = e(() => {
    ((cn = `https://cdn.jsdelivr.net/npm/vega@5/build/vega.min.js`),
      (ln = `https://cdn.jsdelivr.net/npm/vega-lite@5/build/vega-lite.min.js`),
      (un = `https://cdn.jsdelivr.net/npm/vega-embed@6/build/vega-embed.min.js`));
  }))();
}
function fn(e, t) {
  let n = e?.trim().toLowerCase(),
    r = hn.test(t);
  switch (n) {
    case `html`:
    case `xhtml`:
      return r ? `svg` : `html`;
    case `xml`:
      return r ? `svg` : null;
    case `svg`:
    case `mermaid`:
    case `recharts`:
    case `threejs`:
    case `vega`:
    case `vega-lite`:
      return n;
    case `vegalite`:
      return `vega-lite`;
    case `json`: {
      let e = gn.exec(t)?.[1];
      return e === `vega` || e === `vega-lite` ? e : null;
    }
    case `react`:
      return mn.test(t) ? `react` : null;
    case `js`:
    case `jsx`:
    case `mjs`:
    case `cjs`:
    case `javascript`:
    case `ts`:
    case `tsx`:
    case `cts`:
    case `mts`:
    case `typescript`:
      return /(?:['"]react['"])/.test(t) && mn.test(t) ? `react` : null;
    case void 0:
      return r ? `svg` : null;
    default:
      return null;
  }
}
function pn(e, t) {
  if (e === `html`) return t;
  if (e === `vega` || e === `vega-lite`) return sn({ mode: e, spec: t });
  let n = JSON.stringify(t).replaceAll(`<`, `\\u003c`),
    r = e === `recharts` || /from\s+["']recharts["']/.test(t),
    i = e === `threejs` || /from\s+["']three["']/.test(t);
  return `<div id="chatgpt-code-block-preview"></div>
<script src="https://cdn.jsdelivr.net/npm/@babel/standalone@7/babel.min.js"><\/script>
<script type="module">
import React from "https://esm.sh/react@19";
import * as ReactDOM from "https://esm.sh/react-dom@19/client";
${r ? `import * as Recharts from "https://esm.sh/recharts@3?deps=react@19,react-dom@19";` : `const Recharts={};`}
${i ? `import * as THREE from "https://esm.sh/three@0.179";` : `const THREE={};`}
const source=${n};
const transformed=Babel.transform(source,{filename:"preview.tsx",presets:[["react",{runtime:"classic"}],["typescript",{isTSX:true,allExtensions:true}]],plugins:["transform-modules-commonjs"]}).code;
const module={exports:{}};
const require=(name)=>name==="react"?React:name==="react-dom"||name==="react-dom/client"?ReactDOM:name==="recharts"?Recharts:name==="three"?THREE:(()=>{throw new Error("Unsupported preview dependency: "+name)})();
new Function("React","ReactDOM","Recharts","THREE","module","exports","require",transformed)(React,ReactDOM,Recharts,THREE,module,module.exports,require);
const Component=module.exports.default;
if(typeof Component==="function")ReactDOM.createRoot(document.getElementById("chatgpt-code-block-preview")).render(React.createElement(Component));
// Match Classic's React initialization grace period before reporting success.
// https://github.com/openai/openai/blob/master/chatgpt/web-sandbox/src/react/get-index-file.ts
requestAnimationFrame(()=>requestAnimationFrame(()=>{
  void globalThis.openai.callTool("${mt}",{}).catch(()=>{});
}));
<\/script>`;
}
var mn, hn, gn;
function _n() {
  return (_n = e(() => {
    (ht(),
      dn(),
      (mn = /\bexport\s+default\b/),
      (hn =
        /^\uFEFF?\s*(?:<\?xml\b[\s\S]*?\?>\s*)?(?:<!doctype\s+svg\b[^>]*>\s*)?<svg\b/i),
      (gn =
        /["']\$schema["']\s*:\s*["']https:\/\/vega\.github\.io\/schema\/(vega-lite|vega)\/v\d+(?:\.\d+)?\.json["']/i));
  }))();
}
function vn(e) {
  let t = (0, yn.c)(55),
    {
      code: n,
      codeBlockIndex: r,
      hostId: i,
      isCodeFenceOpen: a,
      mermaidDiagramId: o,
      onFailure: s,
      onMermaidCodeChange: c,
      onMermaidCodeBlur: l,
      previewLanguage: u,
      previewRef: d,
      threadId: f,
      title: p,
      turnId: m,
    } = e,
    h = te(),
    g = (0, xn.useRef)(null),
    v;
  t[0] !== n || t[1] !== s || t[2] !== u
    ? ((v = (e) => {
        (g.current?.code !== n || g.current.previewLanguage !== u) &&
          ((g.current = { code: n, previewLanguage: u }),
          e === `failure` && s?.());
      }),
      (t[0] = n),
      (t[1] = s),
      (t[2] = u),
      (t[3] = v))
    : (v = t[3]);
  let y = v,
    b;
  t[4] !== u || t[5] !== y
    ? ((b = (e) => {
        let { signal: t } = e;
        return {
          onReady: () => {
            !t.aborted && u === `html` && y(`success`);
          },
          onComplete: () => {
            !t.aborted &&
              (u === `html` || u === `vega` || u === `vega-lite`) &&
              y(`success`);
          },
          onDocumentReady: () => {
            t.aborted || y(`success`);
          },
          onFailure: () => {
            t.aborted || y(`failure`);
          },
          onContentMeasured: bn.default,
          onContentUpdated: bn.default,
        };
      }),
      (t[4] = u),
      (t[5] = y),
      (t[6] = b))
    : (b = t[6]);
  let x = ue(b),
    S;
  if (u === `svg`) {
    let e;
    t[7] === h
      ? (e = t[8])
      : ((e = h.formatMessage({
          id: `chatgpt.codeBlocks.svg.ariaLabel`,
          defaultMessage: `Image generated by the assistant`,
          description: `Accessible description of an SVG image preview rendered from a ChatGPT code block`,
        })),
        (t[7] = h),
        (t[8] = e));
    let r, i;
    t[9] === y
      ? ((r = t[10]), (i = t[11]))
      : ((r = () => y(`failure`)),
        (i = () => y(`success`)),
        (t[9] = y),
        (t[10] = r),
        (t[11] = i));
    let a;
    (t[12] !== n || t[13] !== e || t[14] !== r || t[15] !== i
      ? ((a = (0, Sn.jsx)(T, {
          alt: e,
          className: `block min-h-24 w-full object-contain`,
          onError: r,
          onLoad: i,
          svgString: n,
        })),
        (t[12] = n),
        (t[13] = e),
        (t[14] = r),
        (t[15] = i),
        (t[16] = a))
      : (a = t[16]),
      (S = a));
  } else if (u === `mermaid`) {
    let e;
    t[17] === a
      ? (e = t[18])
      : ((e = (0, Sn.jsx)(Ke, { isStreaming: a })), (t[17] = a), (t[18] = e));
    let r;
    t[19] !== n ||
    t[20] !== a ||
    t[21] !== o ||
    t[22] !== l ||
    t[23] !== c ||
    t[24] !== d ||
    t[25] !== y
      ? ((r = (0, Sn.jsx)(Cn, {
          ref: d,
          code: n,
          diagramId: o,
          isStreaming: a,
          onCodeChange: c,
          onCodeBlur: l,
          onRenderOutcome: y,
        })),
        (t[19] = n),
        (t[20] = a),
        (t[21] = o),
        (t[22] = l),
        (t[23] = c),
        (t[24] = d),
        (t[25] = y),
        (t[26] = r))
      : (r = t[26]);
    let i;
    (t[27] !== e || t[28] !== r
      ? ((i = (0, Sn.jsx)(xn.Suspense, { fallback: e, children: r })),
        (t[27] = e),
        (t[28] = r),
        (t[29] = i))
      : (i = t[29]),
      (S = i));
  } else {
    let e = `code-block-${r}.html`,
      a;
    t[30] === e ? (a = t[31]) : ((a = { path: e }), (t[30] = e), (t[31] = a));
    let o;
    t[32] === x
      ? (o = t[33])
      : ((o = () => ({ onRunStart: x })), (t[32] = x), (t[33] = o));
    let s;
    t[34] !== n || t[35] !== u
      ? ((s = pn(u, n)), (t[34] = n), (t[35] = u), (t[36] = s))
      : (s = t[36]);
    let c;
    t[37] === y
      ? (c = t[38])
      : ((c = (e) => {
          e === `failed` && y(`failure`);
        }),
        (t[37] = y),
        (t[38] = c));
    let l;
    (t[39] !== i ||
    t[40] !== a ||
    t[41] !== o ||
    t[42] !== s ||
    t[43] !== c ||
    t[44] !== f ||
    t[45] !== p ||
    t[46] !== m
      ? ((l = (0, Sn.jsx)(`div`, {
          className: `relative h-full w-full overflow-y-auto`,
          children: (0, Sn.jsx)(Me, {
            attributes: a,
            createRenderObserver: o,
            embeddedHtml: s,
            hostId: i,
            onEmbeddedStatusChange: c,
            presentation: `code-preview`,
            threadId: f,
            title: p,
            turnId: m,
          }),
        })),
        (t[39] = i),
        (t[40] = a),
        (t[41] = o),
        (t[42] = s),
        (t[43] = c),
        (t[44] = f),
        (t[45] = p),
        (t[46] = m),
        (t[47] = l))
      : (l = t[47]),
      (S = l));
  }
  let C = u === `svg` && `min-h-24`,
    w = u !== `svg` && u !== `mermaid` && `aspect-video`,
    E;
  t[48] !== C || t[49] !== w
    ? ((E = _(`group pointer-events-auto flex w-full overflow-hidden`, C, w)),
      (t[48] = C),
      (t[49] = w),
      (t[50] = E))
    : (E = t[50]);
  let D;
  return (
    t[51] !== S || t[52] !== u || t[53] !== E
      ? ((D = (0, Sn.jsx)(`div`, {
          "data-code-block-preview-pane": u,
          className: E,
          children: S,
        })),
        (t[51] = S),
        (t[52] = u),
        (t[53] = E),
        (t[54] = D))
      : (D = t[54]),
    D
  );
}
var yn, bn, xn, Sn, Cn;
function wn() {
  return (wn = e(() => {
    ((yn = K()),
      F(),
      (bn = t(xe(), 1)),
      (xn = V()),
      E(),
      B(),
      Fe(),
      A(),
      _n(),
      Xe(),
      (Sn = H()),
      i(),
      (Cn = (0, xn.lazy)(async () => ({
        default: (
          await M(
            async () => {
              let { ChatGptMermaidPreview: e } = await import(
                `./preview-9c37cad34e41.js`
              );
              return { ChatGptMermaidPreview: e };
            },
            __vite__mapDeps([15, 1, 2, 3, 16, 12, 13, 17, 18, 19, 20]),
            import.meta.url,
          )
        ).ChatGptMermaidPreview,
      }))));
  }))();
}
function Tn(e) {
  let t = (0, En.c)(23),
    {
      codeBlockIndex: r,
      conversationId: i,
      language: a,
      messageId: s,
      serverConversationId: l,
    } = e,
    u = de(m),
    d = te(),
    [f, p] = (0, Dn.useState)(!1),
    h;
  t[0] === d
    ? (h = t[1])
    : ((h = d.formatMessage({
        id: `chatgpt.codeBlocks.share.ariaLabel`,
        defaultMessage: `Share code block`,
        description: `Accessible label and tooltip for a button that creates and copies a shareable read-only link to one code block in a ChatGPT conversation`,
      })),
      (t[0] = d),
      (t[1] = h));
  let g = h,
    _;
  t[2] !== r ||
  t[3] !== i ||
  t[4] !== a ||
  t[5] !== s ||
  t[6] !== u ||
  t[7] !== l
    ? ((_ = async () => {
        let e = await c.safePost(`/share/post`, {
          requestBody: {
            attachments_to_create: [
              {
                code_index: r,
                conversation_id: l,
                kind: `code_block`,
                message_id: s,
              },
            ],
          },
        });
        n(u, He, {
          conversationId: i,
          language: a,
          messageId: s,
          postId: e.post.id,
        });
        let t =
          e.post.permalink ??
          `https://chatgpt.com/s/${encodeURIComponent(e.post.id)}`;
        (await o(t)) && ut(u);
      }),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = s),
      (t[6] = u),
      (t[7] = l),
      (t[8] = _))
    : (_ = t[8]);
  let v = _,
    b;
  t[9] !== v || t[10] !== f || t[11] !== u
    ? ((b = () => {
        f ||
          (p(!0),
          v()
            .catch(() => {
              u.get(ie).danger(
                (0, On.jsx)(w, {
                  id: `chatgpt.codeBlocks.share.error`,
                  defaultMessage: `Failed to create share link`,
                  description: `Error toast displayed when a shareable code block link cannot be created`,
                }),
                {
                  errorAnalytics: { toastId: `chatgpt.codeBlocks.share.error` },
                },
              );
            })
            .finally(() => p(!1)));
      }),
      (t[9] = v),
      (t[10] = f),
      (t[11] = u),
      (t[12] = b))
    : (b = t[12]);
  let x;
  t[13] === f
    ? (x = t[14])
    : ((x = !f && (0, On.jsx)(ce, { icon: { 16: y, 20: _e } })),
      (t[13] = f),
      (t[14] = x));
  let C;
  t[15] !== f || t[16] !== g || t[17] !== b || t[18] !== x
    ? ((C = (0, On.jsx)(S, {
        "aria-label": g,
        color: `ghostActive`,
        disabled: f,
        loading: f,
        size: `imageToolbar`,
        uniform: !0,
        onClick: b,
        children: x,
      })),
      (t[15] = f),
      (t[16] = g),
      (t[17] = b),
      (t[18] = x),
      (t[19] = C))
    : (C = t[19]);
  let T;
  return (
    t[20] !== g || t[21] !== C
      ? ((T = (0, On.jsx)(re, { tooltipContent: g, children: C })),
        (t[20] = g),
        (t[21] = C),
        (t[22] = T))
      : (T = t[22]),
    T
  );
}
var En, Dn, On;
function kn() {
  return (kn = e(() => {
    ((En = K()),
      qe(),
      U(),
      (Dn = V()),
      E(),
      h(),
      O(),
      J(),
      z(),
      P(),
      j(),
      R(),
      b(),
      dt(),
      I(),
      (On = H()));
  }))();
}
var An;
function jn() {
  return (jn = e(() => {
    An = {
      arduino: { language: `cpp`, label: `Arduino` },
      ino: { language: `cpp`, label: `Arduino` },
      bash: { language: `bash`, label: `Bash` },
      sh: { language: `bash`, label: `Bash` },
      zsh: { language: `zsh`, label: `Zsh` },
      c: { language: `c`, label: `C` },
      h: { language: `c`, label: `C` },
      cpp: { language: `cpp`, label: `C++` },
      "c++": { language: `cpp`, label: `C++` },
      cc: { language: `cpp`, label: `C++` },
      cxx: { language: `cpp`, label: `C++` },
      "h++": { language: `cpp`, label: `C++` },
      hh: { language: `cpp`, label: `C++` },
      hpp: { language: `cpp`, label: `C++` },
      hxx: { language: `cpp`, label: `C++` },
      csharp: { language: `csharp`, label: `C#` },
      "c#": { language: `csharp`, label: `C#` },
      cs: { language: `csharp`, label: `C#` },
      css: { language: `css`, label: `CSS` },
      diff: { language: `other`, label: `Diff` },
      patch: { language: `other`, label: `Diff` },
      go: { language: `go`, label: `Go` },
      golang: { language: `go`, label: `Go` },
      graphql: { language: `other`, label: `GraphQL` },
      gql: { language: `other`, label: `GraphQL` },
      ini: { language: `other`, label: `INI` },
      toml: { language: `other`, label: `TOML` },
      java: { language: `java`, label: `Java` },
      jsp: { language: `html`, label: `JSP` },
      javascript: { language: `javascript`, label: `JavaScript` },
      js: { language: `javascript`, label: `JavaScript` },
      jsx: { language: `javascript`, label: `JavaScript` },
      mjs: { language: `javascript`, label: `JavaScript` },
      cjs: { language: `javascript`, label: `JavaScript` },
      json: { language: `json`, label: `JSON` },
      jsonc: { language: `json`, label: `JSON` },
      kotlin: { language: `kotlin`, label: `Kotlin` },
      kt: { language: `kotlin`, label: `Kotlin` },
      kts: { language: `kotlin`, label: `Kotlin` },
      latex: { language: `other`, label: `LaTeX` },
      tex: { language: `other`, label: `TeX` },
      less: { language: `css`, label: `Less` },
      lua: { language: `lua`, label: `Lua` },
      pluto: { language: `lua`, label: `Lua` },
      makefile: { language: `other`, label: `Makefile` },
      mak: { language: `other`, label: `Makefile` },
      make: { language: `other`, label: `Makefile` },
      mk: { language: `other`, label: `Makefile` },
      markdown: { language: `other`, label: `Markdown` },
      md: { language: `other`, label: `Markdown` },
      mkd: { language: `other`, label: `Markdown` },
      mkdown: { language: `other`, label: `Markdown` },
      mathematica: { language: `other`, label: `Mathematica` },
      mma: { language: `other`, label: `Mathematica` },
      wl: { language: `other`, label: `Wolfram Language` },
      wolfram: { language: `other`, label: `Wolfram Language` },
      matlab: { language: `other`, label: `MATLAB` },
      mermaid: { language: `mermaid`, label: `Mermaid` },
      nginx: { language: `other`, label: `Nginx` },
      nginxconf: { language: `other`, label: `Nginx` },
      objectivec: { language: `objectivec`, label: `Objective-C` },
      mm: { language: `objectivec`, label: `Objective-C` },
      "obj-c": { language: `objectivec`, label: `Objective-C` },
      "obj-c++": { language: `objectivec`, label: `Objective-C++` },
      objc: { language: `objectivec`, label: `Objective-C` },
      "objective-c++": { language: `objectivec`, label: `Objective-C++` },
      perl: { language: `perl`, label: `Perl` },
      pl: { language: `perl`, label: `Perl` },
      pm: { language: `perl`, label: `Perl` },
      pgsql: { language: `sql`, label: `PostgreSQL` },
      postgres: { language: `sql`, label: `PostgreSQL` },
      postgresql: { language: `sql`, label: `PostgreSQL` },
      php: { language: `php`, label: `PHP` },
      "php-template": { language: `php`, label: `PHP` },
      plaintext: { language: `other`, label: `Plain text`, inlineCopyOnly: !0 },
      text: { language: `other`, label: `Plain text`, inlineCopyOnly: !0 },
      txt: { language: `other`, label: `Plain text`, inlineCopyOnly: !0 },
      powershell: { language: `powershell`, label: `PowerShell` },
      ps: { language: `powershell`, label: `PowerShell` },
      ps1: { language: `powershell`, label: `PowerShell` },
      pwsh: { language: `powershell`, label: `PowerShell` },
      python: { language: `python`, label: `Python` },
      py: { language: `python`, label: `Python` },
      ipython: { language: `python`, label: `Python` },
      gyp: { language: `python`, label: `Python` },
      recharts: {
        language: `typescript`,
        label: `Recharts`,
        previewLanguage: `recharts`,
      },
      "python-repl": { language: `python`, label: `Python REPL` },
      pycon: { language: `python`, label: `Python REPL` },
      r: { language: `r`, label: `R` },
      ruby: { language: `ruby`, label: `Ruby` },
      rb: { language: `ruby`, label: `Ruby` },
      irb: { language: `ruby`, label: `Ruby` },
      gemspec: { language: `ruby`, label: `Ruby` },
      podspec: { language: `ruby`, label: `Ruby` },
      thor: { language: `ruby`, label: `Ruby` },
      rust: { language: `rust`, label: `Rust` },
      rs: { language: `rust`, label: `Rust` },
      scss: { language: `css`, label: `SCSS` },
      shell: { language: `bash`, label: `Shell` },
      console: { language: `bash`, label: `Shell` },
      shellsession: { language: `bash`, label: `Shell` },
      sql: { language: `sql`, label: `SQL` },
      swift: { language: `swift`, label: `Swift` },
      threejs: {
        language: `javascript`,
        label: `Three.js`,
        previewLanguage: `threejs`,
      },
      typescript: { language: `typescript`, label: `TypeScript` },
      ts: { language: `typescript`, label: `TypeScript` },
      tsx: { language: `typescript`, label: `TypeScript` },
      cts: { language: `typescript`, label: `TypeScript` },
      mts: { language: `typescript`, label: `TypeScript` },
      vega: { language: `vega`, label: `Vega` },
      "vega-lite": { language: `vega-lite`, label: `Vega-Lite` },
      vegalite: { language: `vega-lite`, label: `Vega-Lite` },
      vbnet: { language: `vb`, label: `VB.NET` },
      vb: { language: `vb`, label: `VB` },
      wasm: { language: `other`, label: `WebAssembly` },
      xml: { language: `xml`, label: `XML` },
      html: { language: `html`, label: `HTML` },
      xhtml: { language: `html`, label: `XHTML` },
      atom: { language: `xml`, label: `XML` },
      rss: { language: `xml`, label: `XML` },
      svg: { language: `xml`, label: `XML` },
      plist: { language: `xml`, label: `XML` },
      wsf: { language: `xml`, label: `XML` },
      xjb: { language: `xml`, label: `XML` },
      xsd: { language: `xml`, label: `XML` },
      xsl: { language: `xml`, label: `XML` },
      yaml: { language: `yaml`, label: `YAML` },
      yml: { language: `yaml`, label: `YAML` },
    };
  }))();
}
function Mn(e) {
  let t = (0, Pn.c)(76),
    {
      codeBlockIndex: i,
      codeBlockInfo: s,
      clipboardContent: l,
      content: p,
      editable: h,
      forceCodeBlockWordWrap: g,
      isCodeFenceOpen: v,
      isInteractive: y,
      language: b,
      stickyHeader: x,
      turnContext: C,
    } = e,
    w = h === void 0 || h,
    T = y === void 0 || y,
    E = de(m),
    D = te(),
    O = (0, Fn.useId)(),
    A = ae(Ee, C.conversationId),
    j = Se(Ve),
    ee = L(`3336871980`),
    M = ne(`110872417`),
    N = C.codeBlocks?.[String(i)],
    P;
  t[0] !== i || t[1] !== C.conversationId || t[2] !== C.messageId
    ? ((P =
        C.messageId == null
          ? null
          : {
              conversationId: C.conversationId,
              messageId: C.messageId,
              codeBlockIndex: i,
            }),
      (t[0] = i),
      (t[1] = C.conversationId),
      (t[2] = C.messageId),
      (t[3] = P))
    : (P = t[3]);
  let F = ae(ct, P),
    I = F ?? N?.content ?? p,
    R = F ?? N?.content ?? l ?? p,
    z = fn(b, I);
  N?.render_mode === `app_block` ? (z = `html`) : Ye(b, v) && (z = `mermaid`);
  let oe = N?.render_mode === `app_block` || /\bpreview\b/.test(s ?? ``),
    se = z === `svg` || z === `mermaid`,
    B = z != null && (se || !C.shouldBlockExternalEgress),
    V = b?.trim().toLowerCase(),
    H = V === `python` || V === `py`,
    U = !C.shouldBlockExternalEgress && A != null && C.messageId != null,
    W = w && T && !C.isReadOnly,
    ue =
      B &&
      (!v || z === `mermaid`) &&
      (se ||
        z === `vega` ||
        z === `vega-lite` ||
        oe ||
        (ee.get(`code_blocks_auto_preview`, !1) &&
          (z === `react` || (z === `html` && /<html(?:\s|>)/i.test(I))))),
    [me, he] = (0, Fn.useState)(null),
    G = me ?? (ue ? `preview` : `code`),
    ge = (0, Fn.useRef)(null),
    _e = (0, Fn.useRef)(0),
    ve = (0, Fn.useRef)(null),
    K = V === `latex` || V === `tex`,
    q = An[V ?? ``]?.language ?? V,
    J;
  t[4] !== D || t[5] !== b
    ? ((J = b == null ? void 0 : Re(b, D)), (t[4] = D), (t[5] = b), (t[6] = J))
    : (J = t[6]);
  let be = J,
    xe = be?.value ?? b,
    Y;
  t[7] !== D || t[8] !== b || t[9] !== be?.label || t[10] !== N?.title
    ? ((Y =
        N?.title ??
        (b === `html` ? b.toUpperCase() : be?.label) ??
        b ??
        D.formatMessage({
          id: `chatgpt.codeBlocks.language.fallback`,
          defaultMessage: `Code`,
          description: `Fallback header title for a ChatGPT code block when the fenced code does not specify a programming language`,
        })),
      (t[7] = D),
      (t[8] = b),
      (t[9] = be?.label),
      (t[10] = N?.title),
      (t[11] = Y))
    : (Y = t[11]);
  let Ce = Y,
    we = {
      clientPreviewable: B,
      conversationId: C.conversationId,
      language: b,
      messageId: C.messageId,
      modelPreviewable: oe,
    };
  if (N?.render_mode === `app_block`) {
    if (C.shouldBlockExternalEgress && C.renderRestrictedWidgets !== !0)
      return null;
    let e = N.content == null && v,
      n = C.isReadOnly || !T,
      r;
    t[12] !== I ||
    t[13] !== N.title ||
    t[14] !== e ||
    t[15] !== n ||
    t[16] !== C
      ? ((r = (0, $.jsx)(pt, {
          content: I,
          isStreaming: e,
          readOnly: n,
          title: N.title,
          turnContext: C,
        })),
        (t[12] = I),
        (t[13] = N.title),
        (t[14] = e),
        (t[15] = n),
        (t[16] = C),
        (t[17] = r))
      : (r = t[17]);
    let a;
    t[18] !== U ||
    t[19] !== M ||
    t[20] !== i ||
    t[21] !== v ||
    t[22] !== T ||
    t[23] !== A ||
    t[24] !== C.isReadOnly ||
    t[25] !== C.isStreaming ||
    t[26] !== C.messageId
      ? ((a =
          M &&
          T &&
          !C.isReadOnly &&
          !v &&
          !C.isStreaming &&
          U &&
          C.messageId != null
            ? (0, $.jsx)(nn, {
                codeBlockIndex: i,
                codeBlockType: `app_block`,
                language: `html`,
                messageId: C.messageId,
                serverConversationId: A,
                userEditedCodeBlock: !1,
              })
            : null),
        (t[18] = U),
        (t[19] = M),
        (t[20] = i),
        (t[21] = v),
        (t[22] = T),
        (t[23] = A),
        (t[24] = C.isReadOnly),
        (t[25] = C.isStreaming),
        (t[26] = C.messageId),
        (t[27] = a))
      : (a = t[27]);
    let o;
    return (
      t[28] !== r || t[29] !== a
        ? ((o = (0, $.jsxs)($.Fragment, { children: [r, a] })),
          (t[28] = r),
          (t[29] = a),
          (t[30] = o))
        : (o = t[30]),
      o
    );
  }
  let Te;
  t[31] !== U ||
  t[32] !== R.length ||
  t[33] !== E ||
  t[34] !== A ||
  t[35] !== C.conversationOrigin ||
  t[36] !== C.isTemporaryChat ||
  t[37] !== C.messageId ||
  t[38] !== C.suppressCopyTurnToClipboardAnalytics
    ? ((Te = () => {
        let e;
        (C.conversationOrigin === `tpp`
          ? (e = ye.CODEX_EXPANDED_SIDE_PANEL_PRODUCT_SURFACE_WORK)
          : (C.conversationOrigin ??
            (e = ye.CODEX_EXPANDED_SIDE_PANEL_PRODUCT_SURFACE_CHAT)),
          n(E, Ae, { characterCount: pe(R.length), productExperience: e }),
          !(
            C.isTemporaryChat ||
            C.suppressCopyTurnToClipboardAnalytics ||
            !U ||
            C.messageId == null
          ) &&
            c
              .safePost(`/conversation/implicit_message_feedback`, {
                requestBody: {
                  conversation_id: A,
                  feedback: {
                    feedback_type: `copy`,
                    selected_text_length: R.length,
                  },
                  location: `code-block`,
                  message_id: C.messageId,
                  source: `mouse`,
                },
              })
              .catch(Nn));
      }),
      (t[31] = U),
      (t[32] = R.length),
      (t[33] = E),
      (t[34] = A),
      (t[35] = C.conversationOrigin),
      (t[36] = C.isTemporaryChat),
      (t[37] = C.messageId),
      (t[38] = C.suppressCopyTurnToClipboardAnalytics),
      (t[39] = Te))
    : (Te = t[39]);
  let De = Te,
    Oe;
  t[40] === D
    ? (Oe = t[41])
    : ((Oe = D.formatMessage({
        id: `chatgpt.codeBlocks.preview.ariaLabel`,
        defaultMessage: `Preview`,
        description: `Accessible label and tooltip for a button that switches a ChatGPT code block from source code to its interactive preview`,
      })),
      (t[40] = D),
      (t[41] = Oe));
  let ke = Oe,
    Me;
  t[42] === D
    ? (Me = t[43])
    : ((Me = D.formatMessage({
        id: `chatgpt.codeBlocks.showCode.ariaLabel`,
        defaultMessage: `Code`,
        description: `Accessible label and tooltip for a button that switches an interactive ChatGPT code block from preview back to its source code`,
      })),
      (t[42] = D),
      (t[43] = Me));
  let Ne = Me,
    Fe;
  if (G === `preview` && B && z != null) {
    let e;
    t[44] !== W ||
    t[45] !== i ||
    t[46] !== v ||
    t[47] !== b ||
    t[48] !== E ||
    t[49] !== A ||
    t[50] !== C.conversationId ||
    t[51] !== C.messageId
      ? ((e =
          A != null && C.messageId != null && W && !v
            ? (e) => {
                C.messageId != null &&
                  E.get(ot, {
                    conversationId: C.conversationId,
                    messageId: C.messageId,
                    codeBlockIndex: i,
                  }).requestSave(e, b);
              }
            : void 0),
        (t[44] = W),
        (t[45] = i),
        (t[46] = v),
        (t[47] = b),
        (t[48] = E),
        (t[49] = A),
        (t[50] = C.conversationId),
        (t[51] = C.messageId),
        (t[52] = e))
      : (e = t[52]);
    let r;
    (t[53] !== W ||
    t[54] !== i ||
    t[55] !== E ||
    t[56] !== C.conversationId ||
    t[57] !== C.messageId
      ? ((r = () => {
          W &&
            C.messageId != null &&
            E.get(ot, {
              conversationId: C.conversationId,
              messageId: C.messageId,
              codeBlockIndex: i,
            }).flushSave();
        }),
        (t[53] = W),
        (t[54] = i),
        (t[55] = E),
        (t[56] = C.conversationId),
        (t[57] = C.messageId),
        (t[58] = r))
      : (r = t[58]),
      (Fe = (0, $.jsx)(vn, {
        code: I,
        codeBlockIndex: i,
        hostId: C.hostId,
        isCodeFenceOpen: v,
        mermaidDiagramId: O,
        onFailure: () => {
          n(E, We, {
            conversationId: A ?? C.conversationId,
            messageId: C.messageId,
            codeBlockLanguage: z,
            operation: `preview`,
            isEdited: I !== p,
          });
        },
        previewLanguage: z,
        previewRef: ve,
        onMermaidCodeChange: e,
        onMermaidCodeBlur: r,
        threadId: C.browserConversationId ?? C.conversationId,
        title: N?.title ?? ke,
        turnId: C.turnId,
      })));
  }
  let Le = U && !C.isStreaming,
    ze = (e) => {
      Et({
        code: I,
        language: b,
        previewLanguage: e,
        captureScreenshotDataUrl: async () =>
          ve.current?.captureScreenshotDataUrl() ?? null,
      }).catch(() => {
        E.get(ie).danger(
          D.formatMessage({
            id: `chatgpt.codeBlocks.download.error`,
            defaultMessage: `Couldn’t download preview`,
            description: `Error toast shown when exporting an interactive ChatGPT code-block preview or Mermaid diagram fails`,
          }),
          { errorAnalytics: { toastId: `code_block_preview_export_failed` } },
        );
      });
    };
  if (z === `mermaid` && G === `preview`) {
    let e;
    t[59] === I
      ? (e = t[60])
      : ((e = (e) => {
          if (e != null) return Ge(e, { text: I, highlight: `block` });
        }),
        (t[59] = I),
        (t[60] = e));
    let n = v
        ? null
        : (0, $.jsx)(Dt, {
            onDownload: () => ze(`mermaid`),
            onCopyCode: () => {
              o(R, void 0, De);
            },
            onExpand: () => {
              ve.current?.openFullscreen();
            },
          }),
      r = Fe,
      i;
    return (
      t[61] !== n || t[62] !== r || t[63] !== e
        ? ((i = (0, $.jsxs)(`div`, {
            ref: e,
            className: `group/app-widget relative`,
            "data-chatgpt-mermaid-preview": ``,
            children: [n, r],
          })),
          (t[61] = n),
          (t[62] = r),
          (t[63] = e),
          (t[64] = i))
        : (i = t[64]),
      i
    );
  }
  if (
    K &&
    W &&
    Le &&
    !v &&
    A != null &&
    C.messageId != null &&
    /\\begin\{document\}/.test(I)
  ) {
    let e;
    t[65] !== I || t[66] !== D || t[67] !== N?.title
      ? ((e =
          N?.title ??
          /\\title\{([^{}]+)\}/.exec(I)?.[1] ??
          D.formatMessage({
            id: `chatgpt.latex.untitled`,
            defaultMessage: `LaTeX document`,
            description: `Fallback title for a generated LaTeX document without a title.`,
          })),
        (t[65] = I),
        (t[66] = D),
        (t[67] = N?.title),
        (t[68] = e))
      : (e = t[68]);
    let n;
    return (
      t[69] !== I ||
      t[70] !== i ||
      t[71] !== A ||
      t[72] !== e ||
      t[73] !== C.conversationId ||
      t[74] !== C.messageId
        ? ((n = (0, $.jsx)(Ot, {
            document: {
              conversationId: C.conversationId,
              serverConversationId: A,
              messageId: C.messageId,
              codeBlockIndex: i,
              initialSource: I,
              title: e,
            },
          })),
          (t[69] = I),
          (t[70] = i),
          (t[71] = A),
          (t[72] = e),
          (t[73] = C.conversationId),
          (t[74] = C.messageId),
          (t[75] = n))
        : (n = t[75]),
      n
    );
  }
  let Be = (e, t, o) => {
    let s = W && H && U && o !== void 0 && o,
      c =
        G === `code` && q != null && bt(q)
          ? (0, $.jsx)(qt, {
              autoFocus: !1,
              code: I,
              language: q,
              isFullscreen: !1,
              isReadonly: !s,
              isStreaming: v,
              isPreviewing: !1,
              useFixedInlineHeight: !0,
              wrapLines: g || j,
              editorStateRef: ge,
              onBlur: () => {
                s &&
                  C.messageId != null &&
                  E.get(ot, {
                    conversationId: C.conversationId,
                    messageId: C.messageId,
                    codeBlockIndex: i,
                  }).flushSave();
              },
              onChange: (e) => {
                s &&
                  C.messageId != null &&
                  E.get(ot, {
                    conversationId: C.conversationId,
                    messageId: C.messageId,
                    codeBlockIndex: i,
                  }).requestSave(e, b);
              },
            })
          : Fe;
    return (0, $.jsx)(`div`, {
      className: _(
        Ie.CodeBlock,
        t != null && `rounded-(--radius-3xl-base) bg-surface-elevated`,
      ),
      children: (0, $.jsx)(k, {
        ref: (e) => {
          if (e != null) return Ge(e, { text: I, highlight: `block` });
        },
        actionButtons: (0, $.jsxs)($.Fragment, {
          children: [
            v ? (0, $.jsx)(f, { className: `icon-xs` }) : null,
            Le &&
            W &&
            B &&
            ee.get(`code_blocks_sharing_enabled`, !1) &&
            A != null &&
            C.messageId != null
              ? (0, $.jsx)(Tn, {
                  codeBlockIndex: i,
                  conversationId: C.conversationId,
                  language: b,
                  messageId: C.messageId,
                  serverConversationId: A,
                })
              : null,
            B && !v && G === `preview` && (z === `html` || z === `react`)
              ? (0, $.jsx)(re, {
                  tooltipContent: D.formatMessage({
                    id: `chatgpt.codeBlocks.download.ariaLabel`,
                    defaultMessage: `Download code`,
                    description: `Accessible label and tooltip for a button that downloads the source of an interactive ChatGPT code block`,
                  }),
                  children: (0, $.jsx)(S, {
                    "aria-label": D.formatMessage({
                      id: `chatgpt.codeBlocks.download.button.ariaLabel`,
                      defaultMessage: `Download code`,
                      description: `Accessible label for a button that downloads the source of an interactive ChatGPT code block`,
                    }),
                    color: `ghostActive`,
                    size: `imageToolbar`,
                    uniform: !0,
                    onClick: () => ze(z),
                    children: (0, $.jsx)(ce, { icon: { 16: a, 20: le } }),
                  }),
                })
              : null,
          ],
        }),
        alternateContent: H
          ? (0, $.jsxs)(`div`, {
              ref: (e) => {
                if (e == null) return;
                e.style.minHeight = `min(${_e.current}px, 56.25cqw)`;
                let t = new ResizeObserver((t) => {
                  let [n] = t;
                  n.contentRect.height > _e.current &&
                    ((_e.current = n.contentRect.height),
                    (e.style.minHeight = `min(${_e.current}px, 56.25cqw)`));
                });
                return (t.observe(e), () => t.disconnect());
              },
              className: `grid`,
              children: [
                (0, $.jsx)(`div`, {
                  className: _(
                    `col-start-1 row-start-1 min-w-0`,
                    t != null && `invisible`,
                  ),
                  "aria-hidden": t != null,
                  "data-markdown-copy": t == null ? void 0 : `exclude`,
                  inert: t != null,
                  children: c,
                }),
                t == null
                  ? null
                  : (0, $.jsx)(`div`, {
                      className: _(
                        `col-start-1 row-start-1 min-w-0 bg-surface-elevated`,
                        je.InlineCodePane,
                      ),
                      children: t,
                    }),
              ],
            })
          : c,
        clipboardContent: R,
        codeCopyText: t == null ? void 0 : I,
        codeClassName: g || j ? void 0 : `min-w-max`,
        codeContainerClassName: _(`chatgpt-code-scrollport`, je.InlineCodePane),
        content: I,
        isShowingPreview: G === `preview` || t != null,
        language: xe,
        onCopyCode: De,
        onToggleWrapCode:
          g || G !== `code` || t != null ? void 0 : () => E.set(Ve, !j),
        renderSvgAsImage: G !== `code`,
        shouldWrapCode: g || j,
        showCopyButton: !v && G !== `preview`,
        stickyHeader: x,
        title: Ce,
        trailingActionButtons: (0, $.jsxs)($.Fragment, {
          children: [
            B && !v
              ? (0, $.jsx)(re, {
                  tooltipContent: G === `preview` ? Ne : ke,
                  children: (0, $.jsx)(S, {
                    "aria-label": G === `preview` ? Ne : ke,
                    color: `ghostActive`,
                    size: `imageToolbar`,
                    uniform: !0,
                    onClick: () => {
                      if (G === `preview`) {
                        he(`code`);
                        return;
                      }
                      (n(E, Ze, we), he(`preview`));
                    },
                    children: (0, $.jsx)(ce, {
                      icon:
                        G === `preview`
                          ? { 16: d, 20: u }
                          : { assets: { 16: fe, 20: r } },
                    }),
                  }),
                })
              : null,
            e,
          ],
        }),
        wrapperClassName: `@container`,
      }),
    });
  };
  return T && H && !C.shouldBlockExternalEgress
    ? (0, $.jsx)(Pe, {
        name: `code-block-execution`,
        fallback: () => Be(),
        children: (0, $.jsx)(Fn.Suspense, {
          fallback: Be(),
          children: (0, $.jsx)(In, {
            code: I,
            codeBlockIndex: i,
            disabled: v || C.isStreaming,
            isEdited: I !== p,
            turnContext: C,
            onRun: () => {
              n(E, Je, we);
            },
            children: Be,
          }),
        }),
      })
    : Be();
}
function Nn() {}
var Pn, Fn, $, In;
function Ln() {
  return (Ln = e(() => {
    ((Pn = K()),
      qe(),
      C(),
      Te(),
      he(),
      ge(),
      ee(),
      F(),
      U(),
      (Fn = V()),
      E(),
      h(),
      ke(),
      Qe(),
      O(),
      p(),
      Oe(),
      J(),
      be(),
      v(),
      z(),
      P(),
      j(),
      Ue(),
      R(),
      b(),
      g(),
      I(),
      ft(),
      ze(),
      jt(),
      it(),
      tn(),
      wt(),
      on(),
      _n(),
      wn(),
      kn(),
      Tt(),
      vt(),
      jn(),
      Le(),
      $e(),
      ($ = H()),
      i(),
      (In = N(
        async () => {
          let { loadCodeBlockExecution: e } = await M(
            async () => {
              let { loadCodeBlockExecution: e } = await import(
                `./entry-582ce2638eec.js`
              );
              return { loadCodeBlockExecution: e };
            },
            __vite__mapDeps([21, 2, 1, 3]),
            import.meta.url,
          );
          return e();
        },
        { suspendToParent: !0, propagateLoadError: !0 },
      )));
  }))();
}
Ln();
export { Mn as ChatGptCodeBlock };
//# sourceMappingURL=chatgpt-code-block-3219df859be7.js.map
