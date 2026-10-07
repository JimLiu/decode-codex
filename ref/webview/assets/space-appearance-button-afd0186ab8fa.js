import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  Oin as r,
  Rin as i,
  UPt as a,
  YPt as o,
  _7t as s,
  ajt as c,
  cfn as l,
  cjt as u,
  eln as d,
  f7t as f,
  m7t as p,
  pz as m,
  rz as h,
  set as g,
  sfn as _,
  vtt as v,
  y7t as y,
} from "./app-shared-122c56612a72.js";
import {
  D5t as b,
  Jen as x,
  L5t as S,
  Q5t as C,
  XH as w,
  Yen as T,
  ZH as E,
  a1t as D,
  c1t as O,
  i1t as k,
  s1t as A,
  s7t as j,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as M,
  t as N,
} from "./chatgpt-project-appearance-button-eee5cdc8a41c.js";
function P(e) {
  let n = (0, F.c)(31),
    { children: r, space: a } = e,
    l = p(t),
    u = i(),
    d;
  n[0] === l ? (d = n[1]) : ((d = () => l.get(x)), (n[0] = l), (n[1] = d));
  let [f] = (0, I.useState)(d),
    h = y(x),
    g = y(m) && f != null && h === f,
    _;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = { enabled: !1 }), (n[2] = _))
    : (_ = n[2]);
  let { data: v } = s(C, a.id, _),
    b;
  n[3] === a.id
    ? (b = n[4])
    : ((b = { spaceId: a.id }), (n[3] = a.id), (n[4] = b));
  let E = s(A, b),
    [D, O] = (0, I.useState)(null);
  D != null &&
    !D.saving &&
    (E?.emoji ?? null) === (D.appearance.emoji ?? null) &&
    (E?.theme ?? null) === (D.appearance.theme ?? null) &&
    O(null);
  let k = v ?? a,
    M;
  n[5] !== k ||
  n[6] !== v?.interaction_mode ||
  n[7] !== g ||
  n[8] !== a.interaction_mode
    ? ((M =
        g &&
        k.can_edit_appearance === !0 &&
        w(a.interaction_mode, v?.interaction_mode) !== `request_changes`),
      (n[5] = k),
      (n[6] = v?.interaction_mode),
      (n[7] = g),
      (n[8] = a.interaction_mode),
      (n[9] = M))
    : (M = n[9]);
  let N = M,
    P = D?.appearance ?? E ?? a.appearance,
    L = P?.emoji ?? null,
    R = P?.theme ?? null,
    z;
  n[10] !== f ||
  n[11] !== N ||
  n[12] !== L ||
  n[13] !== u ||
  n[14] !== D ||
  n[15] !== l ||
  n[16] !== a.id ||
  n[17] !== R
    ? ((z = async (e) => {
        if (!N || f == null || D?.saving === !0 || l.get(x) !== f) return;
        let t = T(l, f);
        (O({ appearance: { emoji: L, theme: R, ...e }, saving: !0 }),
          await c
            .safePatch(`/spaces/v2/{space_id}/appearance`, {
              parameters: { path: { space_id: a.id } },
              requestBody: e,
              signal: t.signal,
            })
            .then(async (e) => {
              t.signal.aborted ||
                (await Promise.all([
                  l.query.cancel(j),
                  l.query.cancel(C, a.id),
                  l.query.cancel(S, a.id),
                ]),
                !t.signal.aborted &&
                  (l.query.setData(j, (t) =>
                    t == null
                      ? t
                      : {
                          ...t,
                          items: t.items.map((t) =>
                            t.id === a.id ? { ...t, appearance: e } : t,
                          ),
                        },
                  ),
                  l.query.setData(C, a.id, (t) =>
                    t == null ? t : { ...t, appearance: e },
                  ),
                  l.query.setData(S, a.id, (t) =>
                    t == null
                      ? t
                      : { ...t, space: { ...t.space, appearance: e } },
                  ),
                  O({ appearance: e, saving: !1 })));
            })
            .catch(() => {
              (O(D),
                t.signal.aborted ||
                  l.get(o).danger(
                    u.formatMessage({
                      id: `codex.space.libraryAppearance.saveError`,
                      defaultMessage: `Could not save space appearance`,
                      description: `Toast shown when saving a Library Space icon and color fails. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `codex.space.libraryAppearance.saveError`,
                      },
                    },
                  ));
            })
            .finally(() => {
              (t.signal.aborted && O(null), t.stop());
            }));
      }),
      (n[10] = f),
      (n[11] = N),
      (n[12] = L),
      (n[13] = u),
      (n[14] = D),
      (n[15] = l),
      (n[16] = a.id),
      (n[17] = R),
      (n[18] = z))
    : (z = n[18]);
  let B = z;
  if (!g) return null;
  let V = D?.saving === !0,
    H,
    U;
  n[19] === B
    ? ((H = n[20]), (U = n[21]))
    : ((H = (e) => void B({ emoji: e })),
      (U = (e) => void B({ theme: e })),
      (n[19] = B),
      (n[20] = H),
      (n[21] = U));
  let W;
  return (
    n[22] !== N ||
    n[23] !== r ||
    n[24] !== L ||
    n[25] !== a.name ||
    n[26] !== V ||
    n[27] !== H ||
    n[28] !== U ||
    n[29] !== R
      ? ((W = r({
          canEditProject: N,
          emoji: L,
          isSaving: V,
          onEmojiChange: H,
          onThemeChange: U,
          projectName: a.name,
          theme: R,
        })),
        (n[22] = N),
        (n[23] = r),
        (n[24] = L),
        (n[25] = a.name),
        (n[26] = V),
        (n[27] = H),
        (n[28] = U),
        (n[29] = R),
        (n[30] = W))
      : (W = n[30]),
    W
  );
}
var F, I;
function L() {
  return (L = e(() => {
    ((F = _()), f(), (I = l()), r(), a(), n(), u(), h(), E(), D(), b());
  }))();
}
function R(e) {
  let t = (0, z.c)(14),
    { children: n, space: r } = e,
    i;
  t[0] !== r.id || t[1] !== r.root_page_id
    ? ((i = { spaceId: r.id, pageId: r.root_page_id }),
      (t[0] = r.id),
      (t[1] = r.root_page_id),
      (t[2] = i))
    : (i = t[2]);
  let a;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { enabled: !1 }), (t[3] = a))
    : (a = t[3]);
  let { metadata: o, liveSymbol: c } = s(O, i, a),
    l;
  t[4] !== c || t[5] !== o || t[6] !== r
    ? ((l = k(r, o, c)), (t[4] = c), (t[5] = o), (t[6] = r), (t[7] = l))
    : (l = t[7]);
  let u = l,
    d;
  t[8] !== n || t[9] !== u
    ? ((d =
        n ??
        ((e) =>
          (0, B.jsx)(N, {
            ...e,
            canEditProject: e.canEditProject && u == null,
            defaultIcon:
              u?.kind === `emoji`
                ? (0, B.jsx)(`span`, { "aria-hidden": !0, children: u.value })
                : (0, B.jsx)(g, {}),
            variant: `card`,
          }))),
      (t[8] = n),
      (t[9] = u),
      (t[10] = d))
    : (d = t[10]);
  let f = d,
    p;
  return (
    t[11] !== f || t[12] !== r
      ? ((p = (0, B.jsx)(P, { space: r, children: f }, r.id)),
        (t[11] = f),
        (t[12] = r),
        (t[13] = p))
      : (p = t[13]),
    p
  );
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = _()), f(), M(), v(), L(), D(), (B = d()));
  }))();
}
export { V as n, R as t };
//# sourceMappingURL=space-appearance-button-afd0186ab8fa.js.map
