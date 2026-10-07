import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gvt as r,
  HMt as i,
  Hdn as a,
  KJt as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  Rdn as d,
  S0t as f,
  WMt as p,
  Y5t as m,
  d7t as h,
  dYt as g,
  eln as _,
  f7t as v,
  ikt as y,
  lkt as b,
  m7t as x,
  mkt as S,
  sfn as C,
  uYt as w,
  udn as T,
  vYt as E,
  y7t as D,
} from "./app-shared-122c56612a72.js";
import { a9 as O, s9 as k } from "./app-initial-69cd8dbddec5.js";
import { n as A, t as j } from "./findings-e83e670abddf.js";
async function M(e, { orbitId: n, accountId: r, userId: i, signal: a }) {
  let o = () => {
    if ((a.throwIfAborted(), e.get(y) !== r || e.get(b) !== i))
      throw Error(`Account changed`);
  };
  o();
  let { detailed_explanation: s } = await t.safeGet(
    `/tbo/{tbo_id}/misalignment-review`,
    {
      parameters: { path: { tbo_id: n } },
      additionalHeaders: { [f]: r },
      expectedIdentity: { accountId: r, userId: i },
      signal: a,
    },
  );
  return (o(), s?.trim() ? s : null);
}
function N() {
  return (N = e(() => {
    (E(), S(), r());
  }))();
}
function P() {
  let e = (0, z.c)(4),
    [t] = h(),
    n = D(y),
    r = D(b),
    i;
  if (e[0] !== n || e[1] !== t || e[2] !== r) {
    let a = V.safeParse({ orbit_id: t.get(`orbit_id`) });
    ((i =
      a.success && n != null && r != null
        ? (0, B.jsx)(
            F,
            { accountId: n, userId: r, orbitId: a.data.orbit_id },
            JSON.stringify([n, r, a.data]),
          )
        : (0, B.jsx)(L, { children: (0, B.jsx)(R, {}) })),
      (e[0] = n),
      (e[1] = t),
      (e[2] = r),
      (e[3] = i));
  } else i = e[3];
  return i;
}
function F(e) {
  let t = (0, z.c)(19),
    r = x(n),
    i;
  t[0] !== e.accountId || t[1] !== e.orbitId || t[2] !== e.userId
    ? ((i = [`orbit-safety-findings`, e.accountId, e.userId, e.orbitId]),
      (t[0] = e.accountId),
      (t[1] = e.orbitId),
      (t[2] = e.userId),
      (t[3] = i))
    : (i = t[3]);
  let a;
  t[4] !== r || t[5] !== e
    ? ((a = (t) => {
        let { signal: n } = t;
        return M(r, { ...e, signal: n });
      }),
      (t[4] = r),
      (t[5] = e),
      (t[6] = a))
    : (a = t[6]);
  let o;
  t[7] !== i || t[8] !== a
    ? ((o = { queryKey: i, queryFn: a, staleTime: 0, gcTime: 0, retry: !1 }),
      (t[7] = i),
      (t[8] = a),
      (t[9] = o))
    : (o = t[9]);
  let { data: l, isPending: u, isError: d, refetch: f } = g(o);
  if (u) {
    let e;
    return (
      t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, B.jsx)(L, {
            children: (0, B.jsx)(`p`, {
              role: `status`,
              children: (0, B.jsx)(c, {
                id: `restricted.orbitSafetyFindings.loading`,
                defaultMessage: `Loading findings…`,
                description: `Status while opening the safety findings linked from the mobile app`,
              }),
            }),
          })),
          (t[10] = e))
        : (e = t[10]),
      e
    );
  }
  if (d || l == null) {
    let e;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, B.jsx)(R, {})), (t[11] = e))
      : (e = t[11]);
    let n;
    t[12] !== d || t[13] !== f
      ? ((n =
          d &&
          (0, B.jsx)(s, {
            onClick: () => void f(),
            children: (0, B.jsx)(c, {
              id: `restricted.orbitSafetyFindings.retry`,
              defaultMessage: `Try again`,
              description: `Retry loading safety findings after a failed request`,
            }),
          })),
        (t[12] = d),
        (t[13] = f),
        (t[14] = n))
      : (n = t[14]);
    let r;
    return (
      t[15] === n
        ? (r = t[16])
        : ((r = (0, B.jsxs)(L, { children: [e, n] })),
          (t[15] = n),
          (t[16] = r)),
      r
    );
  }
  let p;
  return (
    t[17] === l
      ? (p = t[18])
      : ((p = (0, B.jsx)(I, { explanation: l }, l)), (t[17] = l), (t[18] = p)),
    p
  );
}
function I(e) {
  let t = (0, z.c)(3),
    { explanation: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, B.jsx)(`p`, {
        children: (0, B.jsx)(c, {
          id: `restricted.orbitSafetyFindings.returnToConversation.dot`,
          defaultMessage: `Return to your dot after reviewing these findings. Viewing this page does not resume your dot.`,
          description: `Explains that the linked safety findings page is read-only. The user returns to the mobile app to acknowledge the findings or delete their dot. Keep the singular term dot untranslated.`,
        }),
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, B.jsxs)(L, {
          children: [r, (0, B.jsx)(j, { explanation: n })],
        })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function L(e) {
  let t = (0, z.c)(4),
    { children: n } = e,
    r,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, B.jsx)(c, {
        id: `restricted.orbitSafetyFindings.title`,
        defaultMessage: `Safety findings`,
        description: `Heading of the standalone safety review page opened from the dot on mobile`,
      })),
      (i = (0, B.jsx)(`meta`, { name: `referrer`, content: `no-referrer` })),
      (t[0] = r),
      (t[1] = i))
    : ((r = t[0]), (i = t[1]));
  let a;
  return (
    t[2] === n
      ? (a = t[3])
      : ((a = (0, B.jsxs)(O, {
          title: r,
          children: [
            i,
            (0, B.jsx)(`div`, {
              className: `flex flex-col items-start gap-6`,
              children: n,
            }),
          ],
        })),
        (t[2] = n),
        (t[3] = a)),
    a
  );
}
function R() {
  let e = (0, z.c)(2);
  if (!p(`1038217019`)) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, B.jsx)(`p`, {
            role: `status`,
            children: (0, B.jsx)(c, {
              id: `restricted.orbitSafetyFindings.unavailable.dot`,
              defaultMessage: `These findings aren’t available. Make sure you’re signed in to the account and workspace you use with your dot.`,
              description: `Shown when a safety findings link is invalid, inaccessible, or points to a turn without available findings. Does not reveal whether another account's thread exists.`,
            }),
          })),
          (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  let t;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, B.jsxs)(`div`, {
          role: `status`,
          className: `flex flex-col items-start gap-6`,
          children: [
            (0, B.jsx)(`p`, {
              children: (0, B.jsx)(c, {
                id: `restricted.orbitSafetyFindings.fallback.explanation`,
                defaultMessage: `This task was paused as a precaution because we couldn’t confirm your dot was interpreting your instructions correctly. Unfortunately, a detailed explanation is unavailable currently.`,
                description: `First paragraph shown when dot safety findings are unavailable. Explains why the task paused and that the detailed explanation is missing. The same message also appears for invalid or inaccessible findings links. Keep the singular term dot untranslated.`,
              }),
            }),
            (0, B.jsx)(`p`, {
              children: (0, B.jsx)(c, {
                id: `restricted.orbitSafetyFindings.fallback.review`,
                defaultMessage: `To continue, review recent activity for actions you didn’t intend or authorize. These could include changes to files or settings, messages sent, content shared, access to information unrelated to your task, or other actions beyond the scope of your request.`,
                description: `Second fallback paragraph on the dot's safety findings page. Asks the user to review recent agent activity for unintended or unauthorized actions when detailed findings are unavailable.`,
              }),
            }),
            (0, B.jsx)(`p`, {
              children: (0, B.jsx)(c, {
                id: `restricted.orbitSafetyFindings.fallback.reset`,
                defaultMessage: `If you cannot identify the behavior that may have triggered the pause, we recommend choosing Reset.`,
                description: `Reset recommendation on the dot's safety findings page. Reset is the existing action the user can choose after returning to their dot; this page does not reset or resume it.`,
              }),
            }),
            (0, B.jsx)(`p`, {
              children: (0, B.jsx)(c, {
                id: `restricted.orbitSafetyFindings.fallback.account`,
                defaultMessage: `Make sure you’re signed in to the account and workspace you use with your dot.`,
                description: `Final paragraph on the dot's safety findings page when detailed findings are unavailable. Reminds users to use the account and workspace associated with their dot. Keep the singular term dot untranslated.`,
              }),
            }),
          ],
        })),
        (e[1] = t))
      : (t = e[1]),
    t
  );
}
var z, B, V;
function H() {
  return (H = e(() => {
    ((z = C()),
      w(),
      v(),
      l(),
      m(),
      T(),
      S(),
      u(),
      k(),
      A(),
      o(),
      i(),
      N(),
      (B = _()),
      (V = d({ orbit_id: a().trim().min(1).max(512) })));
  }))();
}
H();
export { P as OrbitSafetyFindingsPage };
//# sourceMappingURL=page-c2616e6409ba.js.map
