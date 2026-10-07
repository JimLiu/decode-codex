import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  COt as n,
  EOt as r,
  GDt as i,
  GJt as a,
  JDt as o,
  KDt as s,
  KJt as c,
  Nin as l,
  Oin as u,
  SDt as d,
  cfn as f,
  eln as p,
  f7t as m,
  m7t as h,
  sfn as g,
} from "./app-shared-122c56612a72.js";
import {
  XM as _,
  YM as v,
  nZt as y,
  tZt as b,
} from "./app-initial-69cd8dbddec5.js";
function x(e) {
  let t = (0, C.c)(8),
    { reason: r } = e,
    i = h(a),
    [c, l] = (0, w.useState)(!1),
    u;
  t[0] === i
    ? (u = t[1])
    : ((u = async () => {
        l(!0);
        let { accountId: e } = i.get(d);
        (await Promise.allSettled([
          o(`account-info`),
          ...(e == null ? [] : [s(e)]),
        ]),
          await Promise.allSettled([
            i.queryClient.invalidateQueries({
              queryKey: n(`account-info`),
              refetchType: `all`,
            }),
            ...(e == null
              ? []
              : [
                  i.queryClient.invalidateQueries({
                    queryKey: [`accounts`, `settings`, e],
                    refetchType: `all`,
                  }),
                ]),
          ]),
          l(!1));
      }),
      (t[0] = i),
      (t[1] = u));
  let f = u,
    p;
  t[2] === f ? (p = t[3]) : ((p = () => void f()), (t[2] = f), (t[3] = p));
  let m;
  return (
    t[4] !== c || t[5] !== r || t[6] !== p
      ? ((m = (0, T.jsx)(S, { isRetrying: c, onRetry: p, reason: r })),
        (t[4] = c),
        (t[5] = r),
        (t[6] = p),
        (t[7] = m))
      : (m = t[7]),
    m
  );
}
function S(e) {
  let t = (0, C.c)(12),
    { isRetrying: n, onRetry: r, reason: i } = e,
    a = n !== void 0 && n,
    o;
  t[0] === i ? (o = t[1]) : ((o = v(i)), (t[0] = i), (t[1] = o));
  let s = o;
  if (i !== `error` && s == null) return null;
  let c;
  t[2] === s
    ? (c = t[3])
    : ((c = s == null ? null : (0, T.jsx)(l, { ...s })),
      (t[2] = s),
      (t[3] = c));
  let u = c;
  if (i === `error`) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, T.jsx)(l, {
          id: `chatgptConversations.workCloud.accessError`,
          defaultMessage: `Could not check access to Work in the cloud`,
          description: `Shown above the Work composer when an account or workspace access request failed and submission is unavailable. The adjacent retry button checks access again.`,
        })),
        (t[4] = e))
      : (e = t[4]),
      (u = e));
  }
  let d;
  t[5] === i
    ? (d = t[6])
    : ((d =
        i === `error`
          ? (0, T.jsx)(l, {
              id: `chatgptConversations.workCloud.retryAccess`,
              defaultMessage: `Try again`,
              description: `Button that retries the account and workspace access check needed to start a Work task in the cloud.`,
            })
          : void 0),
      (t[5] = i),
      (t[6] = d));
  let f;
  return (
    t[7] !== u || t[8] !== a || t[9] !== r || t[10] !== d
      ? ((f = (0, T.jsx)(b, {
          ariaLive: `polite`,
          content: u,
          density: `compact`,
          isPrimaryCtaDisabled: a,
          onPrimaryCtaClick: r,
          primaryCtaText: d,
          role: `status`,
        })),
        (t[7] = u),
        (t[8] = a),
        (t[9] = r),
        (t[10] = d),
        (t[11] = f))
      : (f = t[11]),
    f
  );
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = g()), m(), (w = f()), u(), i(), t(), y(), c(), r(), _(), (T = p()));
  }))();
}
export { S as n, E as r, x as t };
//# sourceMappingURL=cloud-project-unavailable-banner-bb38d8ce6187.js.map
