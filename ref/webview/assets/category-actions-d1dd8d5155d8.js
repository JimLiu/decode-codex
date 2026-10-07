import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B7t as t,
  Bdn as n,
  Bvt as r,
  GJt as i,
  Gdn as a,
  Gvt as o,
  Hdn as s,
  KJt as c,
  L7t as l,
  Ndn as u,
  Rdn as d,
  Sdn as f,
  Tdn as p,
  UPt as m,
  YPt as h,
  f7t as g,
  ikt as _,
  jdn as v,
  mkt as y,
  udn as b,
} from "./app-shared-122c56612a72.js";
import { Abt as x, Ebt as S, Mbt as C } from "./app-initial-69cd8dbddec5.js";
async function w(e, t, n, i, a = e.get(_)) {
  let o = typeof n.payload?.action == `string` ? n.payload.action : n.type,
    s = o === `ledger_transaction_category_save`,
    c = k.safeParse(n.payload),
    l = i();
  if (!c.success || !l || (s && c.data.corrections.length !== 1)) return;
  let { corrections: u, detail_context: d } = c.data,
    [f] = u,
    p = e.get(_),
    m = l.getState(),
    g = () => e.get(_) === p,
    v = e.get(P, a),
    y = v.pending.then(() =>
      g()
        ? r
            .safePost(`/widget_server_action`, {
              requestBody: {
                action_type: o,
                payload: s
                  ? { corrections: u, detail_context: d }
                  : { corrections: u },
              },
              signal: AbortSignal.timeout(12e4),
            })
            .catch(() => null)
        : null,
    );
  ((v.pending = y), v.latestByWidget.set(l, y));
  let b = () =>
      i() === l &&
      g() &&
      v.latestByWidget.get(l) === y &&
      (!s ||
        (l.getState().transaction_id === f.transaction_id &&
          l.getState().sensitive_values_hidden === m.sensitive_values_hidden &&
          l.getState().draft_primary_category_id ===
            f.target_primary_category)),
    x = await y;
  if (!g()) return;
  E(e, a);
  let S = x?.data,
    C =
      x?.status === `success` &&
      (!s ||
        (S?.transaction_id === f.transaction_id &&
          S.primary_category_id === f.target_primary_category &&
          (S.saved_count === 0 || S.saved_count === 1)));
  if (!b()) return;
  if ((s && l.setState({ category_save_in_progress: !1 }, !1), !C)) {
    e.get(h).danger(
      x?.status_message ||
        t.formatMessage({
          id: `personalFinance.dashboard.categoryReviewSaveError`,
          defaultMessage: `Could not save category edits`,
          description: `Error toast when changes to transaction categories cannot be saved in Personal Finance, including its dashboard, conversations, and transaction details`,
        }),
      {
        errorAnalytics: {
          toastId: `personalFinance.dashboard.categoryReviewSaveError`,
        },
      },
    );
    return;
  }
  if (!s) {
    let e = j.safeParse(l.getState());
    if (e.success) {
      let t = new Map(
        u.map((e) => [e.transaction_id, e.target_primary_category]),
      );
      l.setState(
        {
          transactions: e.data.transactions.filter(
            (n) =>
              t.get(n.id) !==
              (e.data.draft_primary_category_by_id?.[n.id] ??
                n.draft_primary_category_id),
          ),
        },
        !1,
      );
    }
    return;
  }
  let w = D(S?.category_context);
  (l.setState(
    {
      saved_primary_category_id: f.target_primary_category,
      category_label: m.draft_category_label,
      category_icon: m.draft_category_icon,
      category_context_loading: !1,
      ...(w ?? {
        budget: null,
        related_transactions: [],
        category_context_stale: !0,
      }),
    },
    !1,
  ),
    T(e, i, a, d));
}
async function T(e, t, i = e.get(_), a) {
  let o = t(),
    c = M.safeParse(o?.getState());
  if (!o || !c.success) return;
  let l = c.data;
  if (
    !l.category_context_stale ||
    l.category_context_loading ||
    l.category_save_in_progress ||
    l.saved_primary_category_id !== l.draft_primary_category_id
  )
    return;
  let u = e.get(_),
    d = () => {
      let n = o.getState();
      return (
        t() === o &&
        e.get(_) === u &&
        n.transaction_id === l.transaction_id &&
        n.sensitive_values_hidden === l.sensitive_values_hidden &&
        !n.category_save_in_progress &&
        n.saved_primary_category_id === l.saved_primary_category_id &&
        n.draft_primary_category_id === l.saved_primary_category_id
      );
    },
    f = n(s(), v()).safeParse(
      a ?? {
        displayTitle: l.display_name,
        merchant_name: l.merchant_name,
        transaction_date: l.transaction_date,
        date_label: l.date_label,
        amount_label: l.amount_label,
        account_name: l.account_name,
        month_start: l.month_start,
        currency_code: l.currency_code,
        logo_url: l.logo_url,
        sensitive_values_hidden: l.sensitive_values_hidden,
      },
    );
  if (f.success) {
    o.setState({ category_context_loading: !0 }, !1);
    try {
      for (let t = 0; t < 2; t += 1) {
        if ((t > 0 && (await new Promise((e) => setTimeout(e, 1e3))), !d()))
          return;
        let n = await r
          .safePost(`/widget_server_action`, {
            requestBody: {
              action_type: `ledger_transaction_category_context`,
              payload: {
                transaction_id: l.transaction_id,
                primary_category_id: l.saved_primary_category_id,
                detail_context: f.data,
              },
            },
            signal: AbortSignal.timeout(2e4),
          })
          .catch(() => null);
        if (!d()) return;
        if (n?.status !== `success`) continue;
        let a = n.data;
        if (
          a?.transaction_id !== l.transaction_id ||
          a.primary_category_id !== l.saved_primary_category_id ||
          a.superseded === !0
        )
          return;
        let s = D(a.category_context);
        if (s) {
          (o.setState({ ...s, category_context_loading: !1 }, !1), E(e, i));
          return;
        }
      }
    } finally {
      d() && o.setState({ category_context_loading: !1 }, !1);
    }
  }
}
function E(e, t) {
  t != null &&
    (e.set(N, t, (e) => e + 1),
    Promise.all([e.query.invalidate(x, t), e.query.invalidate(C, t)]));
}
function D(e) {
  let t = A.safeParse(e);
  return t.success ? t.data : void 0;
}
var O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (g(),
      b(),
      y(),
      o(),
      m(),
      c(),
      S(),
      (O = f(
        d({
          transaction_id: s().trim().min(1),
          target_primary_category: s().trim().min(1),
        }),
      ).min(1)),
      (k = d({ corrections: O, detail_context: n(s(), v()).optional() })),
      (A = d({
        budget: n(s(), a()).nullable(),
        related_transactions: f(a()),
        category_context_stale: u(!1),
      })),
      (j = d({
        transactions: f(
          d({ id: s(), draft_primary_category_id: s().optional() }).loose(),
        ),
        draft_primary_category_by_id: n(s(), s()).optional(),
      })),
      (M = d({
        transaction_id: s().min(1),
        saved_primary_category_id: s().min(1),
        draft_primary_category_id: s(),
        category_context_stale: p(),
        category_save_in_progress: p(),
        category_context_loading: p(),
        sensitive_values_hidden: p(),
      }).loose()),
      (N = l(i, (e) => 0)),
      (P = t(i, (e) => ({
        pending: Promise.resolve(void 0),
        latestByWidget: new WeakMap(),
      }))));
  }))();
}
export { w as i, F as n, T as r, N as t };
//# sourceMappingURL=category-actions-d1dd8d5155d8.js.map
