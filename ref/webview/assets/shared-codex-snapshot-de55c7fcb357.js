import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $sn as n,
  Bdn as r,
  C0 as i,
  DJt as a,
  EJt as o,
  Hdn as s,
  Hmt as c,
  J1 as ee,
  Ldn as l,
  Mcn as u,
  Ndn as d,
  Odn as f,
  Oun as p,
  Rdn as m,
  S0 as te,
  Sdn as h,
  Umt as ne,
  Vmt as re,
  Wmt as g,
  XLt as _,
  Z1 as v,
  _dn as y,
  eSt as b,
  ecn as ie,
  g4t as x,
  h4t as S,
  h6t as C,
  jcn as w,
  kJt as T,
  kYt as E,
  kun as D,
  l$t as O,
  p6t as ae,
  pFt as oe,
  q1 as se,
  udn as ce,
  vYt as le,
  wJt as ue,
} from "./app-shared-122c56612a72.js";
import {
  i as de,
  n as fe,
  t as k,
} from "./shared-snapshot-asset-reference-33214426cc96.js";
function pe(e) {
  return Q.safeParse(e).data ?? null;
}
function me(e) {
  let t = new Set();
  return e.turns.flatMap((e) =>
    e.items.flatMap((e) => {
      let n = [],
        r = [],
        a = j(e);
      if (a != null) {
        let e = a.flatMap((e) => (e.type === `text` ? [e.text] : [])).join(`
`),
          t = C(e);
        n = [
          ...R(c(p(t?.input ?? e)).trim()),
          ...a.flatMap((e) =>
            e.type === `localImage`
              ? [e.path]
              : e.type === `image` && `url` in e
                ? [e.url]
                : [],
          ),
        ];
      } else if (e.type === `agentMessage`)
        (e.phase === `final_answer` || e.phase === `commentary`) &&
          ((n = R(c(e.text).trim())),
          (r = g(i(e.text), void 0).flatMap((e) => {
            if (!I(e)) return [];
            let t = e.attributes.path ?? e.attributes.file;
            return typeof t == `string` ? [t] : [];
          })));
      else if (e.type === `reasoning`) n = R(c(v(e.summary)).trim());
      else if (e.type === `imageView`) n = [e.path];
      else if (e.type === `imageGeneration` && e.status === `completed`) {
        let t = _(e).src;
        n = t == null ? [] : [t];
      }
      let o = [
        ...n.map((e) => ({ kind: `image`, source: e })),
        ...r.map((e) => ({ kind: `visualization`, source: e })),
      ];
      return (
        e.type === `agentMessage` &&
          o.sort((t, n) => e.text.indexOf(t.source) - e.text.indexOf(n.source)),
        o.filter(({ kind: e, source: n }) => {
          let r = `${e}\0${n}`;
          return !t.has(r) && (t.add(r), !0);
        })
      );
    }),
  );
}
function he(e, t, n) {
  let r = Object.fromEntries(
    n?.flatMap(({ asset_id: e, height: t, width: n }) =>
      t == null || n == null ? [] : [[e, { height: t, width: n }]],
    ) ?? [],
  );
  return {
    title: e.name ?? void 0,
    version: 1,
    ...(Object.keys(r).length === 0 ? {} : { assets: r }),
    turns: e.turns.flatMap((n) => {
      let r = n.items.flatMap((n) => A(n, e.cwd, t));
      if (r.length === 0) return [];
      let i = r.some(
          (e) =>
            e.type === `reasoning` ||
            (e.type === `agentMessage` && e.phase === `commentary`),
        ),
        a =
          n.durationMs ??
          (n.startedAt != null && n.completedAt != null
            ? (n.completedAt - n.startedAt) * 1e3
            : null);
      return [
        {
          items: r,
          ...(i && a != null && Number.isFinite(a) && a >= 0
            ? { durationMs: a }
            : {}),
        },
      ];
    }),
  };
}
function A(e, t, n) {
  let r = j(e);
  if (r != null) {
    let e = M(
      r.flatMap((e) => (e.type === `text` ? [e.text] : [])).join(`
`),
      r.flatMap((e) =>
        e.type === `image` && `url` in e
          ? [N(e.url, n)]
          : e.type === `localImage`
            ? [N(e.path, n)]
            : [],
      ),
      n,
    );
    return e == null ? [] : [e];
  }
  if (e.type === `agentMessage`) {
    if (e.phase !== `final_answer` && e.phase !== `commentary`) return [];
    let t = P(e.text, n);
    return t == null
      ? []
      : [e.phase === `commentary` ? { ...t, phase: `commentary` } : t];
  }
  if (e.type === `reasoning`) {
    let t = P(v(e.summary), n);
    return t == null ? [] : [{ type: `reasoning`, summary: t.text }];
  }
  if (e.type === `fileChange`) {
    if (e.status === `failed` || e.status === `declined`) return [];
    let n = e.changes.flatMap((e) => {
      if (E(e)) return [];
      let n = ge(e);
      return n.length > 0 ? [{ path: _e(e.path, t), diff: n }] : [];
    });
    return n.length > 0
      ? [{ type: `fileChange`, status: `completed`, changes: n }]
      : [];
  }
  if (e.type === `imageView`) {
    let t = N(e.path, n);
    return t != null && U.safeParse(t).success
      ? [{ type: `imageView`, url: t }]
      : [];
  }
  if (e.type === `imageGeneration` && e.status === `completed`) {
    let t = _(e).src,
      r = t == null ? null : N(t, n);
    return r != null && U.safeParse(r).success
      ? [{ type: `imageGeneration`, status: `completed`, result: r }]
      : [];
  }
  return [];
}
function j(e) {
  if (e.type === `userMessage`) return e.content;
  let t = e.type === `functionCallOutput` ? ae(e) : null;
  return t == null ? null : [{ type: `text`, text: t, text_elements: [] }];
}
function M(e, t, n) {
  let r = C(e),
    i = r?.input ?? e,
    a = L(c(p(i)).trim(), n),
    o = r == null ? a : se({ sourceThreadId: ``, input: a });
  return a.length === 0 && t.length === 0
    ? null
    : {
        type: `userMessage`,
        content: [
          ...(o.length > 0 ? [{ type: `text`, text: o }] : []),
          ...t.map((e) => ({ type: `image`, url: e })),
        ],
      };
}
function N(e, t) {
  let n = t.get(e);
  return n != null && k(n) != null ? n : H;
}
function P(e, t) {
  let n = L(F(e, t), t);
  return n.length > 0 ? { type: `agentMessage`, text: n } : null;
}
function F(e, t) {
  let n = i(e);
  return g(n, void 0)
    .flatMap((e) => {
      if (!I(e)) return e.type === `codexDirective` ? [] : [e.raw];
      let n = e.attributes.path ?? e.attributes.file;
      if (typeof n != `string`) return [];
      let r = t.get(n),
        i = r == null ? null : k(r);
      if (i == null) return [];
      let a = [
        `file=${JSON.stringify(`${i}.html`)}`,
        `asset=${JSON.stringify(r)}`,
        ...[`title`, `mode`, `expandable`].flatMap((t) => {
          let n = e.attributes[t];
          return typeof n == `string` ? [`${t}=${JSON.stringify(n)}`] : [];
        }),
      ];
      return [`::${e.name}{${a.join(` `)}}`];
    })
    .join(``)
    .trim();
}
function I(e) {
  return (
    e.type === `codexDirective` && `name` in e && e.name === `codex-inline-vis`
  );
}
function L(e, t) {
  let n = w(e),
    r = z(n.children);
  if (r.length === 0) return e;
  let i = new Map(
      n.children.flatMap((e) =>
        e.type === `definition` ? [[e.identifier, e]] : [],
      ),
    ),
    a = new Set();
  for (let e of r) {
    let n = e.type === `image` ? e.url : i.get(e.identifier)?.url;
    if (n == null) continue;
    let r = N(n, t);
    e.type === `image`
      ? (e.url = r)
      : (a.add(e.identifier),
        Object.assign(e, { type: `image`, title: null, url: r }));
  }
  if (a.size > 0) {
    let e = new Set(B(n.children));
    n.children = n.children.filter(
      (t) =>
        t.type !== `definition` || !a.has(t.identifier) || e.has(t.identifier),
    );
  }
  return ie(n).trim();
}
function R(e) {
  let t = w(e),
    n = new Map(
      t.children.flatMap((e) =>
        e.type === `definition` ? [[e.identifier, e.url]] : [],
      ),
    );
  return z(t.children).flatMap((e) => {
    let t = e.type === `image` ? e.url : n.get(e.identifier);
    return t == null ? [] : [t];
  });
}
function z(e) {
  return e.flatMap((e) =>
    e.type === `image` || e.type === `imageReference`
      ? [e]
      : `children` in e
        ? z(e.children)
        : [],
  );
}
function B(e) {
  return e.flatMap((e) =>
    e.type === `imageReference` || e.type === `linkReference`
      ? [e.identifier]
      : `children` in e
        ? B(e.children)
        : [],
  );
}
function ge(e) {
  let t = ve(e.diff);
  if (t.length === 0) return ``;
  switch (e.kind.type) {
    case `add`:
      return t
        .split(
          `
`,
        )
        .map((e) => `+${e}`).join(`
`);
    case `delete`:
      return t
        .split(
          `
`,
        )
        .map((e) => `-${e}`).join(`
`);
    case `update`:
      return t;
  }
}
function _e(e, t) {
  let n = T(e);
  if (!a(n)) return n;
  let r = t == null ? null : T(t),
    i = S(n) || x(n);
  if (r != null && a(r) && i === (S(r) || x(r))) {
    let e = i ? V.default.win32 : V.default.posix,
      t = T(e.relative(r, n));
    if (t !== `..` && !t.startsWith(`../`) && !a(t)) return t;
  }
  return ue(n);
}
function ve(e) {
  return e
    .replaceAll(
      `\r
`,
      `
`,
    )
    .split(
      `
`,
    )
    .filter(
      (e) =>
        !/^(?:diff --git |index |--- |\+\+\+ |(?:old|new|deleted file|similarity index|rename from|rename to) )/.test(
          e,
        ),
    )
    .join(
      `
`,
    )
    .trim();
}
var V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (oe(),
      u(),
      n(),
      (V = t(O(), 1)),
      le(),
      D(),
      ce(),
      ee(),
      re(),
      ne(),
      o(),
      te(),
      b(),
      de(),
      (H = `codex:shared-image-unavailable`),
      (U = s()
        .transform((e) =>
          e
            .replaceAll(/[\t\n\r]/g, ``)
            .trimStart()
            .toLowerCase()
            .startsWith(`data:`)
            ? H
            : e,
        )
        .refine((e) => e === `codex:shared-image-unavailable` || k(e) != null)),
      (W = f(`type`, [
        m({ type: d(`text`), text: s() }).strict(),
        m({ type: d(`image`), url: U }).strict(),
      ])),
      (G = m({ type: d(`userMessage`), content: h(W) }).strict()),
      (K = m({
        type: d(`agentMessage`),
        text: s(),
        phase: y([`commentary`, `final_answer`]).optional(),
      }).strict()),
      (q = m({ type: d(`reasoning`), summary: s() }).strict()),
      (J = m({
        type: d(`fileChange`),
        status: d(`completed`),
        changes: h(m({ path: s().optional(), diff: s() }).strict()),
      }).strict()),
      (Y = m({ type: d(`imageView`), url: U }).strict()),
      (X = m({
        type: d(`imageGeneration`),
        status: d(`completed`),
        result: U,
      }).strict()),
      (Z = f(`type`, [G, K, q, J, Y, X])),
      (Q = m({
        version: d(1),
        assets: r(
          s().refine((e) => k(fe(e)) === e),
          m({
            height: l().int().positive(),
            width: l().int().positive(),
          }).strict(),
        ).optional(),
        title: s().optional(),
        turns: h(
          m({ items: h(Z), durationMs: l().nonnegative().optional() }).strict(),
        ),
      }).strict()));
  }))();
}
export { $ as a, R as i, he as n, pe as o, me as r, H as t };
//# sourceMappingURL=shared-codex-snapshot-de55c7fcb357.js.map
