import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Lun as n,
  cfn as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import { Df as o, Of as s } from "./app-initial-69cd8dbddec5.js";
import { _x as c, vx as l } from "./app-primary-1a9a7a89414a.js";
import { Q as u, Z as d } from "./inspector-font-size-menu-cfb1b06476af.js";
import { n as f, t as p } from "./page-collaborator-colors-2637f2acbf72.js";
import { n as m, t as h } from "./page-collaborator-label-13fa7b5b9cd0.js";
function g({
  controller: e,
  realtime: t,
  host: n,
  documentType: r,
  isVisible: i = !0,
}) {
  let a = i,
    s = new Map(),
    c = new Map(),
    l = n.ownerDocument.createElement(`span`);
  ((l.hidden = !0), n.append(l));
  let u,
    d,
    f = () => {
      let n = a ? e.getLocalPresence() : null,
        r = e.getCursorActivity?.();
      (!a &&
        r != null &&
        (r = r.agents.length === 0 ? null : { ...r, draft: null }),
        !((0, _.default)(u, n) && (0, _.default)(d, r)) &&
          ((u = n),
          (d = r),
          r === void 0
            ? t.updateLocalPresence(n)
            : t.updateLocalPresence(n, r)));
    },
    m = () => {
      let n = t
          .getNativeCollaborators()
          .filter((e) => e.selection.document_type === r),
        i = new Set(n.map(({ sessionId: e }) => e));
      for (let t of s.keys()) i.has(t) || (s.delete(t), e.clearCollaborator(t));
      for (let t of n) {
        let n = p(t.accountUserId),
          r = c.get(n.label);
        r ??
          ((l.className = n.label),
          (r = o(getComputedStyle(l).backgroundColor)),
          c.set(n.label, r));
        let i = s.get(t.sessionId);
        (i?.color === r &&
          i.collaborator.accountUserId === t.accountUserId &&
          i.collaborator.displayName === t.displayName &&
          (0, _.default)(i.collaborator.selection, t.selection) &&
          (0, _.default)(i.collaborator.cursorActivity, t.cursorActivity)) ||
          (s.set(t.sessionId, { collaborator: t, color: r }),
          e.setCollaborator(t, r));
      }
    },
    h = new MutationObserver(() => {
      (c.clear(), m());
    });
  for (let e = n; e != null; e = e.parentElement)
    h.observe(e, {
      attributes: !0,
      attributeFilter: [`class`, `data-theme`, `style`],
    });
  h.observe(n.ownerDocument.head, {
    childList: !0,
    characterData: !0,
    subtree: !0,
  });
  let g = e.subscribe(f),
    v = t.subscribe(m);
  return (
    f(),
    m(),
    {
      setVisible: (e) => {
        ((a = e), f());
      },
      dispose: () => {
        (g(), v(), h.disconnect(), l.remove(), t.updateLocalPresence(null));
        for (let t of s.keys()) e.clearCollaborator(t);
      },
    }
  );
}
var _;
function v() {
  return (v = e(() => {
    ((_ = t(n(), 1)), f(), s());
  }))();
}
function y(e) {
  let t = (0, b.c)(9),
    { ref: n, children: r } = e,
    i = (0, S.useRef)(null),
    a = (0, S.useRef)(null),
    o = (0, S.useRef)(null),
    [s, c] = (0, S.useState)(),
    u,
    f;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = () => {
        let e = i.current,
          t = a.current,
          n = o.current;
        if (e == null || t == null || n == null) return;
        let r = () => {
          let r = getComputedStyle(e),
            i = {
              labelStyle: {
                fontFamily: r.fontFamily,
                fontSize: Number.parseFloat(r.fontSize),
                fontWeight: r.fontWeight,
                lineHeight: Number.parseFloat(r.lineHeight),
                paddingX: Number.parseFloat(r.paddingLeft),
                paddingY: Number.parseFloat(r.paddingTop),
                borderRadius: Number.parseFloat(r.borderTopLeftRadius),
                maxWidth: Number.parseFloat(r.maxWidth),
                color: r.color,
              },
              agentGlowColors: [
                getComputedStyle(t).color,
                getComputedStyle(n).color,
              ],
            };
          c((e) => ((0, x.default)(e, i) ? e : i));
        };
        return (r(), l(e, r));
      }),
      (f = []),
      (t[0] = u),
      (t[1] = f))
    : ((u = t[0]), (f = t[1])),
    (0, S.useLayoutEffect)(u, f));
  let p;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, C.jsxs)(`div`, {
        "aria-hidden": !0,
        hidden: !0,
        children: [
          (0, C.jsx)(h, { ref: i }),
          (0, C.jsx)(`span`, { ref: a, className: `text-content-blue` }),
          (0, C.jsx)(`span`, { ref: o, className: `text-content-purple` }),
        ],
      })),
      (t[2] = p))
    : (p = t[2]);
  let m;
  t[3] !== r || t[4] !== n
    ? ((m = (0, C.jsxs)(`div`, {
        ref: n,
        className: `h-full min-h-0`,
        children: [p, r],
      })),
      (t[3] = r),
      (t[4] = n),
      (t[5] = m))
    : (m = t[5]);
  let g;
  return (
    t[6] !== s || t[7] !== m
      ? ((g = (0, C.jsx)(d, { value: s, children: m })),
        (t[6] = s),
        (t[7] = m),
        (t[8] = g))
      : (g = t[8]),
    g
  );
}
var b, x, S, C;
function w() {
  return (w = e(() => {
    ((b = a()), c(), u(), (x = t(n(), 1)), (S = r()), m(), (C = i()));
  }))();
}
export { v as i, w as n, g as r, y as t };
//# sourceMappingURL=presence-appearance-539d531b6ac2.js.map
