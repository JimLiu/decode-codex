import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BS as n,
  BT as r,
  Bdn as i,
  GJt as a,
  Hdn as o,
  IT as s,
  KJt as c,
  MKt as l,
  Ndn as u,
  Nin as d,
  Oen as f,
  Oin as p,
  PT as m,
  Qx as h,
  UPt as g,
  Umt as _,
  VS as v,
  Wdn as y,
  Wmt as b,
  Xx as x,
  YPt as S,
  Yx as C,
  ZRt as w,
  Zx as T,
  cE as E,
  cfn as D,
  eln as O,
  f7t as k,
  fV as A,
  iJt as ee,
  iin as j,
  ikt as M,
  jen as te,
  lE as N,
  ltn as ne,
  m7t as P,
  nMt as F,
  oMt as I,
  oin as L,
  qx as re,
  rin as R,
  sVt as z,
  sfn as B,
  udn as V,
  utn as H,
  zT as U,
} from "./app-shared-122c56612a72.js";
import {
  $On as W,
  $fn as G,
  Akn as K,
  Ckn as q,
  Gfn as J,
  KAn as Y,
  Kkn as X,
  Lkn as Z,
  Rkn as Q,
  Ubn as ie,
  Wxn as ae,
  cDt as oe,
  hwn as se,
  iAn as ce,
  ijn as le,
  is as ue,
  kbn as de,
  mDn as fe,
  mwn as pe,
  njn as me,
  pDn as he,
  qAn as ge,
  qkn as _e,
  uAn as ve,
  uDt as ye,
  zkn as be,
} from "./app-initial-69cd8dbddec5.js";
import { Qr as xe, Zr as Se } from "./app-primary-1a9a7a89414a.js";
import {
  D as Ce,
  E as we,
  I as Te,
  L as Ee,
  T as De,
  w as Oe,
} from "./chatgpt-markdown-view-fb5dea5e8060.js";
import {
  n as ke,
  r as Ae,
} from "./thread-scroll-controller-context-value-de2c61d97741.js";
import { n as je, t as Me } from "./controller-0b8efd64d483.js";
import { l as Ne, s as Pe } from "./suggestion-bindings-99ae7bc4e6a2.js";
function Fe(e) {
  let t = (0, ze.c)(66),
    { initialPlacementKey: n, onResponseSpacerStateChange: i } = e,
    a = (0, $.useRef)(0),
    o = (0, $.useRef)(0),
    s = (0, $.useRef)(null),
    c = (0, $.useRef)(null),
    l = (0, $.useRef)(null),
    u = r(),
    d = Ae(),
    { addScrollListener: f, getScrollElement: p } = d,
    h = (0, $.useContext)(T),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () => {
        (l.current?.(), (l.current = null));
      }),
      (t[0] = g))
    : (g = t[0]);
  let _ = N(g),
    v;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (e) => {
        ((a.current = e),
          c.current != null && (c.current.style.height = `${e}px`));
      }),
      (t[1] = v))
    : (v = t[1]);
  let y = N(v),
    b;
  t[2] === y
    ? (b = t[3])
    : ((b = (e) => {
        y(Math.max(0, a.current - Math.max(0, e)));
      }),
      (t[2] = y),
      (t[3] = b));
  let S = N(b),
    C;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = () => {
        (s.current != null &&
          (window.cancelAnimationFrame(s.current), (s.current = null)),
          (o.current = 0));
      }),
      (t[4] = C))
    : (C = t[4]);
  let w = N(C),
    E;
  t[5] !== w || t[6] !== y || t[7] !== _
    ? ((E = () => {
        (_(), w(), y(0));
      }),
      (t[5] = w),
      (t[6] = y),
      (t[7] = _),
      (t[8] = E))
    : (E = t[8]);
  let D = N(E),
    O;
  t[9] !== D || t[10] !== d
    ? ((O = () => {
        (D(), d.scrollToBottom());
      }),
      (t[9] = D),
      (t[10] = d),
      (t[11] = O))
    : (O = t[11]);
  let k = N(O),
    A;
  t[12] !== d || t[13] !== y
    ? ((A = () => {
        let e = a.current,
          t = d.getScrollElement(),
          n = c.current;
        if (e <= 0 || l.current != null || t == null || n == null) return;
        let r = d.getLastScrollDistanceFromBottomPx(),
          i = t.getBoundingClientRect(),
          o = i.height / t.clientHeight,
          s = i.bottom - Le(t) * o;
        n.getBoundingClientRect().top < s - Ue * o ||
          (y(0), d.compensateScrollToDistanceFromBottomPx(Math.max(0, r - e)));
      }),
      (t[12] = d),
      (t[13] = y),
      (t[14] = A))
    : (A = t[14]);
  let j = N(A),
    M;
  t[15] !== j || t[16] !== d || t[17] !== y
    ? ((M = (e) => {
        if (e <= 0) return;
        let t = a.current,
          n = Math.max(0, t - e);
        if (n === t) return;
        let r = d.getLastScrollDistanceFromBottomPx();
        (y(n),
          d.compensateScrollToDistanceFromBottomPx(Math.max(0, r - (t - n))),
          j());
      }),
      (t[15] = j),
      (t[16] = d),
      (t[17] = y),
      (t[18] = M))
    : (M = t[18]);
  let te = N(M),
    P;
  t[19] === te
    ? (P = t[20])
    : ((P = () => {
        s.current = null;
        let e = o.current;
        ((o.current = 0), te(e));
      }),
      (t[19] = te),
      (t[20] = P));
  let F = N(P),
    I;
  t[21] !== w || t[22] !== u || t[23] !== d || t[24] !== y || t[25] !== _
    ? ((I = () => {
        let e = d.getScrollElement();
        if (e == null) return;
        (w(), _());
        let t = a.current,
          n = ee(e);
        if ((d.holdViewport(), y(Re(e)), !u)) {
          d.compensateScrollToDistanceFromBottomPx(n + a.current - t);
          let e = d.getLastScrollDistanceFromBottomPx() - Ge;
          if (e > 0) {
            let t = 0,
              n = !1,
              r = ne(0, e, {
                ...m,
                driver: Ie,
                onUpdate: (e) => {
                  if (n) return;
                  let r = d.getUnroundedScrollDistanceFromBottomPx(
                    d.getLastScrollDistanceFromBottomPx(),
                  );
                  (d.compensateScrollToDistanceFromBottomPx(
                    Math.max(Ge, r - (e - t)),
                  ),
                    (t = e));
                },
                onComplete: () => {
                  l.current = null;
                },
              });
            l.current = () => {
              ((n = !0), r.stop());
            };
            return;
          }
        }
        d.scrollToDistanceFromBottomPx(Ge, `instant`);
      }),
      (t[21] = w),
      (t[22] = u),
      (t[23] = d),
      (t[24] = y),
      (t[25] = _),
      (t[26] = I))
    : (I = t[26]);
  let L = N(I),
    R;
  t[27] !== d || t[28] !== y || t[29] !== _
    ? ((R = () => {
        let e = d.getScrollElement(),
          t = a.current;
        if (e == null || e.clientHeight <= 0 || t <= 0) return;
        let n = Math.min(t, Re(e));
        if (n === t) return;
        _();
        let r = ee(e);
        (y(n),
          d.compensateScrollToDistanceFromBottomPx(Math.max(0, r - (t - n))));
      }),
      (t[27] = d),
      (t[28] = y),
      (t[29] = _),
      (t[30] = R))
    : (R = t[30]);
  let z = N(R),
    B,
    V;
  (t[31] !== p || t[32] !== _
    ? ((B = () => {
        let e = p();
        if (e == null) return;
        let t = new AbortController();
        for (let n of [`wheel`, `touchstart`, `pointerdown`, `keydown`])
          e.addEventListener(n, _, {
            capture: !0,
            passive: !0,
            signal: t.signal,
          });
        return () => {
          (t.abort(), _());
        };
      }),
      (V = [p, _]),
      (t[31] = p),
      (t[32] = _),
      (t[33] = B),
      (t[34] = V))
    : ((B = t[33]), (V = t[34])),
    (0, $.useEffect)(B, V));
  let H, U;
  (t[35] !== z || t[36] !== h || t[37] !== d
    ? ((H = () => {
        let e = d.getScrollElement();
        if (e == null) return;
        let t = null,
          n = () => {
            t ??= window.requestAnimationFrame(() => {
              ((t = null), z());
            });
          },
          r = e.parentElement?.querySelector(`[data-thread-scroll-footer]`),
          i = r == null ? [e] : [e, r];
        for (let e of i) re({ element: e, callback: n, observer: h });
        return () => {
          for (let e of i) x({ element: e, callback: n, observer: h });
          t != null && window.cancelAnimationFrame(t);
        };
      }),
      (U = [z, h, d]),
      (t[35] = z),
      (t[36] = h),
      (t[37] = d),
      (t[38] = H),
      (t[39] = U))
    : ((H = t[38]), (U = t[39])),
    (0, $.useLayoutEffect)(H, U));
  let W, G;
  (t[40] !== j || t[41] !== d
    ? ((W = () => {
        let e = d.getScrollElement(),
          t = c.current;
        if (e == null || t == null || typeof IntersectionObserver > `u`) return;
        let n = new IntersectionObserver(j, { root: e, threshold: We });
        return (
          n.observe(t),
          () => {
            n.disconnect();
          }
        );
      }),
      (G = [j, d]),
      (t[40] = j),
      (t[41] = d),
      (t[42] = W),
      (t[43] = G))
    : ((W = t[42]), (G = t[43])),
    (0, $.useLayoutEffect)(W, G));
  let K, q;
  (t[44] !== w ||
  t[45] !== D ||
  t[46] !== F ||
  t[47] !== p ||
  t[48] !== d ||
  t[49] !== _
    ? ((K = () => {
        let e = d.addScrollListener((e) => {
            let t = p();
            a.current > 0 &&
              t != null &&
              t.scrollHeight <= t.clientHeight &&
              d.getUnroundedScrollDistanceFromBottomPx(e) === 0 &&
              D();
          }),
          t = d.addUserScrollListener((e, t) => {
            if ((_(), t == null)) return;
            if (e === 0) {
              D();
              return;
            }
            let n = e - t;
            n <= 0 ||
              ((o.current += n),
              (s.current ??= window.requestAnimationFrame(F)));
          });
        return () => {
          (e(), t(), w());
        };
      }),
      (q = [w, D, F, p, d, _]),
      (t[44] = w),
      (t[45] = D),
      (t[46] = F),
      (t[47] = p),
      (t[48] = d),
      (t[49] = _),
      (t[50] = K),
      (t[51] = q))
    : ((K = t[50]), (q = t[51])),
    (0, $.useLayoutEffect)(K, q));
  let J, Y;
  (t[52] !== D || t[53] !== S || t[54] !== i || t[55] !== L || t[56] !== k
    ? ((J = () => (
        i({
          clear: D,
          consumeGrowth: S,
          getHeightPx: () => a.current,
          place: L,
          scrollToBottom: k,
        }),
        () => {
          i(null);
        }
      )),
      (Y = [D, S, i, L, k]),
      (t[52] = D),
      (t[53] = S),
      (t[54] = i),
      (t[55] = L),
      (t[56] = k),
      (t[57] = J),
      (t[58] = Y))
    : ((J = t[57]), (Y = t[58])),
    (0, $.useLayoutEffect)(J, Y));
  let X, Z;
  (t[59] !== f || t[60] !== p || t[61] !== n || t[62] !== L
    ? ((X = () => {
        if (n == null) return;
        let e = !1;
        return f(() => {
          e || p() == null || ((e = !0), L());
        });
      }),
      (Z = [f, p, n, L]),
      (t[59] = f),
      (t[60] = p),
      (t[61] = n),
      (t[62] = L),
      (t[63] = X),
      (t[64] = Z))
    : ((X = t[63]), (Z = t[64])),
    (0, $.useLayoutEffect)(X, Z));
  let Q;
  return (
    t[65] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Q = (0, Be.jsx)(`div`, {
          ref: c,
          className: `shrink-0`,
          "aria-hidden": !0,
        })),
        (t[65] = Q))
      : (Q = t[65]),
    Q
  );
}
function Ie(e) {
  let t = 0,
    n = (n) => {
      let { delta: r } = n;
      ((t += r), e(t));
    };
  return {
    start: () => {
      j.update(n, !0);
    },
    stop: () => {
      R(n);
    },
    now: () => t,
  };
}
function Le(e) {
  let t = Number.parseFloat(
    e.style.getPropertyValue(`--thread-scroll-padding-bottom`),
  );
  return Number.isFinite(t) ? t : 0;
}
function Re(e) {
  let t = Math.max(0, e.clientHeight - Le(e));
  return Math.max(0, Math.min(t * Ve, t - He));
}
var ze, $, Be, Ve, He, Ue, We, Ge;
function Ke() {
  return (Ke = e(() => {
    ((ze = B()),
      H(),
      L(),
      ($ = D()),
      U(),
      h(),
      C(),
      ke(),
      s(),
      E(),
      (Be = O()),
      (Ve = 2 / 3),
      (He = 240),
      (Ue = 1),
      (We = Array.from({ length: 101 }, (e, t) => t / 100)),
      (Ge = 1));
  }))();
}
function qe(e) {
  for (let { turn: t } of e.toReversed())
    for (let e of t.items.toReversed()) {
      if (e.type !== `assistant-message`) continue;
      let t = null,
        n = 0;
      if (
        (f(b(e.content, W), (r) => {
          if (
            r.type === `codexDirective` &&
            r.name === `chatgpt-content-reference`
          ) {
            let n = Je.safeParse(r.attributes);
            if (!n.success) return;
            let i = we(n.data, e.contentReferences),
              a = Te.safeParse(i?.reference);
            if (
              i == null ||
              !a.success ||
              (n.data.is_streaming == null
                ? !e.completed &&
                  (e.contentReferenceMessageStatuses?.[i.index] ??
                    `in_progress`) === `in_progress`
                : n.data.is_streaming === `true`)
            )
              return;
            let o = e.contentReferenceMessageIds?.[i.index];
            t = {
              content: Oe(a.data.data),
              messageId: o ?? e.messageId,
              codeBlockIndex:
                o == null
                  ? i.index
                  : (e.contentReferenceMessageIds
                      ?.slice(0, i.index)
                      .filter((e) => e === o).length ?? 0),
            };
            return;
          }
          r.type === `code` &&
            ((r.codeBlockStyle === `indented`
              ? null
              : r.raw
                  .split(
                    `
`,
                  )
                  .reduce(ue, null)) ??
              (t = {
                content: e.codeBlocks?.[String(n)]?.content ?? r.text,
                codeBlockIndex: n,
                messageId: e.messageId,
              }),
            (n += 1));
        }),
        t != null)
      )
        return t;
    }
  return null;
}
var Je;
function Ye() {
  return (Ye = e(() => {
    (te(), q(), V(), _(), Ce(), De(), Ee(), (Je = i(o(), y([o(), u(!0)]))));
  }))();
}
function Xe(e) {
  let r = (0, Qe.c)(28),
    {
      conversationId: i,
      turns: o,
      loadHistory: s,
      renderMode: c,
      paragenEnabled: l,
      enabled: u,
      canCopy: f,
      priority: p,
    } = e,
    m = c === void 0 ? `conversation` : c,
    h = l !== void 0 && l,
    g = u === void 0 || u,
    _ = f === void 0 || f,
    v = p === void 0 ? `fallback` : p,
    y = P(a),
    b = (0, $e.useRef)(null),
    x;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = () => () => b.current?.abort()), (r[0] = x))
    : (x = r[0]);
  let C;
  (r[1] !== _ ||
  r[2] !== i ||
  r[3] !== g ||
  r[4] !== s ||
  r[5] !== h ||
  r[6] !== m
    ? ((C = [i, g, _, s, m, h]),
      (r[1] = _),
      (r[2] = i),
      (r[3] = g),
      (r[4] = s),
      (r[5] = h),
      (r[6] = m),
      (r[7] = C))
    : (C = r[7]),
    (0, $e.useEffect)(x, C));
  let w;
  r[8] !== _ ||
  r[9] !== i ||
  r[10] !== h ||
  r[11] !== m ||
  r[12] !== y ||
  r[13] !== o
    ? ((w = () => {
        let e = y.get(K, i),
          t = y.query.getData(de, e),
          n = t?.conversation_origin ?? y.get(Z, i);
        if (!_ || n === `tpp` || n === `flora`) return null;
        let r = y.get(X, i),
          a =
            h && m === `conversation` ? y.get(oe, i)?.promptMessageId : void 0,
          s = qe(
            o ??
              Pe({
                conversation: t,
                threadMapping: r,
                threadCurrentNode: a ?? y.get(be, i),
                conversationOrigin: n,
                isStreaming: ve(y.get(ce, i)),
                mode: m,
                moderationDisclaimersByMessageId: y.get(_e, i),
                pendingSubmission: null,
              }).renderedTurns,
          );
        if (s?.messageId == null)
          return {
            serverId: e,
            comparisonPromptMessageId: a,
            content: s?.content,
          };
        let c = {
            conversationId: i,
            messageId: s.messageId,
            codeBlockIndex: s.codeBlockIndex,
          },
          l = pe(r?.[s.messageId]?.message?.metadata);
        return {
          serverId: e,
          comparisonPromptMessageId: a,
          content:
            y.get(Se, c) ?? l?.[String(s.codeBlockIndex)]?.content ?? s.content,
        };
      }),
      (r[8] = _),
      (r[9] = i),
      (r[10] = h),
      (r[11] = m),
      (r[12] = y),
      (r[13] = o),
      (r[14] = w))
    : (w = r[14]);
  let T = N(w),
    E;
  r[15] === y
    ? (E = r[16])
    : ((E = (e, r) => {
        let i = (e) => {
          t(y, J, {
            characterCount: F(e.length),
            productExperience: z.CODEX_EXPANDED_SIDE_PANEL_PRODUCT_SURFACE_CHAT,
          });
        };
        return n(e, void 0, () => {
          typeof e == `string` ? i(e) : e.then(i, Ze);
        }).then((e) => {
          e &&
            !r?.aborted &&
            y.get(S).success(
              (0, et.jsx)(d, {
                id: `chatgpt.codeBlocks.copyLast.success`,
                defaultMessage: `Copied code block to clipboard`,
                description: `Success toast after the user copies the last assistant code block using the keyboard shortcut or command menu in Chat mode`,
              }),
            );
        });
      }),
      (r[15] = y),
      (r[16] = E));
  let D = E,
    O;
  r[17] !== i ||
  r[18] !== T ||
  r[19] !== s ||
  r[20] !== h ||
  r[21] !== m ||
  r[22] !== y ||
  r[23] !== D
    ? ((O = () => {
        if (b.current?.signal.aborted === !1) return;
        let e = T();
        if (e == null) return;
        if (e.content != null) {
          D(e.content);
          return;
        }
        let { serverId: t, comparisonPromptMessageId: n } = e;
        if (!s || y.get(Q, i) || t == null || y.get(he, t)?.complete !== !1)
          return;
        let r = new AbortController();
        b.current = r;
        let a = y.get(M),
          o = y.get(be, i),
          c = y.get(le).copyLastCodeBlock,
          l = y.watch((e) => {
            let { get: t } = e;
            (t(M) !== a ||
              t(be, i) !== o ||
              (h && m === `conversation` && t(oe, i)?.promptMessageId !== n) ||
              t(le).copyLastCodeBlock !== c) &&
              r.abort();
          }),
          u = (async () => {
            (await Me(y, t, r.signal), r.signal.throwIfAborted());
            let e = T()?.content;
            if (e == null)
              throw Error(`No complete code block in this conversation`);
            return e;
          })();
        D(u, r.signal).finally(() => {
          (l(), b.current === r && (b.current = null));
        });
      }),
      (r[17] = i),
      (r[18] = T),
      (r[19] = s),
      (r[20] = h),
      (r[21] = m),
      (r[22] = y),
      (r[23] = D),
      (r[24] = O))
    : (O = r[24]);
  let k;
  return (
    r[25] !== g || r[26] !== v
      ? ((k = { enabled: g, priority: v }),
        (r[25] = g),
        (r[26] = v),
        (r[27] = k))
      : (k = r[27]),
    ge(`copyLastCodeBlock`, O, k),
    null
  );
}
function Ze() {}
var Qe, $e, et;
function tt() {
  return (tt = e(() => {
    ((Qe = B()),
      l(),
      G(),
      I(),
      k(),
      ($e = D()),
      p(),
      A(),
      me(),
      Y(),
      g(),
      w(),
      c(),
      v(),
      E(),
      ie(),
      Ne(),
      ae(),
      je(),
      fe(),
      ye(),
      xe(),
      se(),
      Ye(),
      (et = O()));
  }))();
}
export { Ke as i, tt as n, Fe as r, Xe as t };
//# sourceMappingURL=copy-last-code-block-command-d0c80a8a7136.js.map
