import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  ADt as n,
  CEt as r,
  COt as i,
  DG as a,
  Din as o,
  EEt as s,
  EOt as c,
  Ey as l,
  Fy as u,
  GJt as d,
  GS as f,
  HE as p,
  HMt as m,
  Hcn as h,
  IC as g,
  IF as _,
  KJt as v,
  KS as y,
  LC as b,
  ME as ee,
  NC as x,
  Nin as S,
  Ny as C,
  OG as w,
  OOt as T,
  Oin as E,
  PC as D,
  PE as O,
  PF as te,
  QT as k,
  R7t as A,
  RDt as j,
  Rin as ne,
  TDt as re,
  Ty as ie,
  US as M,
  Ucn as N,
  VE as P,
  WMt as ae,
  WS as F,
  XT as oe,
  YS as se,
  ZS as ce,
  _7t as le,
  _Yt as ue,
  cC as de,
  cfn as I,
  d6 as L,
  eC as R,
  eln as z,
  f7t as B,
  gC as fe,
  gYt as pe,
  i6 as V,
  jEt as H,
  jOt as me,
  kOt as he,
  m7t as ge,
  mC as _e,
  oC as U,
  pC as ve,
  r6 as ye,
  rZt as be,
  sfn as W,
  tC as G,
  tZt as xe,
  vYt as Se,
  vtt as Ce,
  xEt as we,
  y7t as K,
} from "./app-shared-122c56612a72.js";
import {
  $d as Te,
  BKt as Ee,
  BMt as De,
  FKt as Oe,
  GD as ke,
  H2t as Ae,
  HD as je,
  HKt as Me,
  IKt as Ne,
  JKt as q,
  Kg as Pe,
  LKt as J,
  MKt as Fe,
  UKt as Ie,
  V2t as Le,
  VKt as Re,
  VMt as ze,
  WD as Be,
  Wg as Ve,
  XS as He,
  YKt as Ue,
  Yln as We,
  ZKt as Ge,
  ZS as Ke,
  _on as qe,
  aO as Je,
  aqt as Ye,
  ef as Xe,
  ejn as Ze,
  eqt as Qe,
  iFn as $e,
  iO as et,
  ijn as tt,
  iqt as nt,
  jKt as rt,
  nR as it,
  nUt as at,
  njn as ot,
  qPn as st,
  qln as ct,
  rO as lt,
  rUt as ut,
  sO as dt,
  tR as ft,
  tjn as pt,
  uqt as mt,
  von as ht,
  zKt as gt,
} from "./app-initial-69cd8dbddec5.js";
import {
  A_ as _t,
  F_ as vt,
  H_ as yt,
  K_ as bt,
  M_ as xt,
  N_ as St,
  P_ as Ct,
  U_ as wt,
  W_ as Tt,
  j_ as Et,
  q_ as Dt,
} from "./app-primary-1a9a7a89414a.js";
import { n as Ot, t as kt } from "./gate-c0654fbd7860.js";
import { r as At, t as jt } from "./command-messages-bf5f2f8006f5.js";
import {
  n as Mt,
  t as Nt,
} from "./keyboard-shortcuts-search-input-506461fdb127.js";
import {
  a as Pt,
  n as Ft,
  r as It,
  t as Lt,
} from "./keyboard-shortcut-command-order-61fd44460f71.js";
import { n as Rt, t as zt } from "./settings-row-disclosure-e498c3db5b64.js";
function Bt(e) {
  let t = (0, Kt.c)(46),
    {
      command: n,
      presentation: r,
      description: i,
      isPending: a,
      keymapState: o,
      title: s,
      onBlur: c,
      onFocus: l,
      onUpdate: u,
    } = e,
    d = r === void 0 ? `codex` : r,
    f = ne(),
    p = n.id === `globalDictationHold` || n.id === `globalDictationSingleTap`,
    m = (0, qt.useId)(),
    g = (0, qt.useId)(),
    v = (0, qt.useId)(),
    y;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = new Map()), (t[0] = y))
    : (y = t[0]);
  let b = (0, qt.useRef)(y),
    T = (0, qt.useRef)(null),
    { platform: E } = w(),
    D = K(tt),
    O = K(_),
    te = ae(`1532120159`),
    [k, A] = (0, qt.useState)(null),
    [j, re] = (0, qt.useState)(null),
    ie;
  t[1] !== f || t[2] !== u
    ? ((ie = async function (e) {
        re(null);
        try {
          return (await u(e), !0);
        } catch (e) {
          let t = e;
          return (
            re(
              t instanceof Error
                ? t.message
                : f.formatMessage({
                    id: `settings.keyboardShortcuts.updateError`,
                    defaultMessage: `Failed to update shortcut`,
                    description: `Fallback error shown when updating an action shortcut fails`,
                  }),
            ),
            !1
          );
        }
      }),
      (t[1] = f),
      (t[2] = u),
      (t[3] = ie))
    : (ie = t[3]);
  let M = ie,
    N = Oe(n.id, o, E, d),
    P =
      n.id === `toggleSidebar` &&
      N.some((e) => ut(e.accelerator, `CmdOrCtrl+B`, E === `macOS`))
        ? (0, Y.jsx)(`span`, {
            className: `block`,
            children: (0, Y.jsx)(S, {
              id: `settings.keyboardShortcuts.sidebarBoldHintWithShortcut`,
              defaultMessage: `{shortcut} applies bold, except at the start of the composer where it toggles the sidebar`,
              description: `Explains that the secondary sidebar shortcut toggles the sidebar only with an unselected cursor at the beginning of the composer, and otherwise yields to rich-text bold formatting`,
              values: { shortcut: x(`CmdOrCtrl+B`, E === `macOS`) },
            }),
          })
        : null,
    F = d === `chatgpt` && n.id === `composer.submit`,
    oe;
  t[4] === n.id
    ? (oe = t[5])
    : ((oe = (e) => e.command === n.id), (t[4] = n.id), (t[5] = oe));
  let se = o.bindings.some(oe),
    ce =
      se && !(F && Me(N.map(Vt))) && (n.id !== `searchChats` || N.length > 0),
    le = Gt({
      commandId: n.id,
      hasCustomBinding: ce,
      keymapState: o,
      platform: E,
      shortcutEntries: N,
    }),
    ue = k?.mode === `append`,
    de = N.length === 0 ? [null] : N,
    I = ue && N.length > 0 ? [...N, null] : de,
    L,
    R;
  (t[6] === k
    ? ((L = t[7]), (R = t[8]))
    : ((L = () => {
        if (k != null || T.current == null) return;
        let { accelerator: e } = T.current;
        ((T.current = null),
          (b.current.get(e) ?? b.current.values().next().value)?.focus());
      }),
      (R = [k]),
      (t[6] = k),
      (t[7] = L),
      (t[8] = R)),
    (0, qt.useLayoutEffect)(L, R));
  let z = function (e) {
      (e || (T.current = null), A(null));
    },
    B = function (e, t) {
      let r = F && e === `Enter` && N.length <= 1;
      if (!r && t != null && Ut(t.accelerator, e, E === `macOS`)) {
        z(d === `chatgpt`);
        return;
      }
      let i = Ht({
        accelerator: e,
        commandId: n.id,
        intl: f,
        isUnifiedTabStripEnabled: O,
        keymapState: o,
        platform: E,
        presentation: d,
        registeredCommands: D,
        useMiniLanguage: te,
      });
      if (i != null) {
        A((e) => (e == null ? e : { ...e, conflictingCommandTitle: i }));
        return;
      }
      let a;
      a = r
        ? { type: `reset` }
        : k?.mode === `append`
          ? { type: `append`, accelerator: e }
          : t == null || (F && !se)
            ? { type: `set`, accelerator: e }
            : {
                type: `replace`,
                previousAccelerator: t.accelerator,
                accelerator: e,
              };
      let s = k == null ? null : { ...k, conflictingCommandTitle: null };
      (A(s),
        M(a).then((t) => {
          if (d === `chatgpt`) {
            if (!t) return;
            T.current != null && (T.current = { accelerator: e });
          }
          A((e) => (e === s ? null : e));
        }));
    };
  if (d === `chatgpt`) {
    let e;
    if (t[9] !== n.id || t[10] !== o.bindings) {
      let r;
      (t[12] === n.id
        ? (r = t[13])
        : ((r = (e) => e.command === n.id && e.key == null),
          (t[12] = n.id),
          (t[13] = r)),
        (e = o.bindings.some(r)),
        (t[9] = n.id),
        (t[10] = o.bindings),
        (t[11] = e));
    } else e = t[11];
    let r = e,
      i = r ? Oe(n.id, { ...o, bindings: [] }, E, d) : N,
      u = i.length === 0 ? [null] : i,
      p = k?.conflictingCommandTitle,
      h;
    t[14] !== p || t[15] !== j
      ? ((h =
          p == null
            ? j
            : (0, Y.jsx)(S, { ...Jt.conflict, values: { shortcut: p } })),
        (t[14] = p),
        (t[15] = j),
        (t[16] = h))
      : (h = t[16]);
    let _ = h,
      y;
    t[17] === c
      ? (y = t[18])
      : ((y = (e) => {
          (!(e.relatedTarget instanceof Node) ||
            !e.currentTarget.contains(e.relatedTarget)) &&
            c?.();
        }),
        (t[17] = c),
        (t[18] = y));
    let x;
    t[19] !== m || t[20] !== s || t[21] !== g
      ? ((x = (0, Y.jsx)(`label`, {
          id: m,
          className: `min-w-0 flex-1 cursor-interaction truncate text-sm leading-5 font-normal text-default select-none`,
          htmlFor: g,
          children: s,
        })),
        (t[19] = m),
        (t[20] = s),
        (t[21] = g),
        (t[22] = x))
      : (x = t[22]);
    let C;
    t[23] === P
      ? (C = t[24])
      : ((C =
          P == null
            ? null
            : (0, Y.jsx)(`div`, {
                className: `px-4 pb-2 text-xs text-secondary`,
                children: P,
              })),
        (t[23] = P),
        (t[24] = C));
    let w;
    return (
      t[25] !== v || t[26] !== _
        ? ((w =
            _ == null
              ? null
              : (0, Y.jsx)(`div`, {
                  id: v,
                  className: `px-4 pb-2 text-end text-xs text-danger`,
                  role: `alert`,
                  children: _,
                })),
          (t[25] = v),
          (t[26] = _),
          (t[27] = w))
        : (w = t[27]),
      (0, Y.jsxs)(`li`, {
        className: `scroll-mt-12 scroll-mb-24 border-b border-subtle last:border-b-0`,
        onBlurCapture: y,
        onFocusCapture: l,
        children: [
          (0, Y.jsxs)(`div`, {
            className: `flex min-h-12 items-center gap-2 py-2 ps-4 pe-3`,
            children: [
              (0, Y.jsx)(_e, {
                id: g,
                "aria-labelledby": m,
                checked: !r,
                disabled: a,
                onChange: (e) => {
                  if ((A(null), e))
                    for (let e of i) {
                      let t = Ht({
                        accelerator: e.accelerator,
                        commandId: n.id,
                        intl: f,
                        isUnifiedTabStripEnabled: O,
                        keymapState: o,
                        platform: E,
                        presentation: d,
                        registeredCommands: D,
                        useMiniLanguage: te,
                      });
                      if (t != null) {
                        re(f.formatMessage(Jt.conflict, { shortcut: t }));
                        return;
                      }
                    }
                  M({ type: e ? `reset` : `clear` });
                },
              }),
              x,
              (0, Y.jsx)(`div`, {
                className: `flex max-w-full shrink-0 flex-wrap items-center justify-end gap-1`,
                children: u.map((e) => {
                  let t = e?.accelerator ?? null;
                  return k != null && k.accelerator === t
                    ? (0, Y.jsx)(
                        `div`,
                        {
                          className: `w-40 max-w-full`,
                          children: (0, Y.jsx)(xt, {
                            allowsBareModifiers: !1,
                            onCapture: (t) => B(t, e),
                            onCancel: () => z(!0),
                            children: () =>
                              (0, Y.jsx)(ct, {
                                variant: `transparent`,
                                "data-codex-shortcut-capture": !0,
                                autoFocus: !0,
                                readOnly: !0,
                                "aria-busy": a,
                                "aria-describedby": _ == null ? void 0 : v,
                                "aria-invalid": _ != null || void 0,
                                "aria-label": f.formatMessage({
                                  id: `settings.keyboardShortcuts.editorLabel`,
                                  defaultMessage: `Press the new key sequence`,
                                  description: `Accessible label for the input capturing a replacement key combination in ChatGPT keyboard shortcut settings`,
                                }),
                                name: `keyboard-shortcut-capture`,
                                placeholder: f.formatMessage({
                                  id: `settings.keyboardShortcuts.editorPlaceholder`,
                                  defaultMessage: `Press key sequence`,
                                  description: `Placeholder in the keyboard shortcut capture input, prompting the user to press their new key combination`,
                                }),
                                value: ``,
                                onBlur: () => z(!1),
                                onKeyDown: (t) => {
                                  if (
                                    (t.preventDefault(),
                                    t.stopPropagation(),
                                    t.repeat)
                                  )
                                    return;
                                  if (
                                    t.key === `Escape` &&
                                    !t.altKey &&
                                    !t.ctrlKey &&
                                    !t.metaKey &&
                                    !t.shiftKey
                                  ) {
                                    z(!0);
                                    return;
                                  }
                                  if (a) return;
                                  let n = Ct(t.nativeEvent);
                                  n != null && B(n, e);
                                },
                              }),
                          }),
                        },
                        t ?? `unassigned`,
                      )
                    : (0, Y.jsx)(
                        ee,
                        {
                          ref: (e) => {
                            e == null
                              ? b.current.delete(t)
                              : b.current.set(t, e);
                          },
                          "aria-label": f.formatMessage(
                            {
                              id: `settings.keyboardShortcuts.changeSequence`,
                              defaultMessage: `Change key sequence for {shortcut}`,
                              description: `Accessible label on a keyboard shortcut button; shortcut is the name of the action whose key combination will be edited`,
                            },
                            { shortcut: s },
                          ),
                          color: `ghostSecondary`,
                          disabled: r || a,
                          radius: `full`,
                          size: `toolbar`,
                          onClick: () => {
                            (re(null),
                              (T.current = { accelerator: t }),
                              A({
                                accelerator: t,
                                conflictingCommandTitle: null,
                                mode: e == null ? `set` : `replace`,
                              }));
                          },
                          children:
                            e?.label ??
                            (0, Y.jsx)(S, {
                              id: `settings.keyboardShortcuts.none`,
                              defaultMessage: `none`,
                              description: `Placeholder key combination shown when a keyboard shortcut action has no binding`,
                            }),
                        },
                        t ?? `unassigned`,
                      );
                }),
              }),
            ],
          }),
          C,
          w,
        ],
      })
    );
  }
  let fe = C,
    pe = !p && `w-96`,
    V;
  t[28] === pe
    ? (V = t[29])
    : ((V = h(`flex max-w-full flex-col max-sm:w-full`, pe)),
      (t[28] = pe),
      (t[29] = V));
  let H = I.map((e, t) => {
      let r =
          k != null &&
          (k.mode === `append`
            ? e == null && t === N.length
            : k.accelerator === (e?.accelerator ?? null)),
        i = `${m}-binding-${t}`;
      return (0, Y.jsx)(
        _t,
        {
          accelerator: e?.accelerator ?? null,
          acceleratorLabel: e?.label ?? null,
          allowsBareModifiers: Ue(n),
          allowsSequences:
            n.kind === `webview` && !nt(n) && n.id !== `composer.submit`,
          ariaLabelledBy: i,
          canAppend: !nt(n),
          captureAriaLabel: f.formatMessage(
            {
              id: `settings.keyboardShortcuts.captureAriaLabel`,
              defaultMessage: `Shortcut capture for {commandTitle}`,
              description: `Aria label for the shortcut capture input for a command`,
            },
            { commandTitle: s },
          ),
          conflict: r ? k.conflictingCommandTitle : null,
          disabled: a,
          emptyLabel: p
            ? (0, Y.jsx)(S, {
                id: `settings.keyboardShortcuts.dictation.off`,
                defaultMessage: `Off`,
                description: `Status of a dictation shortcut that has no assigned key`,
              })
            : void 0,
          hotkeyName: s,
          isCapturing: r,
          valueLabelId: i,
          onCancelCapture: () => {
            A(null);
          },
          onCapture: (t) => {
            B(t, e);
          },
          onClear: () => {
            e != null && M({ type: `remove`, accelerator: e.accelerator });
          },
          onReset:
            t === le && ce
              ? () => {
                  M({ type: `reset` });
                }
              : void 0,
          onStartCapture: (t) => {
            (re(null),
              A({
                accelerator: t === `append` ? null : (e?.accelerator ?? null),
                conflictingCommandTitle: null,
                mode: t,
              }));
          },
        },
        `${n.id}-${e?.accelerator ?? `unassigned`}`,
      );
    }),
    me;
  t[30] !== m || t[31] !== H || t[32] !== V
    ? ((me = (0, Y.jsx)(`div`, {
        "aria-labelledby": m,
        className: V,
        role: `group`,
        children: H,
      })),
      (t[30] = m),
      (t[31] = H),
      (t[32] = V),
      (t[33] = me))
    : (me = t[33]);
  let he;
  t[34] !== i || t[35] !== j || t[36] !== P
    ? ((he =
        i !== `` || P != null || j != null
          ? (0, Y.jsxs)(Y.Fragment, {
              children: [
                i,
                P,
                j == null
                  ? null
                  : (0, Y.jsx)(`span`, {
                      className: `block text-xs text-danger`,
                      role: `alert`,
                      children: j,
                    }),
              ],
            })
          : void 0),
      (t[34] = i),
      (t[35] = j),
      (t[36] = P),
      (t[37] = he))
    : (he = t[37]);
  let ge;
  t[38] !== m || t[39] !== s
    ? ((ge = (0, Y.jsx)(`span`, {
        id: m,
        className: `block truncate`,
        children: s,
      })),
      (t[38] = m),
      (t[39] = s),
      (t[40] = ge))
    : (ge = t[40]);
  let U;
  return (
    t[41] !== fe || t[42] !== me || t[43] !== he || t[44] !== ge
      ? ((U = (0, Y.jsx)(fe, {
          className: `max-sm:flex-col max-sm:items-stretch max-sm:gap-2`,
          control: me,
          description: he,
          label: ge,
        })),
        (t[41] = fe),
        (t[42] = me),
        (t[43] = he),
        (t[44] = ge),
        (t[45] = U))
      : (U = t[45]),
    U
  );
}
function Vt(e) {
  let { accelerator: t } = e;
  return t;
}
function Ht({
  accelerator: e,
  commandId: t,
  intl: n,
  isUnifiedTabStripEnabled: r,
  keymapState: i,
  platform: a,
  presentation: o,
  registeredCommands: s,
  useMiniLanguage: c,
}) {
  let l = Ne(e, a);
  switch (l) {
    case `find`:
    case `findNext`:
    case `findPrevious`:
      return n.formatMessage(
        {
          id: `settings.keyboardShortcuts.fixedFindCommand`,
          defaultMessage: `{command, select, find {Find} findNext {Find Next} other {Find Previous}}`,
          description: `Fixed Find command title shown for a shortcut conflict`,
        },
        { command: l },
      );
  }
  for (let l of mt)
    if (
      !(
        !Ye(l) ||
        l.id === `findInThread` ||
        l.id === t ||
        (l.id === `toggleDebugModal` && Ze(s, l.id) === 0)
      ) &&
      !(
        q(l.id, t, e) &&
        (o === `chatgpt` ||
          e.toLowerCase() !== `enter` ||
          (l.id !== `composer.submit` && t !== `composer.submit`))
      ) &&
      Oe(l.id, i, a, o).some((t) => Wt(t.accelerator, e, a === `macOS`))
    )
      return jt(l, n, pt(s, l.id), c, r).title;
  return null;
}
function Ut(e, t, n) {
  return x(e, n) === x(t, n);
}
function Wt(e, t, n) {
  let r = g(e).map((e) => x(e, n)),
    i = g(t).map((e) => x(e, n)),
    a = Math.min(r.length, i.length);
  return (
    a > 0 &&
    (r.length === a || i.length === a) &&
    r.slice(0, a).every((e, t) => e === i[t])
  );
}
function Gt({
  commandId: e,
  hasCustomBinding: t,
  keymapState: n,
  platform: r,
  shortcutEntries: i,
}) {
  if (!t) return null;
  let a = Ge({
      commandId: e,
      windowType: `electron`,
      isMacOS: r === `macOS`,
      keymapState: { ...n, bindings: [] },
    }),
    o = i.findIndex((e, t) => e.accelerator !== a[t]);
  return o === -1 ? 0 : o;
}
var Kt, qt, Y, Jt;
function Yt() {
  return (Yt = e(() => {
    ((Kt = W()),
      N(),
      Ie(),
      B(),
      (qt = I()),
      E(),
      J(),
      ot(),
      At(),
      O(),
      We(),
      fe(),
      a(),
      Re(),
      D(),
      b(),
      at(),
      Et(),
      vt(),
      u(),
      St(),
      m(),
      te(),
      (Y = z()),
      (Jt = o({
        conflict: {
          id: `settings.keyboardShortcuts.conflict`,
          defaultMessage: `Already used by {shortcut}`,
          description: `Error in a keyboard shortcut row when the new key combination conflicts with another action; shortcut is that action's name`,
        },
      })));
  }))();
}
function Xt(e) {
  let t = (0, Zt.c)(12),
    { shortcut: n, singleTapShortcut: r, searching: i } = e,
    [a, o] = (0, Qt.useState)(!1),
    s = (0, Qt.useId)(),
    c = i ? r : null,
    l;
  t[0] !== s || t[1] !== a || t[2] !== i || t[3] !== r
    ? ((l =
        r != null && !i
          ? (0, X.jsx)(zt, {
              content: r,
              contentId: s,
              expanded: a,
              children: (0, X.jsx)(C, {
                control: null,
                size: `compact`,
                label: (0, X.jsxs)(ee, {
                  "aria-controls": s,
                  "aria-expanded": a,
                  color: `ghostTertiary`,
                  radius: `small`,
                  size: `inline`,
                  onClick: () => o(!a),
                  children: [
                    a ? (0, X.jsx)(V, {}) : (0, X.jsx)(L, {}),
                    (0, X.jsx)(S, {
                      id: `settings.keyboardShortcuts.dictation.advanced`,
                      defaultMessage: `Advanced`,
                      description: `Expands the optional single-tap dictation shortcut in keyboard shortcut settings`,
                    }),
                  ],
                }),
              }),
            })
          : null),
      (t[0] = s),
      (t[1] = a),
      (t[2] = i),
      (t[3] = r),
      (t[4] = l))
    : (l = t[4]);
  let u;
  t[5] !== n || t[6] !== c || t[7] !== l
    ? ((u = (0, X.jsxs)(ie, { children: [n, c, l] })),
      (t[5] = n),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u))
    : (u = t[8]);
  let d;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, X.jsx)(He.Footer, {
        children: (0, X.jsx)(S, {
          id: `settings.keyboardShortcuts.dictation.hint`,
          defaultMessage: `Works in any app. Press Esc to cancel a recording.`,
          description: `Explains that the dictation shortcuts work system-wide and Escape cancels recording`,
        }),
      })),
      (t[9] = d))
    : (d = t[9]);
  let f;
  return (
    t[10] === u
      ? (f = t[11])
      : ((f = (0, X.jsxs)(He, { className: `select-none`, children: [u, d] })),
        (t[10] = u),
        (t[11] = f)),
    f
  );
}
var Zt, Qt, X;
function $t() {
  return ($t = e(() => {
    ((Zt = W()), (Qt = I()), E(), O(), Ce(), Ke(), u(), Rt(), l(), (X = z()));
  }))();
}
var en;
function tn() {
  return (tn = e(() => {
    (E(),
      (en = o({
        title: {
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.title`,
          defaultMessage: `Open web link in default browser`,
          description: `Title of the modifier-click shortcut setting for opening a web link in the operating system's default browser`,
        },
        description: {
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.description`,
          defaultMessage: `Hold the assigned keys while clicking a web link to open it in your default system browser`,
          description: `Explanation of the shortcut that opens web links in the operating system's default browser when the selected keyboard modifiers are held while clicking`,
        },
        unassigned: {
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.unassigned`,
          defaultMessage: `Unassigned`,
          description: `Option for not assigning a modifier-click shortcut to open web links in the system browser`,
        },
        primary: {
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.primary`,
          defaultMessage: `{platform, select, macOS {⌘+Click} other {Ctrl+Click}}`,
          description: `Option for opening web links in the system browser by holding Command on macOS or Control on Windows and Linux while clicking`,
        },
        alt: {
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.alt`,
          defaultMessage: `{platform, select, macOS {⌥+Click} other {Alt+Click}}`,
          description: `Option for opening web links in the system browser by holding Option on macOS or Alt on Windows and Linux while clicking`,
        },
        "primary-shift": {
          id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.primaryShift`,
          defaultMessage: `{platform, select, macOS {⇧⌘+Click} other {Ctrl+Shift+Click}}`,
          description: `Option for opening web links in the system browser by holding Command and Shift on macOS or Control and Shift on Windows and Linux while clicking`,
        },
      })));
  }))();
}
function nn(e) {
  let t = (0, rn.c)(15),
    { platform: n, shortcut: r } = e,
    i = ge(d),
    a = (0, an.useId)(),
    [o, c] = (0, an.useState)(!1),
    [l, u] = (0, an.useState)(!1),
    f,
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Z.jsx)(S, { ...en.title })),
      (p = (0, Z.jsx)(S, { ...en.description })),
      (t[0] = f),
      (t[1] = p))
    : ((f = t[0]), (p = t[1]));
  let m;
  t[2] === l
    ? (m = t[3])
    : ((m = l
        ? (0, Z.jsx)(`span`, {
            className: `block text-danger`,
            role: `alert`,
            children: (0, Z.jsx)(S, {
              id: `settings.keyboardShortcuts.externalBrowserLinkShortcut.error`,
              defaultMessage: `Could not save shortcut preference`,
              description: `Error when saving the modifier-click shortcut for opening web links in the system browser fails`,
            }),
          })
        : null),
      (t[2] = l),
      (t[3] = m));
  let h;
  t[4] === m
    ? (h = t[5])
    : ((h = (0, Z.jsxs)(Z.Fragment, { children: [p, m] })),
      (t[4] = m),
      (t[5] = h));
  let g;
  t[6] !== n || t[7] !== o || t[8] !== i || t[9] !== r || t[10] !== a
    ? ((g = (e) =>
        (0, Z.jsx)(`div`, {
          className: `flex w-96 max-w-full max-sm:w-full`,
          children: (0, Z.jsx)(U, {
            align: `end`,
            triggerButton: (0, Z.jsxs)(ee, {
              ...e,
              className: `-ms-[calc(var(--spacing-button-toolbar-inline)+1px)]`,
              "aria-labelledby": [e[`aria-labelledby`], a].join(` `),
              color: `ghostSecondary`,
              disabled: o,
              radius: `large`,
              size: `toolbar`,
              children: [
                (0, Z.jsx)(`span`, {
                  id: a,
                  children: (0, Z.jsx)(S, {
                    ...en[r],
                    values: { platform: n },
                  }),
                }),
                (0, Z.jsx)(ye, { className: `text-tertiary` }),
              ],
            }),
            children: (0, Z.jsx)(de.RadioGroup, {
              value: r,
              children: be.map((e) =>
                (0, Z.jsx)(
                  de.RadioItem,
                  {
                    value: e,
                    onSelect: () => {
                      e !== r &&
                        (c(!0),
                        u(!1),
                        s(i, xe.externalBrowserLinkShortcut, e)
                          .catch(() => u(!0))
                          .finally(() => c(!1)));
                    },
                    children: (0, Z.jsx)(S, {
                      ...en[e],
                      values: { platform: n },
                    }),
                  },
                  e,
                ),
              ),
            }),
          }),
        })),
      (t[6] = n),
      (t[7] = o),
      (t[8] = i),
      (t[9] = r),
      (t[10] = a),
      (t[11] = g))
    : (g = t[11]);
  let _;
  return (
    t[12] !== h || t[13] !== g
      ? ((_ = (0, Z.jsx)(C, {
          className: `select-none max-sm:flex-col max-sm:items-stretch max-sm:gap-2`,
          label: f,
          description: h,
          control: g,
        })),
        (t[12] = h),
        (t[13] = g),
        (t[14] = _))
      : (_ = t[14]),
    _
  );
}
var rn, an, Z;
function on() {
  return (on = e(() => {
    ((rn = W()),
      Ie(),
      B(),
      Se(),
      (an = I()),
      E(),
      O(),
      ve(),
      Ce(),
      v(),
      r(),
      u(),
      tn(),
      (Z = z()));
  }))();
}
var sn;
function cn() {
  return (cn = e(() => {
    (E(),
      (sn = o({
        title: {
          id: `settings.keyboardShortcuts.numberTarget.title`,
          defaultMessage: `Number shortcuts`,
          description: `Label for the setting that swaps number-key shortcuts between chats and tabs`,
        },
        sidebar: {
          id: `settings.keyboardShortcuts.numberTarget.sidebarWithShortcut`,
          defaultMessage: `{primary}1-9 for Chats`,
          description: `Option for using primary number shortcuts to select chats in the sidebar; primary is the Command symbol on macOS or Ctrl+ elsewhere`,
        },
        tabs: {
          id: `settings.keyboardShortcuts.numberTarget.tabsWithShortcut`,
          defaultMessage: `{primary}1-9 for Tabs`,
          description: `Option for using primary number shortcuts to select tabs in the current chat; primary is the Command symbol on macOS or Ctrl+ elsewhere`,
        },
        chatsPrimary: {
          id: `settings.keyboardShortcuts.numberTarget.chatsPrimary`,
          defaultMessage: `Use {primary}1–9 to switch chats and {secondary}1–9 to switch tabs`,
          description: `Explanation when primary number shortcuts select sidebar chats; primary is Command on macOS or Control elsewhere, secondary is Control on macOS or Alt elsewhere`,
        },
        tabsPrimary: {
          id: `settings.keyboardShortcuts.numberTarget.tabsPrimary`,
          defaultMessage: `Use {primary}1–9 to switch tabs and {secondary}1–9 to switch chats`,
          description: `Explanation when primary number shortcuts select tabs in the current chat; primary is Command on macOS or Control elsewhere, secondary is Control on macOS or Alt elsewhere`,
        },
      })));
  }))();
}
function ln() {
  let e = (0, un.c)(25),
    t = ge(d),
    { platform: n } = w(),
    r = n === `macOS` ? `⌘` : `Ctrl+`,
    i = H(xe.primaryNumberShortcutTarget),
    { data: a } = K(Fe),
    [o, c] = (0, dn.useState)(!1),
    [l, u] = (0, dn.useState)(!1),
    f;
  e[0] !== a || e[1] !== n || e[2] !== i
    ? ((f =
        a != null &&
        Qe({
          keymapState: { ...a, primaryNumberShortcutTarget: i },
          isMacOS: n === `macOS`,
        })),
      (e[0] = a),
      (e[1] = n),
      (e[2] = i),
      (e[3] = f))
    : (f = e[3]);
  let p = f,
    m;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Q.jsx)(S, { ...sn.title })), (e[4] = m))
    : (m = e[4]);
  let h;
  e[5] === l
    ? (h = e[6])
    : ((h = l
        ? (0, Q.jsx)(`span`, {
            className: `block text-danger`,
            role: `alert`,
            children: (0, Q.jsx)(S, {
              id: `settings.keyboardShortcuts.numberTarget.error`,
              defaultMessage: `Could not save shortcut preference`,
              description: `Error when saving the numbered navigation shortcut preference fails`,
            }),
          })
        : null),
      (e[5] = l),
      (e[6] = h));
  let g;
  e[7] !== n || e[8] !== r || e[9] !== i
    ? ((g =
        i === `sidebar`
          ? (0, Q.jsx)(S, {
              ...sn.chatsPrimary,
              values: { primary: r, secondary: n === `macOS` ? `⌃` : `Alt+` },
            })
          : (0, Q.jsx)(S, {
              ...sn.tabsPrimary,
              values: { primary: r, secondary: n === `macOS` ? `⌃` : `Alt+` },
            })),
      (e[7] = n),
      (e[8] = r),
      (e[9] = i),
      (e[10] = g))
    : (g = e[10]);
  let _;
  e[11] === p
    ? (_ = e[12])
    : ((_ = p
        ? (0, Q.jsx)(`span`, {
            className: `block`,
            children: (0, Q.jsx)(S, {
              id: `settings.keyboardShortcuts.numberTarget.conflict`,
              defaultMessage: `Some number shortcuts are already assigned to other actions`,
              description: `Notice shown only when existing custom shortcuts override one or more chat or tab number shortcuts in the selected layout`,
            }),
          })
        : null),
      (e[11] = p),
      (e[12] = _));
  let v;
  e[13] !== h || e[14] !== g || e[15] !== _
    ? ((v = (0, Q.jsxs)(Q.Fragment, { children: [h, g, ` `, _] })),
      (e[13] = h),
      (e[14] = g),
      (e[15] = _),
      (e[16] = v))
    : (v = e[16]);
  let y;
  e[17] !== r || e[18] !== o || e[19] !== t || e[20] !== i
    ? ((y = (e) =>
        (0, Q.jsx)(U, {
          align: `end`,
          triggerButton: (0, Q.jsx)(je, {
            ...e,
            disabled: o,
            children: (0, Q.jsx)(S, { ...sn[i], values: { primary: r } }),
          }),
          children: (0, Q.jsx)(de.RadioGroup, {
            value: i,
            children: [`tabs`, `sidebar`].map((e) =>
              (0, Q.jsx)(
                de.RadioItem,
                {
                  value: e,
                  onSelect: () => {
                    (c(!0),
                      u(!1),
                      s(t, xe.primaryNumberShortcutTarget, e)
                        .catch(() => u(!0))
                        .finally(() => c(!1)));
                  },
                  children: (0, Q.jsx)(S, { ...sn[e], values: { primary: r } }),
                },
                e,
              ),
            ),
          }),
        })),
      (e[17] = r),
      (e[18] = o),
      (e[19] = t),
      (e[20] = i),
      (e[21] = y))
    : (y = e[21]);
  let b;
  return (
    e[22] !== v || e[23] !== y
      ? ((b = (0, Q.jsx)(C, { label: m, description: v, control: y })),
        (e[22] = v),
        (e[23] = y),
        (e[24] = b))
      : (b = e[24]),
    b
  );
}
var un, dn, Q;
function fn() {
  return (fn = e(() => {
    ((un = W()),
      Ie(),
      B(),
      Se(),
      (dn = I()),
      E(),
      J(),
      ve(),
      a(),
      v(),
      r(),
      u(),
      ke(),
      cn(),
      (Q = z()));
  }))();
}
function pn(e) {
  let t = (0, Tn.c)(115),
    { embedded: n, presentation: r } = e,
    a = n !== void 0 && n,
    o = ge(d),
    c = K(ht),
    l = r == null ? c === `work` : r === `chatgpt`,
    u = ne(),
    { platform: f } = w(),
    p = ue(),
    m = K(re),
    g = K(j),
    v = K(tt),
    y = ae(kt),
    b = me(),
    C;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { name: `dictation.global` }), (t[0] = C))
    : (C = t[0]);
  let { isCapable: E } = le(P, C),
    D;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = { name: `automations.local` }), (t[1] = D))
    : (D = t[1]);
  let O = le(P, D).isCapable,
    te;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = { name: `automations.cloud` }), (t[2] = te))
    : (te = t[2]);
  let k = le(P, te).isCapable,
    A;
  t[3] === E ? (A = t[4]) : ((A = { enabled: E }), (t[3] = E), (t[4] = A));
  let { data: M } = K(yt, A),
    N = ae(`1372061905`),
    F = K(_),
    se = K(st),
    ce = ae(`1532120159`),
    de = ze(),
    I = Ze(v, `toggleDebugModal`) > 0,
    L = Ae(),
    [R, z] = (0, En.useState)(``),
    [B, fe] = (0, En.useState)(!1),
    [pe, V] = (0, En.useState)(!1),
    [H, he] = (0, En.useState)(!1),
    [_e, U] = (0, En.useState)(null),
    [ve, ye] = (0, En.useState)(null),
    be = K(On),
    W = be != null,
    G = K(rt),
    Se;
  t[5] !== b || t[6] !== p
    ? ((Se = {
        onSuccess: (e, t) => {
          let { commandId: n } = t,
            r = i(`codex-command-keymap-state`);
          p.setQueryData(r, e);
          let a = [r];
          (n === `hotkeyWindow` && a.push(Ve),
            a.push(i(`global-dictation-hotkey-state`)),
            Promise.all(a.map((e) => b(e))));
        },
      }),
      (t[5] = b),
      (t[6] = p),
      (t[7] = Se))
    : (Se = t[7]);
  let Ce = T(`set-codex-command-keybinding`, Se),
    we;
  t[8] !== b || t[9] !== p
    ? ((we = {
        onSuccess: (e) => {
          let t = i(`codex-command-keymap-state`);
          (p.setQueryData(t, e),
            Promise.all(
              [t, Ve, i(`global-dictation-hotkey-state`)].map((e) => b(e)),
            ));
        },
      }),
      (t[8] = b),
      (t[9] = p),
      (t[10] = we))
    : (we = t[10]);
  let De = T(`reset-codex-command-keybindings`, we),
    ke;
  t[11] !== M || t[12] !== E
    ? ((ke = E && Tt(M)), (t[11] = M), (t[12] = E), (t[13] = ke))
    : (ke = t[13]);
  let je = ke,
    Ne,
    q,
    Pe,
    J,
    Fe;
  if (
    t[14] !== I ||
    t[15] !== m ||
    t[16] !== a ||
    t[17] !== be ||
    t[18] !== y ||
    t[19] !== ve ||
    t[20] !== je ||
    t[21] !== u ||
    t[22] !== l ||
    t[23] !== k ||
    t[24] !== W ||
    t[25] !== N ||
    t[26] !== O ||
    t[27] !== ce ||
    t[28] !== de ||
    t[29] !== H ||
    t[30] !== B ||
    t[31] !== se ||
    t[32] !== F ||
    t[33] !== G ||
    t[34] !== f ||
    t[35] !== L ||
    t[36] !== v ||
    t[37] !== De ||
    t[38] !== o ||
    t[39] !== R ||
    t[40] !== Ce ||
    t[41] !== g
  ) {
    let e;
    t[47] !== I ||
    t[48] !== m ||
    t[49] !== y ||
    t[50] !== je ||
    t[51] !== l ||
    t[52] !== k ||
    t[53] !== N ||
    t[54] !== O ||
    t[55] !== de ||
    t[56] !== se ||
    t[57] !== F ||
    t[58] !== G ||
    t[59] !== f ||
    t[60] !== L ||
    t[61] !== v ||
    t[62] !== g
      ? ((e = (e) =>
          (!l || Ee(e) != null) &&
          ((e.id !== `git.toggleBlame` && e.id !== `meetings.takeNotes`) ||
            Ze(v, e.id) > 0) &&
          Pt(e, {
            allowDebugMenu: I,
            codexLocal: m || !1,
            fileLanguageFeaturesEnabled: y,
            isAutomationsEnabled: O || k,
            modeSwitchAvailable: Ze(v, e.id) > 0,
            isGlobalDictationEnabled: je,
            isHotkeyWindowEnabled: N,
            isUnifiedTabStripEnabled: F,
            isSidebarCollapsible: se,
            isPriorityFilterEnabled: L,
            isRealtimeVoiceCommandEnabled:
              de || (e.id === `realtimeVoice` && Oe(e.id, G, f).length > 0),
            workLocal: g,
          })),
        (t[47] = I),
        (t[48] = m),
        (t[49] = y),
        (t[50] = je),
        (t[51] = l),
        (t[52] = k),
        (t[53] = N),
        (t[54] = O),
        (t[55] = de),
        (t[56] = se),
        (t[57] = F),
        (t[58] = G),
        (t[59] = f),
        (t[60] = L),
        (t[61] = v),
        (t[62] = g),
        (t[63] = e))
      : (e = t[63]);
    let n;
    t[64] !== u || t[65] !== ce || t[66] !== F || t[67] !== v
      ? ((n = (e) => ({
          command: e,
          title: jt(e, u, pt(v, e.id), ce, F).title,
        })),
        (t[64] = u),
        (t[65] = ce),
        (t[66] = F),
        (t[67] = v),
        (t[68] = n))
      : (n = t[68]);
    let r;
    t[69] === l
      ? (r = t[70])
      : ((r = (e, t) =>
          l
            ? gt.findIndex((t) => {
                let { commandId: n } = t;
                return n === e.command.id;
              }) -
              gt.findIndex((e) => {
                let { commandId: n } = e;
                return n === t.command.id;
              })
            : Lt(e.command, t.command)),
        (t[69] = l),
        (t[70] = r));
    let i = Dn.filter(e).map(n).sort(r),
      c = R.trim();
    Fe =
      F &&
      !B &&
      (c.length === 0 ||
        Object.values(sn).some(
          (e) =>
            it(
              u.formatMessage(e, {
                primary: f === `macOS` ? `⌘` : `Ctrl+`,
                secondary: f === `macOS` ? `⌃` : `Alt+`,
              }),
              c,
            ) > 0,
        ));
    let d =
        !l &&
        W &&
        !B &&
        (c.length === 0 ||
          [en.title, en.description, en[be]].some(
            (e) => it(u.formatMessage(e, { platform: f }), c) > 0,
          )),
      p =
        c.length === 0
          ? i
          : i.filter((e) => {
              let { command: t, title: n } = e,
                r = jt(t, u, pt(v, t.id), ce, F).description;
              return B
                ? Oe(t.id, G, f, l ? `chatgpt` : `codex`).some((e) => {
                    let { label: t } = e;
                    return Cn(t, c);
                  })
                : [t.id, n, r].some((e) => it(e, c) > 0);
            }),
      _ = p.findIndex(xn),
      b;
    t[71] !== be || t[72] !== f || t[73] !== d
      ? ((b = d
          ? (0, $.jsx)($.Fragment, {
              children: (0, $.jsx)(nn, { platform: f, shortcut: be }),
            })
          : null),
        (t[71] = be),
        (t[72] = f),
        (t[73] = d),
        (t[74] = b))
      : (b = t[74]);
    let C = b;
    Pe =
      G == null
        ? null
        : (0, $.jsx)(Nt, {
            autoFocus: B,
            isSearchingByKeystrokes: B,
            trailingContent: (0, $.jsx)(oe, {
              tooltipContent: (0, $.jsx)(S, {
                id: `settings.keyboardShortcuts.searchByKeystrokes.tooltip`,
                defaultMessage: `Search by keystrokes`,
                description: `Tooltip label for the keyboard shortcut search mode button`,
              }),
              children: (0, $.jsx)(ee, {
                "aria-label": u.formatMessage({
                  id: `settings.keyboardShortcuts.searchByKeystrokes.ariaLabel`,
                  defaultMessage: `Search by keystrokes`,
                  description: `Accessible label for the keyboard shortcut search mode button`,
                }),
                "aria-pressed": B,
                color: B ? `secondary` : `ghost`,
                size: `toolbar`,
                uniform: !0,
                onMouseDown: bn,
                onClick: () => {
                  (z(``), fe(yn));
                },
                children: (0, $.jsx)(bt, { className: `icon-sm` }),
              }),
            }),
            value: R,
            onKeyDown: B
              ? (e) => {
                  if (e.repeat) return;
                  if (
                    (e.preventDefault(),
                    e.stopPropagation(),
                    e.key === `Escape` &&
                      !e.altKey &&
                      !e.ctrlKey &&
                      !e.metaKey &&
                      !e.shiftKey)
                  ) {
                    (z(``), fe(!1));
                    return;
                  }
                  let t = Ct(e.nativeEvent);
                  if (t != null) {
                    let e = x(t, f === `macOS`, f === `linux`),
                      n = R.length === 0 ? e : `${R} ${e}`,
                      r =
                        R.length > 0 &&
                        i.some((e) => {
                          let { command: t } = e;
                          return Oe(t.id, G, f, l ? `chatgpt` : `codex`).some(
                            (e) => {
                              let { label: t } = e;
                              return Cn(t, n);
                            },
                          );
                        });
                    z(r ? n : e);
                  }
                }
              : void 0,
            onValueChange: z,
          });
    let w;
    t[75] !== G || t[76] !== f
      ? ((w = (e) => {
          let { command: t } = e;
          return (
            G?.bindings.some((e) => e.command === t.id) &&
            !(t.id === `composer.submit` && Me(Oe(t.id, G, f).map(vn)))
          );
        }),
        (t[75] = G),
        (t[76] = f),
        (t[77] = w))
      : (w = t[77]);
    let T = i.filter(w),
      E;
    t[78] === ve
      ? (E = t[79])
      : ((E = (e) => {
          let { command: t } = e;
          return t.id === ve;
        }),
        (t[78] = ve),
        (t[79] = E));
    let D = T.find(E),
      te = D == null ? T : [D],
      A = l
        ? T.length > 0
        : G != null &&
          (G.bindings.length > 0 ||
            (W && be !== xe.externalBrowserLinkShortcut.default));
    ((Ne = async function () {
      if (!H) {
        (U(null), he(!0));
        try {
          if (l)
            for (let { command: e } of te)
              await Ce.mutateAsync({
                commandId: e.id,
                update: { type: `reset` },
              });
          else
            await Promise.all([
              De.mutateAsync(void 0),
              W
                ? s(
                    o,
                    xe.externalBrowserLinkShortcut,
                    xe.externalBrowserLinkShortcut.default,
                  )
                : void 0,
            ]);
          V(!1);
        } catch (e) {
          let t = e;
          U(
            t instanceof Error
              ? t.message
              : u.formatMessage({
                  id: `settings.keyboardShortcuts.resetAllError`,
                  defaultMessage: `Failed to reset keyboard shortcuts`,
                  description: `Fallback error shown when resetting all customized keyboard shortcuts fails`,
                }),
          );
        }
        he(!1);
      }
    }),
      (q =
        l || A
          ? (0, $.jsx)(ee, {
              color: l ? `primary` : `secondary`,
              disabled: H || !A,
              radius: l ? `full` : `default`,
              size: l ? `dialogAction` : `toolbar`,
              onClick: () => {
                (U(null), l ? Ne() : V(!0));
              },
              children: l
                ? (0, $.jsx)(S, {
                    id: `settings.keyboardShortcuts.restoreDefaults`,
                    defaultMessage: `Restore defaults`,
                    description: `Button in ChatGPT keyboard shortcut settings and help that restores the displayed actions to their default key bindings`,
                  })
                : (0, $.jsx)(S, {
                    id: `settings.keyboardShortcuts.resetAll`,
                    defaultMessage: `Reset all to defaults`,
                    description: `Button label to reset all customized keyboard shortcuts to their defaults`,
                  }),
            })
          : null));
    let j =
        G == null
          ? null
          : p.map((e) => {
              let { command: t, title: n } = e;
              return {
                commandId: t.id,
                section: Ee(t),
                content: (0, $.jsx)(
                  Bt,
                  {
                    command: t,
                    presentation: l ? `chatgpt` : `codex`,
                    description: l
                      ? ``
                      : jt(t, u, pt(v, t.id), ce, F).description,
                    isPending: Ce.isPending || H,
                    keymapState: G,
                    title: n,
                    onBlur: () => ye((e) => (e === t.id ? null : e)),
                    onFocus: () => ye(t.id),
                    onUpdate: async (e) => {
                      await Ce.mutateAsync({ commandId: t.id, update: e });
                    },
                  },
                  t.id,
                ),
              };
            }),
      ne = j?.find(_n),
      re = j?.find(gn),
      M = j?.filter(hn),
      P = [`composer`, `thread`, `app`];
    if (j == null) {
      let e;
      (t[80] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(lt, {
            children: (0, $.jsx)(S, {
              id: `settings.keyboardShortcuts.loading`,
              defaultMessage: `Loading shortcuts…`,
              description: `Loading label while keyboard shortcuts are being fetched`,
            }),
          })),
          (t[80] = e))
        : (e = t[80]),
        (J = e));
    } else if (l)
      J = P.map((e) => {
        let t = j.filter((t) => t.section === e);
        return t.length === 0
          ? null
          : (0, $.jsxs)(
              `section`,
              {
                className: `flex flex-col`,
                children: [
                  (0, $.jsx)(`h3`, {
                    className: h(
                      `sticky top-0 z-10 bg-surface px-6 py-0.5 text-sm leading-6 font-medium text-secondary`,
                      a && `dark:bg-surface-tertiary`,
                    ),
                    children: (0, $.jsx)(wn, { section: e }),
                  }),
                  (0, $.jsx)(`ul`, {
                    className: `flex list-none flex-col px-3`,
                    children: t.map(mn),
                  }),
                ],
              },
              e,
            );
      });
    else {
      let e =
          M != null && (M.length > 0 || d)
            ? (0, $.jsxs)(ie, {
                children: [
                  M.flatMap((e) => [
                    e.content,
                    e.commandId === `openBrowserTab` ? C : null,
                  ]),
                  _ === -1 ? C : null,
                ],
              })
            : null,
        n =
          p.length === 0 && !d
            ? Fe
              ? null
              : (0, $.jsx)($.Fragment, {
                  children: (0, $.jsx)(ie, {
                    children: (0, $.jsx)(Te, {
                      layout: `settings-row`,
                      children: (0, $.jsx)(S, {
                        id: `settings.keyboardShortcuts.noMatches`,
                        defaultMessage: `No matching shortcuts`,
                        description: `Empty state shown when the keyboard shortcuts search has no matches`,
                      }),
                    }),
                  }),
                })
            : null,
        r =
          ne || re
            ? (0, $.jsx)(Xt, {
                shortcut: ne?.content,
                singleTapShortcut: re?.content,
                searching: c.length > 0 && (ne == null || B),
              })
            : null,
        i;
      (t[81] !== e || t[82] !== n || t[83] !== r
        ? ((i = (0, $.jsxs)($.Fragment, { children: [e, n, r] })),
          (t[81] = e),
          (t[82] = n),
          (t[83] = r),
          (t[84] = i))
        : (i = t[84]),
        (J = i));
    }
    ((t[14] = I),
      (t[15] = m),
      (t[16] = a),
      (t[17] = be),
      (t[18] = y),
      (t[19] = ve),
      (t[20] = je),
      (t[21] = u),
      (t[22] = l),
      (t[23] = k),
      (t[24] = W),
      (t[25] = N),
      (t[26] = O),
      (t[27] = ce),
      (t[28] = de),
      (t[29] = H),
      (t[30] = B),
      (t[31] = se),
      (t[32] = F),
      (t[33] = G),
      (t[34] = f),
      (t[35] = L),
      (t[36] = v),
      (t[37] = De),
      (t[38] = o),
      (t[39] = R),
      (t[40] = Ce),
      (t[41] = g),
      (t[42] = Ne),
      (t[43] = q),
      (t[44] = Pe),
      (t[45] = J),
      (t[46] = Fe));
  } else ((Ne = t[42]), (q = t[43]), (Pe = t[44]), (J = t[45]), (Fe = t[46]));
  if (l) {
    let e;
    t[85] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(`p`, {
          className: `px-6 text-sm leading-5 text-secondary select-none`,
          children: (0, $.jsx)(S, {
            id: `settings.keyboardShortcuts.editKeyInstructions`,
            defaultMessage: `To change a shortcut, select the key combination, and then type the new keys`,
            description: `Instructions above ChatGPT keyboard shortcuts; selecting the displayed key combination opens an inline field that captures replacement keys`,
          }),
        })),
        (t[85] = e))
      : (e = t[85]);
    let n;
    t[86] === J
      ? (n = t[87])
      : ((n = (0, $.jsxs)(`div`, {
          className: `flex flex-col gap-8 py-4`,
          children: [e, J],
        })),
        (t[86] = J),
        (t[87] = n));
    let r = n,
      i;
    t[88] === _e
      ? (i = t[89])
      : ((i =
          _e == null
            ? null
            : (0, $.jsx)(`span`, {
                className: `text-xs text-danger`,
                role: `alert`,
                children: _e,
              })),
        (t[88] = _e),
        (t[89] = i));
    let o;
    t[90] !== q || t[91] !== i
      ? ((o = (0, $.jsxs)($.Fragment, { children: [i, q] })),
        (t[90] = q),
        (t[91] = i),
        (t[92] = o))
      : (o = t[92]);
    let s = o,
      c;
    return (
      t[93] !== r || t[94] !== a || t[95] !== s
        ? ((c = a
            ? (0, $.jsxs)(`div`, {
                className: `flex min-h-0 flex-1 flex-col`,
                children: [
                  (0, $.jsx)(`div`, {
                    className: `min-h-0 flex-1 scrollbar-stable overflow-y-auto`,
                    children: r,
                  }),
                  (0, $.jsx)(`div`, {
                    className: `flex items-center justify-end gap-3 border-t border-primary-outline bg-surface px-3 py-3 dark:bg-surface-tertiary`,
                    children: s,
                  }),
                ],
              })
            : (0, $.jsx)(Je, {
                footer: s,
                title: (0, $.jsx)(Be, { slug: `keyboard-shortcuts` }),
                children: r,
              })),
          (t[93] = r),
          (t[94] = a),
          (t[95] = s),
          (t[96] = c))
        : (c = t[96]),
      c
    );
  }
  let Ie;
  t[97] === a
    ? (Ie = t[98])
    : ((Ie = a ? null : (0, $.jsx)(Be, { slug: `keyboard-shortcuts` })),
      (t[97] = a),
      (t[98] = Ie));
  let Le;
  t[99] === Fe
    ? (Le = t[100])
    : ((Le = Fe
        ? (0, $.jsx)($.Fragment, {
            children: (0, $.jsx)(ie, { children: (0, $.jsx)(ln, {}) }),
          })
        : null),
      (t[99] = Fe),
      (t[100] = Le));
  let Re;
  t[101] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = (e) => {
        (V(e), e || U(null));
      }),
      (t[101] = Re))
    : (Re = t[101]);
  let He;
  t[102] !== pe || t[103] !== H || t[104] !== _e || t[105] !== Ne
    ? ((He = (0, $.jsx)(Sn, {
        error: _e,
        isPending: H,
        open: pe,
        onOpenChange: Re,
        onConfirm: Ne,
      })),
      (t[102] = pe),
      (t[103] = H),
      (t[104] = _e),
      (t[105] = Ne),
      (t[106] = He))
    : (He = t[106]);
  let Ue;
  return (
    t[107] !== a ||
    t[108] !== q ||
    t[109] !== Pe ||
    t[110] !== J ||
    t[111] !== Le ||
    t[112] !== He ||
    t[113] !== Ie
      ? ((Ue = (0, $.jsxs)(Je, {
          action: q,
          embedded: a,
          stickyControls: Pe,
          title: Ie,
          children: [Le, J, He],
        })),
        (t[107] = a),
        (t[108] = q),
        (t[109] = Pe),
        (t[110] = J),
        (t[111] = Le),
        (t[112] = He),
        (t[113] = Ie),
        (t[114] = Ue))
      : (Ue = t[114]),
    Ue
  );
}
function mn(e) {
  return e.content;
}
function hn(e) {
  return (
    e.commandId !== `globalDictationHold` &&
    e.commandId !== `globalDictationSingleTap`
  );
}
function gn(e) {
  return e.commandId === `globalDictationSingleTap`;
}
function _n(e) {
  return e.commandId === `globalDictationHold`;
}
function vn(e) {
  let { accelerator: t } = e;
  return t;
}
function yn(e) {
  return !e;
}
function bn(e) {
  e.preventDefault();
}
function xn(e) {
  let { command: t } = e;
  return t.id === `openBrowserTab`;
}
function Sn(e) {
  let n = (0, Tn.c)(28),
    { error: r, isPending: i, onConfirm: a, onOpenChange: o, open: s } = e,
    c;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(S, {
        id: `settings.keyboardShortcuts.resetAllConfirm.title`,
        defaultMessage: `Reset all keyboard shortcuts?`,
        description: `Title for the dialog confirming reset of all customized keyboard shortcuts`,
      })),
      (n[0] = c))
    : (c = n[0]);
  let l = c,
    u;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(S, {
        id: `settings.keyboardShortcuts.resetAllConfirm.description`,
        defaultMessage: `This will discard all custom shortcuts and restore the defaults`,
        description: `Warning shown before resetting all customized keyboard shortcuts`,
      })),
      (n[1] = u))
    : (u = n[1]);
  let d = u,
    p;
  n[2] === a
    ? (p = n[3])
    : ((p = (e) => {
        (e.preventDefault(), a());
      }),
      (n[2] = a),
      (n[3] = p));
  let m, h;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, $.jsx)(R, { className: `sr-only`, children: l })),
      (h = (0, $.jsx)(t, { className: `sr-only`, children: d })),
      (n[4] = m),
      (n[5] = h))
    : ((m = n[4]), (h = n[5]));
  let g;
  n[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, $.jsx)(y, {
        children: (0, $.jsx)(f, { title: l, subtitle: d }),
      })),
      (n[6] = g))
    : (g = n[6]);
  let _;
  n[7] === r
    ? (_ = n[8])
    : ((_ =
        r == null
          ? null
          : (0, $.jsx)(y, { className: `text-danger`, children: r })),
      (n[7] = r),
      (n[8] = _));
  let v;
  n[9] === o
    ? (v = n[10])
    : ((v = () => {
        o(!1);
      }),
      (n[9] = o),
      (n[10] = v));
  let b;
  n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, $.jsx)(S, {
        id: `settings.keyboardShortcuts.resetAllConfirm.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button label for resetting all customized keyboard shortcuts`,
      })),
      (n[11] = b))
    : (b = n[11]);
  let x;
  n[12] === v
    ? (x = n[13])
    : ((x = (0, $.jsx)(ee, { color: `secondary`, onClick: v, children: b })),
      (n[12] = v),
      (n[13] = x));
  let C;
  n[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, $.jsx)(S, {
        id: `settings.keyboardShortcuts.resetAllConfirm.confirm`,
        defaultMessage: `Reset all`,
        description: `Confirmation button label for resetting all customized keyboard shortcuts`,
      })),
      (n[14] = C))
    : (C = n[14]);
  let w;
  n[15] === i
    ? (w = n[16])
    : ((w = (0, $.jsx)(ee, {
        color: `danger`,
        loading: i,
        type: `submit`,
        children: C,
      })),
      (n[15] = i),
      (n[16] = w));
  let T;
  n[17] !== x || n[18] !== w
    ? ((T = (0, $.jsx)(y, { children: (0, $.jsxs)(F, { children: [x, w] }) })),
      (n[17] = x),
      (n[18] = w),
      (n[19] = T))
    : (T = n[19]);
  let E;
  n[20] !== T || n[21] !== p || n[22] !== _
    ? ((E = (0, $.jsxs)(M, {
        as: `form`,
        onSubmit: p,
        children: [m, h, g, _, T],
      })),
      (n[20] = T),
      (n[21] = p),
      (n[22] = _),
      (n[23] = E))
    : (E = n[23]);
  let D;
  return (
    n[24] !== o || n[25] !== s || n[26] !== E
      ? ((D = (0, $.jsx)(ce, {
          open: s,
          onOpenChange: o,
          showDialogClose: !1,
          size: `compact`,
          children: E,
        })),
        (n[24] = o),
        (n[25] = s),
        (n[26] = E),
        (n[27] = D))
      : (D = n[27]),
    D
  );
}
function Cn(e, t) {
  return e === t || e.startsWith(`${t} `);
}
function wn(e) {
  let t = (0, Tn.c)(3),
    { section: n } = e;
  switch (n) {
    case `composer`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(S, {
              id: `settings.keyboardShortcuts.section.composer`,
              defaultMessage: `Composer`,
              description: `Heading for shortcuts used while writing or sending a message in the ChatGPT keyboard shortcuts panel`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `thread`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(S, {
              id: `settings.keyboardShortcuts.section.thread`,
              defaultMessage: `Chat`,
              description: `Heading for shortcuts that act on a conversation in the ChatGPT keyboard shortcuts panel`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `app`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(S, {
              id: `settings.keyboardShortcuts.section.app`,
              defaultMessage: `App`,
              description: `Heading for application-wide shortcuts in the ChatGPT keyboard shortcuts panel`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
var Tn, En, $, Dn, On;
function kn() {
  return (kn = e(() => {
    ((Tn = W()),
      pe(),
      N(),
      Ie(),
      B(),
      Se(),
      (En = I()),
      E(),
      p(),
      $e(),
      n(),
      J(),
      ot(),
      At(),
      ft(),
      O(),
      G(),
      se(),
      Xe(),
      k(),
      a(),
      Pe(),
      Dt(),
      Re(),
      D(),
      It(),
      Ft(),
      Mt(),
      he(),
      De(),
      Ot(),
      v(),
      wt(),
      r(),
      dt(),
      vt(),
      et(),
      ke(),
      l(),
      Le(),
      qe(),
      m(),
      te(),
      c(),
      Yt(),
      $t(),
      tn(),
      on(),
      cn(),
      fn(),
      ($ = z()),
      (Dn = mt.filter((e) => Ye(e) && e.id !== `findInThread`)),
      (On = A(d, ({ get: e }) => we(e, xe.externalBrowserLinkShortcut))));
  }))();
}
export { kn as n, pn as t };
//# sourceMappingURL=keyboard-shortcuts-settings-43cf2d8e4f9b.js.map
