import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $5 as n,
  $9t as r,
  BS as i,
  Bet as a,
  Bg as o,
  Bu as s,
  C5 as c,
  Con as l,
  Don as u,
  EC as d,
  Eon as f,
  G9t as p,
  H0 as m,
  H9t as h,
  Hcn as g,
  Hu as _,
  J9t as v,
  K9t as y,
  L9t as b,
  LE as x,
  ME as S,
  Mst as C,
  Nin as w,
  Nst as T,
  OC as E,
  Oin as D,
  Oon as O,
  PE as k,
  Q3 as A,
  Q9t as j,
  Qcn as M,
  R0 as N,
  R9t as P,
  RE as F,
  Rin as ee,
  Son as te,
  Ton as I,
  Ucn as L,
  VS as R,
  Vu as z,
  W4 as ne,
  W9t as B,
  X9t as V,
  Z9t as H,
  _en as U,
  bon as re,
  cC as ie,
  cfn as W,
  dE as ae,
  den as oe,
  eln as se,
  fen as ce,
  gen as le,
  gon as ue,
  gtt as de,
  h7 as fe,
  kon as G,
  n6 as pe,
  oC as me,
  pC as he,
  pE as ge,
  q9t as K,
  ret as _e,
  sen as ve,
  sfn as q,
  von as ye,
  vtt as be,
  won as xe,
  xon as Se,
  yon as Ce,
  z9t as we,
  zg as Te,
  zu as Ee,
} from "./app-shared-122c56612a72.js";
import {
  I0 as De,
  J1 as J,
  Kln as Oe,
  Wln as ke,
  e0 as Y,
  eyn as Ae,
  i0 as je,
  n0 as Me,
  q1 as Ne,
  r0 as Pe,
  t0 as Fe,
  tyn as Ie,
} from "./app-initial-69cd8dbddec5.js";
import { n as Le, t as Re } from "./writing-block-theme-61c0ed2a12ed.js";
import {
  _ as ze,
  g as Be,
  h as Ve,
  v as He,
} from "./writing-block-editor-a08cac3aae02.js";
function Ue(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == `function` && e.toString() === t.toString()) return !0;
  let n, r, i;
  if (e && t && typeof e == `object`) {
    if (Array.isArray(e)) {
      if (((n = e.length), n !== t.length)) return !1;
      for (r = n; r-- !== 0; ) if (!Ue(e[r], t[r])) return !1;
      return !0;
    }
    if (((i = Object.keys(e)), (n = i.length), n !== Object.keys(t).length))
      return !1;
    for (r = n; r-- !== 0; ) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
    for (r = n; r-- !== 0; ) {
      let n = i[r];
      if (!(n === `_owner` && e.$$typeof) && !Ue(e[n], t[n])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function We(e) {
  return typeof window > `u`
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Ge(e, t) {
  let n = We(e);
  return Math.round(t * n) / n;
}
function Ke(e) {
  let t = X.useRef(e);
  return (
    Xe(() => {
      t.current = e;
    }),
    t
  );
}
function qe(e) {
  e === void 0 && (e = {});
  let {
      placement: t = `bottom`,
      strategy: n = `absolute`,
      middleware: r = [],
      platform: i,
      elements: { reference: a, floating: o } = {},
      transform: s = !0,
      whileElementsMounted: c,
      open: l,
    } = e,
    [u, d] = X.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [f, p] = X.useState(r);
  Ue(f, r) || p(r);
  let [m, h] = X.useState(null),
    [g, _] = X.useState(null),
    v = X.useCallback((e) => {
      e !== S.current && ((S.current = e), h(e));
    }, []),
    y = X.useCallback((e) => {
      e !== C.current && ((C.current = e), _(e));
    }, []),
    b = a || m,
    x = o || g,
    S = X.useRef(null),
    C = X.useRef(null),
    w = X.useRef(u),
    T = c != null,
    E = Ke(c),
    D = Ke(i),
    O = Ke(l),
    k = X.useCallback(() => {
      if (!S.current || !C.current) return;
      let e = { placement: t, strategy: n, middleware: f };
      (D.current && (e.platform = D.current),
        xe(S.current, C.current, e).then((e) => {
          let t = { ...e, isPositioned: O.current !== !1 };
          A.current &&
            !Ue(w.current, t) &&
            ((w.current = t),
            Ye.flushSync(() => {
              d(t);
            }));
        }));
    }, [f, t, n, D, O]);
  Xe(() => {
    l === !1 &&
      w.current.isPositioned &&
      ((w.current.isPositioned = !1), d((e) => ({ ...e, isPositioned: !1 })));
  }, [l]);
  let A = X.useRef(!1);
  (Xe(
    () => (
      (A.current = !0),
      () => {
        A.current = !1;
      }
    ),
    [],
  ),
    Xe(() => {
      if ((b && (S.current = b), x && (C.current = x), b && x)) {
        if (E.current) return E.current(b, x, k);
        k();
      }
    }, [b, x, k, E, T]));
  let j = X.useMemo(
      () => ({ reference: S, floating: C, setReference: v, setFloating: y }),
      [v, y],
    ),
    M = X.useMemo(() => ({ reference: b, floating: x }), [b, x]),
    N = X.useMemo(() => {
      let e = { position: n, left: 0, top: 0 };
      if (!M.floating) return e;
      let t = Ge(M.floating, u.x),
        r = Ge(M.floating, u.y);
      return s
        ? {
            ...e,
            transform: `translate(` + t + `px, ` + r + `px)`,
            ...(We(M.floating) >= 1.5 && { willChange: `transform` }),
          }
        : { position: n, left: t, top: r };
    }, [n, s, M.floating, u.x, u.y]);
  return X.useMemo(
    () => ({ ...u, update: k, refs: j, elements: M, floatingStyles: N }),
    [u, k, j, M, N],
  );
}
var X, Je, Ye, Xe, Ze, Qe, $e, et;
function tt() {
  return (tt = e(() => {
    (f(),
      (X = t(W(), 1)),
      (Je = W()),
      (Ye = t(M(), 1)),
      (Xe = typeof document < `u` ? Je.useLayoutEffect : function () {}),
      (Ze = (e, t) => {
        let n = u(e);
        return { name: n.name, fn: n.fn, options: [e, t] };
      }),
      (Qe = (e, t) => {
        let n = O(e);
        return { name: n.name, fn: n.fn, options: [e, t] };
      }),
      ($e = (e, t) => {
        let n = I(e);
        return { name: n.name, fn: n.fn, options: [e, t] };
      }),
      (et = (e, t) => {
        let n = G(e);
        return { name: n.name, fn: n.fn, options: [e, t] };
      }));
  }))();
}
function nt(e) {
  let t = (0, ot.c)(70),
    {
      dispatch: n,
      labels: r,
      state: i,
      classNames: a,
      disabledOptionIds: o,
      floatingRef: s,
      style: c,
      unstyled: l,
    } = e,
    u = l !== void 0 && l,
    d = (0, st.useRef)(null),
    f;
  t[0] === i ? (f = t[1]) : ((f = Fe(i)), (t[0] = i), (t[1] = f));
  let p = f;
  i?.visibleOptionIds;
  let m;
  t[2] === i?.visibleOptionIds
    ? (m = t[3])
    : ((m = i?.visibleOptionIds ?? []),
      (t[2] = i?.visibleOptionIds),
      (t[3] = m));
  let h = m,
    _ = i?.highlightedOptionId ?? null,
    v;
  t[4] === o ? (v = t[5]) : ((v = new Set(o)), (t[4] = o), (t[5] = v));
  let y = v,
    b;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = new Map(Pe().map(at))), (t[6] = b))
    : (b = t[6]);
  let x = b,
    S;
  t[7] === _
    ? (S = t[8])
    : ((S = _ == null ? null : x.get(_)), (t[7] = _), (t[8] = S));
  let C = S,
    w;
  t[9] !== y || t[10] !== C?.disabled || t[11] !== _ || t[12] !== h
    ? ((w =
        _ != null && C?.disabled !== !0 && !y.has(_)
          ? _
          : (h.find((e) => x.get(e)?.disabled !== !0 && !y.has(e)) ?? null)),
      (t[9] = y),
      (t[10] = C?.disabled),
      (t[11] = _),
      (t[12] = h),
      (t[13] = w))
    : (w = t[13]);
  let T = w,
    E;
  if (t[14] !== h) {
    let e;
    (t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (e) => {
          let t = x.get(e);
          return t == null ? [] : [t];
        }),
        (t[16] = e))
      : (e = t[16]),
      (E = h.flatMap(e)),
      (t[14] = h),
      (t[15] = E));
  } else E = t[15];
  let D = E,
    O;
  t[17] === n
    ? (O = t[18])
    : ((O = () => {
        n({ type: `close` });
      }),
      (t[17] = n),
      (t[18] = O));
  let k = O,
    A;
  t[19] === n
    ? (A = t[20])
    : ((A = (e) => {
        n({ type: `highlight`, commandId: e });
      }),
      (t[19] = n),
      (t[20] = A));
  let j = A,
    M;
  t[21] === n
    ? (M = t[22])
    : ((M = (e) => {
        n({ type: `execute`, commandId: e });
      }),
      (t[21] = n),
      (t[22] = M));
  let N = M,
    P,
    F;
  (t[23] !== k || t[24] !== p || t[25] !== D.length
    ? ((P = () => {
        p && D.length === 0 && k();
      }),
      (F = [k, p, D.length]),
      (t[23] = k),
      (t[24] = p),
      (t[25] = D.length),
      (t[26] = P),
      (t[27] = F))
    : ((P = t[26]), (F = t[27])),
    (0, st.useEffect)(P, F));
  let ee, te;
  if (
    (t[28] !== k ||
    t[29] !== y ||
    t[30] !== n ||
    t[31] !== N ||
    t[32] !== j ||
    t[33] !== T ||
    t[34] !== p ||
    t[35] !== h
      ? ((ee = () => {
          if (!p) return;
          let e = d.current?.ownerDocument,
            t = e?.defaultView,
            r = t?.Node;
          if (e == null || t == null || r == null) return;
          let i = (e) => {
              if (e.isComposing || e.keyCode === 229) return;
              if (e.key === `Escape`) {
                (e.preventDefault(), e.stopPropagation(), k());
                return;
              }
              if (e.key === `ArrowUp` || e.key === `ArrowDown`) {
                (e.preventDefault(), e.stopPropagation());
                let t = d.current;
                if (
                  t != null &&
                  e.target instanceof r &&
                  t.contains(e.target)
                ) {
                  let n = Array.from(
                      t.querySelectorAll(
                        `button[role="menuitem"]:not(:disabled)`,
                      ),
                    ),
                    r = n.findIndex((t) => t.contains(e.target));
                  if (n.length > 0) {
                    let t = e.key === `ArrowUp` ? -1 : 1;
                    n[
                      r >= 0
                        ? (r + t + n.length) % n.length
                        : e.key === `ArrowUp`
                          ? n.length - 1
                          : 0
                    ]?.focus();
                    return;
                  }
                }
                let i = h.filter((e) => x.get(e)?.disabled !== !0 && !y.has(e));
                if (i.length !== h.length) {
                  if (i.length === 0) return;
                  let t = T == null ? -1 : i.indexOf(T),
                    n = e.key === `ArrowUp` ? -1 : 1,
                    r =
                      t >= 0
                        ? (t + n + i.length) % i.length
                        : e.key === `ArrowUp`
                          ? i.length - 1
                          : 0;
                  j(i[r]);
                  return;
                }
                n({
                  type: `navigate`,
                  direction: e.key === `ArrowUp` ? `previous` : `next`,
                });
                return;
              }
              if (e.key !== `Enter`) return;
              let t = d.current;
              (t != null && e.target instanceof r && t.contains(e.target)) ||
                (e.preventDefault(), e.stopPropagation(), T != null && N(T));
            },
            a = (e) => {
              let t = d.current;
              t != null &&
                e.target instanceof r &&
                (t.contains(e.target) || k());
            },
            o = (e) => {
              let t = d.current;
              (t == null ||
                !(e.target instanceof r) ||
                !t.contains(e.target)) &&
                k();
            };
          return (
            e.addEventListener(`keydown`, i, !0),
            e.addEventListener(`pointerdown`, a, !0),
            e.addEventListener(`focusin`, o, !0),
            t.addEventListener(`blur`, k),
            () => {
              (e.removeEventListener(`keydown`, i, !0),
                e.removeEventListener(`pointerdown`, a, !0),
                e.removeEventListener(`focusin`, o, !0),
                t.removeEventListener(`blur`, k));
            }
          );
        }),
        (te = [k, y, n, N, j, T, p, x, h]),
        (t[28] = k),
        (t[29] = y),
        (t[30] = n),
        (t[31] = N),
        (t[32] = j),
        (t[33] = T),
        (t[34] = p),
        (t[35] = h),
        (t[36] = ee),
        (t[37] = te))
      : ((ee = t[36]), (te = t[37])),
    (0, st.useEffect)(ee, te),
    !p)
  )
    return null;
  let I;
  if (
    t[38] !== a?.disabledItem ||
    t[39] !== a?.highlightedItem ||
    t[40] !== a?.item ||
    t[41] !== a?.menu ||
    t[42] !== a?.separator ||
    t[43] !== y ||
    t[44] !== N ||
    t[45] !== s ||
    t[46] !== j ||
    t[47] !== T ||
    t[48] !== r ||
    t[49] !== c ||
    t[50] !== u ||
    t[51] !== D
  ) {
    let e = D.find(it) ?? null,
      n = D.filter(rt),
      i;
    t[53] !== a?.disabledItem ||
    t[54] !== a?.highlightedItem ||
    t[55] !== a?.item ||
    t[56] !== y ||
    t[57] !== N ||
    t[58] !== j ||
    t[59] !== T ||
    t[60] !== r ||
    t[61] !== u
      ? ((i = (e) => {
          let t = e.disabled || y.has(e.id),
            n = e.id === T,
            i = () => {
              t || (j(e.id), N(e.id));
            };
          return (0, ct.jsx)(
            `button`,
            {
              "aria-disabled": t ? `true` : void 0,
              className: g(
                !u &&
                  `rounded-[calc(var(--oai-wb-spacing)*2.5)] border-0 px-[calc(var(--oai-wb-spacing)*2.5)] py-[calc(var(--oai-wb-spacing)*1.5)] text-start [color:inherit] [font-family:inherit] [font-stretch:inherit] [font-style:inherit] [font-variant:inherit] [line-height:inherit] [font-size:var(--oai-wb-font-size)] focus-visible:[background:var(--oai-wb-surface-secondary)] focus-visible:[outline:none]`,
                !u &&
                  (n
                    ? `[background:var(--oai-wb-surface-secondary)] [outline:none]`
                    : `[background:transparent]`),
                !u &&
                  !t &&
                  `hover:[background:var(--oai-wb-surface-secondary)] hover:[outline:none]`,
                !u && t && `cursor-not-allowed opacity-50`,
                a?.item,
                t ? a?.disabledItem : void 0,
                n ? a?.highlightedItem : void 0,
              ),
              "data-highlighted": n ? `true` : void 0,
              disabled: t,
              onClick: i,
              onFocus: () => j(e.id),
              onMouseEnter: () => j(e.id),
              onPointerDown: (e) => {
                (e.preventDefault(), e.stopPropagation(), i());
              },
              role: `menuitem`,
              type: `button`,
              children: r[e.id],
            },
            e.id,
          );
        }),
        (t[53] = a?.disabledItem),
        (t[54] = a?.highlightedItem),
        (t[55] = a?.item),
        (t[56] = y),
        (t[57] = N),
        (t[58] = j),
        (t[59] = T),
        (t[60] = r),
        (t[61] = u),
        (t[62] = i))
      : (i = t[62]);
    let o = i,
      l = r.menu,
      f =
        !u &&
        `absolute z-[var(--wb-menu-z-index,70)] flex w-max min-w-[10rem] flex-col gap-[var(--oai-wb-spacing)] rounded-[calc(var(--oai-wb-spacing)*4)] p-[calc(var(--oai-wb-spacing)*1.5)] [background:var(--oai-wb-surface-primary)] [border:1px_solid_var(--oai-wb-divider)] [color:var(--oai-wb-text-primary)] [box-shadow:var(--oai-wb-shadow-lg)]`,
      p = a?.menu,
      m;
    t[63] !== f || t[64] !== p
      ? ((m = g(f, p)), (t[63] = f), (t[64] = p), (t[65] = m))
      : (m = t[65]);
    let h;
    t[66] === s
      ? (h = t[67])
      : ((h = (e) => {
          ((d.current = e), s?.(e));
        }),
        (t[66] = s),
        (t[67] = h));
    let _;
    (t[68] === c
      ? (_ = t[69])
      : ((_ = { ...Le, ...c }), (t[68] = c), (t[69] = _)),
      (I = (0, ct.jsxs)(`div`, {
        "aria-label": l,
        className: m,
        ref: h,
        role: `menu`,
        style: _,
        tabIndex: -1,
        children: [
          e == null ? null : o(e),
          e != null && n.length > 0
            ? (0, ct.jsx)(`div`, {
                "aria-hidden": !0,
                className: g(
                  !u && `w-full [border-top:1px_solid_var(--oai-wb-divider)]`,
                  a?.separator,
                ),
                role: `separator`,
              })
            : null,
          n.map(o),
        ],
      })),
      (t[38] = a?.disabledItem),
      (t[39] = a?.highlightedItem),
      (t[40] = a?.item),
      (t[41] = a?.menu),
      (t[42] = a?.separator),
      (t[43] = y),
      (t[44] = N),
      (t[45] = s),
      (t[46] = j),
      (t[47] = T),
      (t[48] = r),
      (t[49] = c),
      (t[50] = u),
      (t[51] = D),
      (t[52] = I));
  } else I = t[52];
  return I;
}
function rt(e) {
  return e.id !== `generate`;
}
function it(e) {
  return e.id === `generate`;
}
function at(e) {
  return [e.id, e];
}
var ot, st, ct;
function lt() {
  return (lt = e(() => {
    ((ot = q()), L(), (st = W()), Y(), je(), Re(), (ct = se()));
  }))();
}
var ut, dt, ft, pt, mt, ht, gt, _t, vt;
function yt() {
  return (yt = e(() => {
    ((ut = ((e) => (
      (e.DOC = `doc`),
      (e.PARAGRAPH = `paragraph`),
      (e.HEADING = `heading`),
      (e.BLOCKQUOTE = `blockquote`),
      (e.LIST = `list`),
      (e.BULLET_LIST = `bullet_list`),
      (e.ORDERED_LIST = `ordered_list`),
      (e.REGULAR_LIST_ITEM = `regular_list_item`),
      (e.LIST_ITEM = `list_item`),
      (e.TASK_LIST_ITEM = `task_list_item`),
      (e.CODE_BLOCK = `code_block`),
      (e.HORIZONTAL_RULE = `horizontal_rule`),
      (e.HARD_BREAK = `hard_break`),
      (e.WRITING_BLOCK_IMAGE = `writing_block_image`),
      (e.TABLE = `table`),
      (e.TABLE_ROW = `table_row`),
      (e.TABLE_CELL = `table_cell`),
      (e.TEXT = `text`),
      e
    ))(ut || {})),
      (dt = ((e) => (
        (e.STRONG = `strong`),
        (e.BOLD = `bold`),
        (e.EM = `em`),
        (e.ITALIC = `italic`),
        (e.CODE = `code`),
        (e.STRIKETHROUGH = `strikethrough`),
        (e.LINK = `link`),
        e
      ))(dt || {})),
      (ft = ((e) => (
        (e[(e.BACKWARD = 0)] = `BACKWARD`),
        (e[(e.FORWARD = 1)] = `FORWARD`),
        e
      ))(ft || {})),
      (pt = ((e) => (
        (e[(e.TEXT = 0)] = `TEXT`),
        (e[(e.SLICE = 1)] = `SLICE`),
        (e[(e.PARAGRAPH_BREAK = 2)] = `PARAGRAPH_BREAK`),
        (e[(e.LINE_BREAK = 3)] = `LINE_BREAK`),
        (e[(e.EMPTY = 4)] = `EMPTY`),
        e
      ))(pt || {})),
      (mt = ((e) => (
        (e[(e.REPLACE_RANGE = 0)] = `REPLACE_RANGE`),
        (e[(e.SET_MARK = 1)] = `SET_MARK`),
        (e[(e.SET_BLOCK_TYPE = 2)] = `SET_BLOCK_TYPE`),
        (e[(e.SET_LIST = 3)] = `SET_LIST`),
        (e[(e.INDENT = 4)] = `INDENT`),
        (e[(e.SET_CHECKED = 5)] = `SET_CHECKED`),
        (e[(e.SET_NODE_ATTRIBUTES = 6)] = `SET_NODE_ATTRIBUTES`),
        (e[(e.INSERT_SLICE = 7)] = `INSERT_SLICE`),
        (e[(e.REMOVE_NODE = 8)] = `REMOVE_NODE`),
        (e[(e.REPLACE_AROUND = 9)] = `REPLACE_AROUND`),
        (e[(e.PASTE = 10)] = `PASTE`),
        (e[(e.INPUT = 11)] = `INPUT`),
        (e[(e.SET_DOCUMENT_THEME = 12)] = `SET_DOCUMENT_THEME`),
        e
      ))(mt || {})),
      (ht = ((e) => (
        (e[(e.APPLIED = 0)] = `APPLIED`),
        (e[(e.NO_CHANGE = 1)] = `NO_CHANGE`),
        (e[(e.REJECTED = 2)] = `REJECTED`),
        e
      ))(ht || {})),
      (gt = ((e) => (
        (e[(e.EDITABLE = 0)] = `EDITABLE`),
        (e[(e.UNSUPPORTED_SCHEMA = 1)] = `UNSUPPORTED_SCHEMA`),
        e
      ))(gt || {})),
      (_t = ((e) => (
        (e[(e.LOCAL = 0)] = `LOCAL`),
        (e[(e.REMOTE = 1)] = `REMOTE`),
        (e[(e.HISTORY = 2)] = `HISTORY`),
        e
      ))(_t || {})),
      (vt = ((e) => (
        (e[(e.EMPTY = 0)] = `EMPTY`),
        (e[(e.UPDATE = 1)] = `UPDATE`),
        e
      ))(vt || {})));
  }))();
}
function bt(e) {
  let t = Object.fromEntries(
    Object.entries(e.attrs).filter(([e, t]) => t != null && !Dt.has(e)),
  );
  return (
    e.type.name === ut.ORDERED_LIST &&
      ((t.startingNumber ??= t.order), delete t.order),
    e.type.name === ut.CODE_BLOCK &&
      ((t.lang ||= t.language), delete t.language),
    t
  );
}
function xt(e) {
  let t = Object.values(dt).find((t) => t === e.type.name);
  if (t == null)
    throw Error(`Unsupported collaborative document mark: ${e.type.name}`);
  let n = Object.fromEntries(
    Object.entries(e.attrs).filter(([, e]) => e != null),
  );
  return { type: t, ...(Object.keys(n).length === 0 ? {} : { attrs: n }) };
}
function St(e) {
  let t = Object.values(ut).find((t) => t === e.type.name);
  if (t == null)
    throw Error(`Unsupported collaborative document node: ${e.type.name}`);
  let n = bt(e),
    r = [];
  e.forEach((e) => {
    r.push(St(e));
  });
  let i =
    e.type.name === `writing_block_image`
      ? []
      : e.marks.filter((e) => !Ot.has(e.type.name)).map(xt);
  if (!e.isText && i.length > 0)
    throw Error(`Collaborative document marks require text nodes`);
  return {
    type: t,
    ...(Object.keys(n).length === 0 ? {} : { attrs: n }),
    ...(r.length === 0 ? {} : { content: r }),
    ...(i.length === 0 ? {} : { marks: i }),
    ...(e.isText ? { text: e.text ?? `` } : {}),
  };
}
function Ct(e) {
  let t = [];
  return (
    e.content.forEach((e) => {
      t.push(St(e));
    }),
    { content: t, openStart: e.openStart, openEnd: e.openEnd }
  );
}
function wt(e, t) {
  return {
    anchor: { position: e, affinity: ft.FORWARD },
    head: { position: t, affinity: ft.FORWARD },
  };
}
function Tt(e, t, n) {
  if (e instanceof Ne)
    return e.changes.toReversed().flatMap((e) => Tt(e, t, n));
  if (e instanceof r)
    return [
      {
        kind: mt.REPLACE_RANGE,
        replaceRange: {
          range: wt(e.from, e.to),
          replacement: { kind: pt.SLICE, slice: Ct(e.slice) },
          structure: e.toJSON().structure === !0,
        },
      },
    ];
  if (e instanceof j)
    return [
      {
        kind: mt.REPLACE_AROUND,
        replaceAround: {
          range: wt(e.from, e.to),
          gap: wt(e.gapFrom, e.gapTo),
          slice: Ct(e.slice),
          insert: e.insert,
          structure: e.toJSON().structure === !0,
        },
      },
    ];
  if (e instanceof p || e instanceof V) {
    if (Ot.has(e.mark.type.name)) return [];
    let n = xt(e.mark),
      r = [];
    return (
      t.nodesBetween(e.from, e.to, (t, i, a) => {
        if (!t.isInline) return;
        let o = e instanceof V && e.mark.isInSet(t.marks),
          s =
            e instanceof p &&
            t.isAtom &&
            a?.type.allowsMarkType(e.mark.type) === !0 &&
            !ce.sameSet(t.marks, e.mark.addToSet(t.marks));
        if (s || o) {
          if (!t.isText) {
            if (t.type.name === `writing_block_image`) return;
            throw Error(`Collaborative document marks require text nodes`);
          }
          r.push({
            kind: mt.SET_MARK,
            setMark: {
              range: wt(Math.max(e.from, i), Math.min(e.to, i + t.nodeSize)),
              mark: n,
              enabled: s,
            },
          });
        }
      }),
      r
    );
  }
  if (e instanceof K) {
    if (Dt.has(e.attr)) return [];
    let t = n.nodeAt(e.pos);
    if (t == null || t.isText)
      throw Error(`Unsupported collaborative document attribute change`);
    return [
      {
        kind: mt.SET_NODE_ATTRIBUTES,
        setNodeAttributes: { position: e.pos, attrs: bt(t) },
      },
    ];
  }
  if (
    (e instanceof v && Dt.has(e.attr)) ||
    ((e instanceof y || e instanceof H) && Ot.has(e.mark.type.name))
  )
    return [];
  throw Error(`Unsupported collaborative document step`);
}
function Et(e, t, n) {
  let r = e,
    i = [];
  for (let e of n) {
    let t = e.apply(r);
    if (t.doc == null)
      throw Error(`Collaborative document steps could not be replayed`);
    (i.push(...Tt(e, r, t.doc)), (r = t.doc));
  }
  if (!r.eq(t))
    throw Error(`Collaborative document steps do not match the editor`);
  return (
    t.descendants((e) => {
      if (
        e.type.name === `writing_block_image` &&
        e.marks.some((e) => !Ot.has(e.type.name))
      )
        throw Error(`Collaborative document images cannot have marks`);
    }),
    i
  );
}
var Dt, Ot;
function kt() {
  return (kt = e(() => {
    (yt(),
      U(),
      ve(),
      J(),
      De(),
      (Dt = new Set([`start`, `end`, `isDarkMode`])),
      (Ot = new Set([`startend`, `generate_suggestion`])));
  }))();
}
function At(e, t) {
  return new le(
    oe.fromArray(e.content.map((e) => t.nodeFromJSON(e))),
    e.openStart,
    e.openEnd,
  );
}
function jt(e) {
  let t = zt.get(e);
  return (
    (t == null || t.editor !== e.editor) &&
      ((t = { editor: e.editor, undo: [], redo: [], pending: void 0 }),
      zt.set(e, t)),
    t
  );
}
function Mt(e, t) {
  let n = e.snapshot().revision,
    r = e.createAnchor({
      baseRevision: n,
      point: { position: t.selection.anchor, affinity: ft.FORWARD },
    }).anchor,
    i = e.createAnchor({
      baseRevision: n,
      point: { position: t.selection.head, affinity: ft.FORWARD },
    }).anchor;
  return r == null || i == null ? void 0 : { anchor: r, head: i };
}
function Nt(e, t) {
  let n = e.editor.snapshot().document;
  return n == null ? null : t.nodeFromJSON(n.ast);
}
function Pt(
  e,
  t,
  n,
  r,
  i,
  {
    editId: a = `editor-edit:${++Bt}`,
    addToHistory: o = !0,
    onConversionError: s,
  } = {},
) {
  let c;
  try {
    c = Et(t.doc, n.doc, r);
  } catch (e) {
    return (s?.(e instanceof Error ? e.name : typeof e), !1);
  }
  if (c.length === 0) return !0;
  let l = e.editor,
    u = o ? Mt(l, t) : void 0,
    d = {
      baseRevision: l.snapshot().revision,
      editId: a,
      undoGroup: i,
      addToHistory: o,
      operations: c,
    },
    f = l.applyLocalEdits(d);
  if (o && f.status === ht.APPLIED) {
    let t = Mt(l, n),
      r = jt(e),
      a = r.undo.at(-1);
    (a?.undoGroup === i
      ? (a.after = t)
      : r.undo.push({ undoGroup: i, before: u, after: t }),
      (r.redo.length = 0));
  }
  return f.status !== ht.REJECTED;
}
function Ft(e, t) {
  let n = jt(e),
    r = t ? n.redo : n.undo,
    i = t ? n.undo : n.redo,
    a = r.at(-1);
  n.pending = t ? a?.after : a?.before;
  let o = {
      baseRevision: e.editor.snapshot().revision,
      editId: `web-${t ? `redo` : `undo`}:${++Bt}`,
    },
    s = t ? e.editor.redo(o) : e.editor.undo(o);
  return (
    (n.pending = void 0),
    s.status === ht.APPLIED && (a != null && (r.pop(), i.push(a)), !0)
  );
}
function It(e, t) {
  return (n, r) =>
    r == null
      ? e.editor.snapshot().history[t ? `canRedo` : `canUndo`]
      : Ft(e, t);
}
function Lt(e, t) {
  return new P({
    key: Rt,
    filterTransaction(t) {
      return (
        !t.docChanged ||
        t.getMeta(Rt)?.isChangeOrigin === !0 ||
        e.editor.snapshot().status === gt.EDITABLE
      );
    },
    view(n) {
      return {
        destroy: e.subscribeToEditorChanges((r) => {
          if (
            (r.origin === _t.LOCAL && r.editId?.startsWith(`${t}:`)) ||
            r.patches.length === 0 ||
            n.isDestroyed
          )
            return;
          let i = n.state.tr;
          try {
            for (let e of r.patches)
              i.replace(e.from, e.to, At(e.slice, n.state.schema));
          } catch {
            let t = Nt(e, n.state.schema);
            if (t == null) return;
            i.replaceWith(0, i.doc.content.size, t.content);
          }
          if (i.docChanged) {
            if (r.origin === _t.HISTORY) {
              let t = jt(e).pending;
              if (t != null) {
                let n = e.editor.resolveSelection(t).selection;
                if (n != null) {
                  let e = i.doc.content.size,
                    t = Math.min(Math.max(n.anchor.position, 0), e),
                    r = Math.min(Math.max(n.head.position, 0), e);
                  i.setSelection(
                    h.between(
                      i.doc.resolve(t),
                      i.doc.resolve(r),
                      t <= r ? 1 : -1,
                    ),
                  );
                }
              }
            }
            (i.setMeta(`addToHistory`, !1),
              i.setMeta(Rt, {
                isChangeOrigin: !0,
                isUndoRedoOperation: r.origin === _t.HISTORY,
              }),
              n.dispatch(i));
          }
        }),
      };
    },
  });
}
var Rt, zt, Bt;
function Vt() {
  return (Vt = e(() => {
    (yt(),
      U(),
      B(),
      kt(),
      (Rt = new we(`writing-block-collaborative-sync`)),
      (zt = new WeakMap()),
      (Bt = 0));
  }))();
}
function Ht(e) {
  let t = (0, Wt.c)(46),
    { editorView: r, link: a, onEdit: c } = e,
    l = ee(),
    u = o(),
    [d, f] = (0, Gt.useState)(null),
    p = d?.href === a.href && d.from === a.from && d.to === a.to,
    m;
  t[0] !== r.state.doc || t[1] !== a.from || t[2] !== a.to
    ? ((m = r.state.doc.textBetween(a.from, a.to)),
      (t[0] = r.state.doc),
      (t[1] = a.from),
      (t[2] = a.to),
      (t[3] = m))
    : (m = t[3]);
  let h;
  t[4] !== r.state.doc ||
  t[5] !== a.from ||
  t[6] !== a.href ||
  t[7] !== a.to ||
  t[8] !== m
    ? ((h = m === a.href),
      r.state.doc.nodesBetween(a.from, a.to, (e) => {
        h ||= e.marks.some(Ut);
      }),
      (t[4] = r.state.doc),
      (t[5] = a.from),
      (t[6] = a.href),
      (t[7] = a.to),
      (t[8] = m),
      (t[9] = h))
    : (h = t[9]);
  let g;
  t[10] === a.href
    ? (g = t[11])
    : ((g = a.href.length > 34 ? `${a.href.slice(0, 34)}…` : a.href),
      (t[10] = a.href),
      (t[11] = g));
  let _ = g,
    v;
  t[12] !== r ||
  t[13] !== l ||
  t[14] !== h ||
  t[15] !== a.from ||
  t[16] !== a.href ||
  t[17] !== a.to ||
  t[18] !== _ ||
  t[19] !== c
    ? ((v =
        !h &&
        (0, Z.jsxs)(Z.Fragment, {
          children: [
            (0, Z.jsx)(`span`, {
              className: `max-w-56 truncate px-2 text-xs text-secondary select-none`,
              title: a.href,
              children: _,
            }),
            (0, Z.jsx)(S, {
              color: `ghostActive`,
              size: `toolbar`,
              "aria-label": l.formatMessage({
                id: `codex.writingBlock.format.editExistingLink`,
                defaultMessage: `Edit link`,
                description: `Accessible name for the floating writing-block toolbar button that edits the hyperlink at the current text cursor in Codex Apps.`,
              }),
              uniform: !0,
              onClick: c,
              children: (0, Z.jsx)(fe, {}),
            }),
            (0, Z.jsx)(S, {
              color: `ghostActive`,
              size: `toolbar`,
              "aria-label": l.formatMessage({
                id: `codex.writingBlock.format.removeLink`,
                defaultMessage: `Remove link`,
                description: `Accessible name for the floating writing-block toolbar button that removes hyperlink formatting from the text at the current cursor in Codex Apps.`,
              }),
              uniform: !0,
              onClick: () => {
                let e = r.state.schema.marks.link;
                e != null &&
                  (r.dispatch(r.state.tr.removeMark(a.from, a.to, e)),
                  r.focus());
              },
              children: (0, Z.jsx)(x, { asset: s }),
            }),
            (0, Z.jsx)(`div`, {
              "aria-hidden": !0,
              className: `mx-1 h-3 w-px shrink-0 bg-border`,
            }),
          ],
        })),
      (t[12] = r),
      (t[13] = l),
      (t[14] = h),
      (t[15] = a.from),
      (t[16] = a.href),
      (t[17] = a.to),
      (t[18] = _),
      (t[19] = c),
      (t[20] = v))
    : (v = t[20]);
  let y;
  t[21] === l
    ? (y = t[22])
    : ((y = l.formatMessage({
        id: `codex.writingBlock.format.copyLink`,
        defaultMessage: `Copy link`,
        description: `Accessible name for the floating writing-block toolbar button that copies the URL of the hyperlink at the current text cursor in Codex Apps.`,
      })),
      (t[21] = l),
      (t[22] = y));
  let b;
  t[23] !== u || t[24] !== a
    ? ((b = (e) => {
        (f(null),
          i(a.href, e).then((e) => {
            if (!e || !u()) return;
            let t = { ...a };
            (f(t),
              setTimeout(() => {
                u() && f((e) => (e === t ? null : e));
              }, 2e3));
          }));
      }),
      (t[23] = u),
      (t[24] = a),
      (t[25] = b))
    : (b = t[25]);
  let C;
  t[26] === p
    ? (C = t[27])
    : ((C = p ? (0, Z.jsx)(A, {}) : (0, Z.jsx)(_e, {})),
      (t[26] = p),
      (t[27] = C));
  let T;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Z.jsx)(w, {
        id: `codex.writingBlock.format.copyLinkLabel`,
        defaultMessage: `Copy`,
        description: `Label for the floating writing-block toolbar button that copies the selected link URL`,
      })),
      (t[28] = T))
    : (T = t[28]);
  let E;
  t[29] !== y || t[30] !== b || t[31] !== C
    ? ((E = (0, Z.jsxs)(S, {
        color: `ghostActive`,
        size: `toolbar`,
        "aria-label": y,
        onClick: b,
        children: [C, T],
      })),
      (t[29] = y),
      (t[30] = b),
      (t[31] = C),
      (t[32] = E))
    : (E = t[32]);
  let D;
  t[33] === l
    ? (D = t[34])
    : ((D = l.formatMessage({
        id: `codex.writingBlock.format.openLink`,
        defaultMessage: `Open link`,
        description: `Accessible name for the floating writing-block toolbar button that safely opens the hyperlink at the current text cursor in Codex Apps.`,
      })),
      (t[33] = l),
      (t[34] = D));
  let O;
  t[35] === a.href
    ? (O = t[36])
    : ((O = (e) => {
        Ie({ event: e, href: a.href, initiator: `open_in_browser_bridge` });
      }),
      (t[35] = a.href),
      (t[36] = O));
  let k, j;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Z.jsx)(n, {})),
      (j = (0, Z.jsx)(w, {
        id: `codex.writingBlock.format.openLinkLabel`,
        defaultMessage: `Open`,
        description: `Label for the floating writing-block toolbar button that opens the selected link URL`,
      })),
      (t[37] = k),
      (t[38] = j))
    : ((k = t[37]), (j = t[38]));
  let M;
  t[39] !== O || t[40] !== D
    ? ((M = (0, Z.jsxs)(S, {
        color: `ghostActive`,
        size: `toolbar`,
        "aria-label": D,
        onClick: O,
        children: [k, j],
      })),
      (t[39] = O),
      (t[40] = D),
      (t[41] = M))
    : (M = t[41]);
  let N;
  return (
    t[42] !== M || t[43] !== v || t[44] !== E
      ? ((N = (0, Z.jsxs)(Z.Fragment, { children: [v, E, M] })),
        (t[42] = M),
        (t[43] = v),
        (t[44] = E),
        (t[45] = N))
      : (N = t[45]),
    N
  );
}
function Ut(e) {
  return e.type.name === `link` && e.attrs.isAutolink === !0;
}
var Wt, Gt, Z;
function Kt() {
  return (Kt = e(() => {
    ((Wt = q()),
      Ee(),
      (Gt = W()),
      D(),
      k(),
      Ae(),
      F(),
      be(),
      R(),
      Te(),
      (Z = se()));
  }))();
}
function qt(e) {
  let t = (0, Xt.c)(89),
    {
      editable: n,
      editorView: r,
      isEditSelectionLoading: i,
      isOpenLinkModifierPressed: a,
      onAskForChanges: o,
      onCancelEditSelection: s,
      onEditSelection: c,
      onEditSelectionOpenChange: u,
      proseMirrorStore: d,
      trailingActions: f,
    } = e,
    p = n === void 0 || n,
    m = i !== void 0 && i,
    g = a !== void 0 && a,
    _ = ee(),
    v = ge(),
    [y, x] = (0, Q.useState)(`actions`),
    [T, E] = (0, Q.useState)(``),
    [D, O] = (0, Q.useState)(null),
    [k, A] = (0, Q.useState)(!0),
    j;
  t[0] !== r.isDestroyed || t[1] !== r.state
    ? ((j = () => (r.isDestroyed ? null : r.state.selection)),
      (t[0] = r.isDestroyed),
      (t[1] = r.state),
      (t[2] = j))
    : (j = t[2]);
  let M = j,
    P = (0, Q.useSyncExternalStore)(d.subscribe, M, M),
    F;
  t[3] === P ? (F = t[4]) : ((F = ze(P)), (t[3] = P), (t[4] = F));
  let I = F,
    L = D?.from ?? I?.from ?? P?.from,
    R = D?.to ?? I?.to ?? P?.to,
    z;
  t[5] !== r.state || t[6] !== P
    ? ((z =
        P instanceof b &&
        P.node.type.name === `writing_block_image` &&
        Rt.get(r.state) != null),
      (t[5] = r.state),
      (t[6] = P),
      (t[7] = z))
    : (z = t[7]);
  let B = k && !z && !r.isDestroyed && L != null && R != null && L !== R,
    V;
  t[8] !== r || t[9] !== L || t[10] !== R
    ? ((V = {
        contextElement: r.dom,
        getBoundingClientRect() {
          if (L != null && R != null && !r.isDestroyed)
            try {
              let e = r.coordsAtPos(L),
                t = r.coordsAtPos(R),
                n = Math.min(e.left, t.left),
                i = Math.max(e.right, t.right),
                a = Math.min(e.top, t.top),
                o = Math.max(e.bottom, t.bottom);
              return DOMRect.fromRect({
                height: o - a,
                width: i - n,
                x: n,
                y: a,
              });
            } catch {}
          return r.dom.getBoundingClientRect();
        },
      }),
      (t[8] = r),
      (t[9] = L),
      (t[10] = R),
      (t[11] = V))
    : (V = t[11]);
  let H = V,
    U;
  t[12] === H
    ? (U = t[13])
    : ((U = { reference: H }), (t[12] = H), (t[13] = U));
  let W;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = [
        Ce(8),
        ue({ padding: 8 }),
        re({ padding: 8 }),
        Se({
          padding: 8,
          apply(e) {
            let { availableWidth: t, elements: n } = e;
            n.floating.style.maxWidth = `${t}px`;
          },
        }),
      ]),
      (t[14] = W))
    : (W = t[14]);
  let ae;
  t[15] !== B || t[16] !== U
    ? ((ae = {
        elements: U,
        middleware: W,
        open: B,
        placement: `top`,
        whileElementsMounted: l,
      }),
      (t[15] = B),
      (t[16] = U),
      (t[17] = ae))
    : (ae = t[17]);
  let { floatingStyles: oe, refs: se } = te(ae),
    { floating: ce, setFloating: le } = se,
    fe;
  t[18] !== r || t[19] !== y || t[20] !== u
    ? ((fe = (e) => {
        let t = e === void 0 || e;
        (y === `edit` && u?.(!1),
          O(null),
          E(``),
          x(`actions`),
          t && !r.isDestroyed && r.focus());
      }),
      (t[18] = r),
      (t[19] = y),
      (t[20] = u),
      (t[21] = fe))
    : (fe = t[21]);
  let G = fe,
    he;
  t[22] !== G || t[23] !== y || t[24] !== s
    ? ((he = (e) => {
        (y === `edit` && s?.(), G(e));
      }),
      (t[22] = G),
      (t[23] = y),
      (t[24] = s),
      (t[25] = he))
    : (he = t[25]);
  let K = he,
    _e;
  t[26] !== K || t[27] !== r.dom || t[28] !== ce
    ? ((_e = (e) => {
        (e instanceof Node &&
          (r.dom.contains(e) ||
            ce.current?.contains(e) ||
            (e instanceof Element && e.closest(`[role="menu"]`) != null))) ||
          (K(!1), A(!1));
      }),
      (t[26] = K),
      (t[27] = r.dom),
      (t[28] = ce),
      (t[29] = _e))
    : (_e = t[29]);
  let ve = _e,
    q;
  t[30] === ve
    ? (q = t[31])
    : ((q = (e) => {
        ve(e.relatedTarget);
      }),
      (t[30] = ve),
      (t[31] = q));
  let ye = (0, Q.useEffectEvent)(q),
    be;
  t[32] !== K || t[33] !== ce || t[34] !== y
    ? ((be = (e) => {
        y === `actions` ||
          !(e.target instanceof Node) ||
          ce.current?.contains(e.target) ||
          (e.target instanceof Element &&
            e.target.closest(`[role="menu"]`) != null) ||
          K(!1);
      }),
      (t[32] = K),
      (t[33] = ce),
      (t[34] = y),
      (t[35] = be))
    : (be = t[35]);
  let xe = (0, Q.useEffectEvent)(be),
    we;
  t[36] !== r.dom || t[37] !== ye || t[38] !== xe
    ? ((we = () => {
        let e = (e) => {
            ye(e);
          },
          t = (e) => {
            xe(e);
          },
          n = () => A(!0),
          i = r.dom.ownerDocument;
        return (
          r.dom.addEventListener(`focusout`, e),
          r.dom.addEventListener(`focusin`, n),
          i.addEventListener(`pointerdown`, t),
          () => {
            (r.dom.removeEventListener(`focusout`, e),
              r.dom.removeEventListener(`focusin`, n),
              i.removeEventListener(`pointerdown`, t));
          }
        );
      }),
      (t[36] = r.dom),
      (t[37] = ye),
      (t[38] = xe),
      (t[39] = we))
    : (we = t[39]);
  let Te;
  if (
    (t[40] === r ? (Te = t[41]) : ((Te = [r]), (t[40] = r), (t[41] = Te)),
    (0, Q.useEffect)(we, Te),
    !B || L == null || R == null || (y === `actions` && I != null && g))
  )
    return null;
  let Ee;
  t[42] !== I?.href || t[43] !== L || t[44] !== u || t[45] !== R
    ? ((Ee = (e) => {
        (O({ from: L, to: R }),
          E(e === `link` ? (I?.href ?? ``) : ``),
          x(e),
          e === `edit` && u?.(!0));
      }),
      (t[42] = I?.href),
      (t[43] = L),
      (t[44] = u),
      (t[45] = R),
      (t[46] = Ee))
    : (Ee = t[46]);
  let De = Ee,
    J = y === `link`,
    Oe;
  if (J) {
    let e;
    (t[47] === _
      ? (e = t[48])
      : ((e = _.formatMessage({
          id: `codex.writingBlock.format.saveLink`,
          defaultMessage: `Save link`,
          description: `Accessible name for the button that adds a hyperlink to selected text in a Codex Apps writing block.`,
        })),
        (t[47] = _),
        (t[48] = e)),
      (Oe = e));
  } else if (m) {
    let e;
    (t[49] === _
      ? (e = t[50])
      : ((e = _.formatMessage({
          id: `codex.writingBlock.format.cancelEdit`,
          defaultMessage: `Cancel`,
          description: `Accessible name for the stop button in the selected-text AI edit composer of a Codex Apps writing block. It cancels the pending request and leaves the instruction available to retry.`,
        })),
        (t[49] = _),
        (t[50] = e)),
      (Oe = e));
  } else {
    let e;
    (t[51] === _
      ? (e = t[52])
      : ((e = _.formatMessage({
          id: `codex.writingBlock.format.submitEdit`,
          defaultMessage: `Submit edit instruction`,
          description: `Accessible name for the button that submits an AI edit instruction for selected text in a Codex Apps writing block.`,
        })),
        (t[51] = _),
        (t[52] = e)),
      (Oe = e));
  }
  let Y;
  t[53] === ve
    ? (Y = t[54])
    : ((Y = (e) => ve(e.relatedTarget)), (t[53] = ve), (t[54] = Y));
  let Ae = v === 1 ? void 0 : v,
    je;
  t[55] === Ae
    ? (je = t[56])
    : ((je = { zoom: Ae }), (t[55] = Ae), (t[56] = je));
  let Me;
  t[57] !== I ||
  t[58] !== G ||
  t[59] !== K ||
  t[60] !== p ||
  t[61] !== r ||
  t[62] !== L ||
  t[63] !== _ ||
  t[64] !== m ||
  t[65] !== J ||
  t[66] !== y ||
  t[67] !== o ||
  t[68] !== s ||
  t[69] !== c ||
  t[70] !== u ||
  t[71] !== De ||
  t[72] !== P?.ranges ||
  t[73] !== Oe ||
  t[74] !== R ||
  t[75] !== f ||
  t[76] !== T
    ? ((Me =
        y === `actions` || !p
          ? (0, $.jsxs)(ke, {
              variant: p ? `formatting` : `segmented`,
              children: [
                !p && f,
                p &&
                  I != null &&
                  (0, $.jsx)(Ht, {
                    editorView: r,
                    link: I,
                    onEdit: () => De(`link`),
                  }),
                p &&
                  I == null &&
                  (0, $.jsxs)($.Fragment, {
                    children: [
                      o != null &&
                        (0, $.jsx)(S, {
                          color: `ghostActive`,
                          size: `formatToolbar`,
                          onClick: () => {
                            (r.dispatch(
                              r.state.tr.setSelection(
                                h.create(r.state.doc, L, R),
                              ),
                            ),
                              o(r));
                          },
                          children: (0, $.jsx)(w, {
                            id: `codex.writingBlock.format.askForChanges`,
                            defaultMessage: `Ask for changes`,
                            description: `Button in the floating writing-block toolbar that quotes the selected draft text in the chat composer so the user can request a revision.`,
                          }),
                        }),
                      o == null &&
                        c != null &&
                        (0, $.jsx)(S, {
                          color: `ghostActive`,
                          size: `formatToolbar`,
                          onClick: () => De(`edit`),
                          children: (0, $.jsx)(w, {
                            id: `codex.writingBlock.format.askForSelectionEdit`,
                            defaultMessage: `Ask for changes`,
                            description: `Button in the floating Codex Apps writing-block toolbar that opens an AI edit composer for the currently selected text.`,
                          }),
                        }),
                      (o != null || c != null) &&
                        (0, $.jsx)(`div`, {
                          "aria-hidden": !0,
                          className: `mx-1 h-3 w-px shrink-0 bg-border`,
                        }),
                      (0, $.jsx)(Ve, {
                        actions: [`link`, `bold`, `italic`],
                        editorView: r,
                        labels: {
                          bold: _.formatMessage({
                            id: `codex.writingBlock.format.bold`,
                            defaultMessage: `Bold`,
                            description: `Accessible name for the floating writing-block toolbar button that toggles bold formatting on selected text in Codex Apps.`,
                          }),
                          code: _.formatMessage({
                            id: `codex.writingBlock.format.code`,
                            defaultMessage: `Code`,
                            description: `Accessible name for the floating writing-block toolbar button that toggles inline code formatting on selected text in Codex Apps.`,
                          }),
                          italic: _.formatMessage({
                            id: `codex.writingBlock.format.italic`,
                            defaultMessage: `Italic`,
                            description: `Accessible name for the floating writing-block toolbar button that toggles italic formatting on selected text in Codex Apps.`,
                          }),
                          link: _.formatMessage({
                            id: `codex.writingBlock.format.link`,
                            defaultMessage: `Link`,
                            description: `Accessible name for the floating writing-block toolbar button that adds or removes a hyperlink on selected text in Codex Apps.`,
                          }),
                        },
                        onEditLink: () => De(`link`),
                        ranges: P?.ranges,
                        renderAction: Yt,
                        trailingActions: (0, $.jsxs)($.Fragment, {
                          children: [
                            (0, $.jsx)(Be, {
                              editorView: r,
                              labels: {
                                checklist: _.formatMessage({
                                  id: `codex.writingBlock.format.textStyle.checklist`,
                                  defaultMessage: `Checklist`,
                                  description: `Writing-block formatting-menu option in Codex Apps that converts the selected text into an unchecked checklist.`,
                                }),
                                heading1: _.formatMessage({
                                  id: `codex.writingBlock.format.textStyle.heading1`,
                                  defaultMessage: `Heading 1`,
                                  description: `Writing-block formatting-menu option in Codex Apps that converts the selected text into a level-one heading.`,
                                }),
                                heading2: _.formatMessage({
                                  id: `codex.writingBlock.format.textStyle.heading2`,
                                  defaultMessage: `Heading 2`,
                                  description: `Writing-block formatting-menu option in Codex Apps that converts the selected text into a level-two heading.`,
                                }),
                                heading3: _.formatMessage({
                                  id: `codex.writingBlock.format.textStyle.heading3`,
                                  defaultMessage: `Heading 3`,
                                  description: `Writing-block formatting-menu option in Codex Apps that converts the selected text into a level-three heading.`,
                                }),
                                orderedList: _.formatMessage({
                                  id: `codex.writingBlock.format.textStyle.numberedList`,
                                  defaultMessage: `Numbered list`,
                                  description: `Writing-block formatting-menu option in Codex Apps that converts the selected text into a numbered list.`,
                                }),
                                paragraph: _.formatMessage({
                                  id: `codex.writingBlock.format.textStyle.text`,
                                  defaultMessage: `Text`,
                                  description: `Writing-block formatting-menu option in Codex Apps that converts the selected text into an ordinary paragraph.`,
                                }),
                                unorderedList: _.formatMessage({
                                  id: `codex.writingBlock.format.textStyle.bulletedList`,
                                  defaultMessage: `Bulleted list`,
                                  description: `Writing-block formatting-menu option in Codex Apps that converts the selected text into a bulleted list.`,
                                }),
                              },
                              renderMenu: (e) => {
                                let { activeStyle: t, options: n } = e;
                                return (0, $.jsx)(me, {
                                  align: `start`,
                                  contentWidth: `menuBounded`,
                                  onOpenChange: (e) => {
                                    O(e ? { from: L, to: R } : null);
                                  },
                                  triggerButton: (0, $.jsxs)(S, {
                                    "aria-label": _.formatMessage({
                                      id: `codex.writingBlock.format.textStyles`,
                                      defaultMessage: `Text styles`,
                                      description: `Accessible name for the floating writing-block formatting menu in Codex Apps that offers paragraph, heading, list, and checklist styles.`,
                                    }),
                                    color: `ghostActive`,
                                    size: `formatToolbar`,
                                    onMouseDown: Jt,
                                    children: [
                                      n.find((e) => e.style === t)?.label,
                                      (0, $.jsx)(pe, {}),
                                    ],
                                  }),
                                  children: n.map((e) => {
                                    let {
                                      isActive: t,
                                      label: n,
                                      onSelect: i,
                                      style: a,
                                    } = e;
                                    return (0, $.jsx)(
                                      ie.Item,
                                      {
                                        "aria-checked": t,
                                        rightIconAsset: t ? C : void 0,
                                        role: `menuitemradio`,
                                        onSelect: () => {
                                          (r.dispatch(
                                            r.state.tr.setSelection(
                                              h.create(r.state.doc, L, R),
                                            ),
                                          ),
                                            i());
                                        },
                                        children: n,
                                      },
                                      a,
                                    );
                                  }),
                                });
                              },
                            }),
                            f,
                          ],
                        }),
                      }),
                    ],
                  }),
              ],
            })
          : (0, $.jsxs)(`form`, {
              "aria-busy": !J && m,
              className: `pointer-events-auto flex w-96 max-w-full items-center gap-1.5 rounded-full border border-default bg-surface p-1 ps-3.5 font-sans shadow-lg`,
              onKeyDown: (e) => {
                (e.stopPropagation(),
                  e.key === `Escape` &&
                    !e.nativeEvent.isComposing &&
                    (e.preventDefault(), K(!0)));
              },
              onSubmit: (e) => {
                e.preventDefault();
                let t = T.trim();
                if (!t || (!J && m)) return;
                if (!J) {
                  (u?.(!0),
                    c?.(t, { from: L, to: R }).then((e) => {
                      e && !r.isDestroyed && G();
                    }));
                  return;
                }
                let n = N(t),
                  i = r.state.schema.marks.link;
                n != null &&
                  i != null &&
                  (r.dispatch(
                    r.state.tr
                      .setSelection(h.create(r.state.doc, L, R))
                      .removeMark(L, R, i)
                      .addMark(L, R, i.create({ href: n })),
                  ),
                  G());
              },
              children: [
                (0, $.jsx)(`input`, {
                  "aria-label": J
                    ? _.formatMessage({
                        id: `codex.writingBlock.format.linkInput`,
                        defaultMessage: `Link URL`,
                        description: `Accessible name for the URL input shown when adding a hyperlink to selected text in a Codex Apps writing block.`,
                      })
                    : _.formatMessage({
                        id: `codex.writingBlock.format.editInput`,
                        defaultMessage: `Edit instruction`,
                        description: `Accessible name for the AI edit instruction input shown when editing selected text in a Codex Apps writing block.`,
                      }),
                  autoComplete: `off`,
                  autoFocus: !0,
                  className: `min-w-0 flex-1 bg-transparent text-sm text-default outline-none placeholder:text-codex-description`,
                  name: J ? `writing-block-link` : `writing-block-edit`,
                  placeholder: J
                    ? _.formatMessage({
                        id: `codex.writingBlock.format.linkPlaceholder`,
                        defaultMessage: `Paste a link…`,
                        description: `Placeholder in the URL input shown when adding a hyperlink to selected text in a Codex Apps writing block.`,
                      })
                    : _.formatMessage({
                        id: `codex.writingBlock.format.editPlaceholder`,
                        defaultMessage: `Describe the edit…`,
                        description: `Placeholder in the AI edit instruction input shown when editing selected text in a Codex Apps writing block.`,
                      }),
                  required: !0,
                  readOnly: !J && m,
                  value: T,
                  onChange: (e) => E(e.target.value),
                }),
                (0, $.jsx)(S, {
                  "aria-label": Oe,
                  color: `primary`,
                  disabled: !m && T.trim().length === 0,
                  onClick:
                    !J && m
                      ? (e) => {
                          (e.preventDefault(), s?.());
                        }
                      : void 0,
                  size: `composerSm`,
                  type: !J && m ? `button` : `submit`,
                  uniform: !0,
                  children: !J && m ? (0, $.jsx)(de, {}) : (0, $.jsx)(ne, {}),
                }),
              ],
            })),
      (t[57] = I),
      (t[58] = G),
      (t[59] = K),
      (t[60] = p),
      (t[61] = r),
      (t[62] = L),
      (t[63] = _),
      (t[64] = m),
      (t[65] = J),
      (t[66] = y),
      (t[67] = o),
      (t[68] = s),
      (t[69] = c),
      (t[70] = u),
      (t[71] = De),
      (t[72] = P?.ranges),
      (t[73] = Oe),
      (t[74] = R),
      (t[75] = f),
      (t[76] = T),
      (t[77] = Me))
    : (Me = t[77]);
  let Ne;
  t[78] !== je || t[79] !== Me
    ? ((Ne = (0, $.jsx)(`div`, { style: je, children: Me })),
      (t[78] = je),
      (t[79] = Me),
      (t[80] = Ne))
    : (Ne = t[80]);
  let Pe;
  t[81] !== oe || t[82] !== le || t[83] !== Y || t[84] !== Ne
    ? ((Pe = (0, $.jsx)(`div`, {
        ref: le,
        className: `z-50`,
        style: oe,
        onBlur: Y,
        children: Ne,
      })),
      (t[81] = oe),
      (t[82] = le),
      (t[83] = Y),
      (t[84] = Ne),
      (t[85] = Pe))
    : (Pe = t[85]);
  let Fe;
  return (
    t[86] !== r.dom.ownerDocument.body || t[87] !== Pe
      ? ((Fe = (0, Zt.createPortal)(Pe, r.dom.ownerDocument.body)),
        (t[86] = r.dom.ownerDocument.body),
        (t[87] = Pe),
        (t[88] = Fe))
      : (Fe = t[88]),
    Fe
  );
}
function Jt(e) {
  return e.preventDefault();
}
function Yt(e) {
  let { action: t, isActive: n, label: r, onClick: i } = e;
  return (0, $.jsxs)(S, {
    "aria-label": r,
    "aria-pressed": n,
    color: n ? `accentSubtle` : `ghostActive`,
    size: `formatToolbarIcon`,
    onClick: i,
    children: [
      t === `link` && (0, $.jsx)(c, {}),
      t === `bold` && (0, $.jsx)(x, { asset: _ }),
      t === `italic` && (0, $.jsx)(a, {}),
    ],
  });
}
var Xt, Q, Zt, $;
function Qt() {
  return (Qt = e(() => {
    ((Xt = q()),
      m(),
      ye(),
      T(),
      z(),
      Vt(),
      He(),
      B(),
      (Q = W()),
      (Zt = M()),
      D(),
      ae(),
      k(),
      he(),
      Oe(),
      F(),
      be(),
      Kt(),
      ($ = se()));
  }))();
}
function $t(e) {
  let t = (0, tn.c)(74),
    { editorView: n, state: r, onExecute: i } = e,
    a = ee(),
    o = ge(),
    s = r?.anchorPos,
    c = !n.isDestroyed && r?.anchorPos != null && r.triggerPos != null,
    u = n.dom.ownerDocument,
    f;
  t[0] !== s || t[1] !== n
    ? ((f = {
        contextElement: n.dom,
        getBoundingClientRect() {
          if (s != null && !n.isDestroyed)
            try {
              let { bottom: e, left: t } = n.coordsAtPos(s);
              return en(t, e);
            } catch {}
          let e = n.dom.getBoundingClientRect();
          return en(e.left, e.bottom);
        },
      }),
      (t[0] = s),
      (t[1] = n),
      (t[2] = f))
    : (f = t[2]);
  let p = f,
    m;
  t[3] === p ? (m = t[4]) : ((m = { reference: p }), (t[3] = p), (t[4] = m));
  let h;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = [Ce(8), ue({ padding: 8 }), re({ padding: 8 })]), (t[5] = h))
    : (h = t[5]);
  let g;
  t[6] !== c || t[7] !== m
    ? ((g = {
        elements: m,
        middleware: h,
        open: c,
        placement: `bottom-start`,
        whileElementsMounted: l,
      }),
      (t[6] = c),
      (t[7] = m),
      (t[8] = g))
    : (g = t[8]);
  let { floatingStyles: _, refs: v } = te(g),
    { setFloating: y } = v;
  if (!c) return null;
  let b;
  t[9] === a
    ? (b = t[10])
    : ((b = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.checklist.label`,
        defaultMessage: `Checklist`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it creates a checkbox task-list item; sibling options create text, headings, and ordinary lists.`,
      })),
      (t[9] = a),
      (t[10] = b));
  let x;
  t[11] === a
    ? (x = t[12])
    : ((x = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.columnDelete.label`,
        defaultMessage: `Delete column`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it deletes the current table column; sibling options add a column to the left or right when table commands are available.`,
      })),
      (t[11] = a),
      (t[12] = x));
  let S;
  t[13] === a
    ? (S = t[14])
    : ((S = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.columnLeft.label`,
        defaultMessage: `Add column left`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it inserts a table column to the left of the current column when table commands are available.`,
      })),
      (t[13] = a),
      (t[14] = S));
  let C;
  t[15] === a
    ? (C = t[16])
    : ((C = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.columnRight.label`,
        defaultMessage: `Add column right`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it inserts a table column to the right of the current column when table commands are available.`,
      })),
      (t[15] = a),
      (t[16] = C));
  let w;
  t[17] === a
    ? (w = t[18])
    : ((w = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.divider.label`,
        defaultMessage: `Divider`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it inserts a horizontal divider; sibling options insert text blocks, lists, or tables.`,
      })),
      (t[17] = a),
      (t[18] = w));
  let T;
  t[19] === a
    ? (T = t[20])
    : ((T = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.emoji.label`,
        defaultMessage: `Emoji`,
        description: `Short option label in the Codex Apps writing block slash menu. Selecting it opens a searchable emoji picker and inserts the chosen emoji at the text cursor. Sibling options insert text blocks, lists, and tables.`,
      })),
      (t[19] = a),
      (t[20] = T));
  let E;
  t[21] === a
    ? (E = t[22])
    : ((E = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.generate.label`,
        defaultMessage: `Generate text`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it starts AI text generation for the current writing block when that action is available.`,
      })),
      (t[21] = a),
      (t[22] = E));
  let D;
  t[23] === a
    ? (D = t[24])
    : ((D = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.heading1.label`,
        defaultMessage: `Heading 1`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it converts the active text block to a level-one heading; Heading 2 and Heading 3 are sibling options.`,
      })),
      (t[23] = a),
      (t[24] = D));
  let O;
  t[25] === a
    ? (O = t[26])
    : ((O = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.heading2.label`,
        defaultMessage: `Heading 2`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it converts the active text block to a level-two heading; Heading 1 and Heading 3 are sibling options.`,
      })),
      (t[25] = a),
      (t[26] = O));
  let k;
  t[27] === a
    ? (k = t[28])
    : ((k = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.heading3.label`,
        defaultMessage: `Heading 3`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it converts the active text block to a level-three heading; Heading 1 and Heading 2 are sibling options.`,
      })),
      (t[27] = a),
      (t[28] = k));
  let A;
  t[29] === a
    ? (A = t[30])
    : ((A = a.formatMessage({
        id: `codex.writingBlock.slashMenu.menu.ariaLabel`,
        defaultMessage: `Insert options`,
        description: `Accessible label for the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. After the user types a slash, the menu offers commands that change the current block type or insert document elements.`,
      })),
      (t[29] = a),
      (t[30] = A));
  let j;
  t[31] === a
    ? (j = t[32])
    : ((j = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.orderedList.label`,
        defaultMessage: `Numbered list`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it converts the active text block to a numbered list; Bulleted list and Checklist are sibling options.`,
      })),
      (t[31] = a),
      (t[32] = j));
  let M;
  t[33] === a
    ? (M = t[34])
    : ((M = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.paragraph.label`,
        defaultMessage: `Text`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it converts the active block to normal paragraph text; heading and list formats are sibling options.`,
      })),
      (t[33] = a),
      (t[34] = M));
  let N;
  t[35] === a
    ? (N = t[36])
    : ((N = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.table.label`,
        defaultMessage: `Table`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it inserts a table when table commands are available; sibling options insert text blocks, lists, or a divider.`,
      })),
      (t[35] = a),
      (t[36] = N));
  let P;
  t[37] === a
    ? (P = t[38])
    : ((P = a.formatMessage({
        id: `codex.writingBlock.slashMenu.option.unorderedList.label`,
        defaultMessage: `Bulleted list`,
        description: `Short option label in the shared Codex Apps writing block slash menu used by local Codex threads and Quick Chat. Selecting it converts the active text block to a bulleted list; Numbered list and Checklist are sibling options.`,
      })),
      (t[37] = a),
      (t[38] = P));
  let F;
  t[39] !== w ||
  t[40] !== T ||
  t[41] !== E ||
  t[42] !== D ||
  t[43] !== O ||
  t[44] !== k ||
  t[45] !== A ||
  t[46] !== j ||
  t[47] !== M ||
  t[48] !== N ||
  t[49] !== P ||
  t[50] !== b ||
  t[51] !== x ||
  t[52] !== S ||
  t[53] !== C
    ? ((F = {
        checklist: b,
        columnDelete: x,
        columnLeft: S,
        columnRight: C,
        divider: w,
        emoji: T,
        generate: E,
        heading1: D,
        heading2: O,
        heading3: k,
        menu: A,
        orderedList: j,
        paragraph: M,
        table: N,
        unorderedList: P,
      }),
      (t[39] = w),
      (t[40] = T),
      (t[41] = E),
      (t[42] = D),
      (t[43] = O),
      (t[44] = k),
      (t[45] = A),
      (t[46] = j),
      (t[47] = M),
      (t[48] = N),
      (t[49] = P),
      (t[50] = b),
      (t[51] = x),
      (t[52] = S),
      (t[53] = C),
      (t[54] = F))
    : (F = t[54]);
  let I = F,
    L;
  t[55] !== n || t[56] !== i || t[57] !== r
    ? ((L = (e) => {
        if (e.type === `execute`) {
          i(e.commandId, r.query);
          return;
        }
        n.dispatch(n.state.tr.setMeta(Me, e));
      }),
      (t[55] = n),
      (t[56] = i),
      (t[57] = r),
      (t[58] = L))
    : (L = t[58]);
  let R = L,
    z;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = {
        disabledItem: `cursor-default opacity-50`,
        item: `no-drag cursor-interaction rounded-lg border-0 bg-transparent px-[var(--padding-row-x)] py-[var(--padding-row-y)] text-start text-sm text-default outline-hidden data-[highlighted]:bg-primary-ghost-hover`,
        menu: `z-50 m-px flex w-fit min-w-40 flex-col overflow-y-auto px-1 py-1 select-none ${d(`menu`)}`,
        separator: `mx-[var(--padding-row-x)] my-1 h-px bg-border`,
      }),
      (t[59] = z))
    : (z = t[59]);
  let ne = o === 1 ? void 0 : o,
    B;
  t[60] === ne
    ? (B = t[61])
    : ((B = { position: `static`, zoom: ne }), (t[60] = ne), (t[61] = B));
  let V;
  t[62] !== R || t[63] !== I || t[64] !== r || t[65] !== B
    ? ((V = (0, rn.jsx)(nt, {
        classNames: z,
        dispatch: R,
        labels: I,
        state: r,
        style: B,
        unstyled: !0,
      })),
      (t[62] = R),
      (t[63] = I),
      (t[64] = r),
      (t[65] = B),
      (t[66] = V))
    : (V = t[66]);
  let H;
  t[67] !== _ || t[68] !== y || t[69] !== V
    ? ((H = (0, rn.jsx)(`div`, {
        ref: y,
        className: `z-50`,
        style: _,
        children: V,
      })),
      (t[67] = _),
      (t[68] = y),
      (t[69] = V),
      (t[70] = H))
    : (H = t[70]);
  let U;
  return (
    t[71] !== u.body || t[72] !== H
      ? ((U = (0, nn.createPortal)(H, u.body)),
        (t[71] = u.body),
        (t[72] = H),
        (t[73] = U))
      : (U = t[73]),
    U
  );
}
function en(e, t) {
  return {
    bottom: t,
    height: 0,
    left: e,
    right: e,
    top: t,
    width: 0,
    x: e,
    y: t,
    toJSON() {
      return {};
    },
  };
}
var tn, nn, rn;
function an() {
  return (an = e(() => {
    ((tn = q()), ye(), Y(), lt(), (nn = M()), D(), ae(), E(), (rn = se()));
  }))();
}
export {
  et as C,
  Qe as S,
  ht as _,
  Ft as a,
  tt as b,
  It as c,
  Rt as d,
  kt as f,
  mt as g,
  vt as h,
  Qt as i,
  Lt as l,
  ft as m,
  an as n,
  Pt as o,
  St as p,
  qt as r,
  Nt as s,
  $t as t,
  Vt as u,
  yt as v,
  qe as w,
  Ze as x,
  $e as y,
};
//# sourceMappingURL=writing-block-floating-slash-menu-62d5191c628f.js.map
