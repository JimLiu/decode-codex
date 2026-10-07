import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $qt as t,
  $x as n,
  BT as r,
  D$ as i,
  Gx as a,
  HMt as o,
  Hcn as s,
  Oin as c,
  P$ as l,
  Rin as u,
  Stn as d,
  Ucn as f,
  Ux as p,
  WMt as ee,
  aJt as m,
  cE as te,
  cJt as ne,
  cfn as re,
  eln as ie,
  f7t as ae,
  gtn as oe,
  htn as h,
  iJt as g,
  lE as _,
  m7t as se,
  rJt as ce,
  sfn as le,
  xtn as v,
  y7t as ue,
  zT as de,
} from "./app-shared-122c56612a72.js";
import {
  BC as fe,
  ELn as pe,
  KUt as me,
  _Ln as he,
  aJt as ge,
  bGt as _e,
  fLn as y,
  gLn as b,
  hLn as x,
  iJt as ve,
  mLn as ye,
  qUt as S,
  sJt as be,
  uLn as C,
  vGt as w,
  yLn as T,
  zC as xe,
} from "./app-initial-69cd8dbddec5.js";
import { n as Se, t as E } from "./frame-container-4dec2f67b6d3.js";
import {
  n as D,
  r as Ce,
  t as we,
} from "./thread-scroll-controller-context-value-de2c61d97741.js";
function Te(e, t) {
  let n = e.closest(`[data-app-shell-main-content-layout]`),
    r = (
      n?.closest(`[data-app-shell-page-surface]`) ??
      n?.closest(`[data-app-shell-main-surface]`)
    )?.querySelector(`header[data-app-shell-header-layout]`);
  if (n == null || r == null) return;
  let i = null,
    a = !0,
    o = new Set(),
    s = () => {
      if (((i = null), a)) {
        a = !1;
        let e = new Set(r.querySelectorAll(Ee));
        for (let t of o) e.has(t) || l.unobserve(t);
        for (let t of e) o.has(t) || l.observe(t);
        o = e;
      }
      let n = e.getBoundingClientRect(),
        s = n.width > 0 && !r.hasAttribute(`data-app-shell-tab-row`);
      if (s)
        for (let e of o) {
          let t = e.getBoundingClientRect();
          if (
            !e.hasAttribute(`data-app-shell-thread-content-overlap`) &&
            t.width > 0 &&
            t.height > 0 &&
            getComputedStyle(e).visibility !== `hidden` &&
            t.right > n.left &&
            t.left < n.right
          ) {
            s = !1;
            break;
          }
        }
      t(s);
    },
    c = () => {
      i ??= requestAnimationFrame(s);
    },
    l = new ResizeObserver((e) => {
      (e.some(({ target: e }) => !e.isConnected) && (a = !0), c());
    });
  for (let t of [n, e, r]) l.observe(t);
  return (
    c(),
    {
      schedule: c,
      updateHeader: () => {
        ((a = !0), c());
      },
      dispose: () => {
        (l.disconnect(), i != null && cancelAnimationFrame(i), t(!1));
      },
    }
  );
}
var Ee;
function O() {
  return (O = e(() => {
    Ee = `[data-app-shell-header-obstacle], [data-app-shell-header-toolbar] > *, [data-app-shell-page-header] > :not([data-app-shell-header-toolbar])`;
  }))();
}
var De, Oe;
function k() {
  return (k = e(() => {
    ((De = `_Probe_18cce_1`), (Oe = { Probe: De }));
  }))();
}
function ke(e) {
  let t = (0, A.c)(5),
    { contentX: n } = e,
    r = (0, je.useContext)(w),
    i;
  t[0] !== n || t[1] !== r
    ? ((i = r == null ? null : (0, j.jsx)(Ae, { contentX: n })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let a;
  return (
    t[3] === i
      ? (a = t[4])
      : ((a = (0, j.jsx)(`div`, { className: `contents`, children: i })),
        (t[3] = i),
        (t[4] = a)),
    a
  );
}
function Ae(e) {
  let t = (0, A.c)(6),
    { contentX: n } = e,
    r = se(i),
    a = ue(T),
    o;
  t[0] !== n || t[1] !== r
    ? ((o = (e) => {
        if (e == null) return;
        let t = Te(e, (e) => {
          r.set(C, e);
        });
        if (t == null) return;
        let i = r.watch((e) => {
            let { get: n } = e;
            (n(y), n(ye), n(x), n(b), n(pe), t.updateHeader());
          }),
          a = n?.on(`change`, t.schedule);
        return () => {
          (i(), a?.(), t.dispose());
        };
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = o))
    : (o = t[2]);
  let s = o,
    c;
  return (
    t[3] !== a || t[4] !== s
      ? ((c =
          a === `thread-edge-scroll`
            ? (0, j.jsx)(`div`, {
                ref: s,
                className: Oe.Probe,
                "aria-hidden": !0,
              })
            : null),
        (t[3] = a),
        (t[4] = s),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
var A, je, j;
function M() {
  return (M = e(() => {
    ((A = le()), ae(), (je = re()), l(), _e(), he(), O(), k(), (j = ie()));
  }))();
}
var Me;
function Ne() {
  return (Ne = e(() => {
    Me = class {
      current = null;
      listeners = new Set();
      get = () => this.current?.spacer;
      holdViewport = () => {
        this.current?.holdViewport?.();
      };
      subscribe = (e) => (
        this.listeners.add(e),
        () => {
          this.listeners.delete(e);
        }
      );
      register = (e) => {
        let t = { spacer: e, holdViewport: e?.holdViewport };
        return (
          (this.current = t),
          queueMicrotask(this.notify),
          {
            clear: () => {
              this.current === t &&
                t.spacer != null &&
                ((t.spacer = null), this.notify());
            },
            notifyHeightChange: () => {
              this.current === t && this.notify();
            },
            dispose: () => {
              this.current === t &&
                ((this.current = null), queueMicrotask(this.notify));
            },
          }
        );
      };
      notify = () => {
        for (let e of this.listeners) e();
      };
    };
  }))();
}
function Pe(e) {
  let t = (0, Fe.c)(13),
    { isWorking: n } = e,
    r = n !== void 0 && n,
    i = u(),
    a = Ce(),
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = () => {
        let e = a.getResponseSpacer()?.getHeightPx();
        return e == null
          ? a.isScrolledFromBottom
          : a.getLastScrollDistanceFromBottomPx() > e + 24;
      }),
      (t[0] = a),
      (t[1] = o));
  let s = o,
    c;
  t[2] === a
    ? (c = t[3])
    : ((c = (e) => {
        let t = a.addScrollListener(e),
          n = a.responseSpacerController.subscribe(e);
        return () => {
          (t(), n());
        };
      }),
      (t[2] = a),
      (t[3] = c));
  let l = (0, Ie.useSyncExternalStore)(c, s, s),
    d;
  t[4] === a
    ? (d = t[5])
    : ((d = () => {
        let e = a.getResponseSpacer();
        e == null ? a.scrollToBottom() : e.scrollToBottom();
      }),
      (t[4] = a),
      (t[5] = d));
  let f = d,
    p;
  t[6] === i
    ? (p = t[7])
    : ((p = i.formatMessage({
        id: `localConversation.scrollToBottomButton`,
        defaultMessage: `Scroll to bottom`,
        description: `Accessible label for the button that scrolls a conversation to its latest message`,
      })),
      (t[6] = i),
      (t[7] = p));
  let ee = l && r,
    m;
  return (
    t[8] !== f || t[9] !== l || t[10] !== p || t[11] !== ee
      ? ((m = (0, N.jsx)(`div`, {
          className: `relative h-0`,
          children: (0, N.jsx)(xe, {
            className: `bottom-[calc(100%+6*var(--spacing))]`,
            label: p,
            onClick: f,
            show: l,
            showWorkingDots: ee,
          }),
        })),
        (t[8] = f),
        (t[9] = l),
        (t[10] = p),
        (t[11] = ee),
        (t[12] = m))
      : (m = t[12]),
    m
  );
}
var Fe, Ie, N;
function Le() {
  return (Le = e(() => {
    ((Fe = le()), (Ie = re()), c(), fe(), D(), (N = ie()));
  }))();
}
var P, Re, F, I, ze;
function L() {
  return (L = e(() => {
    ((P = `_homeFooter_121j8_2`),
      (Re = `_compactHeaderScrollFade_121j8_2`),
      (F = `_compactScrollMask_121j8_2`),
      (I = `_transcriptContent_121j8_2`),
      (ze = {
        homeFooter: P,
        compactHeaderScrollFade: Re,
        compactScrollMask: F,
        transcriptContent: I,
      }));
  }))();
}
function R(e) {
  let i = (0, qe.c)(164),
    {
      active: o,
      autoLoadHistory: c,
      contentX: l,
      children: u,
      footer: f,
      footerLeadingContent: p,
      footerPlacement: te,
      hideScrollbar: re,
      loadPastHiddenHistoryPages: ie,
      onScroll: ae,
      onUserScrollToTop: h,
      initialOffset: se,
      presentation: ce,
      preserveViewportOnContentGrowth: le,
      renderLayout: v,
      responseSpacer: ue,
      remoteHostedPIPAnchorHostId: de,
      scrollToBottomButton: fe,
      scrollOrigin: pe,
      threadEndContent: he,
      transcriptWidth: _e,
    } = e,
    y = o === void 0 || o,
    b = c === void 0 || c,
    x = te === void 0 ? `bottom` : te,
    ye = re !== void 0 && re,
    S = ie !== void 0 && ie,
    be = se === void 0 ? 0 : se,
    C = ce === void 0 ? `default` : ce,
    w = le !== void 0 && le,
    T = pe === void 0 ? `bottom` : pe,
    xe = _e === void 0 ? `constrained` : _e,
    E = ee(`2004881635`),
    D = be != null && be > 24 ? be : 0,
    Ce = r(),
    Te;
  i[0] === l
    ? (Te = i[1])
    : ((Te = () => `${Math.abs(l?.get() ?? 0)}px`), (i[0] = l), (i[1] = Te));
  let Ee = oe(Te),
    O = (0, z.useRef)(null),
    [De, Oe] = (0, z.useState)(!1),
    [k] = (0, z.useState)(Ue),
    Ae;
  i[2] !== ue || i[3] !== k
    ? ((Ae = () => {
        if (ue === null) return null;
        let e = k.get();
        return e === void 0 ? ue : e;
      }),
      (i[2] = ue),
      (i[3] = k),
      (i[4] = Ae))
    : (Ae = i[4]);
  let A = Ae,
    je = (0, z.useRef)(null),
    j = (0, z.useRef)(D),
    M = (0, z.useRef)(null),
    Me = (0, z.useRef)(null),
    Ne = (0, z.useRef)(null),
    Fe;
  i[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Fe = new Set()), (i[5] = Fe))
    : (Fe = i[5]);
  let Ie = (0, z.useRef)(Fe),
    N;
  i[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = new Set()), (i[6] = N))
    : (N = i[6]);
  let Le = (0, z.useRef)(N),
    P = (0, z.useRef)(null),
    Re = D <= 24,
    F;
  i[7] === Re
    ? (F = i[8])
    : ((F = { bottom: Re, top: !0 }), (i[7] = Re), (i[8] = F));
  let I = (0, z.useRef)(F),
    L = (0, z.useRef)(!1),
    R = (0, z.useRef)(null),
    V = (0, z.useRef)(!1),
    Qe = (0, z.useRef)(!1),
    H = (0, z.useRef)(null),
    $e = (0, z.useContext)(me),
    et;
  i[9] !== C || i[10] !== $e || i[11] !== E
    ? ((et = (e) => {
        if (
          ((O.current = e),
          (M.current = null),
          !(E || C === `compact` || e == null || $e == null))
        )
          return $e((t) => {
            V.current || Ge(e) || ne(e, g(e) + t);
          });
      }),
      (i[9] = C),
      (i[10] = $e),
      (i[11] = E),
      (i[12] = et))
    : (et = i[12]);
  let tt = et,
    nt = (0, z.useRef)(E),
    rt,
    it;
  (i[13] === E
    ? ((rt = i[14]), (it = i[15]))
    : ((rt = () => {
        if (nt.current === E) return;
        nt.current = E;
        let e = O.current;
        e != null && ne(e, j.current);
      }),
      (it = [E]),
      (i[13] = E),
      (i[14] = rt),
      (i[15] = it)),
    (0, z.useLayoutEffect)(rt, it));
  let at;
  i[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((at = () => O.current), (i[16] = at))
    : (at = i[16]);
  let ot = _(at),
    st;
  i[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((st = () => j.current), (i[17] = st))
    : (st = i[17]);
  let ct = st,
    lt;
  i[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((lt = (e) => (
        Ie.current.add(e),
        e(j.current),
        () => {
          Ie.current.delete(e);
        }
      )),
      (i[18] = lt))
    : (lt = i[18]);
  let ut = _(lt),
    dt;
  i[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((dt = (e) => (
        Le.current.add(e),
        () => {
          Le.current.delete(e);
        }
      )),
      (i[19] = dt))
    : (dt = i[19]);
  let ft = _(dt),
    pt;
  i[20] !== y || i[21] !== A || i[22] !== ae || i[23] !== T
    ? ((pt = (e) => {
        if (!y) return;
        (M.current?.actualDistanceFromBottomPx !== e && (M.current = null),
          (j.current = e),
          T === `bottom` &&
            (Me.current = Math.max(0, e - (A()?.getHeightPx() ?? 0))));
        let t = e <= 24;
        ae?.(e, t);
        for (let t of Ie.current) t(e);
        Oe(!t);
      }),
      (i[20] = y),
      (i[21] = A),
      (i[22] = ae),
      (i[23] = T),
      (i[24] = pt))
    : (pt = i[24]);
  let U = _(pt),
    mt;
  i[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((mt = () => {
        ((V.current = !1),
          H.current != null &&
            (window.cancelAnimationFrame(H.current), (H.current = null)));
      }),
      (i[25] = mt))
    : (mt = i[25]);
  let W = _(mt),
    ht;
  i[26] !== W || i[27] !== k || i[28] !== T
    ? ((ht = () => {
        (W(), (I.current[T] = !1), k.holdViewport());
      }),
      (i[26] = W),
      (i[27] = k),
      (i[28] = T),
      (i[29] = ht))
    : (ht = i[29]);
  let gt = _(ht),
    _t;
  i[30] === T
    ? (_t = i[31])
    : ((_t = () => I.current[T]), (i[30] = T), (i[31] = _t));
  let G = _(_t),
    vt;
  i[32] === T
    ? (vt = i[33])
    : ((vt = (e, t) => {
        let n = O.current;
        T === `top` && n != null
          ? (I.current[T] = n.scrollHeight - n.clientHeight - e <= 24)
          : (I.current[T] = e < t && e <= 24);
        for (let n of Le.current) n(e, t);
      }),
      (i[32] = T),
      (i[33] = vt));
  let K = _(vt),
    yt;
  i[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((yt = () => {
        ((P.current = null),
          (M.current = null),
          (V.current = !0),
          H.current != null &&
            (window.cancelAnimationFrame(H.current), (H.current = null)));
      }),
      (i[34] = yt))
    : (yt = i[34]);
  let bt = _(yt),
    xt;
  i[35] !== U || i[36] !== E
    ? ((xt = (e, t) => {
        let n = O.current;
        if (n == null) return;
        let r = Math.max(0, t(n));
        r !== g(n) && (P.current = null);
        let i = E ? Math.max(0, n.scrollHeight - n.clientHeight - r) : -r;
        (!E || n.scrollTop !== i) && n.scrollTo({ behavior: e, top: i });
        let a = g(n);
        ((M.current =
          e === `instant` &&
          a !== r &&
          r > 0 &&
          r < n.scrollHeight - n.clientHeight
            ? {
                requestedDistanceFromBottomPx: r,
                actualDistanceFromBottomPx: a,
              }
            : null),
          U(a));
      }),
      (i[35] = U),
      (i[36] = E),
      (i[37] = xt))
    : (xt = i[37]);
  let q = _(xt),
    St;
  i[38] !== W || i[39] !== K || i[40] !== T || i[41] !== q
    ? ((St = (e, t, n) => {
        let r = n === void 0 ? `system` : n,
          i = j.current,
          a = Math.max(0, e);
        (a > 24 && W(),
          a === 0 && T === `bottom` && (I.current[T] = !0),
          q(t, () => a));
        let o = j.current;
        r === `user` && o !== i && K(o, i);
      }),
      (i[38] = W),
      (i[39] = K),
      (i[40] = T),
      (i[41] = q),
      (i[42] = St))
    : (St = i[42]);
  let J = _(St),
    Ct;
  i[43] === q
    ? (Ct = i[44])
    : ((Ct = (e) => {
        V.current || q(`instant`, () => e);
      }),
      (i[43] = q),
      (i[44] = Ct));
  let Y = _(Ct),
    wt;
  i[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((wt = (e) => {
        Qe.current = e;
      }),
      (i[45] = wt))
    : (wt = i[45]);
  let Tt = _(wt),
    Et;
  i[46] !== b || i[47] !== S || i[48] !== h
    ? ((Et = async () => {
        if (L.current || h == null) return;
        let e = R.current;
        ((L.current = !0),
          await (async () => {
            try {
              for (
                ;
                R.current === e && O.current != null && Ke(O.current, S);

              ) {
                let e = O.current.scrollHeight;
                if ((await h()) === `stop` || !b) break;
                let t = O.current;
                if (
                  t != null &&
                  t.scrollHeight - t.clientHeight > Ye &&
                  (!S || t.scrollHeight > e)
                )
                  break;
              }
            } catch {}
          })().finally(() => {
            ((L.current = !1), R.current !== e && R.current?.());
          }));
      }),
      (i[46] = b),
      (i[47] = S),
      (i[48] = h),
      (i[49] = Et))
    : (Et = i[49]);
  let X = _(Et),
    Dt,
    Ot;
  (i[50] !== y || i[51] !== b || i[52] !== X || i[53] !== h
    ? ((Dt = () => {
        let e = O.current;
        if (!y || !b || e == null || h == null) return;
        let t,
          n,
          r = () => {
            let i = e.clientHeight,
              a = e.scrollHeight;
            R.current !== r ||
              O.current !== e ||
              i <= 0 ||
              a - i > Ye ||
              L.current ||
              ((t !== i || n !== a) && ((t = i), (n = a), X()));
          };
        R.current = r;
        let i = new ResizeObserver(r);
        i.observe(e);
        let a = e.firstElementChild;
        a != null && i.observe(a);
        let o = window.requestAnimationFrame(r);
        return () => {
          (R.current === r && (R.current = null),
            window.cancelAnimationFrame(o),
            i.disconnect());
        };
      }),
      (Ot = [y, b, X, h]),
      (i[50] = y),
      (i[51] = b),
      (i[52] = X),
      (i[53] = h),
      (i[54] = Dt),
      (i[55] = Ot))
    : ((Dt = i[54]), (Ot = i[55])),
    (0, z.useEffect)(Dt, Ot));
  let kt;
  i[56] !== W || i[57] !== Ce || i[58] !== T || i[59] !== q || i[60] !== bt
    ? ((kt = () => {
        let e = O.current;
        if (e == null) return;
        I.current[T] = T === `bottom`;
        let t = g(e);
        if (Ce || t <= 24) {
          (q(`instant`, He), W());
          return;
        }
        bt();
        let n = performance.now(),
          r = (e) => {
            let i = O.current;
            if (i == null) {
              W();
              return;
            }
            let a = Math.min(1, (e - n) / Je),
              o = 1 - (1 - a) ** 3;
            if ((ne(i, t * (1 - o)), a < 1 && !Ge(i))) {
              H.current = window.requestAnimationFrame(r);
              return;
            }
            (q(`instant`, Ve), W());
          };
        H.current = window.requestAnimationFrame(r);
      }),
      (i[56] = W),
      (i[57] = Ce),
      (i[58] = T),
      (i[59] = q),
      (i[60] = bt),
      (i[61] = kt))
    : (kt = i[61]);
  let At = _(kt),
    jt,
    Mt;
  (i[62] !== y ||
  i[63] !== W ||
  i[64] !== A ||
  i[65] !== U ||
  i[66] !== D ||
  i[67] !== T
    ? ((jt = () => {
        let e = Ne.current;
        Ne.current = { active: y, scrollOrigin: T };
        let t = O.current;
        if (!y || t == null) {
          W();
          return;
        }
        if (e == null || e.active !== y || e.scrollOrigin !== T) {
          (W(), (M.current = null));
          let n = e != null && (!e.active || e.scrollOrigin === `top`),
            r = D;
          if (T === `top`) r = Math.max(0, t.scrollHeight - t.clientHeight);
          else if (n) {
            let e = Me.current;
            r = e == null ? D : e + (A()?.getHeightPx() ?? 0);
          }
          (ne(t, r), U(g(t)), T === `top` && (I.current.top = !0));
        }
      }),
      (Mt = [y, W, U, A, D, T]),
      (i[62] = y),
      (i[63] = W),
      (i[64] = A),
      (i[65] = U),
      (i[66] = D),
      (i[67] = T),
      (i[68] = jt),
      (i[69] = Mt))
    : ((jt = i[68]), (Mt = i[69])),
    (0, z.useLayoutEffect)(jt, Mt));
  let Nt, Pt;
  (i[70] !== y ||
  i[71] !== Y ||
  i[72] !== A ||
  i[73] !== w ||
  i[74] !== T ||
  i[75] !== J ||
  i[76] !== G ||
  i[77] !== E
    ? ((Nt = () => {
        let e = O.current;
        if (!y || (!E && T === `bottom` && !w) || e == null) return;
        let t = e.querySelector(
          `[data-thread-user-message-navigation-content]`,
        );
        if (t == null) return;
        let n = Math.max(0, t.scrollHeight - (A()?.getHeightPx() ?? 0)),
          r = e.clientHeight,
          i = e.scrollTop,
          a = new ResizeObserver(() => {
            let a = Math.abs(i - e.scrollTop) > 1;
            i = e.scrollTop;
            let o = E && r !== e.clientHeight;
            r = e.clientHeight;
            let s = A(),
              c = s?.getHeightPx() ?? 0,
              l = Math.max(0, t.scrollHeight - c),
              u = l - n;
            n = l;
            let d = g(e);
            if (T === `top` && I.current[T]) {
              J(Math.max(0, e.scrollHeight - e.clientHeight), `instant`);
              return;
            }
            if (T === `bottom` && !w) {
              G() &&
                j.current === 0 &&
                d > 0 &&
                !a &&
                P.current?.direction !== `away` &&
                (Y(0), (i = e.scrollTop));
              return;
            }
            if (u <= 0 && !o) return;
            s?.consumeGrowth?.(E ? Math.max(0, u) : u);
            let f = s?.getHeightPx() ?? 0,
              p = d + (E ? 0 : u) + f - c;
            (G() && (p = Math.min(p, f)), Y(p));
          });
        return (
          (!E || T === `top` || w) && a.observe(t),
          (E || T === `top`) && a.observe(e),
          E &&
            T === `bottom` &&
            !w &&
            e.firstElementChild != null &&
            a.observe(e.firstElementChild),
          () => {
            a.disconnect();
          }
        );
      }),
      (Pt = [y, Y, w, A, T, J, E, G]),
      (i[70] = y),
      (i[71] = Y),
      (i[72] = A),
      (i[73] = w),
      (i[74] = T),
      (i[75] = J),
      (i[76] = G),
      (i[77] = E),
      (i[78] = Nt),
      (i[79] = Pt))
    : ((Nt = i[78]), (Pt = i[79])),
    (0, z.useLayoutEffect)(Nt, Pt));
  let Ft;
  i[80] === W
    ? (Ft = i[81])
    : ((Ft = (e) => {
        let t = O.current;
        if (t == null) return;
        (W(), (M.current = null));
        let n = e === `away` ? m(t) > 0 : g(t) > 0;
        P.current = n ? { direction: e, lastAtMs: performance.now() } : null;
      }),
      (i[80] = W),
      (i[81] = Ft));
  let Z = _(Ft),
    It;
  i[82] !== X || i[83] !== Z
    ? ((It = (e) => {
        let t = e.currentTarget;
        e.defaultPrevented ||
          !e.nativeEvent.composedPath().includes(t) ||
          e.ctrlKey ||
          e.shiftKey ||
          Math.abs(e.deltaY) <= Math.abs(e.deltaX) ||
          (e.deltaY < 0 && m(t) <= 0 && X(),
          Z(e.deltaY < 0 ? `away` : `toward`));
      }),
      (i[82] = X),
      (i[83] = Z),
      (i[84] = It))
    : (It = i[84]);
  let Lt = _(It),
    Rt;
  i[85] !== X || i[86] !== Z
    ? ((Rt = (e) => {
        let t = e.currentTarget;
        if (!e.nativeEvent.composedPath().includes(t)) return;
        let n = We(e.nativeEvent, t);
        n != null && (Z(n), n === `away` && m(t) <= 0 && X());
      }),
      (i[85] = X),
      (i[86] = Z),
      (i[87] = Rt))
    : (Rt = i[87]);
  let zt = _(Rt),
    Bt,
    Vt;
  (i[88] !== y ||
  i[89] !== W ||
  i[90] !== X ||
  i[91] !== S ||
  i[92] !== U ||
  i[93] !== K ||
  i[94] !== Z
    ? ((Bt = () => {
        let e = O.current;
        if (!y || e == null) return;
        let t = new AbortController(),
          n = { passive: !0, signal: t.signal },
          r = null,
          i = null,
          a = () => {
            let t = g(e);
            (t <= 24 && W(), U(t));
          },
          o = () => {
            let t = j.current,
              n = i;
            if (n != null) {
              i = null;
              let r = g(e);
              e.scrollHeight === n.scrollHeightPx &&
                e.scrollTop !== n.scrollTopPx &&
                r !== t &&
                (P.current = {
                  direction: r > t ? `away` : `toward`,
                  lastAtMs: performance.now(),
                });
            }
            let r = P.current;
            if (r == null) {
              a();
              return;
            }
            let o = performance.now();
            if (o - r.lastAtMs > Ze) {
              ((P.current = null), a());
              return;
            }
            a();
            let s = g(e);
            (s > t ? `away` : s < t ? `toward` : null) === r.direction &&
              ((r.lastAtMs = o),
              s > t && Ke(e, S) && X(),
              K(s, t),
              s <= 24 && (P.current = null));
          },
          s = (t) => {
            ((i = null),
              (P.current = null),
              t.pointerType === `mouse` &&
                t.target === e &&
                (W(),
                (M.current = null),
                (i = {
                  scrollHeightPx: e.scrollHeight,
                  scrollTopPx: e.scrollTop,
                })));
          },
          c = () => {
            i = null;
          },
          l = (e) => {
            r = e.touches.length === 1 ? e.touches[0] : null;
          },
          u = (t) => {
            let n = t.touches.length === 1 ? t.touches[0] : null;
            if (r == null || n == null || n.identifier !== r.identifier) {
              r = null;
              return;
            }
            let i = n.clientX - r.clientX,
              a = n.clientY - r.clientY;
            Math.max(Math.abs(i), Math.abs(a)) < Xe ||
              ((r = null),
              Math.abs(a) > Math.abs(i) && Z(a > 0 ? `away` : `toward`),
              a > Math.abs(i) && m(e) <= 0 && X());
          },
          d = () => {
            r = null;
          };
        return (
          e.addEventListener(`pointerdown`, s, n),
          e.addEventListener(`pointerup`, c, n),
          e.addEventListener(`pointercancel`, c, n),
          e.addEventListener(`touchstart`, l, n),
          e.addEventListener(`touchmove`, u, n),
          e.addEventListener(`touchend`, d, n),
          e.addEventListener(`touchcancel`, d, n),
          e.addEventListener(`scroll`, o, n),
          () => {
            t.abort();
          }
        );
      }),
      (Vt = [y, W, S, X, U, K, Z]),
      (i[88] = y),
      (i[89] = W),
      (i[90] = X),
      (i[91] = S),
      (i[92] = U),
      (i[93] = K),
      (i[94] = Z),
      (i[95] = Bt),
      (i[96] = Vt))
    : ((Bt = i[95]), (Vt = i[96])),
    (0, z.useEffect)(Bt, Vt));
  let Ht, Ut;
  (i[97] === W
    ? ((Ht = i[98]), (Ut = i[99]))
    : ((Ht = () => () => {
        W();
      }),
      (Ut = [W]),
      (i[97] = W),
      (i[98] = Ht),
      (i[99] = Ut)),
    (0, z.useEffect)(Ht, Ut));
  let Wt;
  i[100] !== ut ||
  i[101] !== ft ||
  i[102] !== Y ||
  i[103] !== A ||
  i[104] !== ot ||
  i[105] !== gt ||
  i[106] !== De ||
  i[107] !== k ||
  i[108] !== At ||
  i[109] !== J ||
  i[110] !== Tt ||
  i[111] !== G
    ? ((Wt = {
        addScrollListener: ut,
        addUserScrollListener: ft,
        compensateScrollToDistanceFromBottomPx: Y,
        getLastScrollDistanceFromBottomPx: ct,
        getUnroundedScrollDistanceFromBottomPx(e) {
          let t = M.current;
          return t?.actualDistanceFromBottomPx === e
            ? t.requestedDistanceFromBottomPx
            : e;
        },
        getScrollElement: ot,
        getResponseSpacer: A,
        responseSpacerController: k,
        isScrolledFromBottom: De,
        holdViewport: gt,
        shouldFollowContentGrowth: G,
        scrollToBottom: At,
        scrollToDistanceFromBottomPx: J,
        setFooterResizeViewportPreserveDisabled: Tt,
      }),
      (i[100] = ut),
      (i[101] = ft),
      (i[102] = Y),
      (i[103] = A),
      (i[104] = ot),
      (i[105] = gt),
      (i[106] = De),
      (i[107] = k),
      (i[108] = At),
      (i[109] = J),
      (i[110] = Tt),
      (i[111] = G),
      (i[112] = Wt))
    : (Wt = i[112]);
  let Gt = Wt,
    Kt;
  i[113] !== C || i[114] !== U || i[115] !== q || i[116] !== E
    ? ((Kt = (e) => {
        let { height: t } = n(e),
          r = O.current;
        if (r == null) return;
        let i = je.current;
        if (i === t) return;
        let a = E && Ge(r);
        (r.style.setProperty(
          `--thread-scroll-padding-bottom`,
          `${t + (C === `compact` ? 0 : 16)}px`,
        ),
          (je.current = t),
          !(V.current || Qe.current) &&
            (E
              ? a
                ? q(`instant`, Be)
                : U(g(r))
              : i != null && !Ge(r) && q(`instant`, (e) => g(e) + t - i)));
      }),
      (i[113] = C),
      (i[114] = U),
      (i[115] = q),
      (i[116] = E),
      (i[117] = Kt))
    : (Kt = i[117]);
  let qt = a(Kt),
    Jt;
  i[118] !== l || i[119] !== Ee
    ? ((Jt =
        l == null ? void 0 : { x: l, "--thread-wide-block-inline-shift": Ee }),
      (i[118] = l),
      (i[119] = Ee),
      (i[120] = Jt))
    : (Jt = i[120]);
  let Yt = Jt,
    Xt;
  i[121] !== y || i[122] !== x || i[123] !== T || i[124] !== fe
    ? ((Xt =
        !y || x === `home` || T === `top` || fe == null
          ? null
          : (0, B.jsx)(Pe, { ...fe })),
      (i[121] = y),
      (i[122] = x),
      (i[123] = T),
      (i[124] = fe),
      (i[125] = Xt))
    : (Xt = i[125]);
  let Q = Xt,
    $ = v == null && !!f,
    Zt;
  i[126] === C
    ? (Zt = i[127])
    : ((Zt = s(
        `relative z-10 flex flex-col *:pointer-events-auto`,
        C === `compact` ? void 0 : [ve, `extension:px-2`],
      )),
      (i[126] = C),
      (i[127] = Zt));
  let Qt = Zt,
    $t;
  i[128] !== Yt ||
  i[129] !== f ||
  i[130] !== Qt ||
  i[131] !== p ||
  i[132] !== x ||
  i[133] !== qt ||
  i[134] !== $ ||
  i[135] !== C ||
  i[136] !== Q
    ? (($t = $
        ? (0, B.jsxs)(d.div, {
            ref: qt,
            className: s(
              `pointer-events-none absolute inset-x-0 z-20 has-[[data-thread-focus-mode]]:bg-surface`,
              x === `home`
                ? [`max-sm:bottom-0`, `home-composer-anchor`, ze.homeFooter]
                : `bottom-0`,
              {
                compact: `w-full shrink-0`,
                panel: `pb-3`,
                default: `pb-(--thread-composer-bottom-inset)`,
              }[C],
            ),
            "data-thread-scroll-footer": `true`,
            style: Yt,
            children: [
              C === `compact` || x === `home`
                ? null
                : (0, B.jsx)(ge, { part: `surface` }),
              p == null
                ? null
                : (0, B.jsxs)(`div`, {
                    className: `relative z-10 *:pointer-events-auto`,
                    "data-pip-obstacle": `thread-footer-leading`,
                    children: [
                      (0, B.jsx)(`div`, { className: Qt, children: Q }),
                      p,
                    ],
                  }),
              (0, B.jsxs)(`div`, {
                className: Qt,
                "data-pip-obstacle": `thread-footer`,
                children: [p == null ? Q : null, f],
              }),
            ],
          })
        : null),
      (i[128] = Yt),
      (i[129] = f),
      (i[130] = Qt),
      (i[131] = p),
      (i[132] = x),
      (i[133] = qt),
      (i[134] = $),
      (i[135] = C),
      (i[136] = Q),
      (i[137] = $t))
    : ($t = i[137]);
  let en = $t,
    tn;
  i[138] !== y ||
  i[139] !== u ||
  i[140] !== Yt ||
  i[141] !== l ||
  i[142] !== en ||
  i[143] !== x ||
  i[144] !== zt ||
  i[145] !== Lt ||
  i[146] !== ye ||
  i[147] !== $ ||
  i[148] !== C ||
  i[149] !== de ||
  i[150] !== tt ||
  i[151] !== he ||
  i[152] !== E ||
  i[153] !== xe
    ? ((tn = function () {
        return (0, B.jsxs)(`div`, {
          "data-request-input-activity-root": !0,
          className: s(
            `group/thread-scroll-layout has-[[data-composer-expand-toggle]]:[container-type:size]`,
            C === `compact`
              ? `relative flex min-h-0 flex-1 flex-col`
              : `relative h-full flex-1`,
          ),
          children: [
            (0, B.jsxs)(`div`, {
              ref: tt,
              "data-thread-scroll-top-origin": E ? `true` : void 0,
              "data-pip-anchor-host": de,
              ...(C === `compact` ? void 0 : t.timelineScroll),
              className: s(
                `thread-scroll-container overflow-x-hidden overflow-y-auto overscroll-y-contain browser:overscroll-y-auto group-has-[[data-expanded-composer]]/thread-scroll-layout:overflow-y-hidden [overflow-anchor:none] [scroll-padding-bottom:var(--thread-scroll-padding-bottom,0px)] focus:outline-none`,
                C === `compact`
                  ? `flex min-h-0 flex-1`
                  : `h-full electron:[scrollbar-gutter:stable_both-edges] [&:has([data-thread-scroll-footer='true']:focus-within)]:[scroll-padding-bottom:0px] flex`,
                E ? `flex-col` : `flex-col-reverse`,
                C === "default" &&
                  `pt-(--thread-content-top-inset) [--thread-sticky-header-top:calc(var(--spacing)*8)] browser:[--thread-sticky-header-top:var(--thread-content-top-inset,0px)]`,
                C === `compact` &&
                  ($ ? ze.compactScrollMask : ze.compactHeaderScrollFade),
                ye && `hide-scrollbar`,
              ),
              onKeyDown: y ? zt : void 0,
              onWheel: y ? Lt : void 0,
              role: `presentation`,
              children: [
                (0, B.jsxs)(d.div, {
                  style: Yt,
                  className: `[container-type:inline-size] flex min-h-full shrink-0 flex-col justify-start overflow-x-clip [container-name:thread-content]`,
                  children: [
                    C === "default" ? (0, B.jsx)(ke, { contentX: l }) : null,
                    (0, B.jsx)(`div`, {
                      "data-mcp-app-portal-target": `true`,
                      ref: Se,
                      "data-thread-user-message-navigation-content": !0,
                      className: s(
                        `relative flex flex-1 shrink-0 flex-col`,
                        ze.transcriptContent,
                        C === `compact`
                          ? void 0
                          : [
                              xe === `full` ? `w-full px-toolbar` : ve,
                              `pb-8 has-[[data-compact-status-slot-clearance]]:pb-0`,
                            ],
                      ),
                      children: u,
                    }),
                    he
                      ? (0, B.jsx)(`div`, {
                          className: `z-20 mt-auto grid`,
                          children: (0, B.jsx)(`div`, {
                            className: `sticky bottom-0 min-w-0 self-end`,
                            children: he,
                          }),
                        })
                      : null,
                    $
                      ? (0, B.jsx)(`div`, {
                          "aria-hidden": !0,
                          className: s(
                            `pointer-events-none sticky bottom-0 z-10 mt-auto w-full shrink-0`,
                            C === `compact`
                              ? `h-(--thread-scroll-padding-bottom)`
                              : `h-[calc(var(--thread-scroll-padding-bottom)-var(--spacing)*4)]`,
                          ),
                          children:
                            C === `compact` || x === `home`
                              ? null
                              : (0, B.jsx)(ge, { part: `fade` }),
                        })
                      : null,
                  ],
                }),
                C === `compact` ? null : en,
              ],
            }),
            C === `compact` ? en : null,
          ],
        });
      }),
      (i[138] = y),
      (i[139] = u),
      (i[140] = Yt),
      (i[141] = l),
      (i[142] = en),
      (i[143] = x),
      (i[144] = zt),
      (i[145] = Lt),
      (i[146] = ye),
      (i[147] = $),
      (i[148] = C),
      (i[149] = de),
      (i[150] = tt),
      (i[151] = he),
      (i[152] = E),
      (i[153] = xe),
      (i[154] = tn))
    : (tn = i[154]);
  let nn = tn,
    rn;
  i[155] !== f || i[156] !== p || i[157] !== nn || i[158] !== v || i[159] !== Q
    ? ((rn =
        v == null
          ? nn()
          : v({
              content: nn(),
              footer: f
                ? (0, B.jsxs)(B.Fragment, { children: [Q, p, f] })
                : null,
            })),
      (i[155] = f),
      (i[156] = p),
      (i[157] = nn),
      (i[158] = v),
      (i[159] = Q),
      (i[160] = rn))
    : (rn = i[160]);
  let an;
  return (
    i[161] !== Gt || i[162] !== rn
      ? ((an = (0, B.jsx)(we, { value: Gt, children: rn })),
        (i[161] = Gt),
        (i[162] = rn),
        (i[163] = an))
      : (an = i[163]),
    an
  );
}
function Be() {
  return 0;
}
function Ve() {
  return 0;
}
function He() {
  return 0;
}
function Ue() {
  return new Me();
}
function We(e, t) {
  if (e.defaultPrevented || e.repeat) return null;
  let n = e.target;
  if (
    n instanceof HTMLElement &&
    n !== t &&
    (n.isContentEditable ||
      n.closest(`input, select, textarea`) != null ||
      ((e.key === ` ` || e.key === `Spacebar`) &&
        n.closest(`button, [role="button"]`) != null))
  )
    return null;
  switch (e.key) {
    case `ArrowUp`:
    case `Home`:
    case `PageUp`:
      return `away`;
    case ` `:
    case `Spacebar`:
      return e.shiftKey ? `away` : `toward`;
    case `ArrowDown`:
    case `End`:
    case `PageDown`:
      return `toward`;
    default:
      return null;
  }
}
function Ge(e) {
  return g(e) <= 24;
}
function Ke(e, t) {
  return m(e) <= (t ? Math.max(e.clientHeight, Ye) : Ye);
}
var qe, z, B, Je, Ye, Xe, Ze;
function V() {
  return (V = e(() => {
    ((qe = le()),
      f(),
      v(),
      h(),
      (z = re()),
      ce(),
      S(),
      M(),
      de(),
      E(),
      p(),
      o(),
      te(),
      be(),
      D(),
      Ne(),
      Le(),
      L(),
      (B = ie()),
      (Je = 260),
      (Ye = 64),
      (Xe = 8),
      (Ze = 1e3));
  }))();
}
export { V as n, R as t };
//# sourceMappingURL=thread-scroll-layout-a27e9b1586cc.js.map
