import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  D$ as n,
  GJt as r,
  GS as i,
  Hcn as a,
  Hdn as o,
  IKt as s,
  KJt as c,
  KS as l,
  ME as u,
  Nin as d,
  Oin as f,
  P$ as p,
  P7t as m,
  PE as h,
  R7t as g,
  RKt as _,
  Rdn as v,
  Sdn as y,
  US as ee,
  Ucn as b,
  WS as te,
  YS as x,
  ZS as ne,
  _7t as S,
  _B as C,
  bE as w,
  eC as re,
  eln as T,
  f7t as E,
  lB as ie,
  m7t as D,
  sfn as O,
  tC as ae,
  uB as oe,
  udn as se,
  vB as ce,
  xE as k,
} from "./app-shared-122c56612a72.js";
import {
  Fxt as le,
  GPn as A,
  Hxt as j,
  Ixt as ue,
  Lxt as M,
  Nxt as de,
  Pxt as fe,
  Rxt as N,
  Vxt as P,
  XFt as pe,
  YFt as me,
  _Ln as he,
  ban as F,
  dVt as I,
  gan as L,
  iFn as ge,
  lVt as _e,
  uVt as R,
  vLn as ve,
} from "./app-initial-69cd8dbddec5.js";
function ye(e) {
  let n = (0, z.c)(19),
    { hostId: o, onClose: s, rateLimitStatus: c } = e,
    f = D(r),
    p = k(),
    m = S(I, o),
    h = c.rate_limit_upsell;
  if (!m || h == null) return null;
  let g = !p && `-mb-6`,
    _;
  n[0] === g
    ? (_ = n[1])
    : ((_ = a(`block w-full scale-105 object-cover`, g)),
      (n[0] = g),
      (n[1] = _));
  let v = p ? H : V,
    y;
  n[2] !== _ || n[3] !== v
    ? ((y = (0, B.jsx)(`div`, {
        className: `overflow-hidden`,
        children: (0, B.jsx)(`img`, {
          alt: ``,
          "aria-hidden": `true`,
          className: _,
          src: v,
        }),
      })),
      (n[2] = _),
      (n[3] = v),
      (n[4] = y))
    : (y = n[4]);
  let b;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, B.jsx)(re, {
        className: `contents`,
        children: (0, B.jsx)(d, {
          id: `codex.lunaReserve.dialog.title`,
          defaultMessage: `Regain access to our most powerful models`,
          description: `Heading in the Codex Luna Reserve modal on desktop and web, opened by clicking the thread-header badge after included usage is exhausted. Invites the user to regain access to higher-capability OpenAI models through the available upgrade or credit actions. Reassuring, concise heading; no placeholders.`,
        }),
      })),
      (n[5] = b))
    : (b = n[5]);
  let x;
  n[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, B.jsx)(l, {
        className: `items-center pb-2`,
        children: (0, B.jsx)(i, {
          className: `items-center`,
          titleClassName: `text-center`,
          subtitleTone: `secondary`,
          subtitleClassName: `text-center`,
          title: b,
          subtitle: (0, B.jsx)(t, {
            className: `contents`,
            children: (0, B.jsx)(d, {
              id: `codex.lunaReserve.dialog.description`,
              defaultMessage: `You are now chatting with Luna. Continue to access our most capable models.`,
              description: `Body in the Codex Luna Reserve modal on desktop and web, opened from the Codex or Work thread-header badge after included usage is exhausted. Reassures the user that they are chatting with Luna and invites them to use the available actions below to access higher-capability models. Luna is a model name. No placeholders.`,
            }),
          }),
        }),
      })),
      (n[6] = x))
    : (x = n[6]);
  let C;
  n[7] !== h.ctas || n[8] !== s || n[9] !== f
    ? ((C = (e) =>
        (0, B.jsx)(`div`, {
          className: `self-center`,
          children: (0, B.jsx)(te, {
            expandSingleButton: !1,
            children: h.ctas
              .map((t, n) => {
                if (!ue(t.action)) return null;
                let r = e.actions[t.action];
                return (0, B.jsx)(
                  u,
                  {
                    color: n === 0 ? `primary` : `secondary`,
                    disabled: r.disabled,
                    size: `large`,
                    onClick: (e) => {
                      (N(f, {
                        action:
                          P.CODEX_LUNA_RESERVE_LIFECYCLE_ACTION_MODAL_CTA_CLICKED,
                        ctaAction: t.action,
                        source: `details_modal`,
                      }),
                        r.log(),
                        s(),
                        r.onClick(e));
                    },
                    children: r.label ?? t.label,
                  },
                  `${t.action}:${n}`,
                );
              })
              .reverse(),
          }),
        })),
      (n[7] = h.ctas),
      (n[8] = s),
      (n[9] = f),
      (n[10] = C))
    : (C = n[10]);
  let w;
  n[11] !== h || n[12] !== c || n[13] !== C
    ? ((w = (0, B.jsxs)(ee, {
        children: [
          x,
          (0, B.jsx)(l, {
            className: `items-center`,
            children: (0, B.jsx)(de, {
              banner: h,
              rateLimitStatus: c,
              renderContent: C,
            }),
          }),
        ],
      })),
      (n[11] = h),
      (n[12] = c),
      (n[13] = C),
      (n[14] = w))
    : (w = n[14]);
  let T;
  return (
    n[15] !== s || n[16] !== y || n[17] !== w
      ? ((T = (0, B.jsxs)(ne, {
          open: !0,
          size: `default`,
          onOpenChange: s,
          children: [y, w],
        })),
        (n[15] = s),
        (n[16] = y),
        (n[17] = w),
        (n[18] = T))
      : (T = n[18]),
    T
  );
}
var z, B, V, H;
function U() {
  return (U = e(() => {
    ((z = O()),
      j(),
      b(),
      E(),
      f(),
      h(),
      ae(),
      x(),
      le(),
      fe(),
      c(),
      w(),
      M(),
      R(),
      (B = T()),
      (V = `https://persistent.oaistatic.com/chatgpt/tpp/luna-reserve-modal-hero-light.png`),
      (H = `https://persistent.oaistatic.com/chatgpt/tpp/luna-reserve-modal-hero-dark.png`));
  }))();
}
function be(e) {
  let t = (0, W.c)(7),
    { hostId: n } = e,
    i = D(r);
  if (!S(I, n)) return null;
  let a;
  t[0] !== n || t[1] !== i
    ? ((a = () => {
        N(i, {
          action: P.CODEX_LUNA_RESERVE_LIFECYCLE_ACTION_HEADER_BUTTON_CLICKED,
          source: `thread_header`,
        });
        let e = i.query.getData(oe);
        if (e != null) {
          (_(i, ye, { hostId: n, rateLimitStatus: e }),
            N(i, {
              action: P.CODEX_LUNA_RESERVE_LIFECYCLE_ACTION_MODAL_OPENED,
              source: `details_modal`,
            }));
          return;
        }
        N(i, {
          action: P.CODEX_LUNA_RESERVE_LIFECYCLE_ACTION_ERROR,
          errorCode: `missing_usage_status`,
          source: `thread_header`,
        });
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, G.jsx)(`span`, {
        "aria-hidden": `true`,
        className: `text-chart-yellow`,
        children: _e,
      })),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, G.jsxs)(me, {
        variant: `reserve`,
        children: [
          o,
          (0, G.jsx)(`span`, {
            className: `brightness-75 dark:brightness-100`,
            children: (0, G.jsx)(d, {
              id: `codex.lunaReserve.header.label`,
              defaultMessage: `Luna reserve`,
              description: `Short label on the Codex or Work thread-header badge on desktop and web while the user is using their separate Luna Reserve allowance. Clicking the badge opens the backend-provided Luna Reserve explanation and available account actions.`,
            }),
          }),
        ],
      })),
      (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] === a
      ? (c = t[6])
      : ((c = (0, G.jsx)(u, {
          color: `ghostMuted`,
          size: `inline`,
          onClick: a,
          children: s,
        })),
        (t[5] = a),
        (t[6] = c)),
    c
  );
}
var W, G;
function K() {
  return (K = e(() => {
    ((W = O()),
      j(),
      E(),
      f(),
      pe(),
      h(),
      s(),
      ie(),
      c(),
      M(),
      U(),
      R(),
      (G = T()));
  }))();
}
var q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (E(),
      se(),
      he(),
      L(),
      ge(),
      c(),
      p(),
      C(),
      (q = v({ app_ids: y(o()).catch([]), mcp_servers: y(o()).catch([]) })),
      (J = g(n, ({ get: e }) => e(A) && e(ve) && e(X))),
      (Y = m(r, (e, { get: t }) => {
        if (e == null) return !1;
        let n = q.safeParse(t(ce, `2503859075`)?.value);
        return n.success
          ? e.connectorId == null
            ? n.data.mcp_servers.includes(e.server)
            : n.data.app_ids.includes(e.connectorId)
          : !1;
      })),
      (X = g(n, ({ get: e }) => e(Y, e(Q)))),
      (Z = m(
        n,
        (e, { get: t }) => e != null && t(Y, (t(A) ? t(Q) : null) ?? e),
      )),
      (Q = g(n, ({ get: e }) => {
        let t = e(F.activeTab$);
        return t?.tabType.composerAppSource?.(t.props);
      })));
  }))();
}
export { be as a, Z as i, J as n, K as o, $ as r, X as t };
//# sourceMappingURL=composer-policy-e1f904d54ae6.js.map
