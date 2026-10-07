import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C3t as t,
  HB as n,
  KO as r,
  MO as i,
  Nin as a,
  Oin as o,
  Rin as s,
  UB as c,
  ZO as l,
  cD as u,
  cO as d,
  cfn as f,
  eln as p,
  f7t as m,
  m7t as h,
  rO as g,
  sfn as _,
  tD as v,
  vYt as y,
  vtt as b,
  x6 as x,
  yO as S,
} from "./app-shared-122c56612a72.js";
import {
  Fj as C,
  IL as w,
  Ij as T,
  iKt as E,
  lgn as D,
  rKt as O,
  ugn as k,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as A,
  t as j,
} from "./model-and-reasoning-effort-translations-a7cd15d79855.js";
function M(e) {
  let t = (0, I.c)(30),
    {
      cloudAutomation: n,
      destination: i,
      model: o,
      reasoningEffort: l,
      rrule: u,
      scheduleLabel: d,
      title: f,
    } = e,
    p = s(),
    m;
  t[0] !== n || t[1] !== p || t[2] !== u || t[3] !== d
    ? ((m =
        n == null
          ? (d ??
            r({
              rrule: u,
              intl: p,
              fallbackMessage: p.formatMessage({
                id: `settings.automations.rruleSummaryFallback`,
                defaultMessage: `Custom schedule`,
                description: `Fallback label when RRULE summary cannot be generated`,
              }),
            }))
          : g(n, p)),
      (t[0] = n),
      (t[1] = p),
      (t[2] = u),
      (t[3] = d),
      (t[4] = m))
    : (m = t[4]);
  let h = m,
    _;
  bb0: switch (i) {
    case `cloud`: {
      let e;
      (t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, L.jsx)(a, {
            id: `tabThumbnail.automation.destination.cloud`,
            defaultMessage: `Cloud`,
            description: `Destination metadata shown in a scheduled task tab thumbnail for a task that runs in the cloud`,
          })),
          (t[5] = e))
        : (e = t[5]),
        (_ = e));
      break bb0;
    }
    case `existing-chat`: {
      let e;
      (t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, L.jsx)(a, {
            id: `tabThumbnail.automation.destination.existingChat`,
            defaultMessage: `Existing chat`,
            description: `Destination metadata shown in a scheduled task tab thumbnail for a task that runs in an existing chat`,
          })),
          (t[6] = e))
        : (e = t[6]),
        (_ = e));
      break bb0;
    }
    case `new-chat`: {
      let e;
      (t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, L.jsx)(a, {
            id: `tabThumbnail.automation.destination.newChat`,
            defaultMessage: `New chat`,
            description: `Destination metadata shown in a scheduled task tab thumbnail for a task that starts a new chat`,
          })),
          (t[7] = e))
        : (e = t[7]),
        (_ = e));
    }
  }
  let v;
  t[8] === l
    ? (v = t[9])
    : ((v = l != null && c(l) ? (0, L.jsx)(j, { effort: l }) : null),
      (t[8] = l),
      (t[9] = v));
  let y = v,
    b;
  t[10] === h
    ? (b = t[11])
    : ((b =
        h == null
          ? null
          : {
              label: (0, L.jsx)(a, {
                id: `tabThumbnail.automation.schedule`,
                defaultMessage: `Schedule`,
                description: `Label for schedule metadata in a scheduled task tab thumbnail`,
              }),
              value: h,
            }),
      (t[10] = h),
      (t[11] = b));
  let S;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, L.jsx)(a, {
        id: `tabThumbnail.automation.destination`,
        defaultMessage: `Runs in`,
        description: `Label for destination metadata in a scheduled task tab thumbnail`,
      })),
      (t[12] = S))
    : (S = t[12]);
  let w;
  t[13] === _
    ? (w = t[14])
    : ((w = { label: S, value: _ }), (t[13] = _), (t[14] = w));
  let T;
  t[15] === o
    ? (T = t[16])
    : ((T =
        o == null
          ? null
          : {
              label: (0, L.jsx)(a, {
                id: `tabThumbnail.automation.modelLabel`,
                defaultMessage: `Model`,
                description: `Label for model metadata in a scheduled task tab thumbnail`,
              }),
              value: o,
            }),
      (t[15] = o),
      (t[16] = T));
  let E;
  t[17] === y
    ? (E = t[18])
    : ((E =
        y == null
          ? null
          : {
              label: (0, L.jsx)(a, {
                id: `tabThumbnail.automation.reasoning`,
                defaultMessage: `Reasoning`,
                description: `Label for reasoning metadata in a scheduled task tab thumbnail`,
              }),
              value: y,
            }),
      (t[17] = y),
      (t[18] = E));
  let D;
  t[19] !== b || t[20] !== w || t[21] !== T || t[22] !== E
    ? ((D = [b, w, T, E].filter(P)),
      (t[19] = b),
      (t[20] = w),
      (t[21] = T),
      (t[22] = E),
      (t[23] = D))
    : (D = t[23]);
  let O = D,
    k;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, L.jsx)(x, {})), (t[24] = k))
    : (k = t[24]);
  let A;
  t[25] === O ? (A = t[26]) : ((A = O.map(N)), (t[25] = O), (t[26] = A));
  let M;
  return (
    t[27] !== A || t[28] !== f
      ? ((M = (0, L.jsx)(C, {
          icon: k,
          subtitle: null,
          title: f,
          sections: A,
        })),
        (t[27] = A),
        (t[28] = f),
        (t[29] = M))
      : (M = t[29]),
    M
  );
}
function N(e) {
  let { label: t, value: n } = e;
  return { kind: `block`, content: (0, L.jsx)(F, { label: t, value: n }) };
}
function P(e) {
  return e != null;
}
function F(e) {
  let t = (0, I.c)(7),
    { label: n, value: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, L.jsx)(`span`, {
        className: `shrink-0 text-codex-description`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = (0, L.jsx)(`span`, {
        className: `min-w-0 text-end text-secondary`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, L.jsxs)(`div`, {
          className: `flex items-start justify-between gap-3 text-xs leading-4`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
var I, L;
function R() {
  return (R = e(() => {
    ((I = _()), n(), o(), T(), A(), b(), l(), d(), (L = p()));
  }))();
}
function z(e) {
  let n = (0, B.c)(7),
    { readState: r, request: i, title: a } = e,
    o = h(O),
    s;
  n[0] !== r || n[1] !== i || n[2] !== o || n[3] !== a
    ? ((s = () => {
        if (i.type === `site`)
          return {
            destination: `cloud`,
            model: null,
            reasoningEffort: null,
            rrule: i.proposal.rrule ?? null,
            scheduleLabel: null,
            title: a,
          };
        let e = w({
          request: i,
          savedAutomationId: r()?.savedAutomationId ?? null,
        });
        if (e.type === `proposal`) {
          let t =
              e.targetAutomationId == null
                ? null
                : (o.query
                    .getData(k)
                    ?.items.find((t) => t.id === e.targetAutomationId) ?? null),
            n = S({ seed: e.seed, targetAutomation: t }),
            r = n.kind === `heartbeat`;
          return {
            destination: r ? `existing-chat` : `new-chat`,
            model: r ? null : n.model,
            reasoningEffort: r ? null : n.reasoningEffort,
            rrule: n.rawRrule,
            scheduleLabel: null,
            title: a,
          };
        }
        let n = o.query.getData(k)?.items.find((t) => t.id === e.automationId);
        if (n != null) {
          let e = t(n);
          return {
            destination: e ? `existing-chat` : `new-chat`,
            model: e ? null : n.model,
            reasoningEffort: e ? null : n.reasoningEffort,
            rrule: n.rrule,
            scheduleLabel: null,
            title: a,
          };
        }
        let s = o.query.getData(v, e.automationId);
        return s == null
          ? null
          : {
              cloudAutomation: s,
              destination: `cloud`,
              model: null,
              reasoningEffort: null,
              rrule: null,
              scheduleLabel: null,
              title: a,
            };
      }),
      (n[0] = r),
      (n[1] = i),
      (n[2] = o),
      (n[3] = a),
      (n[4] = s))
    : (s = n[4]);
  let [c] = (0, V.useState)(s),
    l;
  return (
    n[5] === c
      ? (l = n[6])
      : ((l = c == null ? null : (0, H.jsx)(M, { ...c })),
        (n[5] = c),
        (n[6] = l)),
    l
  );
}
var B, V, H;
function U() {
  return (U = e(() => {
    ((B = _()), m(), y(), (V = f()), E(), R(), D(), i(), u(), (H = p()));
  }))();
}
U();
export { z as RegisteredAutomationThumbnail };
//# sourceMappingURL=registered-20372a6e4ac6.js.map
