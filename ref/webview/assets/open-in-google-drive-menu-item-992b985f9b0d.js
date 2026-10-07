import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  AJt as n,
  BH as r,
  D$ as i,
  DVt as a,
  Din as o,
  EJt as s,
  EOt as c,
  EU as l,
  Ejt as u,
  FE as d,
  FU as f,
  GJt as p,
  HH as ee,
  HMt as m,
  IE as te,
  KJt as h,
  M6t as g,
  MKt as _,
  Nin as ne,
  OVt as v,
  Oin as y,
  P$ as b,
  Qft as x,
  Qht as re,
  Rin as ie,
  Rk as ae,
  S6t as oe,
  SG as se,
  SOt as S,
  TVt as ce,
  UPt as le,
  WMt as ue,
  Y5t as C,
  YH as de,
  YPt as w,
  ZH as fe,
  ZRt as pe,
  Zht as me,
  _7t as he,
  _Yt as ge,
  a4 as _e,
  cC as ve,
  eU as ye,
  eln as T,
  f7t as E,
  gYt as D,
  gx as be,
  i4 as O,
  i7t as xe,
  m7t as Se,
  mU as Ce,
  mx as we,
  n4 as k,
  nU as Te,
  nzt as Ee,
  o4 as A,
  pC as j,
  r4 as M,
  s4 as N,
  sfn as P,
  tU as De,
  vYt as F,
  wJt as I,
  wjt as Oe,
  xG as ke,
  y7t as Ae,
  zk as L,
} from "./app-shared-122c56612a72.js";
import {
  $In as je,
  $jn as Me,
  Arn as Ne,
  Ayn as R,
  Fyn as Pe,
  J3 as Fe,
  JB as Ie,
  QIn as Le,
  TLt as Re,
  Trn as ze,
  V3 as Be,
  YB as z,
  Zvn as Ve,
  eMn as He,
  eyn as Ue,
  f_t as We,
  h_t as Ge,
  jrn as Ke,
  nyn as qe,
  oyn as Je,
  rMn as Ye,
  syn as Xe,
  wLt as Ze,
  yrn as Qe,
} from "./app-initial-69cd8dbddec5.js";
function $e({
  clickAction: e,
  clickSource: t,
  context: n,
  productLogger: r,
  resourceKind: i,
}) {
  let o = B(i);
  o != null &&
    r.logProductEvent(a, {
      threadId: n.threadId ?? void 0,
      turnId: n.turnId ?? void 0,
      inputMessageId: n.inputMessageId ?? void 0,
      messageId: n.messageId ?? void 0,
      resourceKind: o,
      clickAction: e,
      clickSource: t,
    });
}
function B(e) {
  switch (e) {
    case `document`:
      return v.CODEX_GOOGLE_WORKSPACE_RESOURCE_KIND_DOCUMENT;
    case `spreadsheet`:
      return v.CODEX_GOOGLE_WORKSPACE_RESOURCE_KIND_SPREADSHEET;
    case `presentation`:
      return v.CODEX_GOOGLE_WORKSPACE_RESOURCE_KIND_PRESENTATION;
    default:
      return null;
  }
}
function V() {
  return (V = e(() => {
    _();
  }))();
}
function H(e) {
  switch (W(e)) {
    case `docx`:
      return `document`;
    case `xlsx`:
      return `spreadsheet`;
    case `pptx`:
      return `presentation`;
    default:
      return null;
  }
}
function et(e) {
  return (
    e.find(
      (e) =>
        e.id === `connector_5f3c8c41a1e54ad7a76272c89e2554fa` ||
        [e.id, e.name, ...e.pluginDisplayNames].some(
          (e) => lt(e) === `google-drive`,
        ),
    ) ?? null
  );
}
function tt(e) {
  let t = et(e);
  return t?.isAccessible === !0 && t.isEnabled;
}
function nt(e) {
  return (
    e.find((e) =>
      [e.plugin.id.split(`@`)[0], e.plugin.name, e.displayName].some(
        (e) => e != null && lt(e) === `google-drive`,
      ),
    ) ?? null
  );
}
function rt({ apps: e, plugin: t }) {
  if (e != null && tt(e)) return { kind: `upload` };
  if (t == null) return { kind: `refresh` };
  if (!t.plugin.installed) return { kind: `installPlugin`, plugin: t };
  if (!t.plugin.enabled) return { kind: `enablePlugin`, plugin: t };
  if (e == null) return { kind: `refresh` };
  let n = et(e);
  return n == null
    ? { kind: `refresh` }
    : n.isAccessible === !0 && n.isEnabled === !1
      ? { app: n, kind: `openPluginDetail`, plugin: t }
      : { app: n, kind: `connectApp` };
}
async function it({ hostId: e, path: t, title: n }) {
  if (H(t) == null) throw Error(Y);
  let r = await S(`read-file-binary`, { params: { hostId: e, path: t } });
  if (r.contentsBase64 == null) throw Error(`File contents are unavailable.`);
  return at({
    bytes: re(r.contentsBase64),
    contentType: G(t),
    fileName: I(t),
    title: n,
  });
}
async function at({ bytes: e, contentType: t, fileName: n, title: r }) {
  if (H(n) == null) throw Error(Y);
  let i = st({ fileBytes: e, filename: n, mimeType: t, title: r ?? n }),
    a = await (
      await Oe.getInstance().fetch(J, {
        method: `POST`,
        body: i.body,
        headers: {
          "Content-Type": `multipart/form-data; boundary=${i.boundary}`,
        },
      })
    ).json(),
    o = a.connector_result;
  if (ct(o)) throw new ut();
  if (o.isError === !0) throw Error(`Google Drive could not open this file.`);
  return a;
}
function ot(e) {
  let t = e.connector_result,
    n = t.structuredContent;
  if (typeof n == `object` && n && !Array.isArray(n)) {
    let e = U(n.url) ?? U(n.webViewLink);
    if (e != null) return e;
  }
  for (let e of t.content) {
    if (typeof e != `object` || !e || Array.isArray(e) || e.type !== `text`)
      continue;
    let t = U(e.text);
    if (t != null) return t;
  }
  return null;
}
function st({ fileBytes: e, filename: t, mimeType: n, title: r }) {
  let i = `----codex-google-drive-${Math.random().toString(36).slice(2)}`,
    a = [],
    o = (e) => {
      a.push(new TextEncoder().encode(e));
    };
  return (
    ((e, t) => {
      o(
        `--${i}\r\nContent-Disposition: form-data; name="${K(e)}"\r\n\r\n${t}\r\n`,
      );
    })(`arguments`, JSON.stringify({ title: r })),
    o(
      `--${i}\r\nContent-Disposition: form-data; name="file"; filename="${K(t)}"\r\nContent-Type: ${n}\r\n\r\n`,
    ),
    a.push(e),
    o(`\r\n--${i}--\r\n`),
    { body: q(a), boundary: i }
  );
}
function ct(e) {
  let t = e._meta;
  if (typeof t != `object` || !t || Array.isArray(t)) return !1;
  let n = t._codex_apps;
  if (typeof n != `object` || !n || Array.isArray(n)) return !1;
  let r = n.connector_auth_failure;
  return (
    typeof r == `object` && !!r && !Array.isArray(r) && r.is_auth_failure === !0
  );
}
function U(e) {
  return typeof e == `string`
    ? ((e.match(X)?.[0] ?? null)?.replace(/[.;:!?]+$/, ``) ?? null)
    : null;
}
function W(e) {
  let t = I(e),
    n = t.lastIndexOf(`.`);
  return n < 0 ? `` : t.slice(n + 1).toLowerCase();
}
function lt(e) {
  return e
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, `-`);
}
function G(e) {
  switch (W(e)) {
    case `docx`:
      return `application/vnd.openxmlformats-officedocument.wordprocessingml.document`;
    case `pptx`:
      return `application/vnd.openxmlformats-officedocument.presentationml.presentation`;
    case `xlsx`:
      return `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`;
    default:
      return `application/octet-stream`;
  }
}
function K(e) {
  return e.replace(/[\r\n"]/g, `_`);
}
function q(e) {
  let t = e.reduce((e, t) => e + t.length, 0),
    n = new Uint8Array(t),
    r = 0;
  for (let t of e) (n.set(t, r), (r += t.length));
  return n;
}
var ut, J, Y, X;
function dt() {
  return (dt = e(() => {
    (me(),
      s(),
      c(),
      u(),
      (ut = class extends Error {
        constructor() {
          (super(`Google Drive connector authentication is required.`),
            (this.name = `GoogleDriveConnectorAuthError`));
        }
      }),
      (J = `/wham/apps/google_drive/upload`),
      (Y = `Unsupported file type. Expected one of: .docx, .pptx, .xlsx.`),
      (X = /https?:\/\/(?:docs|drive)\.google\.com\/[^\s"'<>),]+/i));
  }))();
}
function ft(e) {
  let t = (0, Z.c)(5),
    n = ue(`2546594521`),
    r;
  t[0] === e
    ? (r = t[1])
    : ((r = `path` in e ? H(e.path) : e.targetType), (t[0] = e), (t[1] = r));
  let i = r;
  if (n || i == null) return null;
  let a;
  return (
    t[2] !== e || t[3] !== i
      ? ((a = (0, Q.jsx)(ht, { ...e, targetType: i })),
        (t[2] = e),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function pt(e) {
  let t = (0, Z.c)(13),
    { app: n, hostId: r, onClose: i, onOAuthStarted: a } = e,
    o = Se(p),
    s = ge(),
    c = ue(`403472035`),
    l;
  t[0] === i
    ? (l = t[1])
    : ((l = (e) => {
        e || i();
      }),
      (t[0] = i),
      (t[1] = l));
  let u;
  t[2] !== r || t[3] !== s || t[4] !== o || t[5] !== c
    ? ((u = async () => {
        await Me({
          scope: o,
          accountId: x(o),
          hostId: r,
          queryClient: s,
          shouldUseNewAppLifecycle: c,
        });
      }),
      (t[2] = r),
      (t[3] = s),
      (t[4] = o),
      (t[5] = c),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== n || t[8] !== r || t[9] !== a || t[10] !== l || t[11] !== u
      ? ((d = (0, Q.jsx)(Ie, {
          app: n,
          hostId: r,
          onOpenChange: l,
          onConnected: u,
          onOAuthStarted: a,
        })),
        (t[7] = n),
        (t[8] = r),
        (t[9] = a),
        (t[10] = l),
        (t[11] = u),
        (t[12] = d))
      : (d = t[12]),
    d
  );
}
function mt() {
  let e = (0, Z.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsxs)(`span`, {
          className: `pointer-events-auto inline-flex h-token-button-composer shrink-0 cursor-default items-center gap-1.5 text-base leading-[18px] text-secondary`,
          role: `status`,
          children: [
            (0, Q.jsx)(d, { className: `icon-s` }),
            (0, Q.jsx)(ne, {
              id: `connectedApps.googleDrive.openingStatus`,
              defaultMessage: `Opening`,
              description: `Status shown in place of the open button while exporting a file to a Google app`,
            }),
          ],
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function ht(e) {
  let t = (0, Z.c)(100),
    r = Se(i),
    a = Ae(Ee),
    {
      analyticsClickSource: o,
      analyticsContext: s,
      getAnalyticsContext: c,
      handleConnectApp: l,
      hostId: u,
      iconSize: p,
      isOpening: m,
      keepOpenWhileOpening: te,
      onCloseDropdown: h,
      onBeforeFileRead: g,
      onOpeningChange: _,
      targetType: v,
      title: y,
    } = e,
    b = te !== void 0 && te,
    x = ie(),
    re = xe(),
    oe;
  t[0] === u ? (oe = t[1]) : ((oe = { hostId: u }), (t[0] = u), (t[1] = oe));
  let { data: S, hardRefetchAppsList: le } = Ye(oe),
    C = ue(`3350594701`),
    de = !C,
    pe;
  t[2] === de
    ? (pe = t[3])
    : ((pe = { enabled: de }), (t[2] = de), (t[3] = pe));
  let { availablePlugins: me, refetch: ge } = f(u, void 0, pe),
    _e;
  t[4] !== u || t[5] !== C
    ? ((_e = { hostId: u, enabled: C }), (t[4] = u), (t[5] = C), (t[6] = _e))
    : (_e = t[6]);
  let T = se(_e),
    E;
  t[7] !== u || t[8] !== T
    ? ((E = { hostId: u, roots: void 0, resolveActiveRoots: !0, enabled: T }),
      (t[7] = u),
      (t[8] = T),
      (t[9] = E))
    : (E = t[9]);
  let { data: D, refetch: be } = ye(E),
    O;
  t[10] === D
    ? (O = t[11])
    : ((O = D == null ? null : nt(D)), (t[10] = D), (t[11] = O));
  let k = O,
    A = he(Te, u),
    j,
    M,
    N,
    P;
  if (t[12] !== u || t[13] !== A) {
    j = fe(u);
    let e = j || A === !0;
    ((M = he),
      (N = ee),
      (P = _t(u, e)),
      (t[12] = u),
      (t[13] = A),
      (t[14] = j),
      (t[15] = M),
      (t[16] = N),
      (t[17] = P));
  } else ((j = t[14]), (M = t[15]), (N = t[16]), (P = t[17]));
  let De = T && D != null && k == null && (j || A != null),
    F;
  t[18] === De
    ? (F = t[19])
    : ((F = { enabled: De }), (t[18] = De), (t[19] = F));
  let { data: I } = M(N, P, F),
    { installPlugin: Oe, status: ke } = ze(),
    L;
  t[20] === u ? (L = t[21]) : ((L = { hostId: u }), (t[20] = u), (t[21] = L));
  let { pendingPluginId: je, setPluginEnabled: Me } = Pe(L),
    R;
  t[22] !== me || t[23] !== I || t[24] !== k || t[25] !== C
    ? ((R = C ? (k ?? (I == null ? null : Ce(I))) : nt(me)),
      (t[22] = me),
      (t[23] = I),
      (t[24] = k),
      (t[25] = C),
      (t[26] = R))
    : (R = t[26]);
  let Fe = R,
    Ie = je === Fe?.plugin.id,
    Re;
  t[27] !== u ||
  t[28] !== j ||
  t[29] !== T ||
  t[30] !== ge ||
  t[31] !== be ||
  t[32] !== r ||
  t[33] !== C
    ? ((Re = async () => {
        if (!C) return nt((await ge()).availablePlugins);
        if (!T) return null;
        let { data: e } = await be(),
          t = e == null ? null : nt(e);
        if (t != null) return t;
        !j && r.get(Te, u) == null && (await r.query.getOrFetch(ae, u));
        let n = await r.query
          .fetch(ee, _t(u, j || r.get(Te, u) === !0))
          .catch(gt);
        return n == null ? null : Ce(n);
      }),
      (t[27] = u),
      (t[28] = j),
      (t[29] = T),
      (t[30] = ge),
      (t[31] = be),
      (t[32] = r),
      (t[33] = C),
      (t[34] = Re))
    : (Re = t[34]);
  let z = Re,
    He;
  t[35] !== u || t[36] !== re
    ? ((He = (e) => {
        re(Be(e, { hostId: u }));
      }),
      (t[35] = u),
      (t[36] = re),
      (t[37] = He))
    : (He = t[37]);
  let Ue = He,
    We;
  t[38] !== u || t[39] !== Oe || t[40] !== z
    ? ((We = (e) => {
        Oe(e, {
          hostId: u,
          marketplaceAnalytics: Xe.composer,
          onSuccess: async () => {
            await z();
          },
        });
      }),
      (t[38] = u),
      (t[39] = Oe),
      (t[40] = z),
      (t[41] = We))
    : (We = t[41]);
  let Ke = We,
    Je;
  t[42] !== x || t[43] !== Ke || t[44] !== r
    ? ((Je = (e) => {
        let t = r.get(w).warning(x.formatMessage($.installRequired), {
          primaryAction: {
            label: x.formatMessage($.installAction),
            onClick: () => {
              (t.close(), Ke(e));
            },
          },
        });
      }),
      (t[42] = x),
      (t[43] = Ke),
      (t[44] = r),
      (t[45] = Je))
    : (Je = t[45]);
  let Ze = Je,
    Qe;
  t[46] !== l || t[47] !== x || t[48] !== r
    ? ((Qe = (e) => {
        let t = r.get(w).warning(x.formatMessage($.authFailure), {
          primaryAction: {
            label: x.formatMessage($.connectAction),
            onClick: async () => {
              (t.close(), await l(e));
            },
          },
        });
      }),
      (t[46] = l),
      (t[47] = x),
      (t[48] = r),
      (t[49] = Qe))
    : (Qe = t[49]);
  let B = Qe,
    V;
  t[50] !== o ||
  t[51] !== s ||
  t[52] !== c ||
  t[53] !== u ||
  t[54] !== x ||
  t[55] !== g ||
  t[56] !== a ||
  t[57] !== e ||
  t[58] !== r ||
  t[59] !== v ||
  t[60] !== y
    ? ((V = async (t) => {
        let i = Le(r);
        if (g != null && (await g()) === !1) return;
        let l = c == null ? s : c();
        $e({
          clickAction:
            ce.CODEX_GOOGLE_WORKSPACE_RESOURCE_CLICK_ACTION_UPLOAD_LOCAL_FILE,
          clickSource: o,
          context: {
            threadId: l?.threadId ?? null,
            turnId: l?.turnId ?? null,
            inputMessageId: l?.inputMessageId ?? null,
            messageId: l?.messageId ?? null,
          },
          productLogger: a,
          resourceKind: v,
        });
        let d, f, p;
        if (`path` in e) {
          let t = e.cwd == null ? e.path : n(e.cwd, e.path);
          ((d = t), (f = t), (p = await it({ hostId: u, path: t, title: y })));
        } else {
          let t = await e.readUploadFile();
          ((d = e.sourceId),
            (f = t.fileName),
            (p = await at({ ...t, title: y })));
        }
        let ee = ot(p);
        if (ee != null) {
          let e = bt(v),
            n = y?.trim(),
            r = {
              kind: `context`,
              untrusted: !1,
              id: `google-drive-open:${v}:${d}`,
              modelContextUpdateId: crypto.randomUUID(),
              imageAttachments: [],
              text: `The user uploaded ${n == null || n.length === 0 ? f : `${n} from ${f}`} to ${e}.\n${e} link: ${ee}`,
              sourceName: e,
            };
          (i != null && Ge(i, r),
            qe({ disposition: t, href: ee, initiator: `mcp_app_resource` }));
          return;
        }
        r.get(w).success(
          x.formatMessage(
            {
              id: `connectedApps.googleDrive.opened`,
              defaultMessage: `Opened in {app}`,
              description: `Toast shown after a file was opened in a connected Google app but no URL was returned.`,
            },
            { app: bt(v) },
          ),
        );
      }),
      (t[50] = o),
      (t[51] = s),
      (t[52] = c),
      (t[53] = u),
      (t[54] = x),
      (t[55] = g),
      (t[56] = a),
      (t[57] = e),
      (t[58] = r),
      (t[59] = v),
      (t[60] = y),
      (t[61] = V))
    : (V = t[61]);
  let H = V,
    st;
  t[62] === Me
    ? (st = t[63])
    : ((st = async (e) => {
        try {
          await Me({
            pluginDisplayName: Ne(e),
            pluginId: e.plugin.id,
            enabled: !0,
          });
        } catch {
          return;
        }
      }),
      (t[62] = Me),
      (t[63] = st));
  let ct = st,
    U;
  t[64] !== S ||
  t[65] !== ct ||
  t[66] !== Fe ||
  t[67] !== le ||
  t[68] !== x ||
  t[69] !== m ||
  t[70] !== _ ||
  t[71] !== Ue ||
  t[72] !== z ||
  t[73] !== r ||
  t[74] !== B ||
  t[75] !== Ze ||
  t[76] !== v ||
  t[77] !== H
    ? ((U = async (e) => {
        m ||
          (_(!0),
          await (async () => {
            let t = S == null ? null : et(S);
            try {
              let n = rt({ apps: S, plugin: Fe });
              switch (n.kind) {
                case `upload`:
                  await H(e);
                  return;
                case `installPlugin`:
                  Ze(n.plugin);
                  return;
                case `enablePlugin`:
                  await ct(n.plugin);
                  return;
                case `connectApp`:
                  B(n.app);
                  return;
                case `openPluginDetail`:
                  Ue(n.plugin);
                  return;
              }
              let [i, a] = await Promise.all([le(), z()]),
                o = et(i);
              if (((t = o), tt(i))) {
                await H(e);
                return;
              }
              if (a?.plugin.installed !== !0) {
                if (a != null) {
                  Ze(a);
                  return;
                }
                r.get(w).warning(x.formatMessage($.authFailure));
                return;
              }
              if (!a.plugin.enabled) {
                await ct(a);
                return;
              }
              if (o?.isAccessible === !0 && o.isEnabled === !1) {
                Ue(a);
                return;
              }
              if (o != null) {
                B(o);
                return;
              }
              r.get(w).warning(x.formatMessage($.authFailure));
            } catch (e) {
              e instanceof ut
                ? t == null
                  ? r.get(w).warning(x.formatMessage($.authFailure))
                  : B(t)
                : r.get(w).danger(
                    x.formatMessage(
                      {
                        id: `connectedApps.googleDrive.openFailed`,
                        defaultMessage: `Could not open in {app}`,
                        description: `Toast shown when opening a local file in a connected Google app fails.`,
                      },
                      { app: bt(v) },
                    ),
                    {
                      errorAnalytics: {
                        toastId: `connectedApps.googleDrive.openFailed`,
                      },
                    },
                  );
            }
          })().finally(() => {
            _(!1);
          }));
      }),
      (t[64] = S),
      (t[65] = ct),
      (t[66] = Fe),
      (t[67] = le),
      (t[68] = x),
      (t[69] = m),
      (t[70] = _),
      (t[71] = Ue),
      (t[72] = z),
      (t[73] = r),
      (t[74] = B),
      (t[75] = Ze),
      (t[76] = v),
      (t[77] = H),
      (t[78] = U))
    : (U = t[78]);
  let W = U,
    lt = m || ke != null || Ie,
    G;
  t[79] !== m || t[80] !== v
    ? ((G = m ? (0, Q.jsx)(d, {}) : (0, Q.jsx)(yt, { targetType: v })),
      (t[79] = m),
      (t[80] = v),
      (t[81] = G))
    : (G = t[81]);
  let K;
  t[82] !== p || t[83] !== G
    ? ((K = (0, Q.jsx)(we, { size: p, children: G })),
      (t[82] = p),
      (t[83] = G),
      (t[84] = K))
    : (K = t[84]);
  let q, J;
  t[85] !== b || t[86] !== h || t[87] !== W
    ? ((q = (e) => {
        let t = Ve(e);
        t != null &&
          (e.preventDefault(),
          e.stopPropagation(),
          W(t).finally(() => {
            b && h?.();
          }),
          b || h?.());
      }),
      (J = (e) => {
        (b && e.preventDefault(),
          W().finally(() => {
            b && h?.();
          }),
          b || h?.());
      }),
      (t[85] = b),
      (t[86] = h),
      (t[87] = W),
      (t[88] = q),
      (t[89] = J))
    : ((q = t[88]), (J = t[89]));
  let Y;
  t[90] !== m || t[91] !== v
    ? ((Y = m
        ? (0, Q.jsx)(`span`, {
            role: `status`,
            children: (0, Q.jsx)(ne, {
              id: `connectedApps.googleDrive.exporting`,
              defaultMessage: `Exporting to {app}…`,
              description: `Loading state in the Google export menu item while uploading an artifact`,
              values: { app: bt(v) },
            }),
          })
        : (0, Q.jsx)(vt, { targetType: v })),
      (t[90] = m),
      (t[91] = v),
      (t[92] = Y))
    : (Y = t[92]);
  let X;
  return (
    t[93] !== m ||
    t[94] !== lt ||
    t[95] !== K ||
    t[96] !== q ||
    t[97] !== J ||
    t[98] !== Y
      ? ((X = (0, Q.jsx)(ve.Item, {
          "aria-busy": m,
          disabled: lt,
          leftIcon: K,
          onClickCapture: q,
          onSelect: J,
          children: Y,
        })),
        (t[93] = m),
        (t[94] = lt),
        (t[95] = K),
        (t[96] = q),
        (t[97] = J),
        (t[98] = Y),
        (t[99] = X))
      : (X = t[99]),
    X
  );
}
function gt() {
  return null;
}
function _t(e, t) {
  return {
    hostId: e,
    marketplacePath: null,
    pluginName: t ? (Ze[`google-drive`] ?? null) : `google-drive`,
    remoteMarketplaceName: t ? oe : null,
    localMarketplaceName: t ? null : g,
  };
}
function vt(e) {
  let t = (0, Z.c)(3),
    { targetType: n } = e;
  switch (n) {
    case `document`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(ne, {
              id: `connectedApps.googleDrive.openInDocs`,
              defaultMessage: `Export to Google Docs`,
              description: `Dropdown item for exporting a file to Google Docs`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `spreadsheet`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(ne, {
              id: `connectedApps.googleDrive.openInSheets`,
              defaultMessage: `Export to Google Sheets`,
              description: `Dropdown item for exporting a file to Google Sheets`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `presentation`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(ne, {
              id: `connectedApps.googleDrive.openInSlides`,
              defaultMessage: `Export to Google Slides`,
              description: `Dropdown item for exporting a file to Google Slides`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
function yt(e) {
  let t = (0, Z.c)(3),
    { targetType: n } = e;
  switch (n) {
    case `document`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(A, { "aria-hidden": !0, className: `size-full` })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `spreadsheet`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(O, { "aria-hidden": !0, className: `size-full` })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `presentation`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(k, { "aria-hidden": !0, className: `size-full` })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
function bt(e) {
  switch (e) {
    case `document`:
      return `Google Docs`;
    case `spreadsheet`:
      return `Google Sheets`;
    case `presentation`:
      return `Google Slides`;
  }
}
var Z, Q, $;
function xt() {
  return (xt = e(() => {
    ((Z = P()),
      _(),
      D(),
      E(),
      F(),
      Ke(),
      y(),
      C(),
      He(),
      t(),
      We(),
      j(),
      Ue(),
      te(),
      le(),
      ke(),
      N(),
      _e(),
      M(),
      Re(),
      Je(),
      Qe(),
      Fe(),
      R(),
      r(),
      de(),
      De(),
      l(),
      pe(),
      L(),
      h(),
      je(),
      b(),
      z(),
      m(),
      s(),
      be(),
      V(),
      dt(),
      (Q = T()),
      ($ = o({
        authFailure: {
          id: `connectedApps.googleDrive.authFailure`,
          defaultMessage: `Connect Google Drive to open this file`,
          description: `Toast shown when the Google Drive connector needs authentication before opening a file.`,
        },
        connectAction: {
          id: `connectedApps.googleDrive.connectAction`,
          defaultMessage: `Connect`,
          description: `Button label that connects Google Drive before opening a file`,
        },
        installAction: {
          id: `connectedApps.googleDrive.installAction`,
          defaultMessage: `Install`,
          description: `Button label that installs Google Drive before opening a file`,
        },
        installRequired: {
          id: `connectedApps.googleDrive.installRequired`,
          defaultMessage: `Install Google Drive to open this file`,
          description: `Toast shown when Google Drive must be installed before opening a file`,
        },
      })));
  }))();
}
export { H as a, $e as c, xt as i, mt as n, dt as o, ft as r, V as s, pt as t };
//# sourceMappingURL=open-in-google-drive-menu-item-992b985f9b0d.js.map
