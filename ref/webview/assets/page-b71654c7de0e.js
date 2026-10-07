import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Jt as t,
  $Rt as n,
  ASt as r,
  Bdn as i,
  Ey as a,
  Fy as o,
  GJt as s,
  Hdn as c,
  Idn as l,
  Iln as u,
  JOt as d,
  KJt as f,
  Ldn as p,
  ME as m,
  MKt as h,
  Ndn as g,
  Nin as _,
  Ny as v,
  OSt as y,
  Oin as b,
  PE as x,
  QJt as S,
  QT as C,
  Rdn as w,
  Rin as T,
  Sdn as E,
  Tdn as D,
  Ty as O,
  Wdn as k,
  XOt as A,
  XT as j,
  YOt as M,
  ZJt as N,
  ZRt as P,
  _7t as F,
  _Yt as ee,
  _dn as I,
  aun as L,
  cC as R,
  cfn as z,
  ckt as B,
  dYt as te,
  eYt as ne,
  eln as re,
  f7t as ie,
  fMt as ae,
  gC as oe,
  gHt as V,
  gMt as se,
  gYt as ce,
  ikt as H,
  lkt as le,
  m7t as U,
  mC as ue,
  mMt as de,
  mkt as fe,
  oC as pe,
  pC as me,
  pMt as he,
  qG as W,
  qOt as ge,
  sfn as _e,
  uYt as ve,
  udn as G,
  y7t as K,
} from "./app-shared-122c56612a72.js";
import {
  Avn as ye,
  Bgn as be,
  GD as xe,
  HD as Se,
  Jf as Ce,
  Vgn as we,
  XS as Te,
  Yf as Ee,
  Yln as De,
  ZS as Oe,
  _pt as ke,
  aO as Ae,
  gpt as je,
  kvn as Me,
  qln as Ne,
  rPn as Pe,
  sO as Fe,
  tPn as Ie,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as Le,
  r as Re,
} from "./plugin-connected-account-links-adb50c29349b.js";
import { n as ze, t as Be } from "./quick-action-dialog-8ad2000c02fb.js";
async function q(e, t, n, i, a) {
  if (t.transport.type === `app-server`) {
    let a = r({
      server: t.server,
      toolScope: t.toolScope ?? null,
      toolName: n,
      toolArguments: i,
      tools: t.transport.tools,
    });
    return Ie(e, t.hostId, t.server, a.name, i, {
      hostToolCallMetadata:
        a.codexAppsResourceUri == null
          ? void 0
          : { _codex_apps: { resource_uri: a.codexAppsResourceUri } },
    });
  }
  let o = je({
    scope: e,
    accountId: t.transport.accountId,
    signal: a,
    appUri: `connectors://${t.connectorId ?? t.server}`,
    chatGptConversationId: null,
    messageId: null,
    productSku: `CODEX`,
    originMetadata: { link_id: t.transport.linkId },
  });
  return u.parse(
    await o.handleRequest({
      method: `tools/call`,
      params: { name: n, arguments: i },
    }),
  );
}
function J() {
  return (J = e(() => {
    (L(), ke(), y(), Pe());
  }))();
}
function Ve(e) {
  let t = [],
    n = new Set();
  for (let r of e.layout ?? []) {
    t.push({ title: r.title, other: !1, items: r.items });
    for (let e of r.items) e.kind === `property` && n.add(e.property);
  }
  let r = Object.keys(e.schema.properties).filter((e) => !n.has(e));
  return (
    r.length > 0 &&
      t.push({
        title: void 0,
        other: e.layout !== void 0,
        items: r.map((e) => ({ kind: `property`, property: e })),
      }),
    t.filter((e) => e.items.length > 0)
  );
}
var He, Ue;
function We() {
  return (We = e(() => {
    (A(),
      G(),
      (He = ge
        .extend({
          type: I([`boolean`, `string`, `number`, `integer`]),
          enum: E(c()).nonempty().optional(),
          $ref: l().optional(),
          anyOf: l().optional(),
          oneOf: l().optional(),
          allOf: l().optional(),
          minimum: p().optional(),
          maximum: p().optional(),
          multipleOf: p().positive().optional(),
          minLength: p().int().nonnegative().optional(),
          maxLength: p().int().nonnegative().optional(),
          pattern: c().optional(),
        })
        .refine(
          (e) => e.enum == null || e.type === `string`,
          `Only string settings can declare an enum`,
        )),
      (Ue = d
        .safeExtend({
          schema: w({
            type: g(`object`),
            properties: i(c(), He),
            required: E(c()).optional(),
          }),
          values: i(c(), k([D(), c(), p()])),
        })
        .superRefine(({ schema: e, values: t }, n) => {
          for (let [r, i] of Object.entries(e.properties)) {
            let e = t[r],
              a;
            switch (i.type) {
              case `boolean`:
                a = typeof e == `boolean`;
                break;
              case `string`:
                if (
                  ((a =
                    typeof e == `string` &&
                    (i.enum == null || i.enum.includes(e)) &&
                    (i.minLength == null ||
                      Array.from(e).length >= i.minLength) &&
                    (i.maxLength == null ||
                      Array.from(e).length <= i.maxLength)),
                  typeof e == `string` && a && i.pattern != null)
                )
                  try {
                    a = new RegExp(i.pattern, `u`).test(e);
                  } catch {
                    a = !1;
                  }
                break;
              case `number`:
              case `integer`:
                a =
                  typeof e == `number` &&
                  (i.type !== `integer` || Number.isInteger(e)) &&
                  (i.minimum == null || e >= i.minimum) &&
                  (i.maximum == null || e <= i.maximum) &&
                  (i.multipleOf == null ||
                    p().multipleOf(i.multipleOf).safeParse(e).success);
            }
            a ||
              n.addIssue({
                code: `custom`,
                path: [`values`, r],
                message: `Missing or invalid effective settings value`,
              });
          }
        })));
  }))();
}
function Ge(e) {
  let t = (0, qe.c)(55),
    { action: i, view: a } = e,
    o = U(s),
    c = T(),
    [l, u] = (0, Y.useState)(!1),
    [d, f] = (0, Y.useState)(),
    p,
    h,
    g,
    _;
  if (
    t[0] !== i.tool ||
    t[1] !== a.server ||
    t[2] !== a.toolScope ||
    t[3] !== a.transport
  ) {
    try {
      g = r({
        server: a.server,
        toolScope: a.toolScope ?? null,
        toolName: i.tool,
        toolArguments: {},
        tools: a.transport.type === `app-server` ? a.transport.tools : [],
      }).tool;
    } catch {
      g = null;
    }
    h = de(g)?.trim() || i.tool;
    let e =
      he(a.server) &&
      a.toolScope?.kind === `target` &&
      Je.safeParse(g?._meta).success;
    ((_ =
      g == null
        ? !0
        : (g.inputSchema.required?.some((t) => t !== `link_id` || !e) ?? !1)),
      (p = g == null ? void 0 : be(g)),
      (t[0] = i.tool),
      (t[1] = a.server),
      (t[2] = a.toolScope),
      (t[3] = a.transport),
      (t[4] = p),
      (t[5] = h),
      (t[6] = g),
      (t[7] = _));
  } else ((p = t[4]), (h = t[5]), (g = t[6]), (_ = t[7]));
  let y = p,
    b;
  t[8] !== c ||
  t[9] !== l ||
  t[10] !== o ||
  t[11] !== g ||
  t[12] !== _ ||
  t[13] !== a
    ? ((b = async () =>
        l || g == null || _
          ? null
          : (n(o, V, { feature: `settings`, action: `tool_requested` }),
            u(!0),
            q(o, a, g.name, {})
              .then((e) => {
                if (e.isError) throw Error(`Settings action failed`);
                return (
                  f(
                    e.content.find(Ke)?.text ||
                      c.formatMessage({
                        id: `mcpSettings.action.complete`,
                        defaultMessage: `Completed`,
                        description: `Tooltip when a plugin settings action succeeded without a text response`,
                      }),
                  ),
                  e
                );
              })
              .catch(
                () => (
                  f(
                    c.formatMessage({
                      id: `mcpSettings.action.failed`,
                      defaultMessage: `Couldn’t complete this action. Try again.`,
                      description: `Tooltip when a plugin settings action fails`,
                    }),
                  ),
                  null
                ),
              )
              .finally(() => u(!1)))),
      (t[8] = c),
      (t[9] = l),
      (t[10] = o),
      (t[11] = g),
      (t[12] = _),
      (t[13] = a),
      (t[14] = b))
    : (b = t[14]);
  let x = b,
    S = l || _,
    C;
  t[15] !== l || t[16] !== S || t[17] !== h
    ? ((C = (0, X.jsx)(m, {
        color: `secondary`,
        size: `default`,
        disabled: S,
        loading: l,
        children: h,
      })),
      (t[15] = l),
      (t[16] = S),
      (t[17] = h),
      (t[18] = C))
    : (C = t[18]);
  let w = C,
    E;
  if (ye() && y != null && g != null) {
    let e;
    t[19] !== a.transport.tools || t[20] !== a.transport.type
      ? ((e = a.transport.type === `app-server` ? a.transport.tools : []),
        (t[19] = a.transport.tools),
        (t[20] = a.transport.type),
        (t[21] = e))
      : (e = t[21]);
    let n;
    t[22] !== y || t[23] !== e || t[24] !== g || t[25] !== a
      ? ((n = { ...a, tool: g, resourceUri: y, serverTools: e }),
        (t[22] = y),
        (t[23] = e),
        (t[24] = g),
        (t[25] = a),
        (t[26] = n))
      : (n = t[26]);
    let r = n,
      i;
    t[27] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = []), (t[27] = i))
      : (i = t[27]);
    let o;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = {}), (t[28] = o))
      : (o = t[28]);
    let s;
    t[29] === g.name
      ? (s = t[30])
      : ((s = { type: `tool`, name: g.name, arguments: o }),
        (t[29] = g.name),
        (t[30] = s));
    let c;
    t[31] !== s || t[32] !== h
      ? ((c = { title: h, icons: i, target: s }),
        (t[31] = s),
        (t[32] = h),
        (t[33] = c))
      : (c = t[33]);
    let u;
    (t[34] !== r ||
    t[35] !== w ||
    t[36] !== d ||
    t[37] !== l ||
    t[38] !== x ||
    t[39] !== c
      ? ((u = (0, X.jsx)(Be, {
          action: c,
          pending: l,
          quickActionView: r,
          view: r,
          onOpen: x,
          trigger: w,
          tooltipText: d,
        })),
        (t[34] = r),
        (t[35] = w),
        (t[36] = d),
        (t[37] = l),
        (t[38] = x),
        (t[39] = c),
        (t[40] = u))
      : (u = t[40]),
      (E = u));
  } else {
    let e = d ?? i.description ?? h,
      n = l || _,
      r;
    t[41] === x
      ? (r = t[42])
      : ((r = () => void x()), (t[41] = x), (t[42] = r));
    let a;
    t[43] !== l || t[44] !== n || t[45] !== r || t[46] !== h
      ? ((a = (0, X.jsx)(m, {
          color: `secondary`,
          size: `default`,
          disabled: n,
          loading: l,
          onClick: r,
          children: h,
        })),
        (t[43] = l),
        (t[44] = n),
        (t[45] = r),
        (t[46] = h),
        (t[47] = a))
      : (a = t[47]);
    let o;
    (t[48] !== e || t[49] !== a
      ? ((o = (0, X.jsx)(j, { tooltipContent: e, children: a })),
        (t[48] = e),
        (t[49] = a),
        (t[50] = o))
      : (o = t[50]),
      (E = o));
  }
  let D;
  return (
    t[51] !== i.description || t[52] !== E || t[53] !== h
      ? ((D = (0, X.jsx)(v, {
          label: h,
          description: i.description,
          control: E,
        })),
        (t[51] = i.description),
        (t[52] = E),
        (t[53] = h),
        (t[54] = D))
      : (D = t[54]),
    D
  );
}
function Ke(e) {
  return e.type === `text`;
}
var qe, Y, X, Je;
function Ye() {
  return (Ye = e(() => {
    ((qe = _e()),
      h(),
      ie(),
      (Y = z()),
      b(),
      G(),
      se(),
      ae(),
      x(),
      C(),
      Me(),
      y(),
      P(),
      f(),
      o(),
      we(),
      ze(),
      J(),
      (X = re()),
      (Je = w({ _codex_apps: w({ requires_explicit_link_id: g(!0) }) })));
  }))();
}
function Xe(e) {
  let t = (0, Q.c)(5),
    { view: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = (0, $.jsx)(Z, { view: n })), (t[0] = n), (t[1] = r));
  let i;
  return (
    t[2] !== r || t[3] !== n.title
      ? ((i = (0, $.jsx)(Ae, { title: n.title, children: r })),
        (t[2] = r),
        (t[3] = n.title),
        (t[4] = i))
      : (i = t[4]),
    i
  );
}
function Z(e) {
  let t = (0, Q.c)(3),
    { view: n, links: r } = e,
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i =
          n.transport.type === `hosted`
            ? (0, $.jsx)(Ze, {
                view: n,
                accountId: n.transport.accountId,
                links: r,
              })
            : (0, $.jsx)(Qe, { view: n })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function Ze(e) {
  let t = (0, Q.c)(29),
    { view: n, accountId: r, links: i } = e,
    a = K(H),
    o = K(le),
    s = K(B),
    c = n.connectorId ?? n.server,
    l;
  t[0] === c ? (l = t[1]) : ((l = W(c)), (t[0] = c), (t[1] = l));
  let u = l,
    d = n.connectorId ?? n.server,
    f;
  t[2] !== r || t[3] !== d || t[4] !== o
    ? ((f = { accountId: r, userId: o, appId: d }),
      (t[2] = r),
      (t[3] = d),
      (t[4] = o),
      (t[5] = f))
    : (f = t[5]);
  let p = F(Le, f),
    m,
    h,
    g,
    _;
  if (
    t[6] !== r ||
    t[7] !== a ||
    t[8] !== u ||
    t[9] !== i ||
    t[10] !== s ||
    t[11] !== p ||
    t[12] !== o
  ) {
    _ = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = i?.filter(
        (e) =>
          W(e.connector_id) === u &&
          (e.visibility !== `HIDDEN` || e.id.startsWith(`implicit_link::`)),
      );
      if (
        ((h = (e?.find((e) => e.id === p) ?? (e?.length === 1 ? e[0] : void 0))
          ?.id),
        a !== r || s == null || h == null)
      ) {
        let e;
        (t[17] === i
          ? (e = t[18])
          : ((e = i == null ? (0, $.jsx)(Ce, {}) : null),
            (t[17] = i),
            (t[18] = e)),
          (_ = e));
        break bb0;
      }
      ((m = Qe), (g = JSON.stringify([r, o, s, h])));
    }
    ((t[6] = r),
      (t[7] = a),
      (t[8] = u),
      (t[9] = i),
      (t[10] = s),
      (t[11] = p),
      (t[12] = o),
      (t[13] = m),
      (t[14] = h),
      (t[15] = g),
      (t[16] = _));
  } else ((m = t[13]), (h = t[14]), (g = t[15]), (_ = t[16]));
  if (_ !== Symbol.for(`react.early_return_sentinel`)) return _;
  let v;
  t[19] !== r || t[20] !== h
    ? ((v = { type: `hosted`, accountId: r, linkId: h }),
      (t[19] = r),
      (t[20] = h),
      (t[21] = v))
    : (v = t[21]);
  let y;
  t[22] !== v || t[23] !== n
    ? ((y = { ...n, transport: v }), (t[22] = v), (t[23] = n), (t[24] = y))
    : (y = t[24]);
  let b;
  return (
    t[25] !== m || t[26] !== g || t[27] !== y
      ? ((b = (0, $.jsx)(m, { view: y }, g)),
        (t[25] = m),
        (t[26] = g),
        (t[27] = y),
        (t[28] = b))
      : (b = t[28]),
    b
  );
}
function Qe(e) {
  let t = (0, Q.c)(59),
    { view: r } = e,
    i = U(s),
    a = K(H),
    o = K(B),
    c = r.transport.type === `hosted` ? r.transport.accountId : a,
    l = ee(),
    u = r.transport.type === `hosted` ? r.transport.linkId : null,
    d;
  t[0] !== c ||
  t[1] !== u ||
  t[2] !== o ||
  t[3] !== r.hostId ||
  t[4] !== r.readTool ||
  t[5] !== r.server ||
  t[6] !== r.toolScope
    ? ((d = [
        `mcp-structured-settings`,
        c,
        o,
        u,
        r.hostId,
        r.server,
        r.readTool,
        r.toolScope,
      ]),
      (t[0] = c),
      (t[1] = u),
      (t[2] = o),
      (t[3] = r.hostId),
      (t[4] = r.readTool),
      (t[5] = r.server),
      (t[6] = r.toolScope),
      (t[7] = d))
    : (d = t[7]);
  let f = d,
    p;
  t[8] !== c || t[9] !== i || t[10] !== o
    ? ((p = () => {
        if (i.get(H) !== c || i.get(B) !== o)
          throw new DOMException(`Settings account changed`, `AbortError`);
      }),
      (t[8] = c),
      (t[9] = i),
      (t[10] = o),
      (t[11] = p))
    : (p = t[11]);
  let h = p,
    g;
  t[12] !== h || t[13] !== i || t[14] !== r
    ? ((g = async (e) => {
        let { signal: t } = e;
        h();
        let a = await q(i, r, r.readTool, {}, t);
        if (a.isError) throw Error(`Settings read failed`);
        let o = Ue.parse(a.structuredContent);
        return (n(i, V, { feature: `settings`, action: `read` }), o);
      }),
      (t[12] = h),
      (t[13] = i),
      (t[14] = r),
      (t[15] = g))
    : (g = t[15]);
  let v;
  t[16] !== f || t[17] !== g
    ? ((v = {
        queryKey: f,
        queryFn: g,
        staleTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
      }),
      (t[16] = f),
      (t[17] = g),
      (t[18] = v))
    : (v = t[18]);
  let { data: y, error: b, isPending: x, refetch: C } = te(v),
    w;
  t[19] !== h ||
  t[20] !== l ||
  t[21] !== f ||
  t[22] !== C ||
  t[23] !== i ||
  t[24] !== r
    ? ((w = async (e) => {
        (await l.cancelQueries({ queryKey: f }),
          h(),
          await tt(i, r, e, async () => {
            await C({ throwOnError: !0 });
          }));
      }),
      (t[19] = h),
      (t[20] = l),
      (t[21] = f),
      (t[22] = C),
      (t[23] = i),
      (t[24] = r),
      (t[25] = w))
    : (w = t[25]);
  let T;
  t[26] !== f || t[27] !== w
    ? ((T = { mutationKey: f, mutationFn: w, retry: !1 }),
      (t[26] = f),
      (t[27] = w),
      (t[28] = T))
    : (T = t[28]);
  let { mutate: E, variables: D, isPending: O, error: k, reset: A } = S(T),
    j;
  t[29] === f
    ? (j = t[30])
    : ((j = { mutationKey: f }), (t[29] = f), (t[30] = j));
  let M = ne(j),
    N;
  t[31] !== r.transport.tools ||
  t[32] !== r.transport.type ||
  t[33] !== r.updateTool
    ? ((N =
        r.transport.type === `hosted` ||
        r.transport.tools.some((e) => e.name === r.updateTool)),
      (t[31] = r.transport.tools),
      (t[32] = r.transport.type),
      (t[33] = r.updateTool),
      (t[34] = N))
    : (N = t[34]);
  let P = N,
    F;
  t[35] === x
    ? (F = t[36])
    : ((F = x ? (0, $.jsx)(Ce, {}) : null), (t[35] = x), (t[36] = F));
  let I;
  t[37] !== b || t[38] !== C || t[39] !== A || t[40] !== k || t[41] !== O
    ? ((I =
        b != null || k != null
          ? (0, $.jsxs)(`div`, {
              role: `alert`,
              className: `flex items-center gap-2 text-sm text-danger`,
              children: [
                (0, $.jsx)(_, {
                  id: `mcpSettings.failed`,
                  defaultMessage: `Couldn’t load or save settings. Try again.`,
                  description: `Error when a plugin settings read or update fails; the displayed values revert to the server state`,
                }),
                (0, $.jsx)(m, {
                  color: `secondary`,
                  size: `default`,
                  disabled: O,
                  onClick: () => {
                    (A(), C());
                  },
                  children: (0, $.jsx)(_, {
                    id: `mcpSettings.retry`,
                    defaultMessage: `Retry`,
                    description: `Retry loading the current plugin settings`,
                  }),
                }),
              ],
            })
          : null),
      (t[37] = b),
      (t[38] = C),
      (t[39] = A),
      (t[40] = k),
      (t[41] = O),
      (t[42] = I))
    : (I = t[42]);
  let L;
  t[43] === P
    ? (L = t[44])
    : ((L = P
        ? null
        : (0, $.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-secondary`,
            children: (0, $.jsx)(_, {
              id: `mcpSettings.updateUnavailable`,
              defaultMessage: `This server’s settings update tool is unavailable`,
              description: `Explains why a plugin settings page is read-only when the advertised update tool is missing`,
            }),
          })),
      (t[43] = P),
      (t[44] = L));
  let R;
  t[45] !== y ||
  t[46] !== E ||
  t[47] !== M ||
  t[48] !== b ||
  t[49] !== O ||
  t[50] !== P ||
  t[51] !== D ||
  t[52] !== r
    ? ((R =
        y == null
          ? null
          : (0, $.jsx)($e, {
              definition: y,
              disabled: M > 0 || b != null || !P,
              pendingChange: O ? D : void 0,
              onChange: (e, t) => E({ name: e, value: t }),
              view: r,
            })),
      (t[45] = y),
      (t[46] = E),
      (t[47] = M),
      (t[48] = b),
      (t[49] = O),
      (t[50] = P),
      (t[51] = D),
      (t[52] = r),
      (t[53] = R))
    : (R = t[53]);
  let z;
  return (
    t[54] !== I || t[55] !== L || t[56] !== R || t[57] !== F
      ? ((z = (0, $.jsxs)($.Fragment, { children: [F, I, L, R] })),
        (t[54] = I),
        (t[55] = L),
        (t[56] = R),
        (t[57] = F),
        (t[58] = z))
      : (z = t[58]),
    z
  );
}
function $e(e) {
  let t = (0, Q.c)(8),
    { definition: n, disabled: r, pendingChange: i, onChange: a, view: o } = e,
    s;
  t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== i || t[4] !== o
    ? ((s = Ve(n).map((e, t) =>
        (0, $.jsxs)(
          Te,
          {
            children: [
              (0, $.jsx)(Te.Header, {
                title: e.other
                  ? (0, $.jsx)(_, {
                      id: `mcpSettings.otherSettings`,
                      defaultMessage: `Other settings`,
                      description: `Section containing plugin settings omitted from its declared layout`,
                    })
                  : e.title,
              }),
              (0, $.jsx)(O, {
                children: e.items.map((e, t) => {
                  if (e.kind === `tool`)
                    return o.transport.type === `hosted`
                      ? null
                      : (0, $.jsx)(
                          Ge,
                          { action: e, view: o },
                          JSON.stringify([`tool`, e.tool, t]),
                        );
                  let s = e.property,
                    c = n.schema.properties[s];
                  return (0, $.jsx)(
                    v,
                    {
                      label: c.title,
                      description: c.description,
                      control: (e) => {
                        let t = i?.name === s ? i.value : n.values[s];
                        return typeof t == `boolean`
                          ? (0, $.jsx)(ue, {
                              ...e,
                              checked: t,
                              disabled: r,
                              onChange: (e) => a(s, e),
                            })
                          : c.enum == null
                            ? typeof t != `string` && typeof t != `number`
                              ? null
                              : (0, $.jsx)(
                                  et,
                                  {
                                    ariaProps: e,
                                    field: c,
                                    value: t,
                                    disabled: r,
                                    onChange: (e) => a(s, e),
                                  },
                                  JSON.stringify([c, t, r]),
                                )
                            : (0, $.jsx)(pe, {
                                triggerButton: (0, $.jsx)(Se, {
                                  ...e,
                                  disabled: r,
                                  children: t,
                                }),
                                children: c.enum.map((e) =>
                                  (0, $.jsx)(
                                    R.Item,
                                    { onSelect: () => a(s, e), children: e },
                                    e,
                                  ),
                                ),
                              });
                      },
                    },
                    JSON.stringify([`setting`, s]),
                  );
                }),
              }),
            ],
          },
          JSON.stringify([e, t]),
        ),
      )),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = i),
      (t[4] = o),
      (t[5] = s))
    : (s = t[5]);
  let c;
  return (
    t[6] === s
      ? (c = t[7])
      : ((c = (0, $.jsx)(Ae, { embedded: !0, fullWidth: !0, children: s })),
        (t[6] = s),
        (t[7] = c)),
    c
  );
}
function et(e) {
  let t = (0, Q.c)(24),
    { ariaProps: n, field: r, value: i, disabled: a, onChange: o } = e,
    s = T(),
    [c, l] = (0, nt.useState)(String(i)),
    u = r.type === `number` || r.type === `integer`,
    d;
  t[0] !== r.multipleOf ||
  t[1] !== r.pattern ||
  t[2] !== r.type ||
  t[3] !== s ||
  t[4] !== u ||
  t[5] !== o ||
  t[6] !== i
    ? ((d = (e) => {
        let t = u ? e.valueAsNumber : e.value,
          n = !0;
        if (typeof t == `string` && r.pattern != null)
          try {
            n = new RegExp(r.pattern).test(t);
          } catch {
            n = !1;
          }
        let a =
            typeof t != `number` ||
            r.multipleOf == null ||
            p().multipleOf(r.multipleOf).safeParse(t).success,
          c = ``;
        (r.type === `integer` && !Number.isInteger(e.valueAsNumber)
          ? (c = s.formatMessage({
              id: `mcpSettings.integerRequired`,
              defaultMessage: `Enter a whole number`,
              description: `Validation message for a plugin setting that accepts only integers`,
            }))
          : (!n || !a) &&
            (c = s.formatMessage({
              id: `mcpSettings.constraintRequired`,
              defaultMessage: `Enter a value that matches this setting’s requirements`,
              description: `Validation message when a plugin setting does not match its required text pattern or numeric multiple`,
            })),
          e.setCustomValidity(c),
          e.reportValidity() && t !== i && o(t));
      }),
      (t[0] = r.multipleOf),
      (t[1] = r.pattern),
      (t[2] = r.type),
      (t[3] = s),
      (t[4] = u),
      (t[5] = o),
      (t[6] = i),
      (t[7] = d))
    : (d = t[7]);
  let f = d,
    m = u ? `number` : `text`,
    h;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (e) => {
        (e.currentTarget.setCustomValidity(``), l(e.currentTarget.value));
      }),
      (t[8] = h))
    : (h = t[8]);
  let g, _;
  t[9] === f
    ? ((g = t[10]), (_ = t[11]))
    : ((g = (e) => f(e.currentTarget)),
      (_ = (e) => {
        e.key === `Enter` && (e.preventDefault(), f(e.currentTarget));
      }),
      (t[9] = f),
      (t[10] = g),
      (t[11] = _));
  let v;
  return (
    t[12] !== n ||
    t[13] !== a ||
    t[14] !== c ||
    t[15] !== r.maxLength ||
    t[16] !== r.maximum ||
    t[17] !== r.minLength ||
    t[18] !== r.minimum ||
    t[19] !== u ||
    t[20] !== m ||
    t[21] !== g ||
    t[22] !== _
      ? ((v = (0, $.jsx)(`div`, {
          className: `w-40`,
          children: (0, $.jsx)(Ne, {
            ...n,
            variant: `compact`,
            type: m,
            value: c,
            disabled: a,
            required: u,
            min: r.minimum,
            max: r.maximum,
            step: `any`,
            minLength: r.minLength,
            maxLength: r.maxLength,
            onChange: h,
            onBlur: g,
            onKeyDown: _,
          }),
        })),
        (t[12] = n),
        (t[13] = a),
        (t[14] = c),
        (t[15] = r.maxLength),
        (t[16] = r.maximum),
        (t[17] = r.minLength),
        (t[18] = r.minimum),
        (t[19] = u),
        (t[20] = m),
        (t[21] = g),
        (t[22] = _),
        (t[23] = v))
      : (v = t[23]),
    v
  );
}
async function tt(e, t, r, i) {
  try {
    let i = await q(e, t, t.updateTool, { set: { [r.name]: r.value } });
    if (i.isError) throw Error(`Settings update failed`);
    (M.parse(i.structuredContent),
      n(e, V, { feature: `settings`, action: `updated` }));
  } finally {
    await i();
  }
}
var Q, nt, $;
function rt() {
  return (rt = e(() => {
    ((Q = _e()),
      h(),
      A(),
      t(),
      N(),
      ve(),
      ce(),
      ie(),
      (nt = z()),
      b(),
      G(),
      fe(),
      x(),
      me(),
      Ee(),
      De(),
      oe(),
      Re(),
      P(),
      f(),
      Fe(),
      Oe(),
      o(),
      xe(),
      a(),
      J(),
      We(),
      Ye(),
      ($ = re()));
  }))();
}
export { Xe as n, rt as r, Z as t };
//# sourceMappingURL=page-b71654c7de0e.js.map
