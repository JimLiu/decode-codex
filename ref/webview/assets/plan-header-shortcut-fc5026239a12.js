import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  Bvt as n,
  D$ as r,
  GJt as i,
  Gjt as a,
  Gvt as o,
  Hpt as s,
  KJt as c,
  ME as l,
  Oin as u,
  P$ as d,
  P7t as f,
  PE as p,
  QMt as m,
  Rin as ee,
  UPt as h,
  Vpt as g,
  Wjt as _,
  YPt as v,
  _7t as y,
  cD as b,
  cdn as x,
  cfn as S,
  eln as C,
  f7t as w,
  ikt as T,
  jjt as te,
  k7t as E,
  kjt as D,
  ldn as O,
  m7t as k,
  mkt as A,
  sfn as j,
  tD as M,
} from "./app-shared-122c56612a72.js";
import {
  Hd as N,
  Mkn as P,
  Ud as F,
  Vd as I,
  Wxn as L,
  bHt as R,
  xHt as z,
} from "./app-initial-69cd8dbddec5.js";
function B(e) {
  let t = (0, V.c)(8),
    { title: n, ariaLabel: r, icon: i, onOpen: a, loading: o } = e,
    s = o !== void 0 && o,
    c;
  t[0] === n
    ? (c = t[1])
    : ((c = (0, H.jsx)(`span`, {
        className: `truncate select-none`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = c));
  let u;
  return (
    t[2] !== r || t[3] !== i || t[4] !== s || t[5] !== a || t[6] !== c
      ? ((u = (0, H.jsxs)(l, {
          className: `max-w-full`,
          color: `ghostActive`,
          size: `toolbar`,
          allowShrink: !0,
          loading: s,
          "aria-label": r,
          onClick: a,
          children: [i, c],
        })),
        (t[2] = r),
        (t[3] = i),
        (t[4] = s),
        (t[5] = a),
        (t[6] = c),
        (t[7] = u))
      : (u = t[7]),
    u
  );
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = j()), p(), (H = C()));
  }))();
}
var W;
function G() {
  return (G = e(() => {
    (w(),
      A(),
      c(),
      a(),
      te(),
      o(),
      (W = E(i, (e, { get: t }) => {
        let r = t(T);
        return {
          queryKey: [`automation-plan-file`, r, e],
          enabled: r != null && e !== ``,
          staleTime: _.ONE_MINUTE,
          retry: !1,
          queryFn: async ({ signal: t }) => {
            try {
              return await n.safeGet(
                `/files/library/files/{library_file_id}/node`,
                {
                  parameters: { path: { library_file_id: e } },
                  additionalHeaders:
                    r == null ? void 0 : { "ChatGPT-Account-ID": r },
                  expectedErrorStatuses: [403, 404],
                  signal: t,
                },
              );
            } catch (e) {
              if (e instanceof D && (e.status === 403 || e.status === 404))
                return null;
              throw e;
            }
          },
        };
      })));
  }))();
}
var K, q;
function J() {
  return (J = e(() => {
    (w(),
      b(),
      c(),
      m(),
      L(),
      (K = f(i, (e, { get: n }) => {
        if (!n(t, `2840857813`)) return null;
        let r = n(P, e),
          i = r?.at(-1)?.messageId;
        if (i == null) return null;
        let a = new Set(
          r
            ?.filter(({ messageId: e }) => e === i)
            .map(({ automationId: e }) => e),
        );
        return a.size === 1 ? ([...a][0] ?? null) : null;
      })),
      (q = f(i, (e, { get: t }) => {
        let n = t(K, e);
        return n == null ? null : t(M, n).data?.automation.title.trim() || null;
      })));
  }))();
}
function Y(e) {
  let t = (0, X.c)(19),
    { conversationId: i } = e,
    a = k(r),
    o = ee(),
    s = y(K, i),
    c = y(q, i),
    l = y(s == null ? null : M, s ?? ``),
    u;
  t[0] === l?.data?.automation.plan_file_id
    ? (u = t[1])
    : ((u = /^file-inline-(libfile[_-][^~]+)(?:~.*)?$/.exec(
        l?.data?.automation.plan_file_id ?? ``,
      )?.[1]),
      (t[0] = l?.data?.automation.plan_file_id),
      (t[1] = u));
  let d = u,
    f = y(d == null ? null : W, d ?? ``),
    [p, m] = (0, Z.useState)(null),
    h = (0, Z.useRef)(null),
    _;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = () => () => h.current?.abort()), (t[2] = _))
    : (_ = t[2]);
  let b;
  if (
    (t[3] !== s || t[4] !== i
      ? ((b = [i, s]), (t[3] = s), (t[4] = i), (t[5] = b))
      : (b = t[5]),
    (0, Z.useEffect)(_, b),
    s == null ||
      c == null ||
      f?.data?.mime_type !== `text/markdown` ||
      f.data.access_kind !== `owned`)
  )
    return null;
  let x;
  t[6] !== o || t[7] !== c
    ? ((x = o.formatMessage(
        {
          id: `chatgptConversations.automationPlan.openNamedPlan`,
          defaultMessage: `Open plan: {title}`,
          description: `Accessible label for the conversation header shortcut. Title is the Automation's title.`,
        },
        { title: c },
      )),
      (t[6] = o),
      (t[7] = c),
      (t[8] = x))
    : (x = t[8]);
  let S = p === s,
    C;
  t[9] !== s || t[10] !== i || t[11] !== o || t[12] !== a
    ? ((C = () => {
        let e = a.get(T);
        h.current?.abort();
        let t = new AbortController();
        ((h.current = t), m(s));
        let r = () => !t.signal.aborted && a.get(T) === e && a.get(K, i) === s;
        (async () => {
          if (!I({ browserPreview: !0 }))
            throw Error(`Plan preview is unavailable`);
          let e = await n.safeGet(`/automation/{automation_id}`, {
            parameters: { path: { automation_id: s } },
            signal: t.signal,
          });
          if (!r()) return;
          let o = /^file-inline-(libfile[_-][^~]+)(?:~.*)?$/.exec(
            e.plan_file_id ?? ``,
          )?.[1];
          if (o == null) throw Error(`Saved plan not found`);
          let c = await n.safeGet(
            `/files/library/files/{library_file_id}/node`,
            { parameters: { path: { library_file_id: o } }, signal: t.signal },
          );
          if (r()) {
            if (c.mime_type !== `text/markdown` || c.access_kind !== `owned`)
              throw Error(`Saved plan is inaccessible`);
            await F(a, {
              conversationId: g(i),
              fileName: c.name,
              libraryArtifactType: c.library_artifact_type,
              mimeType: c.mime_type,
              browserPreview: !0,
              fullWidth: !1,
              downloadFallback: !1,
              tabKey: `automation-plan:${c.id}`,
              signal: t.signal,
              isAccessBlocked: (e) => e.get(K, i) !== s,
              target: {
                type: `file-id`,
                fileId: `file-inline-${c.id}`,
                libraryFileId: c.id,
              },
            });
          }
        })()
          .catch((e) => {
            r() &&
              (O.warning(`Automation plan failed to open`, {
                safe: {},
                sensitive: { error: e },
              }),
              a.get(v).danger(
                o.formatMessage({
                  id: `chatgptConversations.automationPlan.openFailed`,
                  defaultMessage: `Failed to open file`,
                  description: `Error toast when opening the saved plan from the conversation header fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: `chatgptConversations.automationPlan.openFailed`,
                  },
                },
              ));
          })
          .finally(() => {
            h.current === t && m(null);
          });
      }),
      (t[9] = s),
      (t[10] = i),
      (t[11] = o),
      (t[12] = a),
      (t[13] = C))
    : (C = t[13]);
  let w;
  return (
    t[14] !== x || t[15] !== S || t[16] !== C || t[17] !== c
      ? ((w = (0, Q.jsx)(R.HeaderAction, {
          actionId: `automation-plan`,
          align: `start`,
          children: (0, Q.jsx)(B, {
            title: c,
            ariaLabel: x,
            loading: S,
            onOpen: C,
          }),
        })),
        (t[14] = x),
        (t[15] = S),
        (t[16] = C),
        (t[17] = c),
        (t[18] = w))
      : (w = t[18]),
    w
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = j()),
      w(),
      (Z = S()),
      u(),
      z(),
      A(),
      b(),
      h(),
      d(),
      x(),
      o(),
      s(),
      U(),
      N(),
      G(),
      J(),
      (Q = C()));
  }))();
}
$();
export { Y as AutomationPlanHeaderShortcut };
//# sourceMappingURL=plan-header-shortcut-fc5026239a12.js.map
