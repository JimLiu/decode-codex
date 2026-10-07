import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  B9t as n,
  Bvt as r,
  CT as i,
  Con as a,
  FE as o,
  GJt as s,
  Gvt as c,
  H9t as l,
  Hcn as u,
  IE as d,
  KJt as f,
  M9t as p,
  ME as m,
  OX as h,
  Oin as g,
  P9t as _,
  PE as v,
  R9t as y,
  Rin as b,
  TX as x,
  UPt as S,
  Ucn as C,
  W9t as w,
  YPt as T,
  ZRt as E,
  _en as D,
  cE as O,
  cfn as k,
  den as A,
  eln as j,
  f7t as M,
  g7 as N,
  gen as P,
  j9t as F,
  lE as I,
  m7t as L,
  sfn as R,
  vtt as ee,
  wT as te,
  z9t as ne,
} from "./app-shared-122c56612a72.js";
import {
  A0 as z,
  C1 as B,
  D0 as V,
  D1 as H,
  E0 as U,
  M0 as W,
  N0 as G,
  O0 as K,
  O1 as q,
  P0 as re,
  S1 as J,
  T0 as ie,
  _0 as ae,
  a8t as oe,
  b1 as se,
  d0 as ce,
  eIn as le,
  f0 as Y,
  g0 as ue,
  h0 as de,
  i8t as fe,
  j0 as pe,
  k0 as X,
  m0 as me,
  n8t as he,
  o8t as ge,
  p0 as _e,
  p8t as ve,
  s8t as ye,
  tIn as be,
  v0 as xe,
  w0 as Se,
  x1 as Ce,
} from "./app-initial-69cd8dbddec5.js";
import { n as we, t as Te } from "./writing-block-theme-61c0ed2a12ed.js";
import {
  S as Ee,
  b as De,
  f as Oe,
  m as ke,
  p as Ae,
  v as je,
  w as Me,
  x as Ne,
  y as Pe,
} from "./writing-block-floating-slash-menu-62d5191c628f.js";
import { i as Fe, n as Ie } from "./writing-block-editor-a08cac3aae02.js";
function Le() {
  return new DOMException(`Request canceled`, `AbortError`);
}
function Re(e) {
  let t = null;
  return {
    cancel() {
      (t?.abort(Le()), (t = null));
    },
    async execute(n) {
      t?.abort(Le());
      let r = new AbortController();
      t = r;
      try {
        let t = await e(n, { signal: r.signal });
        return (r.signal.throwIfAborted(), t);
      } finally {
        t === r && (t = null);
      }
    },
  };
}
function ze(e, t) {
  return e.state.doc.textBetween(
    t.from,
    t.to,
    `
`,
    `
`,
  ).endsWith(`
`) && t.to > t.from
    ? { ...t, to: t.to - 1 }
    : t;
}
async function Be({
  view: e,
  pmu: t,
  range: n,
  instruction: r,
  numVariations: i,
  conversationId: a,
  messageId: o,
  mode: s,
  personalizationEnabled: c,
}) {
  let l;
  try {
    l = se({ view: e, pmu: t, range: n });
  } catch {
    throw Error(`Unable to serialize the current selection for magic edit.`);
  }
  let u = Ce(e, n),
    d = Ue(e.dom, u),
    f = We(l.fullMarkdown, l.startIndex, l.endIndex),
    p = q(l.fullMarkdown, l.startIndex, l.endIndex),
    m = t.serialize(e.state.doc),
    h = await Ge(l.fullMarkdown);
  return {
    payload: {
      conversation_id: a,
      message_id: o,
      full_block_body_markdown: m,
      start_index: l.startIndex,
      end_index: l.endIndex,
      marked_block_body_markdown: p,
      instruction: r,
      num_variations: i,
      mode: s,
      ...(c === !0 ? { personalization_enabled: !0 } : {}),
    },
    snapshot: { ...l, domAnchor: d, textAnchor: f, baseBlockVersion: h },
  };
}
function Ve({ view: e, pmu: t, prompt: n, input: r, conversationId: i }) {
  let { anchorPos: a, caretPos: o, triggerPos: s } = r,
    c = { from: Math.min(s, a, o), to: Math.max(a, o) },
    l = t.serialize(e.state.doc),
    u = J(e.state.doc, t, qe, c.from, 1),
    d = J(e.state.doc, t, Je, c.to, -1);
  return {
    conversation_id: i,
    full_block_body_markdown: l,
    start_index: u,
    end_index: d,
    marked_block_body_markdown: q(l, u, d),
    instruction: n,
    num_variations: 1,
    mode: `generate`,
  };
}
function He(e, t) {
  let n = [],
    r = t;
  for (; r && r !== e; ) {
    let e = r.parentNode;
    if (!e) throw Error(`Unable to resolve selection for magic edit.`);
    let t = Array.prototype.indexOf.call(e.childNodes, r);
    (n.unshift(t), (r = e));
  }
  if (r !== e) throw Error(`Unable to resolve selection for magic edit.`);
  return n;
}
function Ue(e, t) {
  return {
    startPath: He(e, t.startContainer),
    startOffset: t.startOffset,
    endPath: He(e, t.endContainer),
    endOffset: t.endOffset,
  };
}
function We(e, t, n, r = 120) {
  let i = Math.max(0, t - r),
    a = Math.min(e.length, n + r);
  return {
    leading: e.slice(i, t),
    selection: e.slice(t, n),
    trailing: e.slice(n, a),
  };
}
async function Ge(e) {
  let t = new TextEncoder().encode(e),
    n = await crypto.subtle.digest(`SHA-256`, t);
  return Array.from(new Uint8Array(n))
    .map((e) => e.toString(16).padStart(2, `0`))
    .join(``);
}
var Ke, qe, Je;
function Ye() {
  return (Ye = e(() => {
    (B(),
      H(),
      (Ke = (function (e) {
        return (
          (e.TOOLBAR = `toolbar`),
          (e.FULLSCREEN_COMPOSER = `fullscreen-composer`),
          (e.HEADER_COMPOSER = `header-composer`),
          e
        );
      })({})),
      (qe = `⟦MAGICSTART⟧`),
      (Je = `⟦MAGICEND⟧`));
  }))();
}
function Xe(e, t) {
  let n = Math.max(0, Math.min(e.from, t));
  return { from: n, to: Math.max(n, Math.min(e.to, t)) };
}
function Ze(e) {
  return e instanceof DOMException && e.name === `AbortError`;
}
function Qe() {
  return crypto.randomUUID();
}
function $e({
  view: e,
  pmu: t,
  sessionStore: n,
  previewEngine: r,
  executeRequest: i,
  conversationId: a,
  messageId: o,
  mode: s = `edit`,
  optimistic: c = !1,
  onSessionStarted: l,
  onPrepared: u,
  onSubmitted: d,
  onError: f,
  isAbortError: p = Ze,
  createMagicEditId: m = Qe,
}) {
  "use no forget";
  let h = (0, Z.useRef)(null),
    g = (0, Z.useRef)(null),
    _ = (0, Z.useRef)(null),
    v = (0, Z.useRef)(0),
    y = (0, Z.useRef)(i);
  y.current = i;
  let b = (0, Z.useRef)(void 0),
    x = (b.current ??= Re((e, t) => y.current(e, t))),
    [S, C] = (0, Z.useState)(!1),
    [w, T] = (0, Z.useState)(null),
    E = (0, Z.useCallback)(
      (e) => {
        e && n.update(e, { lifecycle: `resolved` });
      },
      [n],
    ),
    D = (0, Z.useCallback)(
      async (t, r, i) => {
        let a = await x.execute(t);
        return i !== v.current ||
          !e ||
          e.isDestroyed ||
          !h.current?.document.eq(e.state.doc)
          ? (E(r), null)
          : a.choices.length === 0
            ? (E(r), f?.({ kind: `invalid-suggestion`, magicEditId: r }), null)
            : (n.update(r, {
                replacements: a.choices,
                modelSlug: a.model_slug,
                status: `ready`,
              }),
              { replacements: a.choices, magicEditId: r });
      },
      [f, x, E, n, e],
    ),
    O = (0, Z.useCallback)(() => {
      (v.current++,
        x.cancel(),
        E(_.current),
        (_.current = null),
        (g.current = null),
        (h.current = null),
        C(!1),
        T(null));
    }, [x, E]);
  (0, Z.useEffect)(() => O, [O, a, o, e]);
  let k = (0, Z.useCallback)(
      async ({
        instruction: r,
        numVariations: i = 1,
        mode: c = s,
        personalizationEnabled: y,
        range: b,
        submissionSource: S,
      }) => {
        if (!e || e.isDestroyed) return null;
        if (!b) return (f?.({ kind: `no-selection` }), null);
        let w = ++v.current;
        (x.cancel(), E(_.current), (h.current = null), (g.current = null));
        let O = e.state.doc,
          k = ze(e, b);
        (C(!0), T(S));
        let A = null;
        try {
          ((A = m()),
            (_.current = A),
            n.update(A, { lifecycle: `request_in_flight`, status: `pending` }),
            l?.(A));
          let s = await Be({
            view: e,
            pmu: t,
            range: k,
            instruction: r,
            numVariations: i,
            conversationId: a,
            messageId: o,
            mode: c,
            personalizationEnabled: y,
          });
          if (w !== v.current || e.isDestroyed || !e.state.doc.eq(O))
            return (E(A), null);
          let { payload: f, snapshot: p } = s;
          return (
            n.update(A, {
              domAnchor: p.domAnchor,
              textAnchor: p.textAnchor,
              baseBlockVersion: p.baseBlockVersion,
              freeformFeedback: r,
              fullBlockBodyMarkdown: p.fullMarkdown,
              startIndex: p.startIndex,
              endIndex: p.endIndex,
              segmentDiffs: [],
              acceptedSegmentIndices: [],
            }),
            (h.current = { magicEditId: A, snapshot: p, document: O }),
            (g.current = f),
            u?.(s),
            w === v.current
              ? (d?.({
                  conversationId: a,
                  magicEditId: A,
                  submissionSource: S,
                }),
                await D(f, A, w))
              : (E(A), null)
          );
        } catch (t) {
          return (
            E(A),
            w === v.current &&
              !e.isDestroyed &&
              !p(t) &&
              f?.({
                kind: `request-failed`,
                error: t,
                magicEditId: A ?? void 0,
              }),
            null
          );
        } finally {
          w === v.current && (C(!1), T(null));
        }
      },
      [a, m, D, p, o, s, f, u, l, d, t, x, E, n, e],
    ),
    A = (0, Z.useCallback)(async () => {
      let t = g.current,
        r = _.current;
      if (
        !t ||
        !r ||
        !e ||
        e.isDestroyed ||
        !h.current?.document.eq(e.state.doc)
      )
        return null;
      let i = ++v.current;
      (C(!0),
        n.update(r, { lifecycle: `request_in_flight`, status: `pending` }),
        l?.(r));
      try {
        return await D(t, r, i);
      } catch (t) {
        return (
          E(r),
          i === v.current &&
            !e.isDestroyed &&
            !p(t) &&
            f?.({ kind: `request-failed`, error: t, magicEditId: r }),
          null
        );
      } finally {
        i === v.current && C(!1);
      }
    }, [D, p, f, l, E, n, e]),
    j = (0, Z.useCallback)(
      ({ magicEditId: n, replacement: r, range: i }) => {
        if (!e || e.isDestroyed) return (E(n), null);
        let a = h.current;
        if (!a || a.magicEditId !== n || !a.document.eq(e.state.doc) || !i)
          return (E(n), null);
        let { snapshot: o } = a,
          s;
        try {
          s = t.parse(r ?? ``);
        } catch (e) {
          return (
            f?.({ kind: `invalid-suggestion`, error: e, magicEditId: n }),
            E(n),
            null
          );
        }
        let c;
        try {
          let t = Xe(o.blockRange, e.state.doc.content.size);
          c = e.state.doc.replace(t.from, t.to, new P(s.content, 0, 0));
        } catch (e) {
          return (
            f?.({ kind: `invalid-suggestion`, error: e, magicEditId: n }),
            E(n),
            null
          );
        }
        return {
          magicEditId: n,
          normalizedRange: ze(e, i),
          suggestionDoc: c,
          view: e,
        };
      },
      [f, t, E, e],
    );
  return {
    isLoading: S,
    submitMagicEdit: k,
    cancelMagicEdit: O,
    validateMagicEditResult: (0, Z.useCallback)((e) => j(e) != null, [j]),
    applyMagicEditResult: (0, Z.useCallback)(
      (e) => {
        let n = j(e);
        if (n == null) return !1;
        let i = r[
          c
            ? `applyOptimisticMagicEditDocumentDiff`
            : `applyMagicEditDocumentDiff`
        ]({
          view: n.view,
          pmu: t,
          selection: n.normalizedRange,
          magicEditId: n.magicEditId,
          replacementDoc: n.suggestionDoc,
        });
        return (i ? (h.current = null) : E(n.magicEditId), i);
      },
      [c, t, j, r, E],
    ),
    isSelectionInsideMagicEdit: (0, Z.useCallback)(
      () => (e && !e.isDestroyed ? r.isSelectionInsideMagicEdit(e) : !1),
      [r, e],
    ),
    retry: A,
    magicEditSubmissionSource: w,
  };
}
var Z;
function et() {
  return (et = e(() => {
    (D(), (Z = k()), Ye());
  }))();
}
function tt(e) {
  return e instanceof DOMException && e.name === `AbortError`;
}
function nt() {
  return crypto.randomUUID();
}
function rt(e) {
  let t = e.choices;
  if (!Array.isArray(t)) return ``;
  let n = t[0];
  return typeof n == `string`
    ? n
    : typeof n == `object` && n && `text` in n && typeof n.text == `string`
      ? n.text
      : ``;
}
function it({
  view: e,
  pmu: t,
  executeRequest: n,
  conversationId: r,
  captureInput: i,
  optimisticPreviewEngine: a,
  onSessionStarted: o,
  onError: s,
  isAbortError: c = tt,
  createSuggestionId: l = nt,
}) {
  "use no forget";
  let u = (0, at.useRef)(0),
    d = (0, at.useRef)(null),
    f = i != null,
    p = (0, at.useRef)(n);
  p.current = n;
  let m = (0, at.useRef)(void 0),
    h = (m.current ??= Re((e, t) => p.current(e, t))),
    [g, _] = (0, at.useState)(!1),
    v = (0, at.useCallback)(() => {
      (u.current++,
        h.cancel(),
        d.current?.dispose(),
        (d.current = null),
        e && !e.isDestroyed && f && ae(e, null),
        _(!1));
    }, [h, f, e]);
  return (
    (0, at.useEffect)(() => v, [v, i, r, e]),
    {
      isLoading: g,
      submitGenerate: (0, at.useCallback)(
        async (n) => {
          if (!e || e.isDestroyed || !e.editable || !t) return !1;
          let p = n.trim();
          if (p === ``) return !1;
          let m = xe.getState(e.state);
          if (!m?.input) return !1;
          let g = ++u.current;
          (h.cancel(), d.current?.dispose(), (d.current = null), _(!1));
          let v = e.state.doc,
            y;
          try {
            y = Ve({
              view: e,
              pmu: t,
              prompt: p,
              input: m.input,
              conversationId: r,
            });
          } catch (e) {
            return (s?.({ kind: `prepare-request`, error: e }), !1);
          }
          let b = null;
          try {
            if (i) {
              if (((b = i(e, m.input)), !b)) return !1;
              d.current = b;
            }
            (f && ae(e, g), _(!0));
            let n = await h.execute(y);
            if (
              g !== u.current ||
              e.isDestroyed ||
              !e.editable ||
              (!b && !e.state.doc.eq(v))
            )
              return !1;
            let r = xe.getState(e.state)?.pendingRequestId;
            if (f && r !== g) return !1;
            let c = b ? b.resolve() : xe.getState(e.state)?.input;
            if (b && !c) return !1;
            let p = l(),
              x = rt(n),
              S = !1;
            if (a && c) {
              let n = Y({ state: e.state, pmu: t, text: x, input: c });
              ((S =
                n != null &&
                a.applyOptimisticMagicEditDocumentDiff({
                  view: e,
                  pmu: t,
                  magicEditId: p,
                  replacementDoc: n.transaction.doc,
                  selection: {
                    from: Math.min(c.triggerPos, c.anchorPos, c.caretPos),
                    to: Math.max(c.anchorPos, c.caretPos),
                  },
                  highlightRanges: [{ from: n.from, to: n.to }],
                })),
                S && o?.(p));
            } else
              a ||
                (S = de({
                  view: e,
                  pmu: t,
                  suggestionId: p,
                  text: x,
                  input: c,
                }));
            return S ? !0 : (s?.({ kind: `insert-failed` }), !1);
          } catch (e) {
            return (
              g === u.current &&
                !c(e) &&
                s?.({ kind: `request-failed`, error: e }),
              !1
            );
          } finally {
            (b?.dispose(),
              d.current === b && (d.current = null),
              g === u.current && (f && !e.isDestroyed && ae(e, null), _(!1)));
          }
        },
        [r, i, l, c, s, o, a, t, h, f, e],
      ),
      cancelGenerate: v,
    }
  );
}
var at;
function ot() {
  return (ot = e(() => {
    ((at = k()), Ye(), me());
  }))();
}
function st(e, t) {
  return (
    e.length === t.length &&
    e.every((e, n) => {
      let r = t[n];
      return (
        r != null &&
        e.role === r.role &&
        e.entryId === r.entryId &&
        e.segmentIndex === r.segmentIndex &&
        e.top === r.top &&
        e.left === r.left &&
        e.right === r.right &&
        e.bottom === r.bottom &&
        e.width === r.width &&
        e.height === r.height
      );
    })
  );
}
function ct(e, t) {
  "use forget";
  let n = (0, ut.c)(8),
    r;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = []), (n[0] = r))
    : (r = n[0]);
  let [i, a] = (0, dt.useState)(r),
    o;
  n[1] !== e || n[2] !== t
    ? ((o = () => {
        let n = e.current;
        if (!n) {
          a(ft);
          return;
        }
        let r = n.querySelectorAll(
            t
              ? `[data-me-role='sugg'], [data-generate-suggestion]`
              : `[data-me-role='orig'], [data-me-role='sugg'], [data-generate-suggestion]`,
          ),
          i = Array.from(r).map(lt);
        a((e) => (st(e, i) ? e : i));
      }),
      (n[1] = e),
      (n[2] = t),
      (n[3] = o))
    : (o = n[3]);
  let s = o,
    c,
    l;
  return (
    n[4] !== e || n[5] !== s
      ? ((c = () => {
          let t = e.current;
          if (!t) return;
          s();
          let n = new ResizeObserver(s);
          return (n.observe(t), () => n.disconnect());
        }),
        (l = [e, s]),
        (n[4] = e),
        (n[5] = s),
        (n[6] = c),
        (n[7] = l))
      : ((c = n[6]), (l = n[7])),
    pt(c, l),
    i
  );
}
function lt(e) {
  let { offsetTop: t, offsetLeft: n, offsetWidth: r, offsetHeight: i } = e;
  return {
    top: t,
    left: n,
    right: n + r,
    bottom: t + i,
    width: r,
    height: i,
    role: e.dataset.meRole === `orig` ? `orig` : `sugg`,
    entryId: e.dataset.meId,
    segmentIndex: e.dataset.meSegment,
  };
}
var ut, dt, ft, pt;
function mt() {
  return (mt = e(() => {
    ((ut = R()),
      (dt = k()),
      (ft = []),
      (pt = typeof window > `u` ? dt.useEffect : dt.useLayoutEffect));
  }))();
}
function ht(e) {
  return e === `open` ? `closing` : e;
}
function gt(e) {
  return e === `closing` ? `collapsed` : e;
}
function _t() {}
function vt(e) {
  return e.preventDefault();
}
var yt, bt, Q, xt, St, Ct, wt;
function Tt() {
  return (Tt = e(() => {
    ((yt = R()),
      C(),
      (bt = k()),
      Te(),
      (Q = j()),
      (xt = `291px`),
      (St = `72px`),
      (Ct = 250),
      (wt = (e) => {
        "use forget";
        let t = (0, yt.c)(94),
          {
            classNames: n,
            controls: r,
            labels: i,
            renderEditIcon: a,
            renderSubmitIcon: o,
            renderSubmittingControl: s,
            onEditButtonClick: c,
            showCollapsedEditLabel: l,
            submitButtonClassName: d,
            trailingContent: f,
          } = e,
          p = l === void 0 || l,
          m = a,
          h = o,
          g = s,
          [_, v] = (0, bt.useState)(``),
          [y, b] = (0, bt.useState)(!1),
          x = (0, bt.useRef)(null),
          S = (0, bt.useRef)(0),
          C = (0, bt.useRef)(!1),
          w = (0, bt.useRef)(null),
          [T, E] = (0, bt.useState)(r.isComposerOpen ? `open` : `collapsed`),
          D;
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((D = () => {
              w.current != null &&
                (window.clearTimeout(w.current), (w.current = null));
            }),
            (t[0] = D))
          : (D = t[0]);
        let O = D,
          k,
          A;
        (t[1] !== r.isComposerOpen || t[2] !== T
          ? ((k = () => {
              if (!r.isComposerOpen) {
                C.current = !1;
                return;
              }
              if (T !== `open` || C.current) return;
              let e = requestAnimationFrame(() => {
                let e = x.current;
                e && (e.focus(), e.select(), (C.current = !0));
              });
              return () => cancelAnimationFrame(e);
            }),
            (A = [r.isComposerOpen, T]),
            (t[1] = r.isComposerOpen),
            (t[2] = T),
            (t[3] = k),
            (t[4] = A))
          : ((k = t[3]), (A = t[4])),
          (0, bt.useEffect)(k, A));
        let j, M;
        (t[5] === r.isComposerOpen
          ? ((j = t[6]), (M = t[7]))
          : ((j = () => {
              if (r.isComposerOpen) {
                (O(), E(`open`));
                return;
              }
              E(ht);
            }),
            (M = [O, r.isComposerOpen]),
            (t[5] = r.isComposerOpen),
            (t[6] = j),
            (t[7] = M)),
          (0, bt.useEffect)(j, M));
        let N, P;
        (t[8] === T
          ? ((N = t[9]), (P = t[10]))
          : ((N = () => {
              if (T === `closing`)
                return (
                  O(),
                  (w.current = window.setTimeout(() => {
                    ((w.current = null), E(gt));
                  }, Ct)),
                  O
                );
            }),
            (P = [O, T]),
            (t[8] = T),
            (t[9] = N),
            (t[10] = P)),
          (0, bt.useEffect)(N, P));
        let F = r.isInteractionDisabled || r.isHeaderInteractionDisabled === !0,
          I;
        t[11] !== r || t[12] !== y
          ? ((I = (e) => {
              (!e &&
                y &&
                ((S.current += 1),
                b(!1),
                r.onSubmittingChange?.(!1),
                r.onCancelComposerSubmit()),
                r.onComposerOpenChange(e));
            }),
            (t[11] = r),
            (t[12] = y),
            (t[13] = I))
          : (I = t[13]);
        let L = I,
          R;
        t[14] !== r || t[15] !== _ || t[16] !== F || t[17] !== y
          ? ((R = () => {
              let e = _.trim();
              if (!e || F || y) return;
              let t = (S.current += 1);
              (b(!0),
                r.onSubmittingChange?.(!0),
                r
                  .onSubmitComposerInstruction(e)
                  .then((e) => {
                    t === S.current &&
                      e &&
                      (v(``),
                      r.onComposerOpenChange(!1, { cancelRequest: !1 }));
                  })
                  .catch(_t)
                  .finally(() => {
                    t === S.current && (b(!1), r.onSubmittingChange?.(!1));
                  }));
            }),
            (t[14] = r),
            (t[15] = _),
            (t[16] = F),
            (t[17] = y),
            (t[18] = R))
          : (R = t[18]);
        let ee = R,
          te;
        t[19] !== r || t[20] !== y
          ? ((te = () => {
              y &&
                ((S.current += 1),
                b(!1),
                r.onSubmittingChange?.(!1),
                r.onCancelComposerSubmit());
            }),
            (t[19] = r),
            (t[20] = y),
            (t[21] = te))
          : (te = t[21]);
        let ne = te,
          z;
        t[22] !== L || t[23] !== ee
          ? ((z = (e) => {
              if (
                e.key === `Enter` &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              ) {
                (e.preventDefault(), ee());
                return;
              }
              e.key === `Escape` && (e.preventDefault(), L(!1));
            }),
            (t[22] = L),
            (t[23] = ee),
            (t[24] = z))
          : (z = t[24]);
        let B = z,
          V = T === `open`,
          H = T !== `collapsed`,
          U = r.isComposerOpen && V,
          W = r.isComposerOpen || H,
          G;
        t[25] !== V || t[26] !== T
          ? ((G = V
              ? {
                  insetInlineStart: 0,
                  width: `100%`,
                  maxWidth: `100%`,
                  visibility: `visible`,
                }
              : {
                  insetInlineStart: 0,
                  width: St,
                  maxWidth: `100%`,
                  visibility: T === `collapsed` ? `hidden` : `visible`,
                }),
            (t[25] = V),
            (t[26] = T),
            (t[27] = G))
          : (G = t[27]);
        let K = G,
          q;
        t[28] === H
          ? (q = t[29])
          : ((q = H ? { width: xt, maxWidth: `50%` } : void 0),
            (t[28] = H),
            (t[29] = q));
        let re = q,
          J = i.editButton,
          ie = H ? -1 : void 0,
          ae;
        t[30] !== L || t[31] !== c
          ? ((ae = () => {
              (c?.(), L(!0));
            }),
            (t[30] = L),
            (t[31] = c),
            (t[32] = ae))
          : (ae = t[32]);
        let oe = n?.editButton,
          se = p ? `pe-3 text-start` : `size-9 justify-center`,
          ce;
        t[33] !== oe || t[34] !== se
          ? ((ce = u(
              `box-border flex h-9 items-center rounded-[24px] border [border-color:var(--oai-wb-divider)] [background-color:var(--oai-wb-surface-primary)] [color:var(--oai-wb-text-primary)] transition-colors select-none enabled:hover:[background-color:var(--oai-wb-surface-secondary)] disabled:cursor-default disabled:opacity-40`,
              oe,
              se,
            )),
            (t[33] = oe),
            (t[34] = se),
            (t[35] = ce))
          : (ce = t[35]);
        let le;
        t[36] !== i.editButton || t[37] !== p
          ? ((le =
              p &&
              (0, Q.jsxs)(Q.Fragment, {
                children: [
                  (0, Q.jsx)(`span`, {
                    className: `h-9 w-8 shrink-0`,
                    "aria-hidden": `true`,
                  }),
                  (0, Q.jsx)(`span`, {
                    "data-testid": `writing-block-header-magic-edit-collapsed-label`,
                    className: `block shrink-0 whitespace-nowrap text-sm font-medium [color:var(--oai-wb-text-primary)]`,
                    children: i.editButton,
                  }),
                ],
              })),
            (t[36] = i.editButton),
            (t[37] = p),
            (t[38] = le))
          : (le = t[38]);
        let Y;
        t[39] !== F ||
        t[40] !== i.editButton ||
        t[41] !== ie ||
        t[42] !== ae ||
        t[43] !== ce ||
        t[44] !== le
          ? ((Y = (0, Q.jsx)(`button`, {
              type: `button`,
              "aria-label": J,
              disabled: F,
              tabIndex: ie,
              onClick: ae,
              onMouseDown: vt,
              "data-testid": `writing-block-header-magic-edit-button`,
              className: ce,
              children: le,
            })),
            (t[39] = F),
            (t[40] = i.editButton),
            (t[41] = ie),
            (t[42] = ae),
            (t[43] = ce),
            (t[44] = le),
            (t[45] = Y))
          : (Y = t[45]);
        let ue = Y,
          de;
        t[46] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((de = { insetInlineStart: 0 }), (t[46] = de))
          : (de = t[46]);
        let fe = F && `opacity-40`,
          pe;
        t[47] === fe
          ? (pe = t[48])
          : ((pe = u(
              `size-5 shrink-0 grow-0`,
              `[color:var(--oai-wb-text-primary)]`,
              fe,
            )),
            (t[47] = fe),
            (t[48] = pe));
        let X;
        t[49] !== m || t[50] !== pe
          ? ((X = (0, Q.jsx)(`div`, {
              "data-testid": `writing-block-header-magic-edit-leading-icon-slot`,
              className: `pointer-events-none absolute inset-y-0 z-3 flex items-center`,
              style: de,
              children: (0, Q.jsx)(`span`, {
                className: `flex size-9 shrink-0 items-center justify-center rounded-[43px]`,
                children: (0, Q.jsx)(m, { className: pe }),
              }),
            })),
            (t[49] = m),
            (t[50] = pe),
            (t[51] = X))
          : (X = t[51]);
        let me = V ? `pointer-events-none opacity-0` : `opacity-100`,
          he;
        t[52] === me
          ? (he = t[53])
          : ((he = u(
              `relative z-2 flex shrink-0 items-center gap-0.5 overflow-visible transition-opacity duration-200 ease-out`,
              me,
            )),
            (t[52] = me),
            (t[53] = he));
        let ge;
        t[54] !== ue || t[55] !== H || t[56] !== he
          ? ((ge = (0, Q.jsx)(`div`, {
              "data-testid": `writing-block-header-magic-edit-controls`,
              className: he,
              "aria-hidden": H,
              children: ue,
            })),
            (t[54] = ue),
            (t[55] = H),
            (t[56] = he),
            (t[57] = ge))
          : (ge = t[57]);
        let _e = n?.composer,
          ve = V
            ? `shadow-[0_4px_16px_rgba(0,0,0,0.05)]`
            : `pointer-events-none shadow-none`,
          ye;
        t[58] !== _e || t[59] !== ve
          ? ((ye = u(
              `absolute top-1/2 z-1 flex h-9 min-w-0 shrink-0 -translate-y-1/2 items-center overflow-hidden rounded-full border [border-color:var(--oai-wb-divider)] [background-color:var(--oai-wb-surface-primary)] transition-[width,background-color,border-color,box-shadow,opacity] duration-200 ease-out`,
              _e,
              ve,
            )),
            (t[58] = _e),
            (t[59] = ve),
            (t[60] = ye))
          : (ye = t[60]);
        let be;
        t[61] === r.isComposerOpen
          ? (be = t[62])
          : ((be = (e) => {
              e.currentTarget !== e.target ||
                e.propertyName !== `width` ||
                r.isComposerOpen ||
                (O(), E(`collapsed`));
            }),
            (t[61] = r.isComposerOpen),
            (t[62] = be));
        let xe;
        t[63] !== h ||
        t[64] !== g ||
        t[65] !== ne ||
        t[66] !== B ||
        t[67] !== ee ||
        t[68] !== _ ||
        t[69] !== U ||
        t[70] !== H ||
        t[71] !== F ||
        t[72] !== y ||
        t[73] !== i.composerPlaceholder ||
        t[74] !== i.submitButton ||
        t[75] !== d
          ? ((xe =
              H &&
              (0, Q.jsxs)(Q.Fragment, {
                children: [
                  (0, Q.jsx)(`div`, {
                    className: `h-9 w-8 shrink-0`,
                    "aria-hidden": `true`,
                  }),
                  (0, Q.jsxs)(`form`, {
                    "data-testid": `writing-block-header-magic-edit-composer-form`,
                    className: u(
                      `relative flex min-w-0 grow items-center pe-2 transition-[opacity,transform] duration-150 ease-out`,
                      U
                        ? `translate-x-0 opacity-100`
                        : `pointer-events-none translate-x-0 opacity-0`,
                    ),
                    onSubmit: (e) => {
                      (e.preventDefault(), ee());
                    },
                    "aria-hidden": !U,
                    children: [
                      (0, Q.jsx)(`input`, {
                        ref: x,
                        type: `text`,
                        value: _,
                        onChange: (e) => v(e.target.value),
                        onKeyDown: B,
                        placeholder: i.composerPlaceholder,
                        disabled: !U,
                        readOnly: F || y,
                        tabIndex: U ? 0 : -1,
                        className: u(
                          `min-w-0 grow border-none bg-transparent px-0 py-0 text-sm font-medium [color:var(--oai-wb-text-primary)] outline-none placeholder:[color:var(--oai-wb-text-tertiary)] focus:border-transparent focus:ring-0 focus:outline-none`,
                          y ? `opacity-50` : `opacity-100`,
                        ),
                      }),
                      (0, Q.jsx)(`div`, {
                        "data-testid": `writing-block-header-magic-edit-submit-slot`,
                        className: `ms-2 flex size-5 shrink-0 items-center justify-center overflow-visible rounded-full`,
                        children: y
                          ? (0, Q.jsx)(g, { size: 20, onCancel: ne })
                          : (0, Q.jsx)(`button`, {
                              type: `submit`,
                              "aria-label": i.submitButton,
                              disabled: !U || _.trim().length === 0 || F,
                              tabIndex: U ? 0 : -1,
                              className: u(
                                d,
                                `size-5 transition-colors hover:opacity-70`,
                              ),
                              children: (0, Q.jsx)(h, {
                                className: `size-4 shrink-0 grow-0`,
                              }),
                            }),
                      }),
                    ],
                  }),
                ],
              })),
            (t[63] = h),
            (t[64] = g),
            (t[65] = ne),
            (t[66] = B),
            (t[67] = ee),
            (t[68] = _),
            (t[69] = U),
            (t[70] = H),
            (t[71] = F),
            (t[72] = y),
            (t[73] = i.composerPlaceholder),
            (t[74] = i.submitButton),
            (t[75] = d),
            (t[76] = xe))
          : (xe = t[76]);
        let Se;
        t[77] !== K ||
        t[78] !== T ||
        t[79] !== ye ||
        t[80] !== be ||
        t[81] !== xe
          ? ((Se = (0, Q.jsx)(`div`, {
              "data-testid": `writing-block-header-magic-edit-composer`,
              "data-state": T,
              className: ye,
              style: K,
              onTransitionEnd: be,
              children: xe,
            })),
            (t[77] = K),
            (t[78] = T),
            (t[79] = ye),
            (t[80] = be),
            (t[81] = xe),
            (t[82] = Se))
          : (Se = t[82]);
        let Ce;
        t[83] !== re || t[84] !== X || t[85] !== ge || t[86] !== Se
          ? ((Ce = (0, Q.jsxs)(`div`, {
              "data-testid": `writing-block-header-magic-edit-entrypoint`,
              "data-header-magic-edit-entrypoint-version": `v1`,
              className: `z-2 relative flex min-w-0 items-center self-start shrink-0`,
              style: re,
              children: [X, ge, Se],
            })),
            (t[83] = re),
            (t[84] = X),
            (t[85] = ge),
            (t[86] = Se),
            (t[87] = Ce))
          : (Ce = t[87]);
        let Te;
        t[88] !== W || t[89] !== f
          ? ((Te =
              f &&
              (0, Q.jsx)(`div`, {
                "aria-hidden": W,
                className: u(`min-w-0 flex-1`, W && `hidden`),
                "data-testid": `writing-block-header-magic-edit-trailing-content`,
                children: f,
              })),
            (t[88] = W),
            (t[89] = f),
            (t[90] = Te))
          : (Te = t[90]);
        let Ee;
        return (
          t[91] !== Ce || t[92] !== Te
            ? ((Ee = (0, Q.jsxs)(`div`, {
                className: `flex min-w-0 grow items-center gap-1 self-start px-2`,
                "data-testid": `writing-block-header-magic-edit-layout`,
                style: we,
                children: [Ce, Te],
              })),
              (t[91] = Ce),
              (t[92] = Te),
              (t[93] = Ee))
            : (Ee = t[93]),
          Ee
        );
      }));
  }))();
}
function Et(e) {
  "use forget";
  let t = (0, Dt.c)(50),
    {
      value: n,
      onChange: r,
      onSubmit: i,
      onCancel: o,
      isLoading: s,
      anchorPos: c,
      editorView: l,
      editorRootRef: d,
      labels: f,
      className: p,
      renderInput: m,
      renderPresentation: h,
    } = e,
    g = (0, Ot.useRef)(null),
    _ = (0, Ot.useRef)(null),
    v;
  t[0] === d
    ? (v = t[1])
    : ((v = (e, t, n) =>
        a(d.current ?? e, t, n, { ancestorResize: !0, ancestorScroll: !0 })),
      (t[0] = d),
      (t[1] = v));
  let y = v,
    b;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = [
        Ne(8),
        Pe({ fallbackPlacements: [`top-start`] }),
        Ee({ padding: 8 }),
      ]),
      (t[2] = b))
    : (b = t[2]);
  let x;
  t[3] === y
    ? (x = t[4])
    : ((x = {
        placement: `bottom-start`,
        middleware: b,
        whileElementsMounted: y,
      }),
      (t[3] = y),
      (t[4] = x));
  let { refs: S, floatingStyles: C, update: w, x: T, y: E } = Me(x),
    D = T !== 0 && E !== 0,
    O,
    k;
  (t[5] === D
    ? ((O = t[6]), (k = t[7]))
    : ((O = () => {
        D && _.current?.focus();
      }),
      (k = [D]),
      (t[5] = D),
      (t[6] = O),
      (t[7] = k)),
    (0, Ot.useEffect)(O, k));
  let A = S.setReference,
    j = S.setFloating,
    M,
    N;
  (t[8] !== c || t[9] !== d || t[10] !== l || t[11] !== A || t[12] !== w
    ? ((M = () => {
        if (!l || c == null) {
          A(null);
          return;
        }
        let e = {
          contextElement: d.current ?? void 0,
          getBoundingClientRect: () => {
            try {
              let e = l.coordsAtPos(c);
              return new DOMRect(e.left, e.bottom, 0, 0);
            } catch {
              return new DOMRect();
            }
          },
        };
        return (
          A(e),
          w(),
          () => {
            A(null);
          }
        );
      }),
      (N = [c, d, l, A, w]),
      (t[8] = c),
      (t[9] = d),
      (t[10] = l),
      (t[11] = A),
      (t[12] = w),
      (t[13] = M),
      (t[14] = N))
    : ((M = t[13]), (N = t[14])),
    (0, Ot.useEffect)(M, N));
  let P, F;
  (t[15] === o
    ? ((P = t[16]), (F = t[17]))
    : ((P = () => {
        let e = (e) => {
            let t = g.current;
            t && ((e.target instanceof Node && t.contains(e.target)) || o());
          },
          t = (e) => {
            let t = g.current;
            if (!t) {
              o();
              return;
            }
            (e.target instanceof Node && t.contains(e.target)) || o();
          };
        return (
          document.addEventListener(`pointerdown`, e, !0),
          document.addEventListener(`focusin`, t, !0),
          () => {
            (document.removeEventListener(`pointerdown`, e, !0),
              document.removeEventListener(`focusin`, t, !0));
          }
        );
      }),
      (F = [o]),
      (t[15] = o),
      (t[16] = P),
      (t[17] = F)),
    (0, Ot.useEffect)(P, F));
  let I;
  t[18] === j
    ? (I = t[19])
    : ((I = (e) => {
        ((g.current = e), j(e));
      }),
      (t[18] = j),
      (t[19] = I));
  let L;
  t[20] === p
    ? (L = t[21])
    : ((L = u(`absolute`, p)), (t[20] = p), (t[21] = L));
  let R;
  t[22] === C
    ? (R = t[23])
    : ((R = { ...C, width: `max-content`, minWidth: At }),
      (t[22] = C),
      (t[23] = R));
  let ee = f.placeholder,
    te = f.submit,
    ne = f.cancel,
    z;
  t[24] === o
    ? (z = t[25])
    : ((z = (e) => {
        e.key === `Escape` && (e.preventDefault(), o());
      }),
      (t[24] = o),
      (t[25] = z));
  let B;
  t[26] === n ? (B = t[27]) : ((B = n.trim()), (t[26] = n), (t[27] = B));
  let V = B === ``,
    H;
  t[28] !== s ||
  t[29] !== f.cancel ||
  t[30] !== f.placeholder ||
  t[31] !== f.submit ||
  t[32] !== o ||
  t[33] !== r ||
  t[34] !== i ||
  t[35] !== m ||
  t[36] !== z ||
  t[37] !== V ||
  t[38] !== n
    ? ((H = m({
        inputRef: _,
        value: n,
        onChange: r,
        placeholder: ee,
        onSubmit: i,
        onCancel: o,
        isLoading: s,
        submitAriaLabel: te,
        cancelAriaLabel: ne,
        disabled: s,
        selectAllOnFocus: !1,
        onKeyDownCapture: z,
        isSubmitDisabled: V,
        inputClassName: `w-full`,
      })),
      (t[28] = s),
      (t[29] = f.cancel),
      (t[30] = f.placeholder),
      (t[31] = f.submit),
      (t[32] = o),
      (t[33] = r),
      (t[34] = i),
      (t[35] = m),
      (t[36] = z),
      (t[37] = V),
      (t[38] = n),
      (t[39] = H))
    : (H = t[39]);
  let U;
  t[40] === H
    ? (U = t[41])
    : ((U = (0, kt.jsx)(`div`, {
        className: `flex min-w-0 flex-1`,
        children: H,
      })),
      (t[40] = H),
      (t[41] = U));
  let W;
  t[42] !== h || t[43] !== U
    ? ((W = h(U)), (t[42] = h), (t[43] = U), (t[44] = W))
    : (W = t[44]);
  let G;
  return (
    t[45] !== I || t[46] !== L || t[47] !== R || t[48] !== W
      ? ((G = (0, kt.jsx)(`div`, {
          ref: I,
          className: L,
          style: R,
          children: W,
        })),
        (t[45] = I),
        (t[46] = L),
        (t[47] = R),
        (t[48] = W),
        (t[49] = G))
      : (G = t[49]),
    G
  );
}
var Dt, Ot, kt, At;
function jt() {
  return (jt = e(() => {
    ((Dt = R()),
      De(),
      C(),
      (Ot = k()),
      (kt = j()),
      (At = `calc(300px + 1rem)`));
  }))();
}
function Mt(e) {
  if (e.isComposing || e.keyCode === 229 || e.key !== `Enter`) return !1;
  let t =
      typeof navigator < `u` && /Mac|iPhone|iPad|iPod/.test(navigator.platform),
    n = t ? e.metaKey : e.ctrlKey,
    r = t
      ? e.ctrlKey || e.altKey || e.shiftKey
      : e.metaKey || e.altKey || e.shiftKey;
  return n && !r;
}
function Nt(e) {
  "use forget";
  let t = (0, Ft.c)(60),
    {
      editorRootRef: n,
      activeEntryId: r,
      onAccept: i,
      onReject: a,
      focusEditor: o,
      fullscreenMode: s,
      suggestionsOnly: c,
      labels: l,
      classNames: d,
      toolbarComponents: f,
      isAcceptShortcut: p,
      placement: m,
    } = e,
    h = p === void 0 ? Mt : p,
    g = m === void 0 ? `selection` : m,
    _ = (0, It.useRef)(null),
    v = (0, It.useRef)(null),
    y = ct(n, c),
    b = y[0],
    x = y[y.length - 1],
    S = y.filter(Pt).length > 1,
    C = r != null && b != null && x != null,
    w,
    T;
  (t[0] !== n || t[1] !== o || t[2] !== C || t[3] !== a
    ? ((w = () => {
        if (!C) return;
        let e = n.current?.ownerDocument ?? document,
          t = (e) => {
            e.key === `Escape` && (a(), o());
          };
        return (
          e.addEventListener(`keydown`, t),
          () => e.removeEventListener(`keydown`, t)
        );
      }),
      (T = [n, o, C, a]),
      (t[0] = n),
      (t[1] = o),
      (t[2] = C),
      (t[3] = a),
      (t[4] = w),
      (t[5] = T))
    : ((w = t[4]), (T = t[5])),
    (0, It.useEffect)(w, T));
  let E, D;
  (t[6] !== r || t[7] !== n || t[8] !== h || t[9] !== i
    ? ((E = () => {
        if (!r) return;
        let e = n.current?.ownerDocument ?? document,
          t = (e) => {
            h(e) && (e.preventDefault(), i());
          };
        return (
          e.addEventListener(`keydown`, t, !0),
          () => e.removeEventListener(`keydown`, t, !0)
        );
      }),
      (D = [r, n, h, i]),
      (t[6] = r),
      (t[7] = n),
      (t[8] = h),
      (t[9] = i),
      (t[10] = E),
      (t[11] = D))
    : ((E = t[10]), (D = t[11])),
    (0, It.useEffect)(E, D));
  let O = S ? l.acceptAll : l.accept,
    k = f?.Root ?? `div`,
    A = f?.Button ?? `button`,
    j = d?.toolbar,
    M;
  t[12] === j
    ? (M = t[13])
    : ((M = u(
        `m-0 flex h-9 w-fit min-w-0 shrink items-center overflow-hidden rounded-xl px-1 py-1 [background-color:var(--oai-wb-surface-primary)] shadow-[0_8px_12px_0_rgba(0,0,0,0.16),0_0_1px_0_rgba(0,0,0,0.60)] dark:bg-[#353535] dark:shadow-[0_8px_16px_0_rgba(0,0,0,0.40),inset_0_0_1px_0_rgba(255,255,255,0.25),0_0_1px_0_rgba(0,0,0,0.60)]`,
        j,
      )),
      (t[12] = j),
      (t[13] = M));
  let N = d?.rejectButton,
    P;
  t[14] === N
    ? (P = t[15])
    : ((P = u(
        `flex h-full items-center gap-2 rounded-lg px-2 hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent dark:hover:bg-black/20`,
        N,
      )),
      (t[14] = N),
      (t[15] = P));
  let F = d?.rejectLabel,
    I;
  t[16] === F
    ? (I = t[17])
    : ((I = u(
        `truncate text-sm font-semibold [color:var(--oai-wb-text-primary)]`,
        F,
      )),
      (t[16] = F),
      (t[17] = I));
  let L;
  t[18] !== l.reject || t[19] !== I
    ? ((L = (0, Lt.jsx)(`span`, { className: I, children: l.reject })),
      (t[18] = l.reject),
      (t[19] = I),
      (t[20] = L))
    : (L = t[20]);
  let R;
  t[21] !== A || t[22] !== a || t[23] !== P || t[24] !== L
    ? ((R = (0, Lt.jsx)(A, {
        type: `button`,
        onClick: a,
        className: P,
        children: L,
      })),
      (t[21] = A),
      (t[22] = a),
      (t[23] = P),
      (t[24] = L),
      (t[25] = R))
    : (R = t[25]);
  let ee = d?.acceptButton,
    te;
  t[26] === ee
    ? (te = t[27])
    : ((te = u(
        `ms-1 flex h-full items-center gap-1 rounded-lg px-2 [background-color:var(--oai-wb-accent)]`,
        ee,
      )),
      (t[26] = ee),
      (t[27] = te));
  let ne;
  t[28] === O
    ? (ne = t[29])
    : ((ne = (0, Lt.jsx)(`span`, {
        className: `truncate text-sm font-semibold text-white`,
        children: O,
      })),
      (t[28] = O),
      (t[29] = ne));
  let z;
  t[30] !== A || t[31] !== O || t[32] !== i || t[33] !== te || t[34] !== ne
    ? ((z = (0, Lt.jsx)(A, {
        type: `button`,
        onClick: i,
        "aria-label": O,
        className: te,
        children: ne,
      })),
      (t[30] = A),
      (t[31] = O),
      (t[32] = i),
      (t[33] = te),
      (t[34] = ne),
      (t[35] = z))
    : (z = t[35]);
  let B;
  t[36] !== k || t[37] !== R || t[38] !== z || t[39] !== M
    ? ((B = (0, Lt.jsxs)(k, {
        role: `toolbar`,
        "data-orientation": `horizontal`,
        className: M,
        children: [R, z],
      })),
      (t[36] = k),
      (t[37] = R),
      (t[38] = z),
      (t[39] = M),
      (t[40] = B))
    : (B = t[40]);
  let V = B;
  if (!C) return null;
  if (g === `header`) {
    let e;
    t[41] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = { ...we, left: Rt, top: Rt }), (t[41] = e))
      : (e = t[41]);
    let n;
    return (
      t[42] === V
        ? (n = t[43])
        : ((n = (0, Lt.jsx)(`div`, {
            ref: _,
            className: `absolute z-3`,
            "data-testid": `writing-block-header-magic-edit-actions`,
            style: e,
            children: V,
          })),
          (t[42] = V),
          (t[43] = n)),
      n
    );
  }
  let H;
  t[44] === V
    ? (H = t[45])
    : ((H = (0, Lt.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none invisible fixed start-0 top-0 h-0 overflow-clip`,
        children: (0, Lt.jsx)(`div`, { ref: v, children: V }),
      })),
      (t[44] = V),
      (t[45] = H));
  let U = b.top - 41,
    W = x.bottom - b.top + 41 + 48,
    G;
  t[46] !== U || t[47] !== W
    ? ((G = { ...we, top: U, height: W }),
      (t[46] = U),
      (t[47] = W),
      (t[48] = G))
    : (G = t[48]);
  let K = s
      ? `top-2`
      : `@w-xl/main:top-2 top-[calc(var(--header-height,48px)+8px)]`,
    q;
  t[49] === K
    ? (q = t[50])
    : ((q = u(`pointer-events-auto sticky`, K)), (t[49] = K), (t[50] = q));
  let re;
  t[51] !== q || t[52] !== V
    ? ((re = (0, Lt.jsx)(`div`, { className: q, children: V })),
      (t[51] = q),
      (t[52] = V),
      (t[53] = re))
    : (re = t[53]);
  let J;
  t[54] !== G || t[55] !== re
    ? ((J = (0, Lt.jsx)(`div`, {
        ref: _,
        style: G,
        className: `pointer-events-none absolute start-1/2 z-1 -translate-x-1/2`,
        children: re,
      })),
      (t[54] = G),
      (t[55] = re),
      (t[56] = J))
    : (J = t[56]);
  let ie;
  return (
    t[57] !== H || t[58] !== J
      ? ((ie = (0, Lt.jsxs)(Lt.Fragment, { children: [H, J] })),
        (t[57] = H),
        (t[58] = J),
        (t[59] = ie))
      : (ie = t[59]),
    ie
  );
}
function Pt(e) {
  return e.role === `sugg`;
}
var Ft, It, Lt, Rt;
function zt() {
  return (zt = e(() => {
    ((Ft = R()), C(), (It = k()), mt(), Te(), (Lt = j()), (Rt = 14));
  }))();
}
function Bt(e, t, n) {
  if (
    n.anchorPos !== n.caretPos ||
    n.triggerPos !== n.caretPos ||
    !e.state?.canEdit ||
    !e.state.schemaCompatible
  )
    return null;
  let r = e.editor,
    i = (e) => t.state.schema.nodeFromJSON(Ae(t.state.doc)).eq(e),
    a = r.snapshot();
  if (a.document == null || !i(t.state.schema.nodeFromJSON(a.document.ast)))
    return null;
  let { anchor: o, error: s } = r.createAnchor({
    baseRevision: a.revision,
    point: { position: n.caretPos, affinity: ke.FORWARD },
  });
  if (s != null || o == null) return null;
  let c = () => {
      let e = r.snapshot(),
        n = r.resolveAnchor(o);
      if (
        n.error != null ||
        n.point == null ||
        n.revision.value !== e.revision.value ||
        e.document == null
      )
        return null;
      let i = t.state.schema
        .nodeFromJSON(e.document.ast)
        .resolve(n.point.position);
      return i.parent.isTextblock ? i : null;
    },
    l = !1,
    u = e.subscribeToEditorChanges(() => {
      c() ?? (l = !0);
    });
  return {
    resolve() {
      if (
        l ||
        t.isDestroyed ||
        !t.editable ||
        !e.state?.canEdit ||
        !e.state.schemaCompatible ||
        e.editor !== r
      )
        return null;
      let n = c();
      return n == null || !i(n.doc)
        ? null
        : {
            anchorPos: n.pos,
            caretPos: n.pos,
            triggerPos: n.pos,
            blockFrom: n.start(),
            blockTo: n.end(),
          };
    },
    dispose() {
      ((l = !0), u());
    },
  };
}
function Vt() {
  return (Vt = e(() => {
    (je(), Oe());
  }))();
}
function Ht() {
  let e = new Map(),
    t = (t) => {
      let n = e.get(t);
      if (n) return n;
      let r = {
        domAnchor: null,
        textAnchor: null,
        baseBlockVersion: null,
        freeformFeedback: null,
        fullBlockBodyMarkdown: null,
        startIndex: null,
        endIndex: null,
        replacements: [],
        modelSlug: null,
        segmentDiffs: [],
        acceptedSegmentIndices: [],
        originalDocumentContent: null,
        sessionSegments: [],
        previewModel: null,
        lifecycle: `request_in_flight`,
        status: `pending`,
      };
      return (e.set(t, r), r);
    };
  return {
    read: t,
    update(n, r) {
      e.set(n, { ...t(n), ...r });
    },
  };
}
function Ut(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
function Wt(e) {
  if (e == null || e.size === 0) return null;
  let t = [];
  return (
    e.forEach((e) => {
      t.push(e.toJSON());
    }),
    t
  );
}
function Gt(e, t) {
  return t == null || t.length === 0
    ? null
    : A.fromArray(t.map((t) => e.nodeFromJSON(t)));
}
function Kt(e) {
  return typeof e == `object` && !!e;
}
function qt(e) {
  return Kt(e) && typeof e.from == `number` && typeof e.to == `number`;
}
function Jt(e) {
  return (
    Kt(e) &&
    Array.isArray(e.blockRanges) &&
    e.blockRanges.every(qt) &&
    Array.isArray(e.highlightRanges) &&
    e.highlightRanges.every(qt)
  );
}
function Yt(e) {
  return (
    Kt(e) &&
    typeof e.magicEditId == `string` &&
    Array.isArray(e.deletionAnchors) &&
    e.deletionAnchors.every((e) => typeof e == `number`) &&
    Array.isArray(e.originalSegments) &&
    e.originalSegments.every(
      (e) =>
        Kt(e) &&
        typeof e.from == `number` &&
        typeof e.to == `number` &&
        Kt(e.originalFragment) &&
        typeof e.originalFragment.eq == `function` &&
        Kt(e.suggestedFragment) &&
        typeof e.suggestedFragment.eq == `function`,
    ) &&
    Jt(e) &&
    e.blockRanges.every(
      (e) => Kt(e) && Kt(e.node) && typeof e.node.eq == `function`,
    )
  );
}
function Xt(e) {
  if (e === void 0) return !0;
  if (!Kt(e)) return !1;
  let {
      setPinnedRange: t,
      removeEntryId: n,
      setCommittedPreview: r,
      setOptimisticPreview: i,
    } = e,
    a = t == null || qt(t),
    o = n == null || typeof n == `string`,
    s = r == null || Jt(r),
    c = i == null || Yt(i);
  return a && o && s && c;
}
function Zt(e) {
  return Kt(e)
    ? typeof e.magicEditId == `string` &&
        Array.isArray(e.acceptedSegmentIndices) &&
        e.acceptedSegmentIndices.every((e) => typeof e == `number`)
    : !1;
}
function Qt(e) {
  let t = e.getMeta(Un);
  return Zt(t) ? t : null;
}
function $t(e, t) {
  return t ? { from: e.map(t.from, -1), to: e.map(t.to, 1) } : null;
}
function en(e, t) {
  if (!t) return null;
  let n = $t(e, t);
  return !n || n.to <= n.from ? null : n;
}
function tn(e, t) {
  if (!t || !e.docChanged) return t;
  let n = t.deletionAnchors;
  for (let t of e.mapping.maps) {
    let e = !1;
    if (
      (t.forEach((t, r, i, a) => {
        t === r && i < a && n.includes(t) && (e = !0);
      }),
      e)
    )
      return null;
    n = n.map((e) => t.map(e, 1));
  }
  let r = [];
  for (let n of t.blockRanges) {
    let t = n.from,
      i = n.to;
    for (let n of e.mapping.maps) {
      let e = !1;
      if (
        (n.forEach((n, r) => {
          (n === r ? n > t && n < i : n < i && r > t) && (e = !0);
        }),
        e)
      )
        return null;
      ((t = n.map(t, 1)), (i = n.map(i, -1)));
    }
    if (e.doc.nodeAt(t)?.eq(n.node) !== !0 || i !== t + n.node.nodeSize)
      return null;
    r.push({ ...n, from: t, to: i });
  }
  let i = t.originalSegments.map((t) => {
    let n = e.mapping.map(t.from, 1),
      r = t.from === t.to ? n : e.mapping.map(t.to, -1);
    return { ...t, from: n, to: r };
  });
  if (
    i.some(
      (t) =>
        t.to < t.from ||
        t.to > e.doc.content.size ||
        !e.doc.slice(t.from, t.to).content.eq(t.suggestedFragment),
    )
  )
    return null;
  let a = t.highlightRanges.flatMap((t) => {
    let n = e.mapping.map(t.from, 1),
      r = e.mapping.map(t.to, -1);
    return r > n ? [{ from: n, to: r }] : [];
  });
  return {
    ...t,
    deletionAnchors: n,
    originalSegments: i,
    blockRanges: r,
    highlightRanges: a,
  };
}
function nn(e) {
  let t = e.nodes.magic_edit_original_block ?? null,
    n = e.nodes.magic_edit_suggested_block ?? null;
  return !t || !n ? null : { originalType: t, suggestedType: n };
}
function rn(e) {
  if (typeof e == `number`) return Number.isFinite(e) ? e : null;
  if (typeof e == `string` && e.trim() !== ``) {
    let t = Number(e);
    return Number.isFinite(t) ? t : null;
  }
  return null;
}
function an(e) {
  if (typeof e == `number`) return Number.isFinite(e) ? e : null;
  if (typeof e == `string` && e.trim() !== ``) {
    let t = Number(e);
    return Number.isFinite(t) ? t : null;
  }
  return null;
}
function on(e, t) {
  let n = rn(e.attrs?.[K]),
    r = rn(e.attrs?.[X]);
  if (n == null || r == null) return null;
  let i = t + 1 + Math.max(0, n),
    a = t + 1 + Math.max(0, r);
  return a <= i ? null : { from: i, to: a };
}
function sn(e, t) {
  if (!e) return null;
  let n = t.pos + 1,
    r = t.pos + t.nodeSize - 1,
    i = Math.max(n, e.from),
    a = Math.min(r, e.to);
  return a <= i ? null : { from: i, to: a };
}
function cn(e) {
  let t = nn(e.type.schema);
  if (!t) return new Map();
  let n = new Map(),
    r = (e) => {
      if (typeof e == `number` && Number.isFinite(e)) return e;
      if (typeof e == `string` && e.trim() !== ``) {
        let t = Number(e);
        if (Number.isFinite(t)) return t;
      }
      return 0;
    };
  e.descendants((e, i) => {
    if (e.type === t.originalType || e.type === t.suggestedType) {
      let a = e.attrs?.[z];
      if (!a) return !1;
      let o = r(e.attrs?.[W]),
        s = n.get(a);
      s || ((s = new Map()), n.set(a, s));
      let c = s.get(o);
      c || ((c = {}), s.set(o, c));
      let l = { pos: i, nodeSize: e.nodeSize },
        u = {
          position: l,
          highlight: sn(on(e, i), l),
          selectionStartOffset: an(e.attrs?.[G]),
          selectionEndOffset: an(e.attrs?.[pe]),
        };
      return (
        e.type === t.originalType ? (c.original = u) : (c.suggested = u),
        !1
      );
    }
    return !0;
  });
  let i = new Map();
  return (
    n.forEach((e, t) => {
      let n = [];
      if (
        (e.forEach((e, t) => {
          (e.original || e.suggested) &&
            n.push({
              index: t,
              original: e.original?.position ?? null,
              suggested: e.suggested?.position ?? null,
              originalHighlight: e.original?.highlight ?? null,
              suggestedHighlight: e.suggested?.highlight ?? null,
              selectionStartOffset:
                e.original?.selectionStartOffset ??
                e.suggested?.selectionStartOffset ??
                0,
              selectionEndOffset:
                e.original?.selectionEndOffset ??
                e.suggested?.selectionEndOffset ??
                0,
            });
        }),
        n.length === 0)
      )
        return;
      n.sort((e, t) => e.index - t.index);
      let r = 1 / 0,
        a = -1 / 0;
      (n.forEach((e) => {
        (e.original &&
          ((r = Math.min(r, e.original.pos)),
          (a = Math.max(a, e.original.pos + e.original.nodeSize))),
          e.suggested &&
            ((r = Math.min(r, e.suggested.pos)),
            (a = Math.max(a, e.suggested.pos + e.suggested.nodeSize))));
      }),
        i.set(t, {
          id: t,
          from: r === 1 / 0 ? 0 : r,
          to: a === -1 / 0 ? 0 : a,
          segments: n,
        }));
    }),
    i
  );
}
function ln(e, t, n) {
  let r = e.topNodeType.createAndFill({}, A.from(n));
  return r ? t.serialize(r) : ``;
}
function un(e, t, n) {
  if (!n || n.size === 0) return ``;
  let r = e.topNodeType.createAndFill({}, n);
  return r ? t.serialize(r) : ``;
}
function dn(e, t, n, r) {
  try {
    return J(e, t, `⟦MAGICSEG⟧`, n, r);
  } catch {
    return -1;
  }
}
function fn(e) {
  return e && e.replace(Wn, ``);
}
function pn(e, t, n, r) {
  let i = [],
    a = t;
  for (let t = 0; t < e.content.childCount; t++) {
    let o = e.content.child(t),
      s = o.nodeSize,
      c = a,
      l = a + s,
      u = ln(r, n, o);
    (i.push({
      node: o,
      from: c,
      to: l,
      normalizedText: fn(u),
      textLength: u.length,
    }),
      (a = l));
  }
  return i;
}
function mn(e, t, n, r) {
  let i = [],
    a = t;
  for (let t = 0; t < e.content.childCount; t++) {
    let o = e.content.child(t),
      s = o.nodeSize,
      c = a,
      l = a + s,
      u = ln(r, n, o);
    (i.push({ node: o, from: c, to: l, normalizedText: fn(u) }), (a = l));
  }
  return i;
}
function hn(e, t) {
  let n = e.length,
    r = t.length;
  if (n === 0 && r === 0) return [];
  let i = Array.from({ length: n + 1 }, () => Array(r + 1).fill(0));
  for (let a = n - 1; a >= 0; a--)
    for (let n = r - 1; n >= 0; n--)
      e[a].normalizedText === t[n].normalizedText
        ? (i[a][n] = i[a + 1][n + 1] + 1)
        : (i[a][n] = Math.max(i[a + 1][n], i[a][n + 1]));
  let a = [],
    o = 0,
    s = 0,
    c = null,
    l = () => {
      c &&= (a.push(c), null);
    };
  for (; o < n || s < r; ) {
    if (o < n && s < r && e[o].normalizedText === t[s].normalizedText) {
      (l(), o++, s++);
      continue;
    }
    (s >= r || (o < n && i[o + 1][s] >= i[o][s + 1])) && o < n
      ? ((c ||= { origStart: o, origEnd: o, suggStart: s, suggEnd: s }),
        (c.origEnd = o + 1),
        o++)
      : ((c ||= { origStart: o, origEnd: o, suggStart: s, suggEnd: s }),
        (c.suggEnd = Math.min(s + 1, r)),
        s++);
  }
  return (l(), a);
}
function gn(e, t, n, r) {
  if (e.length === 0) return [];
  let i = [0];
  for (let e of t) {
    let t = i[i.length - 1];
    i.push(t + e.textLength);
  }
  return e.map((e, a) => {
    let o = t.slice(e.origStart, e.origEnd),
      s = n.slice(e.suggStart, e.suggEnd),
      c,
      l;
    if (o.length > 0) ((c = o[0].from), (l = o[o.length - 1].to));
    else {
      let n =
        e.origStart < t.length
          ? t[e.origStart].from
          : t.length > 0
            ? t[t.length - 1].to
            : r;
      ((c = n), (l = n));
    }
    let u = o.length > 0 ? A.fromArray(o.map((e) => e.node)) : null,
      d = s.length > 0 ? A.fromArray(s.map((e) => e.node)) : null,
      f = s.map((e) => ({ from: e.from, to: e.to }));
    return {
      from: c,
      to: l,
      originalFragment: u,
      suggestedFragment: d,
      suggestedNodeRanges: f,
      index: a,
      originalHighlight: null,
      suggestedHighlight: null,
      selectionStartOffset: i[e.origStart] ?? 0,
      selectionEndOffset: i[e.origEnd] ?? 0,
    };
  });
}
function _n({
  segmentStart: e,
  originalSize: t,
  suggestedSize: n,
  selectionStart: r,
  selectionEnd: i,
}) {
  if (t <= 0) return { originalHighlight: null, suggestedHighlight: null };
  let a = e,
    o = e + t,
    s = Math.max(a, r),
    c = Math.min(o, i);
  if (c <= s) return { originalHighlight: null, suggestedHighlight: null };
  let l = { from: s - a, to: c - a };
  if (n <= 0) return { originalHighlight: l, suggestedHighlight: null };
  let u = l.to - l.from,
    d = n - t,
    f = Ut(l.from, 0, Math.max(0, n)),
    p = Ut(f + Math.max(0, u + d), f, Math.max(f, n));
  return {
    originalHighlight: l,
    suggestedHighlight: p > f ? { from: f, to: p } : null,
  };
}
function vn(e, t, n, r, i, a) {
  let o = [];
  return (
    t && o.push(F.inline(t.from, t.to, { class: a })),
    r?.blockRanges.forEach((e) => {
      o.push(
        F.node(e.from, e.to, {
          "data-me-role": `sugg`,
          "data-magic-edit-committed-preview": `true`,
        }),
      );
    }),
    r?.highlightRanges.forEach((e) => {
      o.push(
        F.inline(e.from, e.to, { nodeName: `span`, "data-me-change": `delta` }),
      );
    }),
    i?.blockRanges.forEach((e) => {
      o.push(
        F.node(e.from, e.to, {
          "data-me-role": `sugg`,
          "data-me-id": i.magicEditId,
          "data-magic-edit-optimistic-preview": `true`,
        }),
      );
    }),
    i?.highlightRanges.forEach((e) => {
      o.push(
        F.inline(e.from, e.to, { nodeName: `span`, "data-me-change": `delta` }),
      );
    }),
    i?.deletionAnchors.forEach((e) => {
      o.push(
        F.widget(
          e,
          () => {
            let e = document.createElement(`span`);
            return (
              (e.dataset.meRole = `sugg`),
              (e.dataset.meId = i.magicEditId),
              (e.dataset.magicEditOptimisticAnchor = `true`),
              (e.style.cssText = `display:block;width:1px;height:0;pointer-events:none`),
              e
            );
          },
          { key: `${i.magicEditId}:deletion:${e}` },
        ),
      );
    }),
    n.forEach((e) => {
      e.segments.forEach((e) => {
        (e.originalHighlight &&
          o.push(
            F.inline(e.originalHighlight.from, e.originalHighlight.to, {
              nodeName: `span`,
              "data-me-change": `delta`,
            }),
          ),
          e.suggestedHighlight &&
            o.push(
              F.inline(e.suggestedHighlight.from, e.suggestedHighlight.to, {
                nodeName: `span`,
                "data-me-change": `delta`,
              }),
            ));
      });
    }),
    o.length === 0 ? p.empty : p.create(e, o)
  );
}
function yn(e) {
  return new y({
    key: e.pluginKey,
    state: {
      init: (t, n) => {
        let r = cn(n.doc);
        return {
          pinnedRange: null,
          entries: r,
          committedPreview: null,
          optimisticPreview: null,
          decorations: vn(n.doc, null, r, null, null, e.selectionClassName),
        };
      },
      apply(t, n, r, i) {
        let a = $t(t.mapping, n.pinnedRange),
          o = t.docChanged ? null : n.committedPreview,
          s = tn(t, n.optimisticPreview),
          c = new Map();
        n.entries.forEach((e, n) => {
          let r = new Map();
          (e.segments.forEach((e) => {
            r.set(e.index, {
              originalHighlight: en(t.mapping, e.originalHighlight),
              suggestedHighlight: en(t.mapping, e.suggestedHighlight),
            });
          }),
            c.set(n, r));
        });
        let l = t.getMeta(e.pluginKey),
          u = Xt(l) ? l : void 0;
        (u && u.setPinnedRange !== void 0 && (a = u.setPinnedRange),
          u?.removeEntryId && c.delete(u.removeEntryId),
          u && u.setCommittedPreview !== void 0 && (o = u.setCommittedPreview),
          u &&
            u.setOptimisticPreview !== void 0 &&
            (s = u.setOptimisticPreview));
        let d = cn(i.doc),
          f = new Map();
        d.forEach((e, t) => {
          if (u?.removeEntryId && u.removeEntryId === t) return;
          let n = c.get(t),
            r = e.segments.map((e) => {
              let t = n?.get(e.index),
                r = null;
              e.original &&
                (r = sn(
                  t?.originalHighlight ?? e.originalHighlight,
                  e.original,
                ));
              let i = null;
              return (
                e.suggested &&
                  (i = sn(
                    t?.suggestedHighlight ?? e.suggestedHighlight,
                    e.suggested,
                  )),
                {
                  index: e.index,
                  original: e.original,
                  suggested: e.suggested,
                  originalHighlight: r,
                  suggestedHighlight: i,
                  selectionStartOffset: e.selectionStartOffset,
                  selectionEndOffset: e.selectionEndOffset,
                }
              );
            });
          f.set(t, { id: e.id, from: e.from, to: e.to, segments: r });
        });
        let p = vn(i.doc, a, f, o, s, e.selectionClassName);
        return {
          pinnedRange: a,
          entries: f,
          committedPreview: o,
          optimisticPreview: s,
          decorations: p,
        };
      },
    },
    props: {
      decorations(t) {
        return e.pluginKey.getState(t)?.decorations ?? p.empty;
      },
    },
  });
}
function bn(e, t) {
  return { magicEditId: e, segmentIndices: [...t] };
}
function xn(e, t) {
  return t ? (e.pluginKey.getState(t.state) ?? null) : null;
}
function Sn(e, t) {
  let { from: n, to: r } = t.state.selection;
  if (n === r) return !1;
  let i = t.state.tr;
  return (
    i.setMeta(e.pluginKey, { setPinnedRange: { from: n, to: r } }),
    t.dispatch(i),
    !0
  );
}
function Cn(e, t) {
  let n = t.state.tr;
  (n.setMeta(e.pluginKey, { setPinnedRange: null }), t.dispatch(n));
}
function wn({ state: e, pmu: t, replacementDoc: n, selection: r }) {
  let i = Ut(r.from, 0, e.doc.content.size),
    a = Ut(r.to, i, e.doc.content.size),
    o = e.doc.slice(0, e.doc.content.size),
    s = new P(n.content, 0, 0),
    c = pn(o, 0, t, e.schema),
    l = mn(s, 0, t, e.schema),
    u = gn(hn(c, l), c, l, 0);
  if (u.length === 0) return null;
  let d = [],
    f = [];
  return {
    selectionStart: i,
    blockSegments: u.map((n) => {
      let { originalHighlight: r, suggestedHighlight: o } = _n({
          segmentStart: n.from,
          originalSize: n.originalFragment?.size ?? 0,
          suggestedSize: n.suggestedFragment?.size ?? 0,
          selectionStart: i,
          selectionEnd: a,
        }),
        s = un(e.schema, t, n.originalFragment ?? A.empty),
        c = un(e.schema, t, n.suggestedFragment ?? A.empty);
      return (
        d.push({
          segmentIndex: n.index,
          startIndex: dn(e.doc, t, n.from, 1),
          endIndex: dn(e.doc, t, n.to, -1),
          originalMarkdown: s,
          suggestedMarkdown: c,
        }),
        f.push({
          index: n.index,
          fromOffset: n.from,
          toOffset: n.to,
          originalNodeJsons: Wt(n.originalFragment),
          suggestedNodeJsons: Wt(n.suggestedFragment),
          originalSelectionFrom: r?.from ?? null,
          suggestedSelectionFrom: o?.from ?? null,
        }),
        { ...n, originalHighlight: r, suggestedHighlight: o }
      );
    }),
    segmentDiffs: d,
    sessionSegments: f,
  };
}
function Tn(e, t) {
  let n = [],
    r = [];
  return (
    e.forEach((e) => {
      if (
        (n.push(...e.suggestedNodeRanges),
        !e.suggestedHighlight || e.suggestedNodeRanges.length === 0)
      )
        return;
      let i = e.suggestedNodeRanges[0].from,
        a = Ut(i + 1 + e.suggestedHighlight.from, 0, t),
        o = Ut(i + 1 + e.suggestedHighlight.to, a, t);
      o > a && r.push({ from: a, to: o });
    }),
    { blockRanges: n, highlightRanges: r }
  );
}
function En(
  e,
  { view: t, pmu: r, magicEditId: i, replacementDoc: a, selection: o },
) {
  let { state: s } = t,
    c = nn(s.schema);
  if (!c) return !1;
  let l = wn({ state: s, pmu: r, replacementDoc: a, selection: o });
  if (!l) return !1;
  let u = s.tr,
    d = null,
    f = null;
  if (
    (l.blockSegments.forEach((e) => {
      let t = e.originalFragment?.size,
        n = e.suggestedFragment?.size,
        r = u.mapping.map(e.from, -1),
        a = t ? u.mapping.map(e.to, 1) : r,
        o = f != null && !t ? Math.max(r, f) : r,
        s = t ? a : o,
        l = e.suggestedFragment?.size ?? 0,
        p = [];
      if (t) {
        let t = c.originalType.create(
          {
            [z]: i,
            [W]: e.index,
            [K]: e.originalHighlight
              ? Math.floor(e.originalHighlight.from)
              : null,
            [X]: e.originalHighlight
              ? Math.floor(e.originalHighlight.to)
              : null,
            [G]: e.selectionStartOffset,
            [pe]: e.selectionEndOffset,
          },
          e.originalFragment,
        );
        p.push(t);
      }
      if (n) {
        let t = c.suggestedType.create(
          {
            [z]: i,
            [W]: e.index,
            [K]: e.suggestedHighlight
              ? Math.floor(e.suggestedHighlight.from)
              : null,
            [X]: e.suggestedHighlight
              ? Math.floor(e.suggestedHighlight.to)
              : null,
            [G]: e.selectionStartOffset,
            [pe]: e.selectionEndOffset,
          },
          e.suggestedFragment,
        );
        p.push(t);
      }
      if (p.length === 0) return;
      let m = new P(A.fromArray(p), 0, 0);
      if (
        ((u = u.replaceRange(o, s, m)),
        (f = o + p.reduce((e, t) => e + t.nodeSize, 0)),
        d == null && n && l > 0)
      ) {
        let e = o + (t ? p[0].nodeSize : 0);
        d = Math.min(u.doc.content.size, e + 1);
      }
    }),
    u.setMeta(`addToHistory`, !1),
    u.setMeta(Se, !0),
    u.setMeta(e.pluginKey, { setPinnedRange: null }),
    d != null)
  ) {
    let e = n.findFrom(u.doc.resolve(d), 1, !0) ?? n.near(u.doc.resolve(d), 1);
    u.setSelection(e);
  } else {
    let e = Ut(l.selectionStart, 0, u.doc.content.size),
      t = n.findFrom(u.doc.resolve(e), -1, !0) ?? n.near(u.doc.resolve(e), -1);
    u.setSelection(t);
  }
  return (
    u.scrollIntoView(),
    t.dispatch(u),
    e.sessionStore.update(i, {
      segmentDiffs: l.segmentDiffs,
      acceptedSegmentIndices: [],
      originalDocumentContent: s.doc.content,
      sessionSegments: l.sessionSegments,
      previewModel: bn(
        i,
        l.blockSegments.map((e) => e.index),
      ),
      lifecycle: `preview_staged`,
      status: `ready`,
    }),
    !0
  );
}
function Dn(
  e,
  { view: t, pmu: r, magicEditId: i, replacementDoc: a, selection: o },
) {
  let { state: s } = t,
    c = wn({ state: s, pmu: r, replacementDoc: a, selection: o });
  if (!c) return !1;
  let l = s.tr.replaceRange(0, s.doc.content.size, new P(a.content, 0, 0));
  ((l = x(l)),
    l.setMeta(Vn, !0),
    l.setMeta(Hn, `magic_edit`),
    l.setMeta(e.pluginKey, {
      setPinnedRange: null,
      setCommittedPreview: Tn(c.blockSegments, a.content.size),
    }));
  let u = c.blockSegments.find((e) => e.suggestedNodeRanges.length > 0)
      ?.suggestedNodeRanges[0],
    d = Ut(u ? u.from + 1 : c.selectionStart, 0, l.doc.content.size),
    f = n.findFrom(l.doc.resolve(d), 1, !0) ?? n.near(l.doc.resolve(d), 1);
  return (
    l.setSelection(f),
    l.scrollIntoView(),
    t.dispatch(l),
    e.sessionStore.update(i, {
      segmentDiffs: c.segmentDiffs,
      acceptedSegmentIndices: c.blockSegments.map((e) => e.index),
      originalDocumentContent: null,
      sessionSegments: c.sessionSegments,
      previewModel: null,
      lifecycle: `resolved`,
      status: `ready`,
    }),
    !0
  );
}
function On(
  e,
  {
    view: t,
    pmu: r,
    magicEditId: i,
    replacementDoc: a,
    selection: o,
    highlightRanges: s,
  },
) {
  let { state: c } = t,
    l = wn({ state: c, pmu: r, replacementDoc: a, selection: o });
  if (!l) return !1;
  let u = c.tr;
  try {
    for (let e of l.blockSegments) {
      let t = u.mapping.map(e.from, 1),
        n = e.from === e.to ? t : u.mapping.map(e.to, -1);
      u.replace(t, n, new P(e.suggestedFragment ?? A.empty, 0, 0));
    }
  } catch {
    return !1;
  }
  if (r.serialize(u.doc) !== r.serialize(a)) return !1;
  let d = c.schema.marks.startend;
  d != null && u.removeMark(0, u.doc.content.size, d);
  let f = Tn(l.blockSegments, u.doc.content.size),
    p = [];
  for (let e of f.blockRanges) {
    let t = u.doc.nodeAt(e.from);
    if (!t || t.nodeSize !== e.to - e.from) return !1;
    p.push({ ...e, node: t });
  }
  let m = l.blockSegments.map((e) => {
      let t = e.suggestedNodeRanges[0],
        n = e.suggestedNodeRanges.at(-1),
        r = t?.from ?? u.mapping.map(e.from, 1),
        i = n?.to ?? r;
      return {
        from: r,
        to: i,
        originalFragment: e.originalFragment ?? A.empty,
        suggestedFragment: u.doc.slice(r, i).content,
      };
    }),
    h = {
      magicEditId: i,
      blockRanges: p,
      highlightRanges: s ?? f.highlightRanges,
      originalSegments: m,
      deletionAnchors: m
        .filter((e) => e.suggestedFragment.size === 0)
        .map((e) => e.from),
    };
  ((u = x(u)),
    u.setMeta(Vn, !0),
    u.setMeta(Hn, `magic_edit`),
    u.setMeta(e.pluginKey, { setPinnedRange: null, setOptimisticPreview: h }));
  let g = p[0],
    _ = Ut(
      g ? g.from + 1 : u.mapping.map(l.selectionStart, 1),
      0,
      u.doc.content.size,
    );
  return (
    u.setSelection(
      n.findFrom(u.doc.resolve(_), 1, !0) ?? n.near(u.doc.resolve(_), 1),
    ),
    u.scrollIntoView(),
    t.dispatch(u),
    !t.state.doc.eq(u.doc) ||
    e.pluginKey.getState(t.state)?.optimisticPreview?.magicEditId !== i
      ? !1
      : (e.sessionStore.update(i, {
          segmentDiffs: l.segmentDiffs,
          acceptedSegmentIndices: [],
          originalDocumentContent: null,
          sessionSegments: l.sessionSegments,
          previewModel: bn(
            i,
            l.blockSegments.map((e) => e.index),
          ),
          lifecycle: `optimistic_preview`,
          status: `ready`,
        }),
        !0)
  );
}
function kn(e, t, n, r) {
  let i = e.pluginKey.getState(t.state)?.optimisticPreview;
  if (i?.magicEditId !== n) return !1;
  let a = t.state.tr;
  if (r === `keep`) {
    try {
      for (let e of [...i.originalSegments].reverse()) {
        if (!a.doc.slice(e.from, e.to).content.eq(e.suggestedFragment))
          return !1;
        a.replace(e.from, e.to, new P(e.originalFragment, 0, 0));
      }
    } catch {
      return !1;
    }
    ((a = x(a)),
      a.setMeta(Vn, !0),
      a.setMeta(Hn, `magic_edit`),
      a.scrollIntoView());
  } else (a.setMeta(`addToHistory`, !1), a.setMeta(Se, !0));
  return (
    a.setMeta(e.pluginKey, { setOptimisticPreview: null }),
    t.dispatch(a),
    e.pluginKey.getState(t.state)?.optimisticPreview?.magicEditId !== n &&
      (e.sessionStore.update(n, {
        acceptedSegmentIndices:
          r === `use` ? i.originalSegments.map((e, t) => t) : [],
        originalDocumentContent: null,
        previewModel: null,
        lifecycle: `resolved`,
      }),
      !0)
  );
}
function An(e, t) {
  if (!e.pluginKey.getState(t.state)?.committedPreview) return !1;
  let n = t.state.tr;
  return (
    n.setMeta(`addToHistory`, !1),
    n.setMeta(Se, !0),
    n.setMeta(e.pluginKey, { setCommittedPreview: null }),
    t.dispatch(n),
    !0
  );
}
function jn(e, t, n, r) {
  let i = [...n].sort((e, t) => e.fromOffset - t.fromOffset),
    a = [],
    o = 0;
  for (let n of i) {
    n.fromOffset > o &&
      t.cut(o, n.fromOffset).forEach((e) => {
        a.push(e);
      });
    let i = r.has(n.index)
      ? Gt(e, n.suggestedNodeJsons)
      : Gt(e, n.originalNodeJsons);
    (i != null &&
      i.size > 0 &&
      i.forEach((e) => {
        a.push(e);
      }),
      (o = n.toOffset));
  }
  return (
    o < t.size &&
      t.cut(o, t.size).forEach((e) => {
        a.push(e);
      }),
    A.fromArray(a)
  );
}
function Mn({ context: e, state: t, magicEditId: r }) {
  let { originalDocumentContent: i, sessionSegments: a } =
    e.sessionStore.read(r);
  if (!i) return null;
  let o = t.tr.replaceRange(0, t.doc.content.size, new P(i, 0, 0));
  (o.setMeta(`addToHistory`, !1),
    o.setMeta(Se, !0),
    o.setMeta(e.pluginKey, { setPinnedRange: null }));
  let s =
      a.length > 0
        ? [...a].sort((e, t) => e.fromOffset - t.fromOffset)[0]
        : null,
    c = Ut(
      (s?.fromOffset ?? 0) + (s?.originalSelectionFrom ?? 0),
      0,
      o.doc.content.size,
    ),
    l = n.findFrom(o.doc.resolve(c), -1, !0) ?? n.near(o.doc.resolve(c), -1);
  return (o.setSelection(l), o.scrollIntoView(), o);
}
function Nn({
  context: e,
  state: t,
  magicEditId: r,
  acceptedSegmentIndices: i,
}) {
  let { originalDocumentContent: a, sessionSegments: o } =
    e.sessionStore.read(r);
  if (!a || o.length === 0) return null;
  let s = new Set(i),
    c = jn(t.schema, a, o, s),
    l = t.tr.replaceRange(0, t.doc.content.size, new P(c, 0, 0));
  ((l = x(l)),
    l.setMeta(Vn, !0),
    l.setMeta(Hn, `magic_edit`),
    l.setMeta(e.pluginKey, { setPinnedRange: null, removeEntryId: r }));
  let u = o.find((e) => s.has(e.index)),
    d = Ut(
      (u?.fromOffset ?? 0) + (u?.suggestedSelectionFrom ?? 0),
      0,
      l.doc.content.size,
    ),
    f = n.findFrom(l.doc.resolve(d), -1, !0) ?? n.near(l.doc.resolve(d), -1);
  return (l.setSelection(f), l.scrollIntoView(), l);
}
function Pn(e, t, n) {
  let r = Mn({ context: e, state: t.state, magicEditId: n });
  return r ? (t.dispatch(r), !0) : !1;
}
function Fn(e, t, n, r) {
  if (r.length === 0) Pn(e, t, n);
  else {
    let i = Mn({ context: e, state: t.state, magicEditId: n });
    i &&
      (i.setMeta(Un, { magicEditId: n, acceptedSegmentIndices: r }),
      t.dispatch(i));
  }
  e.sessionStore.update(n, { previewModel: null, lifecycle: `resolved` });
}
function In(e, t, n, r) {
  let i = e.pluginKey.getState(t.state),
    a = e.sessionStore.read(n);
  if (!i) return;
  let o = i.entries.get(n);
  o &&
    Fn(
      e,
      t,
      n,
      r === `use`
        ? Array.from(
            new Set([
              ...a.acceptedSegmentIndices,
              ...o.segments.map((e) => e.index),
            ]),
          ).sort((e, t) => e - t)
        : a.acceptedSegmentIndices,
    );
}
function Ln(e, t, r, i, a) {
  let o = e.pluginKey.getState(t.state),
    s = e.sessionStore.read(r);
  if (!o) return !1;
  let c = o.entries.get(r);
  if (!c) return !1;
  let l = c.segments.find((e) => e.index === i);
  if (!l) return !1;
  let u =
      a === `use`
        ? Array.from(new Set([...s.acceptedSegmentIndices, i])).sort(
            (e, t) => e - t,
          )
        : s.acceptedSegmentIndices,
    d = c.segments.filter((e) => e.index !== i).map((e) => e.index);
  if (d.length === 0) return (Fn(e, t, r, u), !0);
  let f = t.state.doc,
    p = l.original ? f.nodeAt(l.original.pos) : null,
    m = l.suggested ? f.nodeAt(l.suggested.pos) : null;
  if (!p && !m) return !1;
  let h = Math.min(
      l.original?.pos ?? l.suggested?.pos ?? 0,
      l.suggested?.pos ?? l.original?.pos ?? 0,
    ),
    g = Math.max(
      l.original?.pos == null ? h : l.original.pos + (p?.nodeSize ?? 0),
      l.suggested?.pos == null ? h : l.suggested.pos + (m?.nodeSize ?? 0),
    ),
    _ = t.state.tr,
    v = _.mapping.map(h, -1),
    y = _.mapping.map(g, 1),
    b = (a === `keep` ? p : m)?.content ?? A.empty;
  _ = _.replaceRange(v, y, new P(b, 0, 0));
  let x = { setPinnedRange: null };
  (c.segments.length === 1 && (x.removeEntryId = r),
    _.setMeta(e.pluginKey, x),
    _.setMeta(`addToHistory`, !1),
    _.setMeta(Se, !0),
    a === `use` && e.sessionStore.update(r, { acceptedSegmentIndices: u }));
  let S = Math.min(_.doc.content.size, v),
    C = n.findFrom(_.doc.resolve(S), -1, !0) ?? n.near(_.doc.resolve(S), -1);
  return (
    _.setSelection(C),
    _.scrollIntoView(),
    t.dispatch(_),
    e.sessionStore.update(r, { previewModel: bn(r, d) }),
    !0
  );
}
function Rn(e, t) {
  let n = e.pluginKey.getState(t.state);
  if (!n) return !1;
  let { from: r, to: i } = t.state.selection;
  if (r === i) return !1;
  for (let e of n.entries.values()) if (r >= e.from && i <= e.to) return !0;
  return !1;
}
function zn(e, t) {
  return e.pluginKey.getState(t.state)?.pinnedRange ?? null;
}
function Bn({
  sessionStore: e,
  selectionClassName: t = `magic-edit-selection`,
}) {
  let n = new ne(`writingBlockMagicEdit`),
    r = { pluginKey: n, sessionStore: e, selectionClassName: t },
    i = (e, t, n, i) => Ln(r, e, t, n, i);
  return {
    writingBlockMagicEditPluginKey: n,
    createWritingBlockMagicEditPlugin: () => yn(r),
    getMagicEditPluginState: (e) => xn(r, e),
    pinMagicEditSelection: (e) => Sn(r, e),
    unpinMagicEditSelection: (e) => Cn(r, e),
    applyMagicEditDocumentDiff: (e) => En(r, e),
    applyOptimisticMagicEditDocumentDiff: (e) => On(r, e),
    resolveOptimisticMagicEdit: (e, t, n) => kn(r, e, t, n),
    commitMagicEditDocumentDiff: (e) => Dn(r, e),
    clearCommittedMagicEditPreviewDecorations: (e) => An(r, e),
    buildAcceptedMagicEditCommitTransaction: (e) => Nn({ context: r, ...e }),
    buildMagicEditResolveFollowupTransaction: (e, t) => {
      let n = Qt(e);
      return n == null
        ? null
        : Nn({
            context: r,
            state: t,
            magicEditId: n.magicEditId,
            acceptedSegmentIndices: n.acceptedSegmentIndices,
          });
    },
    restoreOriginalMagicEditDocument: (e, t) => Pn(r, e, t),
    applyMagicEditEntry: (e, t, n) => In(r, e, t, n),
    applyMagicEditSegmentAction: i,
    applyMagicEditSegment: i,
    isSelectionInsideMagicEdit: (e) => Rn(r, e),
    getPinnedRange: (e) => zn(r, e),
  };
}
var Vn, Hn, Un, Wn;
function Gn() {
  return (Gn = e(() => {
    (h(),
      re(),
      ie(),
      B(),
      D(),
      w(),
      _(),
      (Vn = `writingBlockAlwaysRecordInTrajectory`),
      (Hn = `writingBlockEditSource`),
      (Un = `writingBlockMagicEditResolveFollowup`),
      (Wn = /\s+(?=\r?\n|$)/gu));
  }))();
}
function Kn({
  editorView: e,
  enableAiTools: i,
  generatePluginState: a,
  isEditable: c,
  messageId: l,
  multiplayerSession: u,
  onTaskCheckboxToggled: d,
  onWriteLikeMeResult: f,
  serverConversationId: p,
  showMagicEditAction: h,
  variant: g,
  writingBlockId: _,
  writingBlockIndex: v,
}) {
  "use no forget";
  let y = b(),
    x = L(s),
    S = (0, Zn.useRef)(null),
    C = (0, Zn.useRef)(null),
    w = (0, Zn.useRef)(0),
    [E, D] = (0, Zn.useState)(``),
    [O, k] = (0, Zn.useState)(!1),
    [A, j] = (0, Zn.useState)(!1),
    [M, N] = (0, Zn.useState)(null),
    [P] = (0, Zn.useState)(Ht),
    [F] = (0, Zn.useState)(() => Bn({ sessionStore: P })),
    R = c && i,
    ee = U({ isMultiplayerImageSupportEnabled: u != null }),
    te = I(() => {
      x.get(T).danger(
        y.formatMessage({
          id: `chatgptConversations.writingBlock.aiRequestError`,
          defaultMessage: `ChatGPT couldn't update this writing block`,
          description: `Error toast shown when an AI generate or edit request fails for a ChatGPT writing block in Codex Apps.`,
        }),
        {
          errorAnalytics: {
            toastId: `chatgptConversations.writingBlock.aiRequestError`,
          },
        },
      );
    }),
    ne = I((e, t) =>
      r.safePost(`/conversation/message/writing-blocks/magic-edit`, {
        requestBody: e,
        signal: t.signal,
      }),
    ),
    z = I(() => {
      D(``);
    }),
    B = I((e) =>
      Ie({
        ...e,
        enableGenerate: i,
        getTransactionFollowup: F.buildMagicEditResolveFollowupTransaction,
        leadingPlugins: [
          ...(e.leadingPlugins ?? []),
          F.createWritingBlockMagicEditPlugin(),
        ],
        onGeneratePromptReset: z,
        onTaskCheckboxToggled: d,
      }),
    ),
    V = I((e, t) => (u == null ? null : Bt(u, e, t))),
    {
      cancelGenerate: H,
      isLoading: W,
      submitGenerate: G,
    } = it({
      captureInput: u == null ? void 0 : V,
      conversationId: p,
      executeRequest: ne,
      onError: te,
      onSessionStarted: N,
      optimisticPreviewEngine: u == null ? void 0 : F,
      pmu: ee,
      view: R ? e : null,
    }),
    K = $e({
      conversationId: p,
      executeRequest: ne,
      messageId: l,
      onError: ({ error: e, kind: n, magicEditId: r }) => {
        (N(null),
          te(),
          n === `request-failed` &&
            p != null &&
            t(x, oe, {
              conversationId: p,
              errorName: e instanceof Error ? e.name : `UnknownError`,
              magicEditId: r,
              messageId: l,
              writingBlockId: _,
              writingBlockIndex: v == null ? void 0 : String(v),
            }));
      },
      onSessionStarted: N,
      onSubmitted: ({ magicEditId: e, submissionSource: n }) => {
        p != null &&
          t(x, ye, {
            conversationId: p,
            magicEditId: e,
            messageId: l,
            submissionSource: n,
            writingBlockId: _,
            writingBlockIndex: v == null ? void 0 : String(v),
          });
      },
      pmu: ee,
      previewEngine: F,
      sessionStore: P,
      view: R ? e : null,
    }),
    { isLoading: q, submitMagicEdit: re } = K,
    J = I(() => {
      (K.cancelMagicEdit(), w.current++, j(!1), N(null));
    }),
    ie = I(() => {
      (W && H(), (q || A) && J());
    }),
    ae = (t) => {
      if (!K.applyMagicEditResult(t))
        return (N((e) => (e === t.magicEditId ? null : e)), !1);
      if (e == null || e.isDestroyed) return !1;
      let n = F.getMagicEditPluginState(e)?.entries.get(t.magicEditId);
      return (
        n != null &&
          n.segments.length > 0 &&
          n.segments.every((e) => e.suggested == null) &&
          (F.applyMagicEditEntry(e, t.magicEditId, `use`), N(null)),
        !0
      );
    };
  (0, Zn.useEffect)(
    () => () => {
      (H(), J());
    },
    [H, J],
  );
  let se = a?.input ?? null,
    Y = a?.suggestion?.id ?? null,
    de =
      M == null ||
      (u != null &&
        F.getMagicEditPluginState(e)?.optimisticPreview?.magicEditId !== M)
        ? null
        : P.read(M).previewModel,
    pe = u == null && M != null && P.read(M).lifecycle !== `resolved`,
    X = W || q || se != null || Y != null || de != null || pe,
    me = O || X,
    ve = () => {
      e != null && !e.isDestroyed && e.focus();
    },
    be = (r, i) => {
      if (r) {
        if (!R || X || e == null || e.isDestroyed) return;
        let n = qn(e.state);
        if (
          n == null ||
          (e.dispatch(e.state.tr.setSelection(n)), !F.pinMagicEditSelection(e))
        )
          return;
        ((C.current = e),
          e.dom.focus({ preventScroll: !0 }),
          p != null &&
            t(x, he, {
              conversationId: p,
              messageId: l,
              variant: g,
              writingBlockId: _,
            }),
          k(!0));
        return;
      }
      k(!1);
      let a = C.current;
      if (((C.current = null), a != null && !a.isDestroyed)) {
        F.unpinMagicEditSelection(a);
        let { state: e } = a;
        (a.dispatch(e.tr.setSelection(n.near(e.doc.resolve(e.selection.head)))),
          a.dom.ownerDocument.getSelection()?.removeAllRanges());
      }
      i?.cancelRequest !== !1 && J();
    },
    Se = async (t) => {
      if (!R || X || e == null || e.isDestroyed) return !1;
      let n = { from: 0, to: e.state.doc.content.size },
        r = await re({
          instruction: t,
          mode: `full-edit`,
          range: n,
          submissionSource: Ke.HEADER_COMPOSER,
        });
      return (
        r != null &&
        ae({
          magicEditId: r.magicEditId,
          range: n,
          replacement: r.replacements[0] ?? ``,
        })
      );
    },
    Ce = async () => {
      (await G(E)) && D(``);
    },
    we = async (t, n) => {
      if (!R || X || e == null || e.isDestroyed) return !1;
      let r = F.getPinnedRange(e) ?? n,
        i = await re({
          instruction: t,
          range: r,
          submissionSource: Ke.TOOLBAR,
        });
      return (
        i != null &&
        ae({
          magicEditId: i.magicEditId,
          range: r,
          replacement: i.replacements[0] ?? ``,
        })
      );
    },
    Te = async (t) => {
      if (!R || X || e == null || e.isDestroyed || A || f == null) return !1;
      let n = ++w.current,
        r = { from: 0, to: e.state.doc.content.size };
      j(!0);
      let i = await re({
        instruction: `Rewrite this using my writing style.`,
        mode: `full-edit`,
        personalizationEnabled: !0,
        range: r,
        submissionSource: Ke.HEADER_COMPOSER,
      });
      if (n !== w.current) return !1;
      j(!1);
      let a = i?.replacements[0];
      return i == null ||
        a == null ||
        !K.validateMagicEditResult({
          magicEditId: i.magicEditId,
          range: r,
          replacement: a,
        })
        ? !1
        : (J(), f(t, a));
    },
    Ee = () => {
      if ((H(), D(``), e == null || e.isDestroyed)) return;
      let t = xe.getState(e.state)?.input?.triggerPos;
      if ((_e(e), t != null)) {
        let { state: r } = e,
          i = r.doc.resolve(Math.max(0, Math.min(t, r.doc.content.size)));
        e.dispatch(r.tr.setSelection(n.findFrom(i, 1, !0) ?? n.near(i, 1)));
      }
      e.focus();
    },
    De = I(() => {
      (H(),
        J(),
        D(``),
        k(!1),
        (C.current = null),
        N(null),
        !(e == null || e.isDestroyed) &&
          (M != null &&
            (u == null
              ? F.applyMagicEditEntry(e, M, `keep`)
              : F.resolveOptimisticMagicEdit(e, M, `use`)),
          Y != null && ue(e, Y),
          se != null && _e(e),
          F.unpinMagicEditSelection(e)));
    }),
    Oe = () => {
      e == null || e.isDestroyed || Y == null || (ce(e, Y), e.focus());
    },
    ke = () => {
      e == null || e.isDestroyed || Y == null || (ue(e, Y), e.focus());
    },
    Ae = (n) => {
      e == null ||
        e.isDestroyed ||
        M == null ||
        (p != null &&
          t(x, n === `use` ? fe : ge, {
            conversationId: p,
            decisionSource: `toolbar`,
            magicEditId: M,
            messageId: l,
            writingBlockId: _,
            writingBlockIndex: v == null ? void 0 : String(v),
          }),
        u == null
          ? F.applyMagicEditEntry(e, M, n)
          : F.resolveOptimisticMagicEdit(e, M, n),
        N(null),
        e.focus());
    },
    je = y.formatMessage({
      id: `chatgptConversations.writingBlock.aiAccept`,
      defaultMessage: `Accept`,
      description: `Accessible label for accepting an AI writing block edit in Codex Apps.`,
    }),
    Me = y.formatMessage({
      id: `chatgptConversations.writingBlock.aiUndo`,
      defaultMessage: `Undo`,
      description: `Short button label below an AI edit or generation preview in a Codex Apps writing block. It discards the suggested changes and restores the previous text; it is separate from the editor's general undo history control.`,
    }),
    Ne = {
      accept: je,
      acceptAll: y.formatMessage({
        id: `chatgptConversations.writingBlock.aiAcceptAll`,
        defaultMessage: `Accept all`,
        description: `Button label for accepting all segments of an AI writing block edit in Codex Apps.`,
      }),
      reject: Me,
    };
  return {
    cancelPendingAiRequests: ie,
    createEditor: B,
    editorOverlays: (0, $.jsxs)($.Fragment, {
      children: [
        se != null && e != null
          ? (0, $.jsx)(Et, {
              anchorPos: se.anchorPos,
              editorRootRef: S,
              editorView: e,
              isLoading: W,
              labels: {
                cancel: y.formatMessage({
                  id: `chatgptConversations.writingBlock.generate.cancel`,
                  defaultMessage: `Cancel`,
                  description: `Accessible label for canceling an AI writing block generation request in Codex Apps.`,
                }),
                placeholder: y.formatMessage({
                  id: `chatgptConversations.writingBlock.generate.placeholder`,
                  defaultMessage: `Tell ChatGPT what to write`,
                  description: `Placeholder for the AI generation prompt in a ChatGPT writing block in Codex Apps.`,
                }),
                submit: y.formatMessage({
                  id: `chatgptConversations.writingBlock.generate.submit`,
                  defaultMessage: `Generate`,
                  description: `Accessible label for submitting an AI writing block generation request in Codex Apps.`,
                }),
              },
              onCancel: Ee,
              onChange: D,
              onSubmit: () => void Ce(),
              renderInput: Jn,
              renderPresentation: (e) =>
                (0, $.jsx)(`div`, {
                  className: `m-0 flex h-9 w-fit min-w-0 shrink items-center overflow-hidden rounded-xl [background-color:var(--oai-wb-surface-primary)] px-1 py-1 [box-shadow:var(--oai-wb-shadow-lg)]`,
                  children: e,
                }),
              value: E,
            })
          : null,
        de == null
          ? Y == null
            ? null
            : (0, $.jsx)(Nt, {
                activeEntryId: Y,
                editorRootRef: S,
                focusEditor: ve,
                fullscreenMode: !1,
                labels: Ne,
                onAccept: Oe,
                onReject: ke,
                suggestionsOnly: !0,
              })
          : (0, $.jsx)(Nt, {
              activeEntryId: M,
              editorRootRef: S,
              focusEditor: ve,
              fullscreenMode: !1,
              labels: Ne,
              onAccept: () => Ae(`use`),
              onReject: () => Ae(`keep`),
              suggestionsOnly: !0,
            }),
      ],
    }),
    editorRootRef: S,
    hasPendingAiEdits: W || q || Y != null || pe || A,
    onEditSelection: R ? we : void 0,
    onEditorKeyDownCapture: (e) => {
      O &&
        e.key === `Escape` &&
        (e.preventDefault(), e.stopPropagation(), be(!1));
    },
    onEditorPointerDownCapture: () => {
      O && be(!1);
    },
    headerMagicEditAction: h
      ? (0, $.jsx)(wt, {
          controls: {
            isComposerOpen: O,
            isInteractionDisabled: !R || X,
            onCancelComposerSubmit: J,
            onComposerOpenChange: be,
            onSubmitComposerInstruction: Se,
          },
          labels: {
            composerPlaceholder: y.formatMessage({
              id: `chatgptConversations.writingBlock.magicEdit.placeholder`,
              defaultMessage: `Ask for changes`,
              description: `Placeholder for the full-document AI edit composer in a ChatGPT writing block in Codex Apps.`,
            }),
            editButton: y.formatMessage({
              id: `chatgptConversations.writingBlock.magicEdit.button`,
              defaultMessage: `Edit`,
              description: `Visible label for opening AI editing in a ChatGPT writing block in Codex Apps.`,
            }),
            submitButton: y.formatMessage({
              id: `chatgptConversations.writingBlock.magicEdit.submit`,
              defaultMessage: `Submit edits`,
              description: `Accessible label for submitting a full-document AI edit in a ChatGPT writing block in Codex Apps.`,
            }),
          },
          renderEditIcon: Yn,
          renderSubmitIcon: Xn,
          renderSubmittingControl: ({ onCancel: e, size: t }) =>
            (0, $.jsxs)(m, {
              color: `ghost`,
              size: `icon`,
              uniform: !0,
              "aria-label": y.formatMessage({
                id: `chatgptConversations.writingBlock.magicEdit.cancel`,
                defaultMessage: `Cancel`,
                description: `Accessible label for canceling a full-document AI edit request in a ChatGPT writing block in Codex Apps.`,
              }),
              className: `relative`,
              onClick: e,
              style: { height: t, width: t },
              children: [
                (0, $.jsx)(o, { className: `size-5` }),
                (0, $.jsx)(le, { className: `absolute size-2` }),
              ],
            }),
          submitButtonClassName: `text-default`,
        })
      : null,
    isEditorInteractionDisabled: pe,
    isGenerateInputOpen: se != null,
    isHeaderComposerOpen: O,
    isHeaderInteractionDisabled: X,
    isHistoryInteractionDisabled: me,
    isWriteLikeMeSubmitting: A,
    magicEdit: { ...K, applyMagicEditResult: ae, cancelMagicEdit: J },
    onWriteLikeMeAction: R && f != null ? Te : void 0,
    previewEngine: F,
    resetAiTools: De,
    resetGeneratePrompt: z,
    submitHeaderMagicEdit: Se,
  };
}
function qn(e) {
  let { doc: t } = e,
    r = n.findFrom(t.resolve(0), 1, !0),
    i = n.findFrom(t.resolve(t.content.size), -1, !0);
  if (r == null || i == null) return null;
  let a = Math.min(r.from, i.to),
    o = Math.max(r.from, i.to);
  return a === o ? null : l.create(t, o, a);
}
function Jn({
  cancelAriaLabel: e,
  disabled: t,
  inputClassName: n,
  inputRef: r,
  isLoading: a,
  isSubmitDisabled: o,
  onCancel: s,
  onChange: c,
  onKeyDownCapture: l,
  onSubmit: d,
  placeholder: f,
  submitAriaLabel: p,
  value: h,
}) {
  return (0, $.jsxs)(`div`, {
    className: `relative min-w-[300px] flex-1`,
    children: [
      (0, $.jsx)(`input`, {
        ref: r,
        "aria-label": f,
        className: u(
          n,
          `mx-0 min-w-[300px] bg-transparent py-2 ps-2.5 pe-9 text-sm text-default outline-none placeholder:text-tertiary`,
        ),
        disabled: t,
        onChange: (e) => c(e.target.value),
        onKeyDownCapture: (e) => {
          (l(e),
            !(
              e.defaultPrevented ||
              e.key !== `Enter` ||
              e.nativeEvent.isComposing
            ) && (e.preventDefault(), e.stopPropagation(), !a && !o && d(e)));
        },
        placeholder: f,
        value: h,
      }),
      (0, $.jsx)(`div`, {
        className: `absolute end-1.5 top-1/2 flex -translate-y-1/2 items-center justify-center`,
        children: (0, $.jsx)(m, {
          "aria-label": a ? e : p,
          className: `shrink-0 rounded-full`,
          color: `accent`,
          size: `iconMd`,
          uniform: !0,
          disabled: !a && o,
          onClick: a ? s : d,
          children: a
            ? (0, $.jsx)(le, { className: `icon-xs` })
            : (0, $.jsx)(i, { className: `icon-xs` }),
        }),
      }),
    ],
  });
}
function Yn({ className: e }) {
  return (0, $.jsx)(N, { className: e.replace(`size-5`, ``) });
}
function Xn({ className: e }) {
  return (0, $.jsx)(i, { className: e });
}
var Zn, $;
function Qn() {
  return (Qn = e(() => {
    (ve(),
      me(),
      V(),
      Ye(),
      Gn(),
      Vt(),
      ot(),
      et(),
      jt(),
      Tt(),
      zt(),
      C(),
      M(),
      w(),
      (Zn = k()),
      g(),
      c(),
      v(),
      ee(),
      d(),
      S(),
      te(),
      be(),
      E(),
      f(),
      O(),
      Fe(),
      ($ = j()));
  }))();
}
export { Ke as a, Vt as i, Kn as n, Ye as o, Bt as r, Qn as t };
//# sourceMappingURL=chatgpt-writing-block-ai-tools-b8b7da5eeeda.js.map
