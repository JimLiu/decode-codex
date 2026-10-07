import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $S as n,
  $k as r,
  BPt as i,
  COt as a,
  Dk as o,
  Dqt as s,
  E7t as c,
  EOt as l,
  GJt as u,
  GS as d,
  HMt as f,
  KJt as p,
  KS as m,
  ME as h,
  Nin as g,
  Oin as _,
  PE as v,
  QMt as y,
  US as b,
  WMt as x,
  WS as ee,
  Y5t as S,
  YS as C,
  ZRt as w,
  ZS as te,
  bk as T,
  cdn as E,
  eA as D,
  eC as ne,
  eln as O,
  f7t as re,
  ikt as k,
  kqt as ie,
  ldn as ae,
  lkt as A,
  m7t as j,
  mkt as M,
  n7t as N,
  nwt as P,
  nzt as F,
  sfn as I,
  tC as L,
  twt as R,
  y7t as z,
  zPt as B,
} from "./app-shared-122c56612a72.js";
import {
  $jn as V,
  A7 as H,
  eMn as U,
  k7 as W,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as G,
  r as K,
  t as oe,
} from "./habitat-automation-migration-state-f87cef4bdf3c.js";
function se() {
  let e = (0, J.c)(14),
    t = j(u),
    { pathname: n } = N(),
    r = x(X),
    i = z(K),
    a = z(k),
    o = z(A),
    { data: s } = z(G),
    c = z(Q),
    l = i?.accountId === a && i.userId === o ? i.visibility : null;
  if (
    H(n) ||
    (!r && !s?.consentAccepted) ||
    a == null ||
    o == null ||
    s == null ||
    s.status === `unavailable` ||
    (s.status === `declined` && l !== `open`) ||
    l === `dismissed` ||
    s.status === `complete`
  )
    return null;
  let d = c.isPending || s.status === `migrating`,
    f;
  e[0] !== a || e[1] !== c || e[2] !== t || e[3] !== o
    ? ((f = () => {
        (t.set(K, { accountId: a, userId: o, visibility: `dismissed` }),
          c.mutate({ action: `decline`, owner: { accountId: a, userId: o } }));
      }),
      (e[0] = a),
      (e[1] = c),
      (e[2] = t),
      (e[3] = o),
      (e[4] = f))
    : (f = e[4]);
  let p;
  e[5] !== a || e[6] !== c || e[7] !== o
    ? ((p = () =>
        c.mutate({ action: `migrate`, owner: { accountId: a, userId: o } })),
      (e[5] = a),
      (e[6] = c),
      (e[7] = o),
      (e[8] = p))
    : (p = e[8]);
  let m;
  return (
    e[9] !== s || e[10] !== d || e[11] !== f || e[12] !== p
      ? ((m = (0, Y.jsx)(ce, {
          isPending: d,
          state: s,
          onDecline: f,
          onMigrate: p,
        })),
        (e[9] = s),
        (e[10] = d),
        (e[11] = f),
        (e[12] = p),
        (e[13] = m))
      : (m = e[13]),
    m
  );
}
function ce(e) {
  let t = (0, J.c)(34),
    { isPending: r, onDecline: i, onMigrate: a, state: o } = e,
    s = r !== void 0 && r,
    c = o.status === `error`,
    l;
  t[0] !== s || t[1] !== i
    ? ((l = (e) => {
        !e && !s && i();
      }),
      (t[0] = s),
      (t[1] = i),
      (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] !== s || t[4] !== a
    ? ((u = (e) => {
        (e.preventDefault(), s || a());
      }),
      (t[3] = s),
      (t[4] = a),
      (t[5] = u))
    : (u = t[5]);
  let f;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Y.jsx)(ne, {
        children: (0, Y.jsx)(g, {
          id: `inbox.automations.habitatMigration.title`,
          defaultMessage: `Sync your local automations`,
          description: `Title of the optional dialog asking permission to upload local scheduled tasks to encrypted cloud storage`,
        }),
      })),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Y.jsx)(m, {
        children: (0, Y.jsx)(d, {
          title: f,
          subtitle: (0, Y.jsx)(n, {
            children: (0, Y.jsx)(g, {
              id: `inbox.automations.habitatMigration.description`,
              defaultMessage: `Store your local automations securely in your ChatGPT account while keeping them available on this device`,
              description: `Description explaining that optional automation syncing stores scheduled tasks in the user's cloud-backed ChatGPT account without moving execution off their current device`,
            }),
          }),
        }),
      })),
      (t[7] = p))
    : (p = t[7]);
  let _, v;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Y.jsx)(`p`, {
        children: (0, Y.jsx)(g, {
          id: `inbox.automations.habitatMigration.privacyDisclosure`,
          defaultMessage: `Your automation settings and identifiers will be stored in the cloud, with titles, prompts, and local project paths encrypted`,
          description: `Privacy disclosure explaining that automation settings and identifiers are uploaded after explicit consent, while titles, prompts, and local project paths are encrypted`,
        }),
      })),
      (v = (0, Y.jsx)(`p`, {
        children: (0, Y.jsx)(g, {
          id: `inbox.automations.habitatMigration.executionDisclosure`,
          defaultMessage: `Schedules and execution stay on this device`,
          description: `Assurance that moving scheduled-task definitions to encrypted cloud storage does not move their scheduling or execution off the current computer`,
        }),
      })),
      (t[8] = _),
      (t[9] = v))
    : ((_ = t[8]), (v = t[9]));
  let y;
  t[10] !== c || t[11] !== o.error
    ? ((y = c
        ? (0, Y.jsxs)(Y.Fragment, {
            children: [
              (0, Y.jsx)(`p`, {
                role: `alert`,
                children:
                  o.error ??
                  (0, Y.jsx)(g, {
                    id: `inbox.automations.habitatMigration.syncFailed`,
                    defaultMessage: `Couldn't sync automations. Try again`,
                    description: `Error shown when local automation cloud sync fails`,
                  }),
              }),
              (0, Y.jsx)(`p`, {
                children: (0, Y.jsx)(g, {
                  id: `inbox.automations.habitatMigration.errorDescription`,
                  defaultMessage: `Automations that have not synced remain safely on this device`,
                  description: `Recovery assurance after an optional local scheduled-task upload fails, explaining that unsynced local files were preserved`,
                }),
              }),
            ],
          })
        : null),
      (t[10] = c),
      (t[11] = o.error),
      (t[12] = y))
    : (y = t[12]);
  let x;
  t[13] === y
    ? (x = t[14])
    : ((x = (0, Y.jsx)(m, {
        children: (0, Y.jsxs)(`div`, {
          className: `flex flex-col gap-3 text-sm text-secondary`,
          children: [_, v, y],
        }),
      })),
      (t[13] = y),
      (t[14] = x));
  let S;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Y.jsx)(g, {
        id: `inbox.automations.habitatMigration.decline`,
        defaultMessage: `Not now`,
        description: `Button declining optional local scheduled-task cloud storage without uploading or modifying any automations`,
      })),
      (t[15] = S))
    : (S = t[15]);
  let C;
  t[16] !== s || t[17] !== i
    ? ((C = (0, Y.jsx)(h, {
        color: `outline`,
        disabled: s,
        type: `button`,
        onClick: i,
        children: S,
      })),
      (t[16] = s),
      (t[17] = i),
      (t[18] = C))
    : (C = t[18]);
  let w;
  t[19] === c
    ? (w = t[20])
    : ((w = c
        ? (0, Y.jsx)(g, {
            id: `inbox.automations.habitatMigration.retry`,
            defaultMessage: `Try again`,
            description: `Button retrying an incomplete upload of local scheduled tasks to encrypted cloud storage`,
          })
        : (0, Y.jsx)(g, {
            id: `inbox.automations.habitatMigration.confirm`,
            defaultMessage: `Sync automations`,
            description: `Button explicitly consenting to upload local scheduled tasks and their disclosed data to encrypted cloud storage`,
          })),
      (t[19] = c),
      (t[20] = w));
  let T;
  t[21] !== s || t[22] !== w
    ? ((T = (0, Y.jsx)(h, {
        color: `primary`,
        loading: s,
        type: `submit`,
        children: w,
      })),
      (t[21] = s),
      (t[22] = w),
      (t[23] = T))
    : (T = t[23]);
  let E;
  t[24] !== C || t[25] !== T
    ? ((E = (0, Y.jsx)(m, { children: (0, Y.jsxs)(ee, { children: [C, T] }) })),
      (t[24] = C),
      (t[25] = T),
      (t[26] = E))
    : (E = t[26]);
  let D;
  t[27] !== E || t[28] !== u || t[29] !== x
    ? ((D = (0, Y.jsxs)(b, { as: `form`, onSubmit: u, children: [p, x, E] })),
      (t[27] = E),
      (t[28] = u),
      (t[29] = x),
      (t[30] = D))
    : (D = t[30]);
  let O;
  return (
    t[31] !== D || t[32] !== l
      ? ((O = (0, Y.jsx)(te, { open: !0, onOpenChange: l, children: D })),
        (t[31] = D),
        (t[32] = l),
        (t[33] = O))
      : (O = t[33]),
    O
  );
}
function q(e, t) {
  e.get(F)
    .trackCounter(t)
    .catch(() => {});
}
var J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((J = I()),
      o(),
      re(),
      _(),
      S(),
      U(),
      M(),
      P(),
      oe(),
      v(),
      L(),
      C(),
      B(),
      W(),
      w(),
      D(),
      p(),
      ie(),
      f(),
      y(),
      E(),
      l(),
      (Y = O()),
      (X = `4020418403`),
      (Z = class extends Error {}),
      (Q = c(u, ({ scope: e }) => ({
        mutationFn: async ({ action: n, owner: a }) => {
          let o = r?.automations;
          if (o == null)
            throw Error(`Local automation migration is unavailable`);
          if (n === `decline`) return (await o.decline(a), o.getState());
          if (
            !R(e, `local`) &&
            !e.get(G).data?.consentAccepted &&
            (await V({
              scope: e,
              hostId: s,
              queryClient: e.queryClient,
              shouldUseNewAppLifecycle: e.get(t, `403472035`),
            }),
            !R(e, `local`))
          )
            throw new Z(
              e.get(i).formatMessage({
                id: `inbox.automations.habitatMigration.appUnavailable`,
                defaultMessage: `The Automations app isn't available in this session. Try again or choose Not now to keep using local automations`,
                description: `Explains that cloud sync cannot start until the Automations app is available, and that the user can retry or continue using local automations`,
              }),
            );
          return o.migrate(a);
        },
        onMutate: ({ action: t, owner: n }) => {
          if (n.accountId !== e.get(k) || n.userId !== e.get(A))
            throw Error(`The signed-in automation owner changed`);
          return (
            t === `migrate` &&
              (q(e, T.CODEX_AUTOMATION_MIGRATION_COUNTER_STARTED),
              e.query.setData(G, (e) =>
                e == null ? void 0 : { ...e, status: `migrating` },
              )),
            n
          );
        },
        onSuccess: (t, { action: n }, r) => {
          r?.accountId === e.get(k) &&
            r.userId === e.get(A) &&
            (e.query.setData(G, t),
            n === `migrate` &&
              q(
                e,
                t.status === `complete`
                  ? T.CODEX_AUTOMATION_MIGRATION_COUNTER_COMPLETED
                  : T.CODEX_AUTOMATION_MIGRATION_COUNTER_FAILED,
              ),
            n === `migrate` &&
              t.status === `complete` &&
              e.queryClient.invalidateQueries({
                queryKey: a(`list-automations`),
              }));
        },
        onError: (t, { action: n }, r) => {
          (ae.warning(`Desktop automation sync failed`, {
            safe: {
              action: n,
              reason:
                t instanceof Z
                  ? `automations_app_unavailable`
                  : `action_failed`,
            },
            sensitive: { error: t },
          }),
            r?.accountId === e.get(k) &&
              r.userId === e.get(A) &&
              (n === `migrate` &&
                q(e, T.CODEX_AUTOMATION_MIGRATION_COUNTER_FAILED),
              e.query.setData(G, (n) => ({
                status: `error`,
                pendingCount: n?.pendingCount ?? 0,
                migratedCount: n?.migratedCount ?? 0,
                consentAccepted: n?.consentAccepted,
                error:
                  t instanceof Z
                    ? t.message
                    : e.get(i).formatMessage({
                        id: `inbox.automations.habitatMigration.syncFailed`,
                        defaultMessage: `Couldn't sync automations. Try again`,
                        description: `Error shown when local automation cloud sync fails`,
                      }),
              }))));
        },
      }))));
  }))();
}
$();
export { se as HabitatAutomationMigrationPrompt };
//# sourceMappingURL=habitat-automation-migration-dialog-e0fd7664c171.js.map
