import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GS as t,
  Nin as n,
  Oin as r,
  US as i,
  YS as a,
  ZS as o,
  cfn as s,
  eC as c,
  eln as l,
  sfn as u,
  tC as d,
} from "./app-shared-122c56612a72.js";
import { n as f, t as p } from "./keyboard-shortcuts-settings-43cf2d8e4f9b.js";
function m(e) {
  let r = (0, g.c)(4),
    { onOpenChange: a } = e,
    s = (0, _.useRef)(null),
    l;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = {
        "aria-describedby": void 0,
        onOpenAutoFocus: () => {
          let e = document.activeElement;
          for (; e?.shadowRoot?.activeElement != null; )
            e = e.shadowRoot.activeElement;
          s.current = e instanceof HTMLElement ? e : null;
        },
        onCloseAutoFocus: (e) => {
          (e.preventDefault(), s.current?.focus());
        },
        onEscapeKeyDown: h,
      }),
      (r[0] = l))
    : (l = r[0]);
  let u;
  r[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, v.jsxs)(i, {
        size: `scrollable`,
        variant: `chatgpt`,
        children: [
          (0, v.jsx)(t, {
            className: `shrink-0 px-12 pt-6 pb-2`,
            titleClassName: `text-center text-base leading-6`,
            titleSize: `base`,
            title: (0, v.jsx)(c, {
              children: (0, v.jsx)(n, {
                id: `keyboardShortcutsDialog.title`,
                defaultMessage: `Keyboard shortcuts`,
                description: `Title for the active keyboard shortcuts dialog`,
              }),
            }),
          }),
          (0, v.jsx)(p, { embedded: !0, presentation: `chatgpt` }),
        ],
      })),
      (r[1] = u))
    : (u = r[1]);
  let d;
  return (
    r[2] === a
      ? (d = r[3])
      : ((d = (0, v.jsx)(o, {
          open: !0,
          onOpenChange: a,
          contentProps: l,
          size: `wide`,
          variant: `chatgpt`,
          children: u,
        })),
        (r[2] = a),
        (r[3] = d)),
    d
  );
}
function h(e) {
  e.target instanceof Element &&
    e.target.closest(`[data-codex-shortcut-capture]`) != null &&
    e.preventDefault();
}
var g, _, v;
function y() {
  return (y = e(() => {
    ((g = u()), (_ = s()), r(), d(), a(), f(), (v = l()));
  }))();
}
y();
export { m as ChatGptKeyboardShortcutsDialog };
//# sourceMappingURL=chatgpt-keyboard-shortcuts-dialog-2fb309684f58.js.map
