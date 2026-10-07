import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Rdn as n,
  Y5t as r,
  _7t as i,
  cfn as a,
  eln as o,
  f7t as s,
  jdn as c,
  l1t as l,
  n7t as u,
  sfn as d,
  udn as f,
  vYt as p,
} from "./app-shared-122c56612a72.js";
import {
  $_t as m,
  Fpt as h,
  Ian as g,
  Iin as _,
  Lan as v,
  Nin as y,
  Npt as b,
  Ppt as x,
  Znt as S,
  _nt as C,
  ban as w,
  bnt as T,
  evt as E,
  gan as D,
  van as O,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as k,
  r as A,
  t as j,
} from "./chatgpt-ecosystem-widget-modal-b0741f37e0f1.js";
function M(
  e,
  {
    id: t,
    payload: n,
    signal: r,
    releaseOwner: i,
    revealAndFocus: a = !0,
    ...o
  },
) {
  if (
    (r.throwIfAborted(),
    o.result.mcpAppHostAdapter.assertActive?.(),
    o.result.widget.is_verified_first_party !== !0)
  )
    throw Error(`Focused objects require a first-party widget`);
  let s = V.parse(n);
  if (E()) {
    A(e, { ...o, payload: s, signal: r }, t);
    return;
  }
  a ? I(e, t) : e.get(w.tabById$, t)?.onClose?.(e, `right`);
  let c = () => I(e, t);
  (O(e, H, {
    id: t,
    title: s.title,
    revealAndFocus: a,
    onClose: () => {
      (r.removeEventListener(`abort`, c), i?.());
    },
    props: {
      ...o,
      pathname: e.value.pathname,
      result: {
        ...o.result,
        modalOwner: o.result.modalOwner ?? { result: o.result, signal: r },
        request: { ...o.result.request, mode: void 0, viewParams: s.params },
        title: s.title,
      },
    },
  }),
    r.addEventListener(`abort`, c, { once: !0 }),
    a && _(e));
}
function N(e, t, n) {
  let r = e.get(w.tabById$, `ecosystem-focused:${t}`);
  F(r) &&
    O(e, H, {
      id: `ecosystem-focused:${n}`,
      replaceTabId: r.tabId,
      title: r.title,
      revealAndFocus: !1,
      props: { ...r.props, pendingSourceId: n },
    });
}
function P(e, t, n) {
  let r = `ecosystem-focused:${t}`,
    i = e.get(w.tabById$, r);
  if (!F(i) || i.props.pendingSourceId !== t) return;
  if (
    n.widget.is_verified_first_party !== !0 ||
    !x(n.resourceIdentity.identity, i.props.result.resourceIdentity.identity) ||
    n.request.appUri !== i.props.result.request.appUri ||
    n.request.template !== i.props.result.request.template
  ) {
    I(e, r);
    return;
  }
  if (e.get(T, t) == null) return;
  try {
    n.mcpAppHostAdapter.assertActive?.();
  } catch {
    I(e, r);
    return;
  }
  let a = new AbortController(),
    o = e.watch(({ get: e }) => {
      let n = e(T, t);
      (n == null || n.content.mcpAppHostAdapter?.isTombstone === !0) &&
        a.abort();
    });
  M(e, {
    ...i.props,
    pendingSourceId: void 0,
    id: r,
    result: n,
    signal: a.signal,
    payload: { title: i.title, params: i.props.result.request.viewParams },
    releaseOwner: () => {
      (o(), a.abort());
    },
    revealAndFocus: !1,
  });
}
function F(e) {
  return e?.tabType.kind === H.kind;
}
function I(e, t) {
  if (E()) {
    j(e, t);
    return;
  }
  e.get(w.tabById$, t) != null &&
    (w.closeTab(e, t), e.get(w.tabs$).length === 0 && y(e));
}
function L(e) {
  let t = (0, R.c)(34),
    n,
    r,
    a,
    o,
    s,
    c,
    d;
  if (t[0] !== e) {
    let {
      WidgetContent: i,
      WidgetDialog: l,
      result: u,
      pathname: f,
      pendingSourceId: p,
      onClose: m,
      renderSlots: h,
      ...g
    } = e;
    ((n = i),
      (d = u),
      (a = f),
      (o = p),
      (r = m),
      (c = h),
      (s = g),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c),
      (t[7] = d));
  } else
    ((n = t[1]),
      (r = t[2]),
      (a = t[3]),
      (o = t[4]),
      (s = t[5]),
      (c = t[6]),
      (d = t[7]));
  let [f] = (0, z.useState)(l),
    p = i(h, d.resourceIdentity.context),
    m;
  t[8] !== p || t[9] !== d.resourceIdentity.identity
    ? ((m = x(p, d.resourceIdentity.identity)),
      (t[8] = p),
      (t[9] = d.resourceIdentity.identity),
      (t[10] = m))
    : (m = t[10]);
  let g = m,
    _ = u(),
    v,
    y;
  (t[11] !== g || t[12] !== _.pathname || t[13] !== r || t[14] !== a
    ? ((v = () => {
        (!g || _.pathname !== a) && r();
      }),
      (y = [g, _.pathname, a, r]),
      (t[11] = g),
      (t[12] = _.pathname),
      (t[13] = r),
      (t[14] = a),
      (t[15] = v),
      (t[16] = y))
    : ((v = t[15]), (y = t[16])),
    (0, z.useEffect)(v, y));
  let b;
  if (
    t[17] !== n ||
    t[18] !== g ||
    t[19] !== f ||
    t[20] !== r ||
    t[21] !== o ||
    t[22] !== s ||
    t[23] !== c ||
    t[24] !== d
  ) {
    let e;
    (t[26] !== n ||
    t[27] !== g ||
    t[28] !== f ||
    t[29] !== r ||
    t[30] !== o ||
    t[31] !== s ||
    t[32] !== d
      ? ((e =
          !g || o != null
            ? null
            : (0, B.jsx)(n, {
                ...s,
                fullSurface: !0,
                hostDisplayModes: [`inline`],
                lifetime: `component`,
                mcpAppId: f,
                result: {
                  ...d,
                  mcpAppHostAdapter: {
                    ...d.mcpAppHostAdapter,
                    displayMode: `sidebar`,
                    onRequestClose: r,
                  },
                },
              })),
        (t[26] = n),
        (t[27] = g),
        (t[28] = f),
        (t[29] = r),
        (t[30] = o),
        (t[31] = s),
        (t[32] = d),
        (t[33] = e))
      : (e = t[33]),
      (b = c({ headerRows: [], content: e })),
      (t[17] = n),
      (t[18] = g),
      (t[19] = f),
      (t[20] = r),
      (t[21] = o),
      (t[22] = s),
      (t[23] = c),
      (t[24] = d),
      (t[25] = b));
  } else b = t[25];
  return b;
}
var R, z, B, V, H;
function U() {
  return (U = e(() => {
    ((R = d()),
      m(),
      s(),
      p(),
      (z = a()),
      r(),
      f(),
      b(),
      D(),
      g(),
      C(),
      S(),
      k(),
      (B = o()),
      (V = n({ title: t(), params: c() })),
      (H = v(`ecosystem-focused-object`, L, {
        isAvailable: () => !1,
        open: M,
        closeOnEscape: !0,
      })));
  }))();
}
U();
export {
  I as closeEcosystemWidgetFocusedObject,
  P as completeEcosystemWidgetFocusedObjectTransfer,
  M as openEcosystemWidgetFocusedObject,
  N as transferEcosystemWidgetFocusedObject,
};
//# sourceMappingURL=widget-focused-object-5afa59cfea56.js.map
