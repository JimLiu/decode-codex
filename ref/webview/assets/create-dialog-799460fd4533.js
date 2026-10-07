import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  BS as n,
  DW as r,
  Ey as i,
  FW as a,
  G6 as o,
  Gjt as s,
  HMt as c,
  Hcn as l,
  Hdn as u,
  I1t as d,
  KNt as f,
  KS as p,
  Lg as m,
  ME as h,
  Nin as g,
  Oin as _,
  PE as v,
  QJt as y,
  Rdn as b,
  Rg as x,
  Rin as ee,
  Ry as te,
  TW as S,
  Ty as ne,
  US as re,
  Ucn as ie,
  VS as ae,
  WMt as oe,
  WS as C,
  Wdn as w,
  Wjt as se,
  YS as ce,
  ZJt as le,
  ZS as ue,
  ajt as de,
  cfn as T,
  cjt as fe,
  d6 as pe,
  dYt as me,
  eC as he,
  eln as E,
  ept as ge,
  f7t as _e,
  i6 as ve,
  jjt as D,
  kjt as ye,
  l8 as O,
  q4 as be,
  qW as xe,
  sfn as k,
  tC as Se,
  uYt as A,
  udn as Ce,
  vYt as j,
  vtt as M,
  y7t as we,
  zy as Te,
} from "./app-shared-122c56612a72.js";
import {
  CB as Ee,
  JB as De,
  Jln as Oe,
  Uln as N,
  Vln as P,
  XS as ke,
  YB as F,
  Yln as I,
  ZS as Ae,
  nZt as L,
  qln as je,
  tZt as Me,
  wB as Ne,
} from "./app-initial-69cd8dbddec5.js";
import { t as Pe } from "./app-info-b43c099f07b0.js";
import { n as Fe, t as Ie } from "./es-18ab6de81bda.js";
import { a as Le, n as Re, o as ze } from "./api-103eba178bf8.js";
function Be(e) {
  let t = (0, Ve.c)(17),
    {
      mode: n,
      canCreateMcpApp: r,
      canUploadArchive: i,
      isPending: a,
      onModeChange: o,
      onClose: s,
      submitButton: c,
    } = e,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, R.jsx)(g, {
        id: `plugins.create.cancel`,
        defaultMessage: `Cancel`,
        description: `Close the plugin creation dialog`,
      })),
      (t[0] = l))
    : (l = t[0]);
  let u = l,
    d;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, R.jsx)(g, {
        id: `plugins.create.switchToMcp`,
        defaultMessage: `Create MCP App`,
        description: `Secondary button in the New Plugin archive upload dialog. Opens the MCP app setup form inside the same modal while preserving the selected archive.`,
      })),
      (t[1] = d))
    : (d = t[1]);
  let f = d,
    p;
  t[2] !== r || t[3] !== i || t[4] !== a || t[5] !== n || t[6] !== o
    ? ((p = (n === `archive` ? r : i)
        ? (0, R.jsx)(h, {
            className: `me-auto`,
            color: `secondary`,
            disabled: a,
            onClick: () => o(n === `archive` ? `mcp` : `archive`),
            children:
              n === `archive`
                ? f
                : (0, R.jsx)(g, {
                    id: `plugins.create.switchToArchive`,
                    defaultMessage: `Upload plugin archive`,
                    description: `Secondary button in the MCP app setup dialog. Returns to archive upload inside the same modal while preserving the MCP form and any previously selected archive.`,
                  }),
          })
        : null),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = n),
      (t[6] = o),
      (t[7] = p))
    : (p = t[7]);
  let m = n === `archive` ? `outlineGhost` : `ghost`,
    _ = n === `archive` ? `dialogAction` : void 0,
    v;
  t[8] !== a || t[9] !== s || t[10] !== m || t[11] !== _
    ? ((v = (0, R.jsx)(h, {
        color: m,
        size: _,
        disabled: a,
        onClick: s,
        children: u,
      })),
      (t[8] = a),
      (t[9] = s),
      (t[10] = m),
      (t[11] = _),
      (t[12] = v))
    : (v = t[12]);
  let y;
  return (
    t[13] !== c || t[14] !== p || t[15] !== v
      ? ((y = (0, R.jsxs)(R.Fragment, {
          children: [
            null,
            (0, R.jsx)(R.Fragment, {
              children: (0, R.jsxs)(C, {
                className: `flex-wrap`,
                children: [p, v, c],
              }),
            }),
          ],
        })),
        (t[13] = c),
        (t[14] = p),
        (t[15] = v),
        (t[16] = y))
      : (y = t[16]),
    y
  );
}
var Ve, R;
function z() {
  return (z = e(() => {
    ((Ve = k()), _(), v(), ce(), (R = E()));
  }))();
}
function B(e, t, n) {
  if (e === `tunnel`) {
    let e = n.trim();
    return /^tunnel_[a-z0-9]{32}$/.test(e) ? { tunnel_id: e } : null;
  }
  let r = t.trim();
  if (
    !/^https?:\/\/[^/?#\s@\\]+(?:[/?#]|$)/i.test(r) ||
    /[\s\\]|\p{Cc}/u.test(r)
  )
    return null;
  try {
    let e = new URL(r);
    return (e.protocol === `http:` || e.protocol === `https:`) &&
      e.hostname &&
      !e.username &&
      !e.password
      ? { mcp_url: r }
      : null;
  } catch {
    return null;
  }
}
async function He(e) {
  return (
    (
      await de.safeGet(`/aip/connectors/mcp/tunnels`, {
        surface: `plugin_management`,
        additionalHeaders: W(e),
      })
    ).tunnels ?? []
  );
}
function Ue(e) {
  return (
    e.size <= 10240 &&
    (e.type.toLowerCase() === `image/png` ||
      e.name.toLowerCase().endsWith(`.png`))
  );
}
async function We(e) {
  if (e.icon != null && !Ue(e.icon)) throw new U(`invalid-icon`);
  let t = { supported_auth: [] };
  if (
    ((e.authentication === `NONE` || e.authentication === `MIXED`) &&
      t.supported_auth?.push({ type: `NONE` }),
    e.authentication === `API_KEY` &&
      t.supported_auth?.push({
        type: `API_KEY`,
        header_scheme:
          e.apiKeyHeader === `CUSTOM_HEADER`
            ? { type: `CUSTOM_HEADER`, header_name: e.customHeaderName.trim() }
            : { type: e.apiKeyHeader },
      }),
    e.authentication === `OAUTH` || e.authentication === `MIXED`)
  ) {
    let n = e.oauthSettings,
      r =
        n == null
          ? await Ge(e.accountId, e.target)
          : {
              ...n.config,
              authorization_url: n.config.authorization_url.trim(),
              token_url: n.config.token_url.trim(),
              registration_url: n.config.registration_url?.trim() || null,
              authorization_server_base:
                n.config.authorization_server_base?.trim() || null,
              authorization_response_iss_parameter_supported:
                n.config.authorization_response_iss_parameter_supported === !0
                  ? !!n.config.authorization_server_base?.trim()
                  : n.config.authorization_response_iss_parameter_supported,
              resource: n.config.resource?.trim() || null,
              base_scopes: Ze(n.baseScopes),
              oidc_configuration_url:
                n.config.oidc_configuration_url?.trim() || null,
              oidc_userinfo_endpoint:
                n.config.oidc_userinfo_endpoint?.trim() || null,
              oidc_scopes_supported: Ze(n.oidcScopes),
              token_endpoint_auth_methods_supported: n.discovered
                ? n.config.token_endpoint_auth_methods_supported
                : [n.tokenAuthMethod],
              supports_domain_restriction: !1,
            };
    if (r == null) throw new U(`oauth-unavailable`);
    if (!r.authorization_url || !r.token_url)
      throw new U(`invalid-oauth-endpoints`);
    for (let e of [
      r.authorization_url,
      r.token_url,
      r.registration_url,
      r.authorization_server_base,
      r.oidc_configuration_url,
      r.oidc_userinfo_endpoint,
    ])
      if (e && B(`url`, e, ``) == null) throw new U(`invalid-oauth-url`);
    t.supported_auth?.push(r);
    let i = qe(r, n?.clientMode);
    if (i === `USER_DEFINED`) {
      if (n?.clientId.trim())
        t.oauth_client_params = {
          client_id: n.clientId.trim(),
          client_secret: n.clientSecret.trim(),
          token_endpoint_auth_method: Ye(H(n)),
        };
      else {
        if (n?.clientSecret.trim()) throw new U(`oauth-client-id-required`);
        let t = `mcp_url` in e.target ? new URL(e.target.mcp_url).origin : null;
        if (
          !(
            e.hasPreconfiguredOAuthClient ??
            (t != null && (await Xe(e.accountId, t)))
          )
        )
          throw new U(`oauth-client-id-required`);
      }
    }
    if (n != null) {
      ((t.use_cimd = i === `USER_DEFINED` ? void 0 : i === `CIMD`),
        (t.oidc_enabled = !!r.oidc_configuration_url && n.oidcEnabled));
      let e = Ze(n.scopes);
      t.default_scopes = n.discovered
        ? e.filter((e) => r.scopes_supported?.includes(e))
        : e;
    }
  }
  let n = e.icon,
    r =
      n == null
        ? null
        : await new Promise((e, t) => {
            let r = new FileReader();
            ((r.onload = () =>
              typeof r.result == `string`
                ? e(r.result)
                : t(new U(`icon-read-failed`))),
              (r.onerror = () => t(new U(`icon-read-failed`))),
              r.readAsDataURL(n));
          }),
    { connector: i } = await de.safePost(`/aip/connectors/mcp`, {
      surface: `plugin_management`,
      additionalHeaders: W(e.accountId),
      requestBody: {
        name: e.name.trim(),
        description: e.description.trim(),
        ...e.target,
        logo_url: r,
        auth_request: t,
      },
      expectedErrorStatuses: [400, 403, 409, 422],
    });
  return i;
}
function V(e) {
  if (e instanceof U) return e.code;
  if (e instanceof ye && (e.status === 403 || e.status === 409)) {
    try {
      let t = b({ detail: w([u(), b({ message: u() })]) }).safeParse(
        JSON.parse(e.message),
      );
      if (t.success) {
        let n = t.data.detail,
          r = typeof n == `string` ? n : n.message;
        if (e.status === 403 && r === `Developer mode is required`)
          return `developer-mode-required`;
        if (
          e.status === 409 &&
          /^Connector with name '[\s\S]*' already exists$/.test(r)
        )
          return `name-already-exists`;
      }
    } catch {}
    if (e.status === 403) return `custom-app-not-allowed`;
  }
  return null;
}
async function Ge(e, t, n) {
  return (
    (
      await de
        .safePost(`/aip/connectors/mcp/oauth_config`, {
          surface: `plugin_management`,
          additionalHeaders: W(e),
          requestBody: t,
          expectedErrorStatuses: [400, 403, 404, 422],
          signal: n,
        })
        .catch((e) => {
          if (e instanceof ye && e.status === 404) return null;
          throw e;
        })
    )?.oauth_config ?? null
  );
}
function Ke(e) {
  let t = qe(e),
    n = (e?.token_endpoint_auth_methods_supported ?? [])
      .map((e) => e.trim())
      .filter(Boolean)
      .sort((e, t) => e.localeCompare(t));
  return {
    config: e ?? { type: `OAUTH`, authorization_url: ``, token_url: `` },
    discovered: e != null,
    clientMode: t,
    clientId: ``,
    clientSecret: ``,
    tokenAuthMethod:
      t === `USER_DEFINED`
        ? `none`
        : ([`none`, `client_secret_post`, `client_secret_basic`].find((e) =>
            n.includes(e),
          ) ??
          n[0] ??
          `none`),
    scopes: (e?.scopes_supported ?? []).join(`
`),
    baseScopes: (e?.base_scopes ?? []).join(`
`),
    oidcScopes: (e?.oidc_scopes_supported ?? []).join(`
`),
    oidcEnabled: !!e?.oidc_configuration_url,
  };
}
function qe(e, t) {
  return t === `USER_DEFINED` ||
    (t === `DCR` && e?.registration_url?.trim()) ||
    (t === `CIMD` && e?.client_id_metadata_document_supported)
    ? t
    : e?.client_id_metadata_document_supported
      ? `CIMD`
      : e?.registration_url?.trim()
        ? `DCR`
        : `USER_DEFINED`;
}
function Je(e) {
  return [
    ...new Set(
      [
        ...(e.config.token_endpoint_auth_methods_supported ?? []),
        `none`,
        `client_secret_post`,
        `client_secret_basic`,
      ]
        .map((e) => e.trim())
        .filter(Boolean),
    ),
  ]
    .filter(
      (t) =>
        !e.clientSecret.trim() ||
        t === `none` ||
        t === `client_secret_post` ||
        t === `client_secret_basic`,
    )
    .sort((e, t) =>
      e === `none` ? -1 : t === `none` ? 1 : e.localeCompare(t),
    );
}
function H(e) {
  return e.clientSecret.trim()
    ? e.tokenAuthMethod === `client_secret_basic`
      ? `client_secret_basic`
      : `client_secret_post`
    : Je(e).includes(e.tokenAuthMethod)
      ? e.tokenAuthMethod
      : `none`;
}
function Ye(e) {
  switch (e) {
    case `none`:
    case `client_secret_post`:
    case `client_secret_basic`:
    case `private_key_jwt`:
      return e;
    default:
      return;
  }
}
async function Xe(e, t, n) {
  let { oauth_clients: r } = await de.safeGet(`/aip/connectors/oauth_clients`, {
    surface: `plugin_management`,
    additionalHeaders: W(e),
    parameters: { query: { service: t } },
    signal: n,
  });
  return !!r?.length;
}
function Ze(e) {
  return [
    ...new Set(
      e
        .split(/\r?\n|,/)
        .map((e) => e.trim())
        .filter(Boolean),
    ),
  ];
}
function Qe(e, t) {
  let n = new URL(e),
    r =
      n.protocol === `http:` || n.protocol === `https:`
        ? n.origin
        : `https://chatgpt.com`;
  return {
    redirect: new URL(
      t == null
        ? `/connector_platform_oauth_redirect`
        : `/connector/oauth/${encodeURIComponent(t)}`,
      r,
    ).href,
    metadata: new URL(
      t == null
        ? `/oauth/client.json`
        : `/oauth/${encodeURIComponent(t)}/client.json`,
      r,
    ).href,
  };
}
var U, W;
function G() {
  return (G = e(() => {
    (Ce(),
      a(),
      fe(),
      D(),
      (U = class extends Error {
        code;
        constructor(e) {
          (super(e), (this.code = e));
        }
      }),
      (W = (e) => ({ [xe]: r(), "ChatGPT-Account-Id": e })));
  }))();
}
function $e(e) {
  let t = (0, q.c)(20),
    { children: n, connection: r, onChange: i } = e;
  ee();
  let a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, J.jsx)(g, {
        id: `plugins.create.connection`,
        defaultMessage: `Connection`,
        description: `Connection type for the new MCP app`,
      })),
      (t[0] = a))
    : (a = t[0]);
  let o = a,
    s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, J.jsx)(g, {
        id: `plugins.create.serverUrl`,
        defaultMessage: `Server URL`,
        description: `Connect an MCP app using a server URL`,
      })),
      (t[1] = s))
    : (s = t[1]);
  let c = s,
    l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, J.jsx)(g, {
        id: `plugins.create.tunnel`,
        defaultMessage: `Tunnel`,
        description: `Connect an MCP app using a secure tunnel`,
      })),
      (t[2] = l))
    : (l = t[2]);
  let u = l,
    d;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, J.jsx)(`legend`, { className: `font-medium`, children: o })),
      (t[3] = d))
    : (d = t[3]);
  let f = r === `url`,
    p;
  t[4] === i ? (p = t[5]) : ((p = () => i(`url`)), (t[4] = i), (t[5] = p));
  let m;
  t[6] !== f || t[7] !== p
    ? ((m = (0, J.jsxs)(`label`, {
        className: `flex items-center gap-1`,
        children: [
          (0, J.jsx)(`input`, {
            type: `radio`,
            name: `mcp-connection`,
            checked: f,
            onChange: p,
          }),
          c,
        ],
      })),
      (t[6] = f),
      (t[7] = p),
      (t[8] = m))
    : (m = t[8]);
  let h = r === `tunnel`,
    _;
  t[9] === i ? (_ = t[10]) : ((_ = () => i(`tunnel`)), (t[9] = i), (t[10] = _));
  let v;
  t[11] !== h || t[12] !== _
    ? ((v = (0, J.jsxs)(`label`, {
        className: `flex items-center gap-1`,
        children: [
          (0, J.jsx)(`input`, {
            type: `radio`,
            name: `mcp-connection`,
            checked: h,
            onChange: _,
          }),
          u,
        ],
      })),
      (t[11] = h),
      (t[12] = _),
      (t[13] = v))
    : (v = t[13]);
  let y;
  t[14] !== v || t[15] !== m
    ? ((y = (0, J.jsxs)(`div`, { className: `flex gap-4`, children: [m, v] })),
      (t[14] = v),
      (t[15] = m),
      (t[16] = y))
    : (y = t[16]);
  let b;
  return (
    t[17] !== n || t[18] !== y
      ? ((b = (0, J.jsxs)(J.Fragment, {
          children: [
            null,
            (0, J.jsx)(J.Fragment, {
              children: (0, J.jsxs)(`fieldset`, {
                className: `flex flex-col gap-2`,
                children: [d, y, n],
              }),
            }),
          ],
        })),
        (t[17] = n),
        (t[18] = y),
        (t[19] = b))
      : (b = t[19]),
    b
  );
}
function et(e) {
  let t = (0, q.c)(20),
    { trusted: n, isPending: r, onTrustedChange: i } = e,
    a = (0, tt.useId)(),
    o = (0, tt.useId)(),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, J.jsx)(g, {
        id: `chatgpt.apps.custom.creation.risk.description`,
        defaultMessage: `Only connect to MCP servers you trust. An untrusted server may access or steal information shared through app use, or trick ChatGPT into using tools in unintended ways, including changing or deleting data.`,
        description: `Warning beside the required acknowledgment in personal and workspace custom MCP app creation. Explains that an untrusted server can access information shared through app use and manipulate tool use to change or delete data. Users must acknowledge these risks before creating the app.`,
      })),
      (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] === a
    ? (c = t[2])
    : ((c = (0, J.jsx)(`span`, {
        id: a,
        className: `text-xs text-secondary`,
        children: s,
      })),
      (t[1] = a),
      (t[2] = c));
  let l = c,
    u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, J.jsx)(O, { className: `text-warning` })), (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, J.jsx)(Me, {
        type: `warning`,
        variant: `callout`,
        layout: `inline`,
        icon: u,
        content: (0, J.jsx)(g, {
          id: `plugins.create.riskNotice`,
          defaultMessage: `Custom MCP servers introduce risk. <link>Learn more</link>`,
          description: `Warning above the consent checkbox in custom MCP app creation. The link opens documentation about MCP server risks and safety.`,
          values: { link: K },
        }),
      })),
      (t[4] = d))
    : (d = t[4]);
  let f;
  t[5] !== o || t[6] !== r || t[7] !== i || t[8] !== n || t[9] !== a
    ? ((f = (0, J.jsx)(te, {
        "aria-labelledby": o,
        "aria-describedby": a,
        checked: n,
        disabled: r,
        onCheckedChange: i,
      })),
      (t[5] = o),
      (t[6] = r),
      (t[7] = i),
      (t[8] = n),
      (t[9] = a),
      (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, J.jsx)(g, {
        id: `createCustomConnectorModal.acceptLabelTitle`,
        defaultMessage: `I understand and want to continue`,
        description: `Title for a checkbox that allows the user to indicate they understand and accept the risks of enabling the custom connector they are about to create.`,
      })),
      (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] === o
    ? (m = t[13])
    : ((m = (0, J.jsx)(`span`, {
        id: o,
        className: `font-medium`,
        children: p,
      })),
      (t[12] = o),
      (t[13] = m));
  let h;
  t[14] !== m || t[15] !== l
    ? ((h = (0, J.jsxs)(`span`, {
        className: `flex min-w-0 flex-col gap-1`,
        children: [m, l],
      })),
      (t[14] = m),
      (t[15] = l),
      (t[16] = h))
    : (h = t[16]);
  let _;
  return (
    t[17] !== f || t[18] !== h
      ? ((_ = (0, J.jsxs)(`div`, {
          className: `flex flex-col gap-3`,
          children: [
            d,
            (0, J.jsx)(ne, {
              variant: `form`,
              dividers: !1,
              children: (0, J.jsxs)(`label`, {
                className: `relative flex items-center gap-3 p-4`,
                children: [f, h],
              }),
            }),
          ],
        })),
        (t[17] = f),
        (t[18] = h),
        (t[19] = _))
      : (_ = t[19]),
    _
  );
}
function K(e) {
  return (0, J.jsx)(P, {
    href: `https://platform.openai.com/docs/mcp#risks-and-safety`,
    openTarget: `external-browser`,
    initiator: `open_in_browser_bridge`,
    underline: `always`,
    children: e,
  });
}
var q, tt, J;
function nt() {
  return (nt = e(() => {
    ((q = k()), (tt = T()), _(), L(), Te(), N(), M(), i(), (J = E()));
  }))();
}
function rt(e) {
  let t = (0, st.c)(163),
    {
      accountId: i,
      target: a,
      hasPreconfiguredOAuthClient: o,
      value: s,
      disabled: c,
      onChange: l,
    } = e,
    u = ee(),
    d;
  t[0] === u
    ? (d = t[1])
    : ((d = u.formatMessage({
        id: `plugins.create.oauth.listPlaceholder`,
        defaultMessage: `One value per line or comma-separated`,
        description: `Placeholder for scope list inputs in custom MCP app creation. Each scope can be separated by a newline or comma.`,
      })),
      (t[0] = u),
      (t[1] = d));
  let f = d,
    p;
  t[2] === u
    ? (p = t[3])
    : ((p = u.formatMessage({
        id: `plugins.create.oauth.urlPlaceholder`,
        defaultMessage: `https://example.com`,
        description: `Example URL placeholder for OAuth and OpenID endpoint inputs in custom MCP app creation.`,
      })),
      (t[2] = u),
      (t[3] = p));
  let _ = p,
    v;
  t[4] !== s.clientMode || t[5] !== s.config
    ? ((v = qe(s.config, s.clientMode)),
      (t[4] = s.clientMode),
      (t[5] = s.config),
      (t[6] = v))
    : (v = t[6]);
  let y = v,
    b;
  t[7] !== s.config.authorization_response_iss_parameter_supported ||
  t[8] !== s.config.authorization_server_base
    ? ((b =
        s.config.authorization_response_iss_parameter_supported === !0 &&
        !!s.config.authorization_server_base?.trim()),
      (t[7] = s.config.authorization_response_iss_parameter_supported),
      (t[8] = s.config.authorization_server_base),
      (t[9] = b))
    : (b = t[9]);
  let x = b,
    re;
  t[10] !== i || t[11] !== x || t[12] !== a
    ? ((re = [`plugins`, `mcp-oauth-callback`, i, a, x]),
      (t[10] = i),
      (t[11] = x),
      (t[12] = a),
      (t[13] = re))
    : (re = t[13]);
  let ie = y !== `DCR` && !c,
    ae;
  t[14] !== i || t[15] !== x || t[16] !== a
    ? ((ae = async (e) => {
        let { signal: t } = e,
          [n, o] = await Promise.all([
            S(),
            x
              ? null
              : de.safeGet(`/aip/connectors/oauth/callback_id`, {
                  surface: `plugin_management`,
                  additionalHeaders: { [xe]: r(), "ChatGPT-Account-Id": i },
                  parameters: { query: a },
                  signal: t,
                }),
          ]);
        return Qe(n, o?.callback_id ?? null);
      }),
      (t[14] = i),
      (t[15] = x),
      (t[16] = a),
      (t[17] = ae))
    : (ae = t[17]);
  let oe;
  t[18] !== re || t[19] !== ie || t[20] !== ae
    ? ((oe = {
        queryKey: re,
        enabled: ie,
        staleTime: se.FIVE_MINUTES,
        retry: !1,
        queryFn: ae,
      }),
      (t[18] = re),
      (t[19] = ie),
      (t[20] = ae),
      (t[21] = oe))
    : (oe = t[21]);
  let { data: C, isPending: w, isError: ce, refetch: le } = me(oe),
    ue;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, Y.jsx)(ke.Header, {
        size: `compact`,
        spacing: `compact`,
        title: (0, Y.jsx)(g, {
          id: `plugins.create.oauth.oauthClientSetupTitle`,
          defaultMessage: `Client registration`,
          description: `Section title for the OAuth client setup controls in the advanced settings panel.`,
        }),
      })),
      (t[22] = ue))
    : (ue = t[22]);
  let T;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Y.jsx)(`p`, {
        className: `text-xs text-secondary`,
        children: (0, Y.jsx)(g, {
          id: `plugins.create.oauth.oauthClientModeDescription`,
          defaultMessage: `Choose whether ChatGPT should use your client credentials, Dynamic Client Registration (DCR), or Client Identifier Metadata Document (CIMD). See the <link>MCP client registration approaches</link>.`,
          description: `Helper text for the OAuth client setup method selector in the advanced settings panel.`,
          values: { link: ot },
        }),
      })),
      (t[23] = T))
    : (T = t[23]);
  let fe;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = (0, Y.jsx)(g, {
        id: `plugins.create.oauth.registrationMethod`,
        defaultMessage: `Registration method`,
        description: `Label for how an OAuth client is registered in the custom MCP app creation dialog.`,
      })),
      (t[24] = fe))
    : (fe = t[24]);
  let pe;
  t[25] !== l || t[26] !== s
    ? ((pe = (e) => {
        let t = e.target.value;
        (t === `USER_DEFINED` || t === `DCR` || t === `CIMD`) &&
          l({ ...s, clientMode: t });
      }),
      (t[25] = l),
      (t[26] = s),
      (t[27] = pe))
    : (pe = t[27]);
  let he;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = (0, Y.jsx)(`option`, {
        value: `USER_DEFINED`,
        children: (0, Y.jsx)(g, {
          id: `plugins.create.oauth.userDefined`,
          defaultMessage: `User-Defined OAuth Client`,
          description: `Registration option in custom MCP creation for entering an existing OAuth client ID and optional secret.`,
        }),
      })),
      (t[28] = he))
    : (he = t[28]);
  let E;
  t[29] === s.config.registration_url
    ? (E = t[30])
    : ((E = s.config.registration_url?.trim()),
      (t[29] = s.config.registration_url),
      (t[30] = E));
  let ge = !E,
    _e;
  t[31] === s.config.registration_url
    ? (_e = t[32])
    : ((_e = s.config.registration_url?.trim()
        ? (0, Y.jsx)(g, {
            id: `plugins.create.oauth.dcr`,
            defaultMessage: `Dynamic Client Registration (DCR)`,
            description: `Registration option in custom MCP creation that uses the provider's registration endpoint. DCR is a protocol abbreviation.`,
          })
        : (0, Y.jsx)(g, {
            id: `plugins.create.oauth.dcrUnavailable`,
            defaultMessage: `Dynamic Client Registration (DCR) (Unavailable)`,
            description: `Disabled registration option in custom MCP creation when no registration endpoint is configured. DCR is a protocol abbreviation.`,
          })),
      (t[31] = s.config.registration_url),
      (t[32] = _e));
  let ve;
  t[33] !== ge || t[34] !== _e
    ? ((ve = (0, Y.jsx)(`option`, {
        value: `DCR`,
        disabled: ge,
        children: _e,
      })),
      (t[33] = ge),
      (t[34] = _e),
      (t[35] = ve))
    : (ve = t[35]);
  let D = !s.config.client_id_metadata_document_supported,
    ye;
  t[36] === s.config.client_id_metadata_document_supported
    ? (ye = t[37])
    : ((ye = s.config.client_id_metadata_document_supported
        ? (0, Y.jsx)(g, {
            id: `plugins.create.oauth.cimd`,
            defaultMessage: `Client Identifier Metadata Document (CIMD)`,
            description: `Registration option in custom MCP creation that identifies ChatGPT using its client metadata URL. CIMD is a protocol abbreviation.`,
          })
        : (0, Y.jsx)(g, {
            id: `plugins.create.oauth.cimdRegistrationUnavailable`,
            defaultMessage: `Client Identifier Metadata Document (CIMD) (Unavailable)`,
            description: `Disabled registration option in custom MCP creation when the server does not advertise CIMD support. CIMD is a protocol abbreviation.`,
          })),
      (t[36] = s.config.client_id_metadata_document_supported),
      (t[37] = ye));
  let O;
  t[38] !== D || t[39] !== ye
    ? ((O = (0, Y.jsx)(`option`, { value: `CIMD`, disabled: D, children: ye })),
      (t[38] = D),
      (t[39] = ye),
      (t[40] = O))
    : (O = t[40]);
  let be;
  t[41] !== y || t[42] !== pe || t[43] !== ve || t[44] !== O
    ? ((be = (0, Y.jsxs)(`label`, {
        className: `flex flex-col gap-1`,
        children: [
          fe,
          (0, Y.jsxs)(`select`, {
            className: `h-9 rounded-md border border-primary-outline bg-primary-soft px-2.5 text-sm text-default`,
            value: y,
            onChange: pe,
            children: [he, ve, O],
          }),
        ],
      })),
      (t[41] = y),
      (t[42] = pe),
      (t[43] = ve),
      (t[44] = O),
      (t[45] = be))
    : (be = t[45]);
  let k;
  t[46] === y
    ? (k = t[47])
    : ((k =
        y === `DCR`
          ? (0, Y.jsx)(`p`, {
              className: `text-xs text-secondary`,
              children: (0, Y.jsx)(g, {
                id: `plugins.create.oauth.oauthClientModeDcrDescription`,
                defaultMessage: `ChatGPT will dynamically register an OAuth client using the Registration URL in the OAuth endpoints section.`,
                description: `Helper text shown when Dynamic Client Registration is selected.`,
              }),
            })
          : null),
      (t[46] = y),
      (t[47] = k));
  let Se;
  t[48] === y
    ? (Se = t[49])
    : ((Se =
        y === `CIMD`
          ? (0, Y.jsx)(`p`, {
              className: `text-xs text-secondary`,
              children: (0, Y.jsx)(g, {
                id: `plugins.create.oauth.oauthClientModeCimdDescription`,
                defaultMessage: `ChatGPT will use a Client Identifier Metadata Document instead of manually entered client credentials.`,
                description: `Helper text explaining client registration when CIMD is selected in custom MCP app creation.`,
              }),
            })
          : null),
      (t[48] = y),
      (t[49] = Se));
  let A;
  t[50] !== y || t[51] !== o
    ? ((A =
        y === `USER_DEFINED`
          ? (0, Y.jsx)(`p`, {
              className: `text-xs text-secondary`,
              children: o
                ? (0, Y.jsx)(g, {
                    id: `plugins.create.oauth.preconfiguredClientDescription`,
                    defaultMessage: `OpenAI already has a preconfigured OAuth client for this MCP server. Leave the client ID empty to use it, or enter your own client credentials to override it.`,
                    description: `Helper text in custom MCP creation when OpenAI has client credentials for this server. Users can leave the client ID blank or override it with their own credentials.`,
                  })
                : (0, Y.jsx)(g, {
                    id: `plugins.create.oauth.oauthClientModeUserDefinedDescription`,
                    defaultMessage: `Use your own OAuth client ID and optional client secret for this connector.`,
                    description: `Helper text shown when the user-defined OAuth client mode is selected.`,
                  }),
            })
          : null),
      (t[50] = y),
      (t[51] = o),
      (t[52] = A))
    : (A = t[52]);
  let Ce;
  t[53] !== s.config.registration_url || t[54] !== s.discovered
    ? ((Ce =
        s.discovered && !s.config.registration_url?.trim()
          ? (0, Y.jsx)(Me, {
              type: `warning`,
              variant: `callout`,
              density: `compact`,
              content: (0, Y.jsx)(g, {
                id: `plugins.create.oauth.oauthClientModeDcrUnavailableDescription`,
                defaultMessage: `DCR is unavailable until a Registration URL is present in the OAuth endpoints section below.`,
                description: `Helper text shown when DCR is unavailable because no registration URL is configured.`,
              }),
            })
          : null),
      (t[53] = s.config.registration_url),
      (t[54] = s.discovered),
      (t[55] = Ce))
    : (Ce = t[55]);
  let j;
  t[56] !== s.config.client_id_metadata_document_supported ||
  t[57] !== s.discovered
    ? ((j =
        s.discovered && !s.config.client_id_metadata_document_supported
          ? (0, Y.jsx)(Me, {
              type: `warning`,
              variant: `callout`,
              density: `compact`,
              content: (0, Y.jsx)(g, {
                id: `plugins.create.oauth.oauthClientModeCimdUnavailableDescription`,
                defaultMessage: `CIMD is unavailable because the server did not advertise CIMD support.`,
                description: `Helper text shown when CIMD is unavailable for the discovered OAuth config.`,
              }),
            })
          : null),
      (t[56] = s.config.client_id_metadata_document_supported),
      (t[57] = s.discovered),
      (t[58] = j))
    : (j = t[58]);
  let M;
  t[59] !== C ||
  t[60] !== ce ||
  t[61] !== w ||
  t[62] !== y ||
  t[63] !== c ||
  t[64] !== u ||
  t[65] !== le
    ? ((M =
        y === `DCR`
          ? null
          : (0, Y.jsxs)(Y.Fragment, {
              children: [
                (0, Y.jsxs)(`label`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, Y.jsx)(g, {
                      id: `plugins.create.oauth.callbackUrl`,
                      defaultMessage: `Callback URL`,
                      description: `Read-only OAuth redirect URL to register with the provider when creating a custom MCP app.`,
                    }),
                    (0, Y.jsx)(je, {
                      readOnly: !0,
                      value:
                        C?.redirect ??
                        (w
                          ? u.formatMessage({
                              id: `plugins.create.oauth.callbackLoading`,
                              defaultMessage: `Loading callback URL…`,
                              description: `Temporary text in the custom MCP creation form while the callback URL is loading. Copying is disabled until the URL is available.`,
                            })
                          : u.formatMessage({
                              id: `plugins.create.oauth.callbackUnavailable`,
                              defaultMessage: `Could not load callback URL`,
                              description: `Inline text in the custom MCP creation form when the callback URL could not be loaded. Users can retry loading it.`,
                            })),
                      trailingControl: (0, Y.jsx)(m, {
                        ariaLabel: u.formatMessage({
                          id: `plugins.create.oauth.copyCallbackUrl`,
                          defaultMessage: `Copy callback URL`,
                          description: `Accessible label for copying the callback URL to register an OAuth client in custom MCP creation.`,
                        }),
                        isDisabled: C == null || c,
                        onCopy: (e) => C != null && n(C.redirect, e),
                      }),
                    }),
                  ],
                }),
                y === `CIMD`
                  ? (0, Y.jsxs)(`label`, {
                      className: `flex flex-col gap-1`,
                      children: [
                        (0, Y.jsx)(g, {
                          id: `plugins.create.oauth.cimdUrl`,
                          defaultMessage: `CIMD client metadata URL`,
                          description: `Read-only Client Identifier Metadata Document URL to register with a provider when creating a custom MCP app.`,
                        }),
                        (0, Y.jsx)(je, {
                          readOnly: !0,
                          value:
                            C?.metadata ??
                            (w
                              ? u.formatMessage({
                                  id: `plugins.create.oauth.cimdLoading`,
                                  defaultMessage: `Loading CIMD URL…`,
                                  description: `Temporary text in the custom MCP creation form while the CIMD URL is loading. Copying is disabled until the URL is available.`,
                                })
                              : u.formatMessage({
                                  id: `plugins.create.oauth.cimdUrlUnavailable`,
                                  defaultMessage: `Could not load CIMD URL`,
                                  description: `Inline text in the custom MCP creation form when the CIMD URL could not be loaded. Users can retry loading it.`,
                                })),
                          trailingControl: (0, Y.jsx)(m, {
                            ariaLabel: u.formatMessage({
                              id: `plugins.create.oauth.copyCimdUrl`,
                              defaultMessage: `Copy CIMD URL`,
                              description: `Accessible label for copying the CIMD URL to register an OAuth client in custom MCP creation.`,
                            }),
                            isDisabled: C == null || c,
                            onCopy: (e) => C != null && n(C.metadata, e),
                          }),
                        }),
                      ],
                    })
                  : null,
                ce
                  ? (0, Y.jsxs)(`div`, {
                      role: `alert`,
                      className: `flex flex-col gap-1 text-danger`,
                      children: [
                        (0, Y.jsx)(g, {
                          id: `plugins.create.oauth.callbackFailed`,
                          defaultMessage: `Couldn’t load the callback URL`,
                          description: `Error when fetching the provider registration callback URL in custom MCP app creation.`,
                        }),
                        (0, Y.jsx)(h, {
                          color: `ghost`,
                          onClick: () => void le(),
                          children: (0, Y.jsx)(g, {
                            id: `plugins.create.oauth.retryCallback`,
                            defaultMessage: `Retry`,
                            description: `Button to retry loading the OAuth callback URL in custom MCP app creation.`,
                          }),
                        }),
                      ],
                    })
                  : null,
              ],
            })),
      (t[59] = C),
      (t[60] = ce),
      (t[61] = w),
      (t[62] = y),
      (t[63] = c),
      (t[64] = u),
      (t[65] = le),
      (t[66] = M))
    : (M = t[66]);
  let we;
  t[67] !== y || t[68] !== o || t[69] !== u || t[70] !== l || t[71] !== s
    ? ((we =
        y === `USER_DEFINED`
          ? (0, Y.jsxs)(Y.Fragment, {
              children: [
                (0, Y.jsxs)(`label`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, Y.jsx)(g, {
                      id: `plugins.create.oauth.clientIdLabel`,
                      defaultMessage: `OAuth client ID`,
                      description: `OAuth client ID for the MCP app`,
                    }),
                    (0, Y.jsx)(je, {
                      autoComplete: `off`,
                      placeholder: o
                        ? u.formatMessage({
                            id: `plugins.create.oauth.clientIdOptionalPlaceholder`,
                            defaultMessage: `OAuth Client ID (Optional)`,
                            description: `Client ID placeholder in custom MCP creation when OpenAI has a preconfigured client. Entering a client ID overrides those credentials.`,
                          })
                        : u.formatMessage({
                            id: `plugins.create.oauth.clientIdPlaceholder`,
                            defaultMessage: `OAuth Client ID`,
                            description: `Placeholder for the existing OAuth application client ID in custom MCP app creation.`,
                          }),
                      required: o === !1 || !!s.clientSecret.trim(),
                      value: s.clientId,
                      onChange: (e) => l({ ...s, clientId: e.target.value }),
                    }),
                  ],
                }),
                (0, Y.jsxs)(`label`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, Y.jsx)(g, {
                      id: `plugins.create.oauth.clientSecretLabel`,
                      defaultMessage: `OAuth client secret`,
                      description: `OAuth client secret for the MCP app`,
                    }),
                    (0, Y.jsx)(je, {
                      type: `password`,
                      autoComplete: `off`,
                      placeholder: u.formatMessage({
                        id: `plugins.create.oauth.clientSecretPlaceholder`,
                        defaultMessage: `OAuth Client Secret (Optional)`,
                        description: `Placeholder for an optional OAuth application client secret in custom MCP app creation.`,
                      }),
                      value: s.clientSecret,
                      onChange: (e) =>
                        l({ ...s, clientSecret: e.target.value }),
                    }),
                  ],
                }),
                (0, Y.jsxs)(`label`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, Y.jsx)(g, {
                      id: `plugins.create.oauth.tokenAuthMethod`,
                      defaultMessage: `Token endpoint auth method`,
                      description: `Selects how the client authenticates to the OAuth token endpoint in custom MCP app creation. Protocol values are not translated.`,
                    }),
                    (0, Y.jsx)(`select`, {
                      className: `h-9 rounded-md border border-primary-outline bg-primary-soft px-2.5 text-sm text-default`,
                      value: H(s),
                      onChange: (e) => {
                        l({ ...s, tokenAuthMethod: e.target.value });
                      },
                      children: Je(s).map((e) =>
                        (0, Y.jsx)(
                          `option`,
                          {
                            value: e,
                            disabled: e === `none` && !!s.clientSecret.trim(),
                            children: e,
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            })
          : null),
      (t[67] = y),
      (t[68] = o),
      (t[69] = u),
      (t[70] = l),
      (t[71] = s),
      (t[72] = we))
    : (we = t[72]);
  let Te;
  t[73] !== be ||
  t[74] !== k ||
  t[75] !== Se ||
  t[76] !== A ||
  t[77] !== Ce ||
  t[78] !== j ||
  t[79] !== M ||
  t[80] !== we
    ? ((Te = (0, Y.jsx)(ne, {
        variant: `form`,
        dividers: !1,
        children: (0, Y.jsxs)(`div`, {
          className: `flex flex-col gap-3 p-4`,
          children: [ue, T, be, k, Se, A, Ce, j, M, we],
        }),
      })),
      (t[73] = be),
      (t[74] = k),
      (t[75] = Se),
      (t[76] = A),
      (t[77] = Ce),
      (t[78] = j),
      (t[79] = M),
      (t[80] = we),
      (t[81] = Te))
    : (Te = t[81]);
  let Ee;
  t[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ee = (0, Y.jsx)(g, {
        id: `plugins.create.oauth.scopeTitle`,
        defaultMessage: `Scopes`,
        description: `Section title for OAuth scope fields.`,
      })),
      (t[82] = Ee))
    : (Ee = t[82]);
  let De;
  t[83] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((De = (0, Y.jsx)(ke.Header, {
        size: `compact`,
        spacing: `compact`,
        title: Ee,
        subtitle: (0, Y.jsx)(g, {
          id: `plugins.create.oauth.scopeSectionDescription`,
          defaultMessage: `Base scopes are always requested. Today, if every selected tool defines OAuth scope tags, ChatGPT requests those tool scopes plus base scopes. Otherwise it requests the default scopes plus base scopes. See the <link>Apps SDK tool descriptor docs</link>.`,
          description: `Helper text explaining how base scopes, tool scopes, and default scopes work together.`,
          values: { link: at },
        }),
      })),
      (t[83] = De))
    : (De = t[83]);
  let N;
  t[84] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, Y.jsx)(`legend`, {
        className: `font-medium`,
        children: (0, Y.jsx)(g, {
          id: `plugins.create.oauth.defaultScopes`,
          defaultMessage: `Default scopes`,
          description: `Section listing OAuth scopes requested by default when connecting a custom MCP app.`,
        }),
      })),
      (t[84] = N))
    : (N = t[84]);
  let P;
  t[85] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, Y.jsx)(`p`, {
        className: `text-xs text-secondary`,
        children: (0, Y.jsx)(g, {
          id: `plugins.create.oauth.requestedScopesDescription`,
          defaultMessage: `Choose the default scopes ChatGPT requests when tool-level OAuth scope tags are not defined for every selected tool.`,
          description: `Helper text explaining how default scopes differ from tool-level scopes in the advanced settings panel.`,
        }),
      })),
      (t[85] = P))
    : (P = t[85]);
  let F;
  t[86] !== c || t[87] !== f || t[88] !== l || t[89] !== s
    ? ((F = (0, Y.jsxs)(`fieldset`, {
        className: `flex flex-col gap-2`,
        children: [
          N,
          P,
          s.discovered
            ? (0, Y.jsxs)(Y.Fragment, {
                children: [
                  [...new Set(s.config.scopes_supported)].map((e) =>
                    (0, Y.jsxs)(
                      `label`,
                      {
                        className: `relative flex items-center gap-2`,
                        children: [
                          (0, Y.jsx)(te, {
                            disabled: c,
                            checked: Ze(s.scopes).includes(e),
                            onCheckedChange: (t) =>
                              l({
                                ...s,
                                scopes: (t
                                  ? [...Ze(s.scopes), e]
                                  : Ze(s.scopes).filter((t) => t !== e)
                                ).join(`
`),
                              }),
                          }),
                          (0, Y.jsx)(`span`, {
                            className: `select-text`,
                            children: e,
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                  (s.config.scopes_supported ?? []).length === 0
                    ? (0, Y.jsx)(`p`, {
                        className: `text-sm text-secondary`,
                        children: (0, Y.jsx)(g, {
                          id: `plugins.create.oauth.noScopes`,
                          defaultMessage: `The discovered OAuth config did not advertise supported scopes to choose from.`,
                          description: `Explanation when OAuth discovery has no selectable default scopes in custom MCP app creation.`,
                        }),
                      })
                    : null,
                ],
              })
            : (0, Y.jsxs)(`label`, {
                className: `flex flex-col gap-1`,
                children: [
                  (0, Y.jsx)(g, {
                    id: `plugins.create.scopes`,
                    defaultMessage: `Scopes (optional, one per line)`,
                    description: `OAuth scopes requested for the MCP app`,
                  }),
                  (0, Y.jsx)(Oe, {
                    rows: 3,
                    placeholder: f,
                    value: s.scopes,
                    onChange: (e) => l({ ...s, scopes: e.target.value }),
                  }),
                ],
              }),
        ],
      })),
      (t[86] = c),
      (t[87] = f),
      (t[88] = l),
      (t[89] = s),
      (t[90] = F))
    : (F = t[90]);
  let I;
  t[91] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, Y.jsx)(g, {
        id: `plugins.create.oauth.baseScopes`,
        defaultMessage: `Base scopes`,
        description: `Scopes always requested for a custom MCP app, separate from its selectable default scopes. Accepts one scope per line or comma-separated scopes.`,
      })),
      (t[91] = I))
    : (I = t[91]);
  let Ae;
  t[92] !== l || t[93] !== s
    ? ((Ae = (e) => l({ ...s, baseScopes: e.target.value })),
      (t[92] = l),
      (t[93] = s),
      (t[94] = Ae))
    : (Ae = t[94]);
  let L;
  t[95] !== f || t[96] !== Ae || t[97] !== s.baseScopes
    ? ((L = (0, Y.jsxs)(`label`, {
        className: `flex flex-col gap-1`,
        children: [
          I,
          (0, Y.jsx)(Oe, {
            rows: 3,
            placeholder: f,
            value: s.baseScopes,
            onChange: Ae,
          }),
        ],
      })),
      (t[95] = f),
      (t[96] = Ae),
      (t[97] = s.baseScopes),
      (t[98] = L))
    : (L = t[98]);
  let Ne;
  t[99] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ne = (0, Y.jsx)(`p`, {
        className: `text-xs text-secondary`,
        children: (0, Y.jsx)(g, {
          id: `plugins.create.oauth.baseScopesDescription`,
          defaultMessage: `Scopes to request with every auth request, no matter which tools are chosen.`,
          description: `Helper text explaining what OAuth base scopes mean in the advanced settings panel.`,
        }),
      })),
      (t[99] = Ne))
    : (Ne = t[99]);
  let Pe;
  t[100] !== F || t[101] !== L
    ? ((Pe = (0, Y.jsx)(ne, {
        variant: `form`,
        dividers: !1,
        children: (0, Y.jsxs)(`div`, {
          className: `flex flex-col gap-3 p-4`,
          children: [De, F, L, Ne],
        }),
      })),
      (t[100] = F),
      (t[101] = L),
      (t[102] = Pe))
    : (Pe = t[102]);
  let Fe;
  t[103] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Fe = (0, Y.jsx)(g, {
        id: `plugins.create.oauth.oauthEndpointsTitle`,
        defaultMessage: `OAuth endpoints`,
        description: `Section title for OAuth endpoint fields.`,
      })),
      (t[103] = Fe))
    : (Fe = t[103]);
  let Ie;
  t[104] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = (0, Y.jsx)(ke.Header, {
        size: `compact`,
        spacing: `compact`,
        title: Fe,
        subtitle: (0, Y.jsx)(g, {
          id: `plugins.create.oauth.oauthEndpointsDescription`,
          defaultMessage: `These endpoints are discovered from the MCP server. If Registration URL is missing, Dynamic Client Registration will fail. See the <link>Apps SDK auth docs</link>.`,
          description: `Helper text explaining the OAuth endpoints section and the requirement for a registration URL when using Dynamic Client Registration.`,
          values: { link: it },
        }),
      })),
      (t[104] = Ie))
    : (Ie = t[104]);
  let Le;
  t[105] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = [
        `authorization_url`,
        (0, Y.jsx)(
          g,
          {
            id: `plugins.create.oauth.authorizationUrlLabel`,
            defaultMessage: `Auth URL`,
            description: `Manual OAuth authorization URL for the MCP app`,
          },
          `auth`,
        ),
      ]),
      (t[105] = Le))
    : (Le = t[105]);
  let Re;
  t[106] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = [
        `token_url`,
        (0, Y.jsx)(
          g,
          {
            id: `plugins.create.oauth.tokenUrlLabel`,
            defaultMessage: `Token URL`,
            description: `Manual OAuth token URL for the MCP app`,
          },
          `token`,
        ),
      ]),
      (t[106] = Re))
    : (Re = t[106]);
  let ze;
  t[107] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ze = [
        `registration_url`,
        (0, Y.jsx)(
          g,
          {
            id: `plugins.create.oauth.registrationUrl`,
            defaultMessage: `Registration URL`,
            description: `Editable dynamic OAuth client registration endpoint in custom MCP app creation.`,
          },
          `registration`,
        ),
      ]),
      (t[107] = ze))
    : (ze = t[107]);
  let Be;
  t[108] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Be = [
        `authorization_server_base`,
        (0, Y.jsx)(
          g,
          {
            id: `plugins.create.oauth.issuer`,
            defaultMessage: `Authorization server base`,
            description: `Editable OAuth issuer base URL in custom MCP app creation, used for issuer validation.`,
          },
          `issuer`,
        ),
      ]),
      (t[108] = Be))
    : (Be = t[108]);
  let Ve;
  t[109] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ve = [
        Le,
        Re,
        ze,
        Be,
        [
          `resource`,
          (0, Y.jsx)(
            g,
            {
              id: `plugins.create.oauth.resource`,
              defaultMessage: `Resource`,
              description: `Editable OAuth resource identifier in custom MCP app creation. It can be an HTTPS URL or another URI such as a URN.`,
            },
            `resource`,
          ),
        ],
      ]),
      (t[109] = Ve))
    : (Ve = t[109]);
  let R;
  t[110] !== u || t[111] !== l || t[112] !== _ || t[113] !== s
    ? ((R = (0, Y.jsx)(ne, {
        variant: `form`,
        dividers: !1,
        children: (0, Y.jsxs)(`div`, {
          className: `flex flex-col gap-3 p-4`,
          children: [
            Ie,
            Ve.map((e) => {
              let [t, n] = e;
              return (0, Y.jsxs)(
                `label`,
                {
                  className: `flex flex-col gap-1`,
                  children: [
                    n,
                    (0, Y.jsx)(je, {
                      placeholder:
                        t === `resource`
                          ? u.formatMessage({
                              id: `plugins.create.oauth.resourcePlaceholder`,
                              defaultMessage: `urn:example:resource`,
                              description: `Example resource identifier placeholder in custom MCP OAuth settings. A resource may be a URI such as a URN.`,
                            })
                          : _,
                      type: t === `resource` ? `text` : `url`,
                      required: t === `authorization_url` || t === `token_url`,
                      value: s.config[t] ?? ``,
                      onChange: (e) =>
                        l({
                          ...s,
                          config: { ...s.config, [t]: e.target.value },
                        }),
                    }),
                  ],
                },
                t,
              );
            }),
          ],
        }),
      })),
      (t[110] = u),
      (t[111] = l),
      (t[112] = _),
      (t[113] = s),
      (t[114] = R))
    : (R = t[114]);
  let z;
  t[115] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, Y.jsx)(ke.Header, {
        size: `compact`,
        spacing: `compact`,
        title: (0, Y.jsx)(g, {
          id: `plugins.create.oauth.oidcTitle`,
          defaultMessage: `OpenID support`,
          description: `Section title for OpenID Connect fields.`,
        }),
        subtitle: (0, Y.jsx)(g, {
          id: `plugins.create.oauth.oidcSectionDescription`,
          defaultMessage: `OpenID Connect (OIDC) lets ChatGPT fetch the authenticated user's email for authorization domain claiming.`,
          description: `Helper text shown under the OpenID support section title.`,
        }),
      })),
      (t[115] = z))
    : (z = t[115]);
  let B;
  t[116] !== c || t[117] !== s.config.oidc_configuration_url
    ? ((B = c || !s.config.oidc_configuration_url?.trim()),
      (t[116] = c),
      (t[117] = s.config.oidc_configuration_url),
      (t[118] = B))
    : (B = t[118]);
  let He;
  t[119] !== s.config.oidc_configuration_url || t[120] !== s.oidcEnabled
    ? ((He = !!s.config.oidc_configuration_url?.trim() && s.oidcEnabled),
      (t[119] = s.config.oidc_configuration_url),
      (t[120] = s.oidcEnabled),
      (t[121] = He))
    : (He = t[121]);
  let Ue;
  t[122] !== l || t[123] !== s
    ? ((Ue = (e) => l({ ...s, oidcEnabled: e })),
      (t[122] = l),
      (t[123] = s),
      (t[124] = Ue))
    : (Ue = t[124]);
  let We;
  t[125] !== B || t[126] !== He || t[127] !== Ue
    ? ((We = (0, Y.jsx)(te, { disabled: B, checked: He, onCheckedChange: Ue })),
      (t[125] = B),
      (t[126] = He),
      (t[127] = Ue),
      (t[128] = We))
    : (We = t[128]);
  let V;
  t[129] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, Y.jsx)(g, {
        id: `plugins.create.oauth.oidcEnabled`,
        defaultMessage: `OIDC enabled`,
        description: `Checkbox to enable OpenID Connect profile support for a custom MCP app. Requires an OIDC configuration URL.`,
      })),
      (t[129] = V))
    : (V = t[129]);
  let Ge;
  t[130] === We
    ? (Ge = t[131])
    : ((Ge = (0, Y.jsxs)(`label`, {
        className: `relative flex items-center gap-2`,
        children: [We, V],
      })),
      (t[130] = We),
      (t[131] = Ge));
  let Ke;
  t[132] === s.config.oidc_configuration_url
    ? (Ke = t[133])
    : ((Ke = s.config.oidc_configuration_url?.trim()
        ? (0, Y.jsx)(`p`, {
            className: `text-xs text-secondary`,
            children: (0, Y.jsx)(g, {
              id: `plugins.create.oauth.oidcEnabledDescription`,
              defaultMessage: `If enabled, ChatGPT will try to request the OpenID scopes listed below.`,
              description: `Helper text explaining why enabling OIDC is useful in the advanced settings panel.`,
            }),
          })
        : null),
      (t[132] = s.config.oidc_configuration_url),
      (t[133] = Ke));
  let Ye;
  t[134] !== s.config.oidc_configuration_url || t[135] !== s.discovered
    ? ((Ye =
        !s.config.oidc_configuration_url?.trim() && s.discovered
          ? (0, Y.jsx)(`p`, {
              className: `text-xs text-secondary`,
              children: (0, Y.jsx)(g, {
                id: `plugins.create.oauth.oidcUnavailableDescription`,
                defaultMessage: `This server did not advertise an OIDC configuration URL, so OpenID support is unavailable.`,
                description: `Helper text shown when OIDC cannot be enabled because the config URL is unavailable.`,
              }),
            })
          : null),
      (t[134] = s.config.oidc_configuration_url),
      (t[135] = s.discovered),
      (t[136] = Ye))
    : (Ye = t[136]);
  let Xe;
  t[137] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = [
        `oidc_configuration_url`,
        (0, Y.jsx)(
          g,
          {
            id: `plugins.create.oauth.oidcConfig`,
            defaultMessage: `OIDC configuration URL`,
            description: `Editable OpenID Connect discovery document URL in custom MCP app creation.`,
          },
          `config`,
        ),
      ]),
      (t[137] = Xe))
    : (Xe = t[137]);
  let U;
  t[138] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = [
        Xe,
        [
          `oidc_userinfo_endpoint`,
          (0, Y.jsx)(
            g,
            {
              id: `plugins.create.oauth.oidcUserinfo`,
              defaultMessage: `OIDC userinfo endpoint`,
              description: `Editable OpenID Connect user profile endpoint in custom MCP app creation.`,
            },
            `userinfo`,
          ),
        ],
      ]),
      (t[138] = U))
    : (U = t[138]);
  let W;
  t[139] !== l || t[140] !== _ || t[141] !== s
    ? ((W = U.map((e) => {
        let [t, n] = e;
        return (0, Y.jsxs)(
          `label`,
          {
            className: `flex flex-col gap-1`,
            children: [
              n,
              (0, Y.jsx)(je, {
                placeholder: _,
                type: `url`,
                value: s.config[t] ?? ``,
                onChange: (e) =>
                  l({ ...s, config: { ...s.config, [t]: e.target.value } }),
              }),
            ],
          },
          t,
        );
      })),
      (t[139] = l),
      (t[140] = _),
      (t[141] = s),
      (t[142] = W))
    : (W = t[142]);
  let G;
  t[143] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, Y.jsx)(g, {
        id: `plugins.create.oauth.oidcScopes`,
        defaultMessage: `OIDC scopes supported`,
        description: `Editable OpenID Connect scopes for a custom MCP app. Accepts one scope per line or comma-separated scopes.`,
      })),
      (t[143] = G))
    : (G = t[143]);
  let $e;
  t[144] !== l || t[145] !== s
    ? (($e = (e) => l({ ...s, oidcScopes: e.target.value })),
      (t[144] = l),
      (t[145] = s),
      (t[146] = $e))
    : ($e = t[146]);
  let et;
  t[147] !== f || t[148] !== $e || t[149] !== s.oidcScopes
    ? ((et = (0, Y.jsxs)(`label`, {
        className: `flex flex-col gap-1`,
        children: [
          G,
          (0, Y.jsx)(Oe, {
            rows: 3,
            placeholder: f,
            value: s.oidcScopes,
            onChange: $e,
          }),
        ],
      })),
      (t[147] = f),
      (t[148] = $e),
      (t[149] = s.oidcScopes),
      (t[150] = et))
    : (et = t[150]);
  let K;
  t[151] !== Ge ||
  t[152] !== Ke ||
  t[153] !== Ye ||
  t[154] !== W ||
  t[155] !== et
    ? ((K = (0, Y.jsx)(ne, {
        variant: `form`,
        dividers: !1,
        children: (0, Y.jsxs)(`div`, {
          className: `flex flex-col gap-3 p-4`,
          children: [z, Ge, Ke, Ye, W, et],
        }),
      })),
      (t[151] = Ge),
      (t[152] = Ke),
      (t[153] = Ye),
      (t[154] = W),
      (t[155] = et),
      (t[156] = K))
    : (K = t[156]);
  let q;
  return (
    t[157] !== c ||
    t[158] !== Te ||
    t[159] !== Pe ||
    t[160] !== R ||
    t[161] !== K
      ? ((q = (0, Y.jsxs)(`fieldset`, {
          disabled: c,
          className: `flex min-w-0 flex-col gap-4 text-sm`,
          children: [Te, Pe, R, K],
        })),
        (t[157] = c),
        (t[158] = Te),
        (t[159] = Pe),
        (t[160] = R),
        (t[161] = K),
        (t[162] = q))
      : (q = t[162]),
    q
  );
}
function it(e) {
  return (0, Y.jsx)(P, {
    href: `https://developers.openai.com/apps-sdk/build/auth/`,
    openTarget: `external-browser`,
    initiator: `open_in_browser_bridge`,
    children: e,
  });
}
function at(e) {
  return (0, Y.jsx)(P, {
    href: `https://developers.openai.com/apps-sdk/reference/#tool-descriptor-parameters`,
    openTarget: `external-browser`,
    initiator: `open_in_browser_bridge`,
    children: e,
  });
}
function ot(e) {
  return (0, Y.jsx)(P, {
    href: `https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization#client-registration-approaches`,
    openTarget: `external-browser`,
    initiator: `open_in_browser_bridge`,
    children: e,
  });
}
var st, Y;
function X() {
  return (X = e(() => {
    ((st = k()),
      A(),
      _(),
      a(),
      L(),
      v(),
      Te(),
      x(),
      N(),
      I(),
      Ae(),
      i(),
      ae(),
      s(),
      fe(),
      G(),
      (Y = E()));
  }))();
}
function ct(e) {
  let t = (0, ut.c)(223),
    {
      accountId: n,
      initialMode: r,
      canUploadArchive: i,
      canCreateMcpApp: a,
      onClose: s,
      onArchiveCreated: c,
      onAppCreated: u,
      onAppConnected: f,
    } = e,
    m = ee(),
    _ = oe(`3463396747`),
    v = d,
    b = we(ge),
    [x, te] = (0, Z.useState)(r),
    [S, ie] = (0, Z.useState)(null),
    [ae, C] = (0, Z.useState)(!1),
    [w, ce] = (0, Z.useState)(``),
    [le, de] = (0, Z.useState)(``),
    [T, fe] = (0, Z.useState)(`url`),
    [E, _e] = (0, Z.useState)(``),
    [D, ye] = (0, Z.useState)(``),
    [O, xe] = (0, Z.useState)(`OAUTH`);
  !_ && O === `API_KEY` && xe(`OAUTH`);
  let [k, Se] = (0, Z.useState)(`BEARER`),
    [A, Ce] = (0, Z.useState)(``),
    [j, M] = (0, Z.useState)(!1),
    [Te, Ee] = (0, Z.useState)(null),
    N = (0, Z.useId)(),
    [P, F] = (0, Z.useState)(null),
    [I, Ae] = (0, Z.useState)(null),
    [L, Me] = (0, Z.useState)(!1),
    [Ie, ze] = (0, Z.useState)(null),
    Ve;
  t[0] !== n || t[1] !== T || t[2] !== D || t[3] !== E
    ? ((Ve = JSON.stringify([n, T, T === `url` ? E.trim() : D.trim()])),
      (t[0] = n),
      (t[1] = T),
      (t[2] = D),
      (t[3] = E),
      (t[4] = Ve))
    : (Ve = t[4]);
  let R = Ve,
    z = B(T, E, D),
    V = O === `OAUTH` || O === `MIXED`,
    {
      data: Je,
      isFetching: H,
      isError: Ye,
      refetch: Ze,
    } = me({
      queryKey: [`plugins`, `mcp-oauth-config`, n, z],
      enabled: x === `mcp` && V && j && z != null,
      queryFn: (e) => {
        let { signal: t } = e;
        if (z == null) throw new U(`invalid-target`);
        return Ge(n, z, t);
      },
      staleTime: se.FIVE_MINUTES,
      retry: !1,
      refetchOnWindowFocus: !1,
    }),
    Qe;
  t[5] !== R || t[6] !== Je || t[7] !== P
    ? ((Qe = P?.key === R ? P.value : Ke(Je ?? null)),
      (t[5] = R),
      (t[6] = Je),
      (t[7] = P),
      (t[8] = Qe))
    : (Qe = t[8]);
  let W = Qe,
    G = Te === R && (Je !== void 0 || Ye || P?.key === R),
    K = z != null && `mcp_url` in z ? new URL(z.mcp_url).origin : null,
    q;
  t[9] !== n || t[10] !== K
    ? ((q = [`plugins`, `mcp-oauth-client`, n, K]),
      (t[9] = n),
      (t[10] = K),
      (t[11] = q))
    : (q = t[11]);
  let tt = x === `mcp` && V && K != null,
    J;
  t[12] !== n || t[13] !== K
    ? ((J = (e) => {
        let { signal: t } = e;
        return K != null && Xe(n, K, t);
      }),
      (t[12] = n),
      (t[13] = K),
      (t[14] = J))
    : (J = t[14]);
  let nt;
  t[15] !== q || t[16] !== tt || t[17] !== J
    ? ((nt = {
        queryKey: q,
        enabled: tt,
        queryFn: J,
        staleTime: se.FIVE_MINUTES,
        retry: !1,
        refetchOnWindowFocus: !1,
      }),
      (t[15] = q),
      (t[16] = tt),
      (t[17] = J),
      (t[18] = nt))
    : (nt = t[18]);
  let { data: it, isFetching: at } = me(nt),
    ot;
  t[19] !== at ||
  t[20] !== T ||
  t[21] !== G ||
  t[22] !== it ||
  t[23] !== V ||
  t[24] !== W
    ? ((ot =
        V &&
        G &&
        qe(W.config, W.clientMode) === `USER_DEFINED` &&
        !W.clientId.trim() &&
        (!!W.clientSecret.trim() || at || it === !1 || T === `tunnel`)),
      (t[19] = at),
      (t[20] = T),
      (t[21] = G),
      (t[22] = it),
      (t[23] = V),
      (t[24] = W),
      (t[25] = ot))
    : (ot = t[25]);
  let st = ot,
    Y = Ie === R,
    [X, ct] = (0, Z.useState)(null),
    dt;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((dt = { hostId: v }), (t[26] = dt))
    : (dt = t[26]);
  let { handleAppConnectOAuthStarted: ft, handleAppConnected: pt } = Ne(dt),
    mt;
  t[27] !== n || t[28] !== S
    ? ((mt = () => {
        if (S == null) throw Error(`Choose a plugin archive`);
        return Re(n, S);
      }),
      (t[27] = n),
      (t[28] = S),
      (t[29] = mt))
    : (mt = t[29]);
  let ht;
  t[30] !== c || t[31] !== mt
    ? ((ht = { mutationFn: mt, onSuccess: c }),
      (t[30] = c),
      (t[31] = mt),
      (t[32] = ht))
    : (ht = t[32]);
  let gt = y(ht),
    _t;
  t[33] !== n ||
  t[34] !== k ||
  t[35] !== O ||
  t[36] !== T ||
  t[37] !== le ||
  t[38] !== G ||
  t[39] !== it ||
  t[40] !== A ||
  t[41] !== I ||
  t[42] !== w ||
  t[43] !== W ||
  t[44] !== D ||
  t[45] !== E
    ? ((_t = () => {
        let e = B(T, E, D);
        if (e == null) throw new U(`invalid-target`);
        return We({
          accountId: n,
          target: e,
          name: w,
          description: le,
          icon: I,
          authentication: O,
          apiKeyHeader: k,
          customHeaderName: A,
          oauthSettings: G ? W : void 0,
          hasPreconfiguredOAuthClient: it,
        });
      }),
      (t[33] = n),
      (t[34] = k),
      (t[35] = O),
      (t[36] = T),
      (t[37] = le),
      (t[38] = G),
      (t[39] = it),
      (t[40] = A),
      (t[41] = I),
      (t[42] = w),
      (t[43] = W),
      (t[44] = D),
      (t[45] = E),
      (t[46] = _t))
    : (_t = t[46]);
  let vt;
  t[47] === u
    ? (vt = t[48])
    : ((vt = async (e) => {
        (ct(e), await u(e));
      }),
      (t[47] = u),
      (t[48] = vt));
  let yt;
  t[49] !== _t || t[50] !== vt
    ? ((yt = { mutationFn: _t, onSuccess: vt }),
      (t[49] = _t),
      (t[50] = vt),
      (t[51] = yt))
    : (yt = t[51]);
  let bt = y(yt),
    $ = gt.isPending || bt.isPending,
    xt;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xt = {
        "application/zip": [`.zip`],
        "application/gzip": [`.tar.gz`, `.tgz`],
      }),
      (t[52] = xt))
    : (xt = t[52]);
  let St;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((St = () => C(!0)), (t[53] = St))
    : (St = t[53]);
  let {
      getRootProps: Ct,
      getInputProps: wt,
      inputRef: Tt,
      isDragActive: Et,
      open: Dt,
    } = Fe({
      multiple: !1,
      noClick: !0,
      noKeyboard: !0,
      disabled: $ || !i,
      accept: xt,
      onDrop: (e, t) => {
        if (!Ot.current?.isConnected || Ot.current.disabled) return;
        let n = e[0],
          r = t.length > 0 || n == null || Le(n) != null;
        (C(r), ie(r ? null : n));
      },
      onError: St,
    }),
    Ot = Tt,
    kt;
  t[54] === n
    ? (kt = t[55])
    : ((kt = [`plugins`, `mcp-tunnels`, n]), (t[54] = n), (t[55] = kt));
  let At = x === `mcp` && T === `tunnel`,
    jt;
  t[56] === n ? (jt = t[57]) : ((jt = () => He(n)), (t[56] = n), (t[57] = jt));
  let Mt;
  t[58] !== kt || t[59] !== At || t[60] !== jt
    ? ((Mt = {
        queryKey: kt,
        enabled: At,
        queryFn: jt,
        staleTime: se.ONE_MINUTE,
      }),
      (t[58] = kt),
      (t[59] = At),
      (t[60] = jt),
      (t[61] = Mt))
    : (Mt = t[61]);
  let { data: Nt, isError: Pt, refetch: Ft } = me(Mt),
    It;
  t[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((It = (e, t) => {
        let n = e[0],
          r = t.length > 0 || n == null || !Ue(n);
        (Me(r), Ae(r ? null : n));
      }),
      (t[62] = It))
    : (It = t[62]);
  let Lt = It,
    Rt;
  t[63] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Rt = { "image/png": [`.png`] }), (t[63] = Rt))
    : (Rt = t[63]);
  let zt;
  t[64] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((zt = () => Me(!0)), (t[64] = zt))
    : (zt = t[64]);
  let {
      getRootProps: Bt,
      getInputProps: Vt,
      inputRef: Ht,
      open: Ut,
    } = Fe({
      multiple: !1,
      noClick: !0,
      noKeyboard: !0,
      disabled: $,
      accept: Rt,
      onDrop: (e, t) => {
        Wt.current?.isConnected && !Wt.current?.disabled && Lt(e, t);
      },
      onError: zt,
    }),
    Wt = Ht;
  if (b !== n) return null;
  if (X != null) {
    let e = X.logo_url ?? null,
      r = X.logo_url_dark ?? null,
      i;
    t[65] !== X.description ||
    t[66] !== X.id ||
    t[67] !== X.name ||
    t[68] !== e ||
    t[69] !== r
      ? ((i = Pe({
          id: X.id,
          name: X.name,
          description: X.description,
          iconUrl: e,
          iconUrlDark: r,
          distributionChannel: null,
          installUrl: null,
          pluginDisplayNames: [],
          toolSummaries: null,
        })),
        (t[65] = X.description),
        (t[66] = X.id),
        (t[67] = X.name),
        (t[68] = e),
        (t[69] = r),
        (t[70] = i))
      : (i = t[70]);
    let a;
    t[71] !== n || t[72] !== b
      ? ((a = async () => b === n), (t[71] = n), (t[72] = b), (t[73] = a))
      : (a = t[73]);
    let o;
    t[74] !== X.id || t[75] !== pt || t[76] !== f
      ? ((o = async () => {
          (pt(X.id), await f());
        }),
        (t[74] = X.id),
        (t[75] = pt),
        (t[76] = f),
        (t[77] = o))
      : (o = t[77]);
    let c;
    t[78] === s
      ? (c = t[79])
      : ((c = (e) => {
          e || s();
        }),
        (t[78] = s),
        (t[79] = c));
    let l;
    return (
      t[80] !== ft || t[81] !== i || t[82] !== a || t[83] !== o || t[84] !== c
        ? ((l = (0, Q.jsx)(De, {
            app: i,
            hostId: v,
            allowBrowserFallback: !0,
            beforeConnect: a,
            onOAuthStarted: ft,
            onConnected: o,
            onOpenChange: c,
          })),
          (t[80] = ft),
          (t[81] = i),
          (t[82] = a),
          (t[83] = o),
          (t[84] = c),
          (t[85] = l))
        : (l = t[85]),
      l
    );
  }
  let Gt = z != null,
    Kt;
  t[86] !== G || t[87] !== V || t[88] !== W
    ? ((Kt =
        V &&
        G &&
        (!W.config.authorization_url.trim() ||
          !W.config.token_url.trim() ||
          B(`url`, W.config.authorization_url, ``) == null ||
          B(`url`, W.config.token_url, ``) == null)),
      (t[86] = G),
      (t[87] = V),
      (t[88] = W),
      (t[89] = Kt))
    : (Kt = t[89]);
  let qt = Kt,
    Jt = x === `archive` ? gt.error : bt.error,
    Yt = x === `mcp` && V && j && z != null,
    Xt = (Yt && `xxxwideTall`) || (x === `mcp` ? `wide` : `large`),
    Zt;
  t[90] !== $ || t[91] !== s
    ? ((Zt = (e) => {
        !e && !$ && s();
      }),
      (t[90] = $),
      (t[91] = s),
      (t[92] = Zt))
    : (Zt = t[92]);
  let Qt = x === `mcp` ? `top` : `centered`,
    $t = !$,
    en;
  t[93] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((en = { "aria-describedby": void 0 }), (t[93] = en))
    : (en = t[93]);
  let tn = Yt ? `full` : `viewport`,
    nn;
  t[94] !== k ||
  t[95] !== bt ||
  t[96] !== S ||
  t[97] !== gt ||
  t[98] !== O ||
  t[99] !== a ||
  t[100] !== i ||
  t[101] !== H ||
  t[102] !== A ||
  t[103] !== st ||
  t[104] !== qt ||
  t[105] !== $ ||
  t[106] !== x ||
  t[107] !== w ||
  t[108] !== Y ||
  t[109] !== Gt
    ? ((nn = (e) => {
        (e.preventDefault(),
          !$ &&
            (x === `archive` && S != null && i
              ? gt.mutate()
              : x === `mcp` &&
                a &&
                Y &&
                Gt &&
                w.trim() &&
                !qt &&
                !st &&
                !H &&
                (O !== `API_KEY` || k !== `CUSTOM_HEADER` || A.trim()) &&
                bt.mutate()));
      }),
      (t[94] = k),
      (t[95] = bt),
      (t[96] = S),
      (t[97] = gt),
      (t[98] = O),
      (t[99] = a),
      (t[100] = i),
      (t[101] = H),
      (t[102] = A),
      (t[103] = st),
      (t[104] = qt),
      (t[105] = $),
      (t[106] = x),
      (t[107] = w),
      (t[108] = Y),
      (t[109] = Gt),
      (t[110] = nn))
    : (nn = t[110]);
  let rn;
  t[111] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((rn = (0, Q.jsx)(p, {
        children: (0, Q.jsx)(he, {
          className: `heading-dialog font-semibold select-none`,
          children: (0, Q.jsx)(g, {
            id: `plugins.create.title`,
            defaultMessage: `New Plugin`,
            description: `Title of the plugin creation dialog`,
          }),
        }),
      })),
      (t[111] = rn))
    : (rn = t[111]);
  let an = Yt && `flex-1 overflow-y-auto md:flex md:gap-6 md:overflow-hidden`,
    on;
  t[112] === an
    ? (on = t[113])
    : ((on = l(`min-h-0 pt-3`, an)), (t[112] = an), (t[113] = on));
  let sn = Yt && `md:flex md:min-h-0 md:flex-1 md:flex-col`,
    cn;
  t[114] === sn
    ? (cn = t[115])
    : ((cn = l(`min-w-0`, sn)), (t[114] = sn), (t[115] = cn));
  let ln = Yt && `md:flex-1 md:overflow-y-auto`,
    un;
  t[116] === ln
    ? (un = t[117])
    : ((un = l(`min-h-0`, ln)), (t[116] = ln), (t[117] = un));
  let dn;
  t[118] !== j ||
  t[119] !== N ||
  t[120] !== k ||
  t[121] !== S ||
  t[122] !== ae ||
  t[123] !== O ||
  t[124] !== i ||
  t[125] !== T ||
  t[126] !== R ||
  t[127] !== le ||
  t[128] !== Vt ||
  t[129] !== Bt ||
  t[130] !== wt ||
  t[131] !== Ct ||
  t[132] !== A ||
  t[133] !== I?.name ||
  t[134] !== L ||
  t[135] !== m ||
  t[136] !== _ ||
  t[137] !== Et ||
  t[138] !== $ ||
  t[139] !== x ||
  t[140] !== w ||
  t[141] !== V ||
  t[142] !== Dt ||
  t[143] !== Ut ||
  t[144] !== Ft ||
  t[145] !== Y ||
  t[146] !== D ||
  t[147] !== Nt ||
  t[148] !== Pt ||
  t[149] !== E ||
  t[150] !== Gt
    ? ((dn =
        x === `archive`
          ? (0, Q.jsxs)(p, {
              className: `gap-4`,
              spacing: `large`,
              children: [
                (0, Q.jsxs)(`div`, {
                  ...Ct({
                    className: l(
                      `flex min-h-48 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-primary-outline px-4 py-8 text-center text-sm select-none`,
                      Et ? `bg-codex-drop-overlay/80` : `bg-surface`,
                    ),
                  }),
                  children: [
                    (0, Q.jsx)(`input`, {
                      ...wt({ hidden: !0, name: `plugin-archive` }),
                    }),
                    S == null
                      ? (0, Q.jsx)(be, { className: `text-secondary` })
                      : (0, Q.jsx)(o, { className: `text-secondary` }),
                    (0, Q.jsxs)(`div`, {
                      className: `flex w-full min-w-0 flex-col gap-1`,
                      children: [
                        S == null
                          ? null
                          : (0, Q.jsx)(`span`, {
                              className: `w-full truncate font-semibold select-text`,
                              children: S.name,
                            }),
                        S == null && Et
                          ? (0, Q.jsx)(g, {
                              id: `plugins.create.dropArchive`,
                              defaultMessage: `Drop the plugin here…`,
                              description: `Prompt in the new plugin dialog while a user drags a local plugin archive over the drop area`,
                            })
                          : null,
                        S == null && !Et
                          ? (0, Q.jsx)(`span`, {
                              className: `font-medium`,
                              children: (0, Q.jsx)(g, {
                                id: `plugins.create.archiveUploadPrompt`,
                                defaultMessage: `Drag and drop your plugin here, or <upload>click to upload</upload>`,
                                description: `Prompt in the new plugin dialog before an archive is selected. The upload tag is a clickable link that opens the local file picker.`,
                                values: {
                                  upload: (e) =>
                                    (0, Q.jsx)(`button`, {
                                      className: `cursor-interaction border-0 bg-transparent p-0 text-info hover:underline disabled:cursor-default disabled:text-secondary disabled:no-underline`,
                                      type: `button`,
                                      disabled: $ || !i,
                                      onClick: Dt,
                                      children: e,
                                    }),
                                },
                              }),
                            })
                          : null,
                        (0, Q.jsx)(`span`, {
                          className: `text-secondary`,
                          children: (0, Q.jsx)(g, {
                            id: `plugins.create.archiveFormats`,
                            defaultMessage: `Only .tar.gz, .tgz, and .zip archives are supported`,
                            description: `Helper text in the new plugin upload dialog listing the supported local archive file extensions`,
                          }),
                        }),
                        (0, Q.jsx)(`span`, {
                          className: `text-secondary`,
                          children: (0, Q.jsx)(g, {
                            id: `plugins.create.archiveLimit`,
                            defaultMessage: `Maximum size: 100 MB`,
                            description: `Size limit for plugin archives`,
                          }),
                        }),
                      ],
                    }),
                    S == null
                      ? null
                      : (0, Q.jsx)(h, {
                          type: `button`,
                          color: `outlineGhost`,
                          size: `dialogAction`,
                          disabled: $ || !i,
                          onClick: Dt,
                          children: (0, Q.jsx)(g, {
                            id: `plugins.create.chooseArchive`,
                            defaultMessage: `Choose file`,
                            description: `Open the file chooser for a plugin archive`,
                          }),
                        }),
                  ],
                }),
                ae
                  ? (0, Q.jsx)(`span`, {
                      role: `alert`,
                      className: `text-sm text-danger`,
                      children: (0, Q.jsx)(g, {
                        id: `plugins.create.invalidArchive`,
                        defaultMessage: `Choose a .zip, .tar.gz, or .tgz file no larger than 100 MB`,
                        description: `Error for an invalid plugin archive`,
                      }),
                    })
                  : null,
              ],
            })
          : (0, Q.jsxs)(p, {
              className: `gap-4 text-sm`,
              children: [
                (0, Q.jsxs)(`div`, {
                  ...Bt({ className: `flex items-center gap-3` }),
                  children: [
                    (0, Q.jsx)(`input`, {
                      ...Vt({ hidden: !0, name: `app-icon` }),
                    }),
                    null,
                    (0, Q.jsxs)(Q.Fragment, {
                      children: [
                        (0, Q.jsx)(h, {
                          color: `secondary`,
                          onClick: Ut,
                          disabled: $,
                          children: (0, Q.jsx)(g, {
                            id: `plugins.create.icon`,
                            defaultMessage: `Choose icon`,
                            description: `Select an optional PNG icon for a new MCP app`,
                          }),
                        }),
                        (0, Q.jsx)(`span`, {
                          className: `text-secondary`,
                          children:
                            I?.name ??
                            (0, Q.jsx)(g, {
                              id: `plugins.create.iconHelp`,
                              defaultMessage: `Optional PNG, up to 10 KB`,
                              description: `MCP app icon format and size limit`,
                            }),
                        }),
                      ],
                    }),
                  ],
                }),
                L
                  ? (0, Q.jsx)(`span`, {
                      role: `alert`,
                      className: `text-danger`,
                      children: (0, Q.jsx)(g, {
                        id: `plugins.create.iconError`,
                        defaultMessage: `Choose a PNG file no larger than 10 KB`,
                        description: `MCP app icon validation error`,
                      }),
                    })
                  : null,
                (0, Q.jsxs)(`label`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, Q.jsx)(g, {
                      id: `plugins.create.name`,
                      defaultMessage: `Name`,
                      description: `Name of the MCP app`,
                    }),
                    (0, Q.jsx)(je, {
                      required: !0,
                      disabled: $,
                      placeholder: m.formatMessage({
                        id: `plugins.create.namePlaceholder`,
                        defaultMessage: `Custom Tool`,
                        description: `Example name for a new custom MCP app.`,
                      }),
                      value: w,
                      onChange: (e) => ce(e.target.value),
                    }),
                  ],
                }),
                (0, Q.jsxs)(`label`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, Q.jsx)(g, {
                      id: `plugins.create.description`,
                      defaultMessage: `Description (optional)`,
                      description: `Description of the MCP app`,
                    }),
                    (0, Q.jsx)(Oe, {
                      disabled: $,
                      variant: `compact`,
                      autoResize: !0,
                      rows: 1,
                      placeholder: m.formatMessage({
                        id: `plugins.create.descriptionPlaceholder`,
                        defaultMessage: `Explain what it does in a few words`,
                        description: `Placeholder asking for a short description of a custom MCP app.`,
                      }),
                      value: le,
                      onChange: (e) => de(e.target.value),
                    }),
                  ],
                }),
                (0, Q.jsx)($e, {
                  connection: T,
                  isPending: $,
                  onChange: (e) => {
                    (fe(e), M(!1), F(null), Ee(null), ze(null));
                  },
                  children:
                    T === `url`
                      ? (0, Q.jsx)(je, {
                          type: `url`,
                          required: !0,
                          "aria-label": m.formatMessage({
                            id: `plugins.create.serverUrl`,
                            defaultMessage: `Server URL`,
                            description: `Connect an MCP app using a server URL`,
                          }),
                          value: E,
                          disabled: $,
                          placeholder: `https://example.com/mcp`,
                          "aria-invalid": E.length > 0 && !Gt,
                          onChange: (e) => {
                            (_e(e.target.value),
                              M(!1),
                              F(null),
                              Ee(null),
                              ze(null));
                          },
                        })
                      : (0, Q.jsxs)(Q.Fragment, {
                          children: [
                            (0, Q.jsx)(je, {
                              required: !0,
                              "aria-label": m.formatMessage({
                                id: `plugins.create.tunnelId`,
                                defaultMessage: `Tunnel ID`,
                                description: `Identifier of the secure tunnel for the new MCP app`,
                              }),
                              value: D,
                              disabled: $,
                              placeholder: `tunnel_...`,
                              "aria-invalid": D.length > 0 && !Gt,
                              onChange: (e) => {
                                (ye(e.target.value),
                                  M(!1),
                                  F(null),
                                  Ee(null),
                                  ze(null));
                              },
                            }),
                            Nt?.length
                              ? (0, Q.jsx)(`div`, {
                                  className: `flex flex-wrap gap-2`,
                                  children: Nt.map((e) =>
                                    (0, Q.jsx)(
                                      h,
                                      {
                                        color: `secondary`,
                                        onClick: () => {
                                          (ye(e.id),
                                            M(!1),
                                            F(null),
                                            Ee(null),
                                            ze(null));
                                        },
                                        children: e.name || e.id,
                                      },
                                      e.id,
                                    ),
                                  ),
                                })
                              : null,
                            Pt
                              ? (0, Q.jsx)(h, {
                                  color: `secondary`,
                                  onClick: () => void Ft(),
                                  children: (0, Q.jsx)(g, {
                                    id: `plugins.create.retryTunnels`,
                                    defaultMessage: `Retry loading tunnels`,
                                    description: `Retry fetching available MCP tunnels`,
                                  }),
                                })
                              : null,
                          ],
                        }),
                }),
                (0, Q.jsxs)(`label`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, Q.jsx)(g, {
                      id: `plugins.create.authentication`,
                      defaultMessage: `Authentication`,
                      description: `Authentication option for the MCP app`,
                    }),
                    (0, Q.jsxs)(`select`, {
                      className: `h-9 rounded-md border border-primary-outline bg-primary-soft px-2.5 text-sm text-default`,
                      value: O,
                      disabled: $,
                      onChange: (e) => {
                        let t = e.target.value;
                        (t === `OAUTH` ||
                          t === `API_KEY` ||
                          t === `NONE` ||
                          t === `MIXED`) &&
                          xe(t);
                      },
                      children: [
                        (0, Q.jsx)(`option`, {
                          value: `OAUTH`,
                          children: m.formatMessage({
                            id: `plugins.create.authOauth`,
                            defaultMessage: `OAuth`,
                            description: `OAuth authentication for an MCP app`,
                          }),
                        }),
                        _
                          ? (0, Q.jsx)(`option`, {
                              value: `API_KEY`,
                              children: m.formatMessage({
                                id: `plugins.create.authApiKey`,
                                defaultMessage: `API key`,
                                description: `API key authentication for an MCP app`,
                              }),
                            })
                          : null,
                        (0, Q.jsx)(`option`, {
                          value: `NONE`,
                          children: m.formatMessage({
                            id: `plugins.create.authNone`,
                            defaultMessage: `No authentication`,
                            description: `An MCP app without authentication`,
                          }),
                        }),
                        (0, Q.jsx)(`option`, {
                          value: `MIXED`,
                          children: m.formatMessage({
                            id: `plugins.create.authMixed`,
                            defaultMessage: `OAuth or no authentication`,
                            description: `An MCP app with optional OAuth authentication`,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                O === `API_KEY`
                  ? (0, Q.jsxs)(`label`, {
                      className: `flex flex-col gap-1`,
                      children: [
                        (0, Q.jsx)(g, {
                          id: `plugins.create.apiKeyHeader`,
                          defaultMessage: `API key header`,
                          description: `Header type used to send an MCP app API key`,
                        }),
                        (0, Q.jsxs)(`select`, {
                          className: `h-9 rounded-md border border-primary-outline bg-primary-soft px-2.5 text-sm text-default`,
                          value: k,
                          onChange: (e) => {
                            let t = e.target.value;
                            (t === `BEARER` ||
                              t === `BASIC` ||
                              t === `CUSTOM_HEADER`) &&
                              Se(t);
                          },
                          children: [
                            (0, Q.jsx)(`option`, {
                              value: `BEARER`,
                              children: m.formatMessage({
                                id: `plugins.create.headerBearer`,
                                defaultMessage: `Bearer`,
                                description: `Bearer header for an MCP API key`,
                              }),
                            }),
                            (0, Q.jsx)(`option`, {
                              value: `BASIC`,
                              children: m.formatMessage({
                                id: `plugins.create.headerBasic`,
                                defaultMessage: `Basic`,
                                description: `Basic header for an MCP API key`,
                              }),
                            }),
                            (0, Q.jsx)(`option`, {
                              value: `CUSTOM_HEADER`,
                              children: m.formatMessage({
                                id: `plugins.create.headerCustom`,
                                defaultMessage: `Custom header`,
                                description: `Custom header for an MCP API key`,
                              }),
                            }),
                          ],
                        }),
                        k === `CUSTOM_HEADER`
                          ? (0, Q.jsx)(je, {
                              required: !0,
                              value: A,
                              onChange: (e) => Ce(e.target.value),
                              placeholder: `X-API-Key`,
                            })
                          : null,
                      ],
                    })
                  : null,
                V
                  ? (0, Q.jsxs)(h, {
                      className: `justify-between text-start`,
                      color: `outline`,
                      size: `surveyCard`,
                      radius: `large`,
                      "aria-labelledby": `${N}-trigger`,
                      "aria-describedby": `${N}-description`,
                      "aria-expanded": j,
                      "aria-controls": N,
                      disabled: $ || !Gt,
                      onClick: () => {
                        (M(!j), Ee(R));
                      },
                      children: [
                        (0, Q.jsxs)(`span`, {
                          className: `flex min-w-0 flex-col gap-1`,
                          children: [
                            (0, Q.jsx)(`span`, {
                              id: `${N}-trigger`,
                              className: `font-medium`,
                              children: (0, Q.jsx)(g, {
                                id: `plugins.create.advancedOauth`,
                                defaultMessage: `Advanced OAuth settings`,
                                description: `Expand advanced OAuth settings for the MCP app`,
                              }),
                            }),
                            (0, Q.jsx)(`span`, {
                              id: `${N}-description`,
                              className: `text-xs text-secondary`,
                              children: (0, Q.jsx)(g, {
                                id: `plugins.create.oauth.advancedDescription`,
                                defaultMessage: `Review discovered OAuth settings, or enter them manually, then choose a client setup method and configure default scopes`,
                                description: `Helper text on the button that opens the advanced OAuth side panel when creating a custom MCP app.`,
                              }),
                            }),
                          ],
                        }),
                        j ? (0, Q.jsx)(ve, {}) : (0, Q.jsx)(pe, {}),
                      ],
                    })
                  : null,
                (0, Q.jsx)(et, {
                  trusted: Y,
                  isPending: $,
                  onTrustedChange: (e) => ze(e ? R : null),
                }),
              ],
            })),
      (t[118] = j),
      (t[119] = N),
      (t[120] = k),
      (t[121] = S),
      (t[122] = ae),
      (t[123] = O),
      (t[124] = i),
      (t[125] = T),
      (t[126] = R),
      (t[127] = le),
      (t[128] = Vt),
      (t[129] = Bt),
      (t[130] = wt),
      (t[131] = Ct),
      (t[132] = A),
      (t[133] = I?.name),
      (t[134] = L),
      (t[135] = m),
      (t[136] = _),
      (t[137] = Et),
      (t[138] = $),
      (t[139] = x),
      (t[140] = w),
      (t[141] = V),
      (t[142] = Dt),
      (t[143] = Ut),
      (t[144] = Ft),
      (t[145] = Y),
      (t[146] = D),
      (t[147] = Nt),
      (t[148] = Pt),
      (t[149] = E),
      (t[150] = Gt),
      (t[151] = dn))
    : (dn = t[151]);
  let fn;
  t[152] !== Jt || t[153] !== x
    ? ((fn =
        Jt == null
          ? null
          : (0, Q.jsx)(p, {
              children: (0, Q.jsx)(`span`, {
                role: `alert`,
                className: `text-sm text-danger`,
                children:
                  x === `archive`
                    ? (0, Q.jsx)(g, {
                        id: `plugins.create.archiveFailedGeneric`,
                        defaultMessage: `Couldn't add plugin. Try again.`,
                        description: `Error shown in the plugin creation dialog when uploading an archive fails and the server error cannot be displayed to the user`,
                      })
                    : (0, Q.jsx)(lt, { error: Jt }),
              }),
            })),
      (t[152] = Jt),
      (t[153] = x),
      (t[154] = fn))
    : (fn = t[154]);
  let pn;
  t[155] !== un || t[156] !== dn || t[157] !== fn
    ? ((pn = (0, Q.jsxs)(`div`, { className: un, children: [dn, fn] })),
      (t[155] = un),
      (t[156] = dn),
      (t[157] = fn),
      (t[158] = pn))
    : (pn = t[158]);
  let mn = x === `archive` ? `large` : `default`,
    hn = x === `archive` ? `dialogAction` : void 0,
    gn;
  t[159] !== k ||
  t[160] !== S ||
  t[161] !== O ||
  t[162] !== a ||
  t[163] !== i ||
  t[164] !== H ||
  t[165] !== A ||
  t[166] !== st ||
  t[167] !== qt ||
  t[168] !== $ ||
  t[169] !== x ||
  t[170] !== w ||
  t[171] !== Y ||
  t[172] !== Gt
    ? ((gn =
        $ ||
        (x === `archive`
          ? !S || !i
          : !a ||
            !w.trim() ||
            !Gt ||
            !Y ||
            qt ||
            st ||
            H ||
            (O === `API_KEY` && k === `CUSTOM_HEADER` && !A.trim()))),
      (t[159] = k),
      (t[160] = S),
      (t[161] = O),
      (t[162] = a),
      (t[163] = i),
      (t[164] = H),
      (t[165] = A),
      (t[166] = st),
      (t[167] = qt),
      (t[168] = $),
      (t[169] = x),
      (t[170] = w),
      (t[171] = Y),
      (t[172] = Gt),
      (t[173] = gn))
    : (gn = t[173]);
  let _n;
  t[174] === x
    ? (_n = t[175])
    : ((_n =
        x === `archive`
          ? (0, Q.jsx)(g, {
              id: `plugins.create.addPlugin`,
              defaultMessage: `Add plugin`,
              description: `Create a new plugin from the selected archive`,
            })
          : (0, Q.jsx)(g, {
              id: `plugins.create.createApp`,
              defaultMessage: `Create`,
              description: `Create the new MCP app`,
            })),
      (t[174] = x),
      (t[175] = _n));
  let vn;
  t[176] !== $ || t[177] !== hn || t[178] !== gn || t[179] !== _n
    ? ((vn = (0, Q.jsx)(h, {
        type: `submit`,
        color: `primary`,
        size: hn,
        loading: $,
        disabled: gn,
        children: _n,
      })),
      (t[176] = $),
      (t[177] = hn),
      (t[178] = gn),
      (t[179] = _n),
      (t[180] = vn))
    : (vn = t[180]);
  let yn;
  t[181] !== a ||
  t[182] !== i ||
  t[183] !== $ ||
  t[184] !== x ||
  t[185] !== s ||
  t[186] !== vn
    ? ((yn = (0, Q.jsx)(Be, {
        mode: x,
        canCreateMcpApp: a,
        canUploadArchive: i,
        isPending: $,
        onModeChange: te,
        onClose: s,
        submitButton: vn,
      })),
      (t[181] = a),
      (t[182] = i),
      (t[183] = $),
      (t[184] = x),
      (t[185] = s),
      (t[186] = vn),
      (t[187] = yn))
    : (yn = t[187]);
  let bn;
  t[188] !== mn || t[189] !== yn
    ? ((bn = (0, Q.jsx)(p, { spacing: mn, children: yn })),
      (t[188] = mn),
      (t[189] = yn),
      (t[190] = bn))
    : (bn = t[190]);
  let xn;
  t[191] !== cn || t[192] !== pn || t[193] !== bn
    ? ((xn = (0, Q.jsxs)(`div`, { className: cn, children: [pn, bn] })),
      (t[191] = cn),
      (t[192] = pn),
      (t[193] = bn),
      (t[194] = xn))
    : (xn = t[194]);
  let Sn;
  t[195] !== n ||
  t[196] !== N ||
  t[197] !== R ||
  t[198] !== Je ||
  t[199] !== H ||
  t[200] !== it ||
  t[201] !== $ ||
  t[202] !== Ye ||
  t[203] !== W ||
  t[204] !== Ze ||
  t[205] !== Yt ||
  t[206] !== z
    ? ((Sn = Yt
        ? (0, Q.jsx)(`aside`, {
            id: N,
            className: `min-w-0 md:min-h-0 md:flex-1 md:overflow-y-auto`,
            children: (0, Q.jsx)(ne, {
              variant: `muted`,
              dividers: !1,
              children: (0, Q.jsxs)(`div`, {
                className: `flex flex-col gap-4 p-4`,
                children: [
                  (0, Q.jsx)(ke.Header, {
                    size: `compact`,
                    title: (0, Q.jsx)(g, {
                      id: `plugins.create.oauth.panelTitle`,
                      defaultMessage: `OAuth advanced settings`,
                      description: `Title for the OAuth advanced settings side panel.`,
                    }),
                    subtitle: (0, Q.jsx)(g, {
                      id: `plugins.create.oauth.panelDescription`,
                      defaultMessage: `Review the discovered OAuth settings, choose how ChatGPT should obtain an OAuth client, and configure default scopes before you create the connector.`,
                      description: `Helper text explaining that the OAuth advanced settings were populated from the MCP server.`,
                    }),
                  }),
                  H
                    ? (0, Q.jsx)(`p`, {
                        role: `status`,
                        children: (0, Q.jsx)(g, {
                          id: `plugins.create.oauth.loading`,
                          defaultMessage: `Discovering OAuth settings…`,
                          description: `Loading status while reading a custom MCP server's OAuth metadata.`,
                        }),
                      })
                    : null,
                  !H && (Ye || Je == null)
                    ? (0, Q.jsxs)(`div`, {
                        role: `alert`,
                        className: `flex flex-col gap-2`,
                        children: [
                          (0, Q.jsx)(g, {
                            id: `plugins.create.oauth.discoveryFailed`,
                            defaultMessage: `Couldn’t discover OAuth settings. Check the server URL and retry, or enter the settings manually`,
                            description: `Explains that custom MCP OAuth discovery failed and manual configuration remains available.`,
                          }),
                          (0, Q.jsx)(h, {
                            color: `ghost`,
                            onClick: () => {
                              (F(null), Ze());
                            },
                            children: (0, Q.jsx)(g, {
                              id: `plugins.create.oauth.retryDiscovery`,
                              defaultMessage: `Retry discovery`,
                              description: `Button to reload OAuth metadata for the custom MCP server.`,
                            }),
                          }),
                        ],
                      })
                    : null,
                  (0, Q.jsx)(rt, {
                    accountId: n,
                    target: z,
                    hasPreconfiguredOAuthClient: it,
                    value: W,
                    disabled: $ || H,
                    onChange: (e) => F({ key: R, value: e }),
                  }),
                ],
              }),
            }),
          })
        : null),
      (t[195] = n),
      (t[196] = N),
      (t[197] = R),
      (t[198] = Je),
      (t[199] = H),
      (t[200] = it),
      (t[201] = $),
      (t[202] = Ye),
      (t[203] = W),
      (t[204] = Ze),
      (t[205] = Yt),
      (t[206] = z),
      (t[207] = Sn))
    : (Sn = t[207]);
  let Cn;
  t[208] !== on || t[209] !== xn || t[210] !== Sn
    ? ((Cn = (0, Q.jsxs)(`div`, { className: on, children: [xn, Sn] })),
      (t[208] = on),
      (t[209] = xn),
      (t[210] = Sn),
      (t[211] = Cn))
    : (Cn = t[211]);
  let wn;
  t[212] !== tn || t[213] !== nn || t[214] !== Cn
    ? ((wn = (0, Q.jsxs)(re, {
        as: `form`,
        size: tn,
        onSubmit: nn,
        children: [rn, Cn],
      })),
      (t[212] = tn),
      (t[213] = nn),
      (t[214] = Cn),
      (t[215] = wn))
    : (wn = t[215]);
  let Tn;
  return (
    t[216] !== $ ||
    t[217] !== Xt ||
    t[218] !== Zt ||
    t[219] !== Qt ||
    t[220] !== $t ||
    t[221] !== wn
      ? ((Tn = (0, Q.jsx)(ue, {
          open: !0,
          size: Xt,
          onOpenChange: Zt,
          contentPosition: Qt,
          showDialogClose: $t,
          shouldIgnoreClickOutside: $,
          contentProps: en,
          children: wn,
        })),
        (t[216] = $),
        (t[217] = Xt),
        (t[218] = Zt),
        (t[219] = Qt),
        (t[220] = $t),
        (t[221] = wn),
        (t[222] = Tn))
      : (Tn = t[222]),
    Tn
  );
}
function lt(e) {
  let t = (0, ut.c)(11),
    { error: n } = e;
  switch (V(n)) {
    case `developer-mode-required`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(g, {
              id: `plugins.create.developerModeRequired`,
              defaultMessage: `Enable Developer mode in ChatGPT settings before creating an MCP app`,
              description: `Error in the MCP app creation dialog when the server requires Developer mode to be enabled in ChatGPT settings before the user can create an app`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `custom-app-not-allowed`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(g, {
              id: `plugins.create.customAppNotAllowed`,
              defaultMessage: `Custom apps aren't allowed in this context. Check your workspace permissions or security settings`,
              description: `Error in the MCP app creation dialog when the server denies custom app creation because of workspace permissions or security restrictions. The user may need help from a workspace administrator.`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `invalid-target`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(g, {
              id: `plugins.create.invalidTarget`,
              defaultMessage: `Enter a valid server URL or tunnel ID`,
              description: `Error in the MCP app creation dialog when the server URL or tunnel ID is invalid`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `invalid-icon`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(g, {
              id: `plugins.create.iconError`,
              defaultMessage: `Choose a PNG file no larger than 10 KB`,
              description: `MCP app icon validation error`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `invalid-oauth-endpoints`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(g, {
              id: `plugins.create.oauthEndpointsRequired`,
              defaultMessage: `Enter both OAuth endpoints for manual setup`,
              description: `Error in the MCP app creation dialog when only one manual OAuth endpoint was entered`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `invalid-oauth-url`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(g, {
              id: `plugins.create.invalidOauthUrl`,
              defaultMessage: `Enter valid OAuth endpoint URLs`,
              description: `Error in the MCP app creation dialog when a manual OAuth endpoint URL is invalid`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    case `oauth-unavailable`: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(g, {
              id: `plugins.create.oauthUnavailable`,
              defaultMessage: `Couldn't discover OAuth settings. Check the server URL or enter settings manually`,
              description: `Error in the MCP app creation dialog when OAuth discovery fails; the user can check the MCP server URL or enter OAuth endpoints in Advanced OAuth settings`,
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    case `name-already-exists`: {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(g, {
              id: `plugins.create.nameAlreadyExists`,
              defaultMessage: `An app with this name already exists. Choose another name`,
              description: `Error in the MCP app creation dialog when the chosen app name is already in use and the user needs to choose a different name`,
            })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
    case `oauth-client-id-required`: {
      let e;
      return (
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(g, {
              id: `plugins.create.oauthClientIdRequired`,
              defaultMessage: `Enter an OAuth client ID in Advanced OAuth settings`,
              description: `Error in the MCP app creation dialog when OAuth discovery cannot provide a client and the user must enter a client ID`,
            })),
            (t[8] = e))
          : (e = t[8]),
        e
      );
    }
    case `icon-read-failed`: {
      let e;
      return (
        t[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(g, {
              id: `plugins.create.iconReadFailed`,
              defaultMessage: `Couldn't read the icon. Choose another file.`,
              description: `Error in the MCP app creation dialog when the selected icon cannot be read`,
            })),
            (t[9] = e))
          : (e = t[9]),
        e
      );
    }
    case null: {
      let e;
      return (
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(g, {
              id: `plugins.create.appFailedGeneric`,
              defaultMessage: `Couldn't create MCP app. Try again.`,
              description: `Error shown in the MCP app creation dialog when the server error cannot be displayed to the user`,
            })),
            (t[10] = e))
          : (e = t[10]),
        e
      );
    }
  }
}
var ut, Z, Q;
function dt() {
  return (dt = e(() => {
    ((ut = k()),
      le(),
      A(),
      ie(),
      _e(),
      j(),
      (Z = T()),
      Ie(),
      _(),
      Ee(),
      t(),
      v(),
      Se(),
      ce(),
      M(),
      I(),
      F(),
      Ae(),
      i(),
      f(),
      c(),
      s(),
      ze(),
      z(),
      G(),
      nt(),
      X(),
      (Q = E()));
  }))();
}
dt();
export { ct as HostedPluginCreateDialog };
//# sourceMappingURL=create-dialog-799460fd4533.js.map
