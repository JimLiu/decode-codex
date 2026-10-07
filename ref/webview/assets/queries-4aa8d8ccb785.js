import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  Gjt as n,
  PG as r,
  Wjt as i,
  ajt as a,
  cjt as o,
  dYt as s,
  sYt as c,
  sfn as l,
  uYt as u,
} from "./app-shared-122c56612a72.js";
function d(e) {
  let n = (0, L.c)(11),
    { credits: r, enabled: o, isPolling: c } = e,
    l = c === void 0 || c,
    { accountId: u, authMethod: d, userId: f } = t(),
    p = Math.round(r * 1e6) / 1e6,
    m;
  n[0] !== u || n[1] !== p || n[2] !== f
    ? ((m = [...R, `credit-estimate`, u, f, p]),
      (n[0] = u),
      (n[1] = p),
      (n[2] = f),
      (n[3] = m))
    : (m = n[3]);
  let h;
  n[4] === p
    ? (h = n[5])
    : ((h = async () => {
        try {
          return await a.safePost(`/wham/usage/credits/estimate`, {
            requestBody: { credits: p },
          });
        } catch {
          return null;
        }
      }),
      (n[4] = p),
      (n[5] = h));
  let g = o && p > 0 && d === `chatgpt` && u != null && f != null,
    _ = l ? i.THIRTY_SECONDS : !1,
    v;
  return (
    n[6] !== m || n[7] !== h || n[8] !== g || n[9] !== _
      ? ((v = {
          queryKey: m,
          queryFn: h,
          enabled: g,
          refetchInterval: _,
          staleTime: i.THIRTY_SECONDS,
          refetchOnWindowFocus: !1,
          retry: !1,
        }),
        (n[6] = m),
        (n[7] = h),
        (n[8] = g),
        (n[9] = _),
        (n[10] = v))
      : (v = n[10]),
    s(v)
  );
}
function f(e) {
  let n = (0, L.c)(26),
    {
      balanceUnit: r,
      breakdown: o,
      days: c,
      enabled: l,
      isPolling: u,
      scope: d,
    } = e,
    f = u === void 0 || u,
    p = d === void 0 ? `workspace` : d,
    { accountId: m, authMethod: h, userId: g } = t(),
    _;
  n[0] === c ? (_ = n[1]) : ((_ = P(c)), (n[0] = c), (n[1] = _));
  let { endDate: v, startDate: y } = _,
    b;
  n[2] !== m ||
  n[3] !== r ||
  n[4] !== o ||
  n[5] !== v ||
  n[6] !== p ||
  n[7] !== y ||
  n[8] !== g
    ? ((b =
        p === `business`
          ? [...R, `business-usage`, m, g, y, v]
          : [
              ...R,
              `credit-history`,
              m,
              g,
              p,
              ...(p === `consumer` ? [] : [y, v, o]),
              ...(p === `workspace` && r != null ? [r] : []),
            ]),
      (n[2] = m),
      (n[3] = r),
      (n[4] = o),
      (n[5] = v),
      (n[6] = p),
      (n[7] = y),
      (n[8] = g),
      (n[9] = b))
    : (b = n[9]);
  let C;
  n[10] !== r || n[11] !== o || n[12] !== v || n[13] !== p || n[14] !== y
    ? ((C = async () => {
        if (p === `consumer`)
          return a.safeGet(`/wham/usage/credit-usage-events`);
        if (p === `business`) return x(y, v);
        let e = await a.safeGet(
          `/wham/usage/daily-workspace-user-credit-usage`,
          {
            parameters: {
              query: {
                start_date: y,
                end_date: v,
                breakdown: o === `reasoning` ? `reasoning_effort` : o,
                ...(r == null ? {} : { balance_unit: r }),
              },
            },
          },
        );
        if ((e.unit ?? `credit`) !== (r ?? `credit`))
          throw Error(`Usage history response has an unexpected balance unit`);
        return e;
      }),
      (n[10] = r),
      (n[11] = o),
      (n[12] = v),
      (n[13] = p),
      (n[14] = y),
      (n[15] = C))
    : (C = n[15]);
  let w;
  n[16] !== o || n[17] !== v || n[18] !== y
    ? ((w = (e) => S(e, y, v, o)),
      (n[16] = o),
      (n[17] = v),
      (n[18] = y),
      (n[19] = w))
    : (w = n[19]);
  let T = l && h === `chatgpt` && m != null && g != null,
    E = f ? i.ONE_MINUTE : !1,
    D;
  return (
    n[20] !== b || n[21] !== C || n[22] !== w || n[23] !== T || n[24] !== E
      ? ((D = {
          queryKey: b,
          queryFn: C,
          select: w,
          enabled: T,
          refetchInterval: E,
          staleTime: i.ONE_MINUTE,
          refetchOnWindowFocus: !1,
          retry: !1,
        }),
        (n[20] = b),
        (n[21] = C),
        (n[22] = w),
        (n[23] = T),
        (n[24] = E),
        (n[25] = D))
      : (D = n[25]),
    s(D)
  );
}
function p(e) {
  let n = (0, L.c)(16),
    { days: r, enabled: o, isPolling: c, offsetDays: l } = e,
    u = c === void 0 || c,
    d = l === void 0 ? 0 : l,
    { accountId: f, authMethod: p, userId: m } = t(),
    h;
  n[0] !== r || n[1] !== d
    ? ((h = P(r, d)), (n[0] = r), (n[1] = d), (n[2] = h))
    : (h = n[2]);
  let { endDate: g, startDate: _ } = h,
    v;
  n[3] !== f || n[4] !== g || n[5] !== _ || n[6] !== m
    ? ((v = [...R, `personal-history`, f, m, _, g]),
      (n[3] = f),
      (n[4] = g),
      (n[5] = _),
      (n[6] = m),
      (n[7] = v))
    : (v = n[7]);
  let y;
  n[8] !== g || n[9] !== _
    ? ((y = () =>
        a.safeGet(`/wham/usage/daily-token-usage-breakdown`, {
          parameters: {
            query: { start_date: _, end_date: g, group_by: `day` },
          },
        })),
      (n[8] = g),
      (n[9] = _),
      (n[10] = y))
    : (y = n[10]);
  let b = o && p === `chatgpt` && f != null && m != null,
    x = u ? i.ONE_MINUTE : !1,
    S;
  return (
    n[11] !== v || n[12] !== y || n[13] !== b || n[14] !== x
      ? ((S = {
          queryKey: v,
          queryFn: y,
          select: C,
          enabled: b,
          refetchInterval: x,
          staleTime: i.ONE_MINUTE,
          refetchOnWindowFocus: !1,
          retry: !1,
        }),
        (n[11] = v),
        (n[12] = y),
        (n[13] = b),
        (n[14] = x),
        (n[15] = S))
      : (S = n[15]),
    s(S)
  );
}
function m(e) {
  let n = (0, L.c)(19),
    { days: r, enabled: o, isPolling: c, scope: l } = e,
    u = c === void 0 || c,
    d = l === void 0 ? `workspace` : l,
    { accountId: f, authMethod: p, userId: m } = t(),
    h;
  n[0] === r ? (h = n[1]) : ((h = P(r)), (n[0] = r), (n[1] = h));
  let { endDate: g, startDate: _ } = h,
    v;
  n[2] !== f || n[3] !== g || n[4] !== d || n[5] !== _ || n[6] !== m
    ? ((v =
        d === `business`
          ? [...R, `business-usage`, f, m, _, g]
          : [...R, `token-history`, f, m, d, _, g]),
      (n[2] = f),
      (n[3] = g),
      (n[4] = d),
      (n[5] = _),
      (n[6] = m),
      (n[7] = v))
    : (v = n[7]);
  let y, b;
  n[8] !== g || n[9] !== d || n[10] !== _
    ? ((y = () =>
        d === `business`
          ? x(_, g)
          : a.safeGet(
              `/wham/usage/daily-workspace-user-token-usage-breakdown`,
              {
                parameters: {
                  query: {
                    start_date: _,
                    end_date: g,
                    group_by: `day`,
                    breakdown_by: [`model`],
                    modes: [`codex`, `work`],
                  },
                },
              },
            )),
      (b = (e) => T(e, _, g, d !== `workspace`)),
      (n[8] = g),
      (n[9] = d),
      (n[10] = _),
      (n[11] = y),
      (n[12] = b))
    : ((y = n[11]), (b = n[12]));
  let S = o && d !== `consumer` && p === `chatgpt` && f != null && m != null,
    C = u ? i.ONE_MINUTE : !1,
    w;
  return (
    n[13] !== v || n[14] !== y || n[15] !== b || n[16] !== S || n[17] !== C
      ? ((w = {
          queryKey: v,
          queryFn: y,
          select: b,
          enabled: S,
          refetchInterval: C,
          staleTime: i.ONE_MINUTE,
          refetchOnWindowFocus: !1,
          retry: !1,
        }),
        (n[13] = v),
        (n[14] = y),
        (n[15] = b),
        (n[16] = S),
        (n[17] = C),
        (n[18] = w))
      : (w = n[18]),
    s(w)
  );
}
function h(e) {
  let { query: t, ...n } = O(e, `turns`);
  return c({
    ...n,
    queryFn: () =>
      a.safeGet(`/wham/analytics/daily-workspace-usage-counts`, {
        parameters: { query: t },
      }),
    select: (e) => k(e, t.start_date, t.end_date),
    enabled: n.enabled && e.scope !== `workspace`,
  });
}
function g(e) {
  let { query: t, ...n } = O(e, `lines-of-code`);
  return c({
    ...n,
    queryFn: () =>
      a.safeGet(`/wham/analytics/code-attribution`, {
        parameters: { query: { ...t, group: `workspace` } },
      }),
    select: (e) =>
      N(
        e.data.map(({ code_attribution: e, date: t }) => ({
          date: t,
          total: e.lines_of_code.added,
          values: { linesOfCode: e.lines_of_code.added },
        })),
        [`linesOfCode`],
      ),
    enabled: n.enabled && e.scope === `business`,
  });
}
function _(e) {
  let { query: t, ...n } = O(e, `code-review`);
  return c({
    ...n,
    queryFn: () =>
      a.safeGet(`/wham/analytics/daily-code-review-metrics`, {
        parameters: { query: t },
      }),
    enabled: n.enabled && e.scope !== `workspace`,
  });
}
function v(e) {
  return b(`skills`, e);
}
function y(e) {
  return b(`plugins`, e);
}
function b(e, n) {
  let r = (0, L.c)(24),
    { days: o, enabled: c, isPolling: l, scope: u } = n,
    d = l === void 0 || l,
    f = u === void 0 ? `workspace` : u,
    { accountId: p, authMethod: m, userId: h } = t(),
    g;
  r[0] === o ? (g = r[1]) : ((g = P(o)), (r[0] = o), (r[1] = g));
  let { endDate: _, startDate: v } = g,
    y;
  r[2] !== p ||
  r[3] !== e ||
  r[4] !== _ ||
  r[5] !== f ||
  r[6] !== v ||
  r[7] !== h
    ? ((y = [...R, e, p, h, f, v, _]),
      (r[2] = p),
      (r[3] = e),
      (r[4] = _),
      (r[5] = f),
      (r[6] = v),
      (r[7] = h),
      (r[8] = y))
    : (y = r[8]);
  let b;
  r[9] !== e || r[10] !== _ || r[11] !== f || r[12] !== v
    ? ((b = () =>
        e === `skills`
          ? a.safeGet(`/wham/analytics/daily-skill-usage-metrics`, {
              parameters: {
                query: {
                  start_date: v,
                  end_date: _,
                  group_by: `day`,
                  top_skill_limit: f === `workspace` ? 6 : z,
                  workspace_user: !0,
                },
              },
            })
          : a.safeGet(`/wham/analytics/daily-plugin-usage-metrics`, {
              parameters: {
                query: {
                  start_date: v,
                  end_date: _,
                  group_by: `day`,
                  top_plugin_limit: f === `workspace` ? 8 : z,
                  workspace_user: !0,
                },
              },
            })),
      (r[9] = e),
      (r[10] = _),
      (r[11] = f),
      (r[12] = v),
      (r[13] = b))
    : (b = r[13]);
  let x;
  r[14] !== _ || r[15] !== f || r[16] !== v
    ? ((x = (e) => E(e, v, _, f)),
      (r[14] = _),
      (r[15] = f),
      (r[16] = v),
      (r[17] = x))
    : (x = r[17]);
  let S = c && m === `chatgpt` && p != null && h != null,
    C = d ? i.ONE_MINUTE : !1,
    w;
  return (
    r[18] !== y || r[19] !== b || r[20] !== x || r[21] !== S || r[22] !== C
      ? ((w = {
          queryKey: y,
          queryFn: b,
          select: x,
          enabled: S,
          refetchInterval: C,
          staleTime: i.ONE_MINUTE,
          refetchOnWindowFocus: !1,
          retry: !1,
        }),
        (r[18] = y),
        (r[19] = b),
        (r[20] = x),
        (r[21] = S),
        (r[22] = C),
        (r[23] = w))
      : (w = r[23]),
    s(w)
  );
}
function x(e, t) {
  return a.safeGet(`/wham/usage/daily-workspace-user-token-usage-breakdown`, {
    parameters: { query: { start_date: e, end_date: t, group_by: `day` } },
  });
}
function S(e, t, n, r) {
  if (`series` in e) {
    let r = new Map(e.data.map((e) => [e.date, e.values]));
    return {
      total: e.series.reduce((e, t) => e + t.total, 0),
      dataFreshnessTimestamp: e.data_freshness_ts ?? null,
      series: e.series,
      data: F(t, n).map((e) => ({ date: e, values: r.get(e) ?? {} })),
    };
  }
  let i = new Map(),
    a;
  for (let o of e.data) {
    let e = o.date.slice(0, 10);
    if (e < t || e > n) continue;
    let s = i.get(e) ?? {};
    if (`credit_amount` in o) {
      let e = A(o.product_surface);
      s[e] = (s[e] ?? 0) + o.credit_amount;
    } else if (
      ((a =
        (a ?? 0) +
        (o.models?.reduce((e, t) => e + (t.on_demand_credits ?? 0), 0) ?? 0)),
      r === `product`)
    )
      for (let [e, t] of Object.entries(
        o.premium_usage_values?.credit_usage_credits ?? {},
      )) {
        let n = A(e);
        s[n] = (s[n] ?? 0) + t;
      }
    else
      for (let e of o.models ?? []) {
        let t = r === `speed` ? (e.speed ?? `unknown`) : e.model;
        s[t] = (s[t] ?? 0) + (e.on_demand_credits ?? 0);
      }
    i.set(e, s);
  }
  let o = w(
    F(t, n).map((e) => ({ date: e, values: i.get(e) ?? {} })),
    `credits`,
    `data_freshness_ts` in e ? (e.data_freshness_ts ?? null) : null,
  );
  return a == null ? o : { ...o, paidModelTotal: a };
}
function C(e) {
  let t = w(
      e.data.map(({ date: e, models: t }) => {
        let n = {};
        for (let { credits: e, model: r } of t ?? []) n[r] = (n[r] ?? 0) + e;
        return { date: e, values: n };
      }),
      e.units,
      e.data_freshness_ts ?? null,
    ),
    n = new Set(
      e.units === `credits`
        ? []
        : t.series
            .filter(
              ({ key: e, total: n }) =>
                n > 0 && (e.toLowerCase() === `other` || n * 100 < t.total),
            )
            .map(({ key: e }) => e),
    ),
    r =
      n.size === 0
        ? t
        : w(
            t.data.map(({ date: e, values: t }) => {
              let r = {};
              for (let [e, i] of Object.entries(t)) {
                let t = n.has(e) ? `other` : e;
                r[t] = (r[t] ?? 0) + i;
              }
              return { date: e, values: r };
            }),
            t.units,
            t.dataFreshnessTimestamp,
          );
  return {
    attribution: e.data,
    ...w(
      e.data.map(({ date: e, product_surface_usage_values: t }) => {
        let n = {};
        for (let [e, r] of Object.entries(t)) {
          let t = A(e);
          n[t] = (n[t] ?? 0) + r;
        }
        return { date: e, values: n };
      }),
      e.units,
      e.data_freshness_ts ?? null,
    ),
    byModel: {
      ...r,
      series: r.series
        .filter(({ total: e }) => e > 0)
        .sort(
          (e, t) =>
            Number(n.size > 0 && e.key === `other`) -
              Number(n.size > 0 && t.key === `other`) ||
            t.total - e.total ||
            e.key.localeCompare(t.key),
        ),
    },
  };
}
function w(e, t, n) {
  let r = {};
  for (let { values: t } of e)
    for (let [e, n] of Object.entries(t)) r[e] = (r[e] ?? 0) + n;
  return {
    total: I(r),
    units: t,
    dataFreshnessTimestamp: n,
    series: Object.entries(r).map(([e, t]) => ({ key: e, label: e, total: t })),
    data: e,
  };
}
function T(e, t, n, r) {
  let i = {},
    a = new Map(e.data.map((e) => [e.date, e])),
    o = 0,
    s = F(t, n).map((e) => {
      let t = a.get(e),
        n = t?.groups ?? t?.models ?? [],
        s = {},
        c = 0,
        l = 0,
        u = 0;
      for (let e of n) {
        let t;
        ((t =
          `model` in e ? e.model : e.is_other ? `other` : e.dimensions.model),
          r && (t = j(t)));
        let n = s[t] ?? {
            uncachedInputTokens: 0,
            cachedInputTokens: 0,
            outputTokens: 0,
            totalTokens: 0,
          },
          a = e.uncached_text_input_tokens ?? 0,
          d = e.cached_text_input_tokens ?? 0,
          f = e.text_output_tokens ?? 0,
          p = (`model` in e ? e.text_total_tokens : void 0) || a + d + f;
        ((n.uncachedInputTokens += a),
          (n.cachedInputTokens += d),
          (n.outputTokens += f),
          (n.totalTokens += p),
          (s[t] = n),
          (i[t] = (i[t] ?? 0) + p),
          (o += p),
          (c += a),
          (l += d),
          (u += f));
      }
      return {
        date: e,
        uncachedInputTokens: c,
        cachedInputTokens: l,
        outputTokens: u,
        tokensByModel: s,
      };
    });
  return {
    total: o,
    dataFreshnessTimestamp: e.data_freshness_ts ?? null,
    models: Object.entries(i)
      .map(([e, t]) => ({ key: e, total: t }))
      .sort(
        (e, t) =>
          Number(r && e.key === `other`) - Number(r && t.key === `other`) ||
          t.total - e.total,
      ),
    data: s,
  };
}
function E(e, t, n, r) {
  let i = new Map(),
    a = new Map(),
    o = new Map(e.data.map((e) => [e.date, e])),
    s = F(t, n).map((e) => {
      let t = o.get(e);
      if (t == null) return { date: e, total: 0, values: {} };
      let n =
          `skill_usage_overviews` in t
            ? t.skill_usage_overviews
            : t.plugin_usage_overviews,
        s = {};
      for (let e of n) {
        if (r !== `workspace` && e.invocation_counts === 0) continue;
        let t =
          r !== `workspace` && `skill_name` in e
            ? e.skill_name
            : e.display_name;
        if (r !== `workspace`) {
          let n = D(e.display_name);
          ((t =
            n === `` || n === `other` || t.toLowerCase() === `other`
              ? `other`
              : (a.get(n) ?? t)),
            a.set(n, t));
        }
        let n = i.get(t);
        ((s[t] = (s[t] ?? 0) + e.invocation_counts),
          i.set(t, {
            key: t,
            name: n?.name ?? e.display_name,
            total: (n?.total ?? 0) + e.invocation_counts,
          }));
      }
      return { date: t.date, total: I(s), values: s };
    });
  return {
    total: s.reduce((e, t) => e + t.total, 0),
    dataFreshnessTimestamp: e.data_freshness_ts ?? null,
    series: Array.from(i.values()).sort(
      (e, t) =>
        Number(r !== `workspace` && e.key === `other`) -
          Number(r !== `workspace` && t.key === `other`) ||
        t.total - e.total ||
        (r === `workspace` ? 0 : e.key.localeCompare(t.key)),
    ),
    data: s,
  };
}
function D(e) {
  let t = e
      .normalize(`NFKC`)
      .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069]/gu, ``)
      .replace(/^connector\s+/iu, ``)
      .replace(/\s+/gu, ` `)
      .trim()
      .toLowerCase(),
    n = t.indexOf(`:`);
  if (n < 0) return t;
  let r = t.slice(0, n).trim(),
    i = t.slice(n + 1).trim();
  return i === r ||
    i.startsWith(`${r.split(` `)[0]} `) ||
    (r === `openai library` && i === `library`)
    ? i
    : t;
}
function O(
  {
    auth: e,
    days: t,
    enabled: n = !0,
    isPolling: r = !0,
    refetchInterval: a = i.ONE_MINUTE,
    retry: o = !1,
    scope: s,
  },
  c,
) {
  let { endDate: l, startDate: u } = P(t);
  return {
    query: { start_date: u, end_date: l, group_by: `day`, workspace_user: !0 },
    queryKey: [...R, c, e.accountId, e.userId, s, u, l],
    enabled:
      n &&
      e.authMethod === `chatgpt` &&
      e.accountId != null &&
      e.userId != null,
    refetchInterval: r ? a : !1,
    staleTime: i.ONE_MINUTE,
    refetchOnWindowFocus: !1,
    retry: o,
  };
}
function k(e, t, n) {
  let r = new Map(e.data.map((e) => [e.date, e])),
    i = F(t, n).filter((e) => e !== n || r.has(e)),
    a = {},
    o = new Map();
  for (let t of e.data) {
    let e = {};
    for (let n of t.models ?? []) {
      let t = j(n.model);
      e[t] = (e[t] ?? 0) + (n.turns ?? 0);
    }
    (M(e, t.totals?.turns), o.set(t.date, e));
    for (let [t, n] of Object.entries(e)) a[t] = (a[t] ?? 0) + n;
  }
  let s = Object.entries(a)
      .filter(([, e]) => e > 0)
      .sort(
        ([e, t], [n, r]) =>
          Number(e === `other`) - Number(n === `other`) ||
          r - t ||
          e.localeCompare(n),
      )
      .map(([e]) => e),
    c = i.map((e) => {
      let t = o.get(e),
        n = Object.fromEntries(s.map((e) => [e, t?.[e] ?? 0]));
      return { date: e, total: I(n), values: n };
    }),
    l = i.map((e) => {
      let t = r.get(e),
        n = Object.fromEntries(
          Object.entries(B).map(([e, n]) => [
            e,
            t?.clients.reduce(
              (e, t) => e + (n.includes(t.client_id) ? t.turns : 0),
              0,
            ) ?? 0,
          ]),
        );
      return (M(n, t?.totals?.turns), { date: e, total: I(n), values: n });
    }),
    u = Object.keys(B);
  return (
    l.some(({ values: e }) => e.other != null) && u.push(`other`),
    { byModel: N(c, s), bySurface: N(l, u) }
  );
}
function A(e) {
  return e.startsWith(`work_`) ? `work` : `codex`;
}
function j(e) {
  let t = e.trim().toLowerCase();
  return t === `codex-auto-review` || t === `other` ? `other` : e;
}
function M(e, t) {
  let n = I(e),
    r = Math.max(0, (t ?? n) - n);
  r > 0 && (e.other = (e.other ?? 0) + r);
}
function N(e, t) {
  return {
    total: e.reduce((e, t) => e + t.total, 0),
    dataFreshnessTimestamp: null,
    series: t
      .map((t) => ({
        key: t,
        name: t,
        total: e.reduce((e, n) => e + (n.values[t] ?? 0), 0),
      }))
      .filter(({ total: e }) => e > 0),
    data: e,
  };
}
function P(e, t = 0) {
  let n = new Date();
  n.setUTCDate(n.getUTCDate() - t);
  let r = new Date(n);
  return (
    r.setUTCDate(r.getUTCDate() - e + 1),
    {
      endDate: n.toISOString().slice(0, 10),
      startDate: r.toISOString().slice(0, 10),
    }
  );
}
function F(e, t) {
  let n = new Date(`${e}T00:00:00.000Z`),
    r = [];
  for (; n.toISOString().slice(0, 10) <= t; )
    (r.push(n.toISOString().slice(0, 10)), n.setUTCDate(n.getUTCDate() + 1));
  return r;
}
function I(e) {
  return Object.values(e).reduce((e, t) => e + t, 0);
}
var L, R, z, B;
function V() {
  return (V = e(() => {
    ((L = l()),
      u(),
      r(),
      n(),
      o(),
      (R = [`usage-settings`, `usage-billing`]),
      (z = 10),
      (B = {
        desktop: [`CODEX_DESKTOP_APP`, `CODEX_WORK_DESKTOP`],
        cli: [`CODEX_CLI`],
        vscode: [`CODEX_IDE_VSCODE`],
        web: [`CODEX_WEB`],
        workWeb: [`CODEX_WORK_WEB`],
        mobile: [`CODEX_WORK_MOBILE`],
        codeReview: [`CODEX_GITHUB`],
      }));
  }))();
}
export {
  h as a,
  p as c,
  m as d,
  g as i,
  y as l,
  V as n,
  d as o,
  _ as r,
  f as s,
  P as t,
  v as u,
};
//# sourceMappingURL=queries-4aa8d8ccb785.js.map
