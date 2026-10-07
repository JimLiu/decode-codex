const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dist-e8573f05fd83.js",
      "./index-DLeZi4d7-813a79aef71a.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./dist-dc688cfe54f1.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Hcn as n,
  Hdn as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Qun as c,
  Rdn as l,
  Sdn as u,
  TE as d,
  Ucn as f,
  cfn as p,
  eln as m,
  sfn as h,
  udn as g,
  wE as _,
} from "./app-shared-122c56612a72.js";
function v(e) {
  let t = (0, b.c)(9),
    [r, i] = (0, x.useState)(!1),
    [a, o] = (0, x.useState)(null),
    s = r && `my-3`,
    c;
  t[0] === s ? (c = t[1]) : ((c = n(s)), (t[0] = s), (t[1] = c));
  let l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (e) => {
        if (e == null) return;
        let t = new ResizeObserver(() =>
          i(e.getBoundingClientRect().height > 0),
        );
        return (t.observe(e), () => t.disconnect());
      }),
      (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] !== a?.widget || t[4] !== e
    ? ((u =
        a?.widget === e.widget
          ? (0, S.jsx)(y, { onRetry: () => o(null) })
          : (0, S.jsx)(w, {
              ...e,
              customCss: C,
              errorMode: `soft`,
              onError: (t) => {
                (o({ widget: e.widget }), e.onError?.(t));
              },
            })),
      (t[3] = a?.widget),
      (t[4] = e),
      (t[5] = u))
    : (u = t[5]);
  let d;
  return (
    t[6] !== c || t[7] !== u
      ? ((d = (0, S.jsx)(`div`, { className: c, ref: l, children: u })),
        (t[6] = c),
        (t[7] = u),
        (t[8] = d))
      : (d = t[8]),
    d
  );
}
function y(e) {
  let t = (0, b.c)(7),
    { reload: n, onRetry: r } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, S.jsx)(a, {
        id: `chatgptConversations.dil.renderFailure`,
        defaultMessage: `This widget couldn’t load`,
        description: `Shown in a ChatGPT response when a legacy widget fails to load or render`,
      })),
      (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] !== r || t[2] !== n
    ? ((s = () => {
        n ? window.location.reload() : r?.();
      }),
      (t[1] = r),
      (t[2] = n),
      (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, S.jsx)(a, {
        id: `chatgptConversations.dil.retry`,
        defaultMessage: `Try again`,
        description: `Button to retry a failed widget, reloading the page if its renderer could not be downloaded`,
      })),
      (t[4] = c))
    : (c = t[4]);
  let l;
  return (
    t[5] === s
      ? (l = t[6])
      : ((l = (0, S.jsxs)(`div`, {
          className: `flex items-center gap-2 text-secondary`,
          role: `status`,
          children: [
            o,
            (0, S.jsx)(i, {
              type: `button`,
              color: `secondary`,
              onClick: s,
              children: c,
            }),
          ],
        })),
        (t[5] = s),
        (t[6] = l)),
    l
  );
}
var b, x, S, C, w;
function T() {
  return (T = e(() => {
    ((b = h()),
      f(),
      (x = p()),
      o(),
      s(),
      _(),
      (S = m()),
      t(),
      (C = `
:host {
  --codex-dil-host-text: var(--color-text);
  --codex-dil-host-text-secondary: var(--color-text-secondary);
  --codex-dil-host-text-tertiary: var(--color-codex-description);
  --codex-dil-host-surface: var(--color-surface);
  --codex-dil-host-surface-secondary: color-mix(in srgb, var(--color-surface-secondary) 92%, transparent);
  --codex-dil-host-surface-tertiary: color-mix(in srgb, var(--color-surface-secondary) 85%, transparent);
  --codex-dil-host-border: var(--color-border);
  --codex-dil-host-border-subtle: var(--color-border-subtle);
  --codex-dil-host-border-strong: var(--color-border-strong);
  --codex-dil-host-ring: var(--color-ring);
}

/* Preserve PUIK's small-text metrics so fixed-height review cards fit their text.
 * https://github.com/openai/openai/blob/master/chatgpt/web/styles/puik/variables-semantic.css
 */
:host,
:where([data-theme]) {
  --font-sans: var(--font-ui-family, var(--font-sans-default));
  --font-text-md-size: var(--codex-chat-font-size);
  --font-text-md-line-height: calc(var(--codex-chat-font-size) + 8px);
}

/* Nested widget themes must keep their own palette. */
:host > :where([data-theme]) {
  --color-text: var(--codex-dil-host-text);
  --color-text-emphasis: var(--codex-dil-host-text);
  --color-text-prose: var(--codex-dil-host-text);
  --color-text-secondary: var(--codex-dil-host-text-secondary);
  --color-text-tertiary: var(--codex-dil-host-text-tertiary);
  --color-surface: var(--codex-dil-host-surface);
  --color-surface-secondary: var(--codex-dil-host-surface-secondary);
  --color-surface-tertiary: var(--codex-dil-host-surface-tertiary);
  --color-border: var(--codex-dil-host-border);
  --color-border-subtle: var(--codex-dil-host-border-subtle);
  --color-border-strong: var(--codex-dil-host-border-strong);
  --color-ring: var(--codex-dil-host-ring);
}

/* Keep selection local until the vendored DIL bundle includes PUIK's reset. */
@layer base {
  ::selection {
    color: var(--color-text);
  }
}
`),
      (w = d(
        async () =>
          (
            await c(
              async () => {
                let { DILRenderer: e } = await import(`./dist-e8573f05fd83.js`);
                return { DILRenderer: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5]),
              import.meta.url,
            )
          ).DILRenderer,
        { errorFallback: (0, S.jsx)(y, { reload: !0 }) },
      )));
  }))();
}
function E(e) {
  let t = (0, A.c)(10),
    { state: n, widget: r, theme: i } = e,
    a;
  t[0] === n ? (a = t[1]) : ((a = structuredClone(n)), (t[0] = n), (t[1] = a));
  let o, s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = []), (s = []), (t[2] = o), (t[3] = s))
    : ((o = t[2]), (s = t[3]));
  let c;
  t[4] === a
    ? (c = t[5])
    : ((c = {
        ...a,
        is_unfurl_preview: !0,
        shared_post: !0,
        is_creator: !1,
        role_loading: !1,
        action_pending: !1,
        submitted: !1,
        selected_option_ids: o,
        submitted_option_ids: s,
        selected_option_id: ``,
        submitted_option_id: ``,
        can_view_results: !1,
      }),
      (t[4] = a),
      (t[5] = c));
  let l = r,
    u;
  return (
    t[6] !== c || t[7] !== l || t[8] !== i
      ? ((u = (0, j.jsx)(v, { theme: i, initialState: c, widget: l })),
        (t[6] = c),
        (t[7] = l),
        (t[8] = i),
        (t[9] = u))
      : (u = t[9]),
    u
  );
}
function D(e) {
  let t = (0, A.c)(13),
    { state: n } = e,
    r,
    i,
    a,
    o,
    s;
  if (t[0] !== n) {
    s = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = M.safeParse(n);
      if (!e.success) {
        s = null;
        break bb0;
      }
      ((a = `flex flex-col gap-3`),
        (o = (0, j.jsx)(`p`, {
          className: `font-semibold`,
          children: e.data.question,
        })),
        (r = `flex flex-col gap-2`),
        (i = e.data.options.filter(k).map(O)));
    }
    ((t[0] = n), (t[1] = r), (t[2] = i), (t[3] = a), (t[4] = o), (t[5] = s));
  } else ((r = t[1]), (i = t[2]), (a = t[3]), (o = t[4]), (s = t[5]));
  if (s !== Symbol.for(`react.early_return_sentinel`)) return s;
  let c;
  t[6] !== r || t[7] !== i
    ? ((c = (0, j.jsx)(`ul`, { className: r, children: i })),
      (t[6] = r),
      (t[7] = i),
      (t[8] = c))
    : (c = t[8]);
  let l;
  return (
    t[9] !== a || t[10] !== o || t[11] !== c
      ? ((l = (0, j.jsxs)(`div`, { className: a, children: [o, c] })),
        (t[9] = a),
        (t[10] = o),
        (t[11] = c),
        (t[12] = l))
      : (l = t[12]),
    l
  );
}
function O(e) {
  return (0, j.jsx)(`li`, { children: e.label }, e.id);
}
function k(e) {
  return e.label.trim();
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = h()),
      g(),
      T(),
      (j = m()),
      (M = l({ question: r(), options: u(l({ id: r(), label: r() })) })));
  }))();
}
export { v as a, C as i, E as n, T as o, N as r, D as t };
//# sourceMappingURL=preview-5ba30c394bc7.js.map
