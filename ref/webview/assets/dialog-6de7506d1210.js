import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $S as n,
  BT as r,
  By as i,
  Din as a,
  Ey as o,
  FE as s,
  Fy as c,
  GJt as l,
  GS as u,
  HS as d,
  Hcn as f,
  IE as p,
  KJt as m,
  KS as h,
  ME as g,
  Mst as _,
  Nin as v,
  Nst as y,
  Ny as b,
  Oin as x,
  PE as S,
  QJt as C,
  QMt as w,
  QT as T,
  Rh as E,
  Ry as D,
  Stn as ee,
  Ty as te,
  US as ne,
  Ucn as re,
  Vy as O,
  WS as ie,
  XT as k,
  YS as ae,
  ZJt as oe,
  ZS as se,
  _7t as ce,
  cC as le,
  cfn as A,
  dYt as j,
  eC as M,
  eln as N,
  f7t as P,
  gC as F,
  l_ as I,
  m7t as ue,
  mC as de,
  oC as L,
  pC as fe,
  sfn as R,
  tC as z,
  uYt as pe,
  u_ as B,
  xtn as me,
  zT as V,
  zh as H,
  zy as U,
} from "./app-shared-122c56612a72.js";
import {
  FE as he,
  GD as W,
  HD as G,
  IE as ge,
  LE as K,
  NE as q,
  PE as _e,
  RE as ve,
} from "./app-initial-69cd8dbddec5.js";
import { _y as ye, gy as be } from "./app-primary-1a9a7a89414a.js";
import {
  c as xe,
  i as Se,
  n as Ce,
  r as we,
  s as Te,
  t as Ee,
} from "./analytics-d4298c02567e.js";
import {
  a as De,
  c as Oe,
  d as ke,
  i as Ae,
  l as je,
  s as J,
  t as Me,
  u as Ne,
} from "./query-f7649e237e10.js";
function Pe(e) {
  let t = (0, Ie.c)(8),
    { result: n } = e;
  if (n?.failures != null && n.failures.length > 0) {
    let e;
    t[0] === n.failures
      ? (e = t[1])
      : ((e = n.failures.map(Fe)), (t[0] = n.failures), (t[1] = e));
    let r;
    return (
      t[2] === e
        ? (r = t[3])
        : ((r = (0, X.jsx)(`ul`, {
            className: `flex flex-col gap-3 select-text`,
            children: e,
          })),
          (t[2] = e),
          (t[3] = r)),
      r
    );
  }
  if (n?.status === `failed_to_read`) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(v, {
            id: `settings.browserUse.profileImport.extensionSettingsUnreadable`,
            defaultMessage: `Chrome’s extension settings couldn’t be read. Close Chrome and try again.`,
            description: `Recovery guidance when the importer cannot read the source profile and therefore cannot identify individual extensions`,
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (n?.status === `failed_to_copy`) {
    let e;
    return (
      t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(Y, { reason: `copy_failed` })), (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  if (n?.status === `failed_to_initialize`) {
    let e;
    return (
      t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(Y, { reason: `initialization_failed` })), (t[6] = e))
        : (e = t[6]),
      e
    );
  }
  let r;
  return (
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, X.jsx)(v, {
          id: `settings.browserUse.profileImport.extensionsError`,
          defaultMessage: `Some extensions couldn’t be imported`,
          description: `Error shown when an older runtime does not provide individual extension import failures`,
        })),
        (t[7] = r))
      : (r = t[7]),
    r
  );
}
function Fe(e, t) {
  return (0, X.jsxs)(
    `li`,
    {
      className: `flex min-w-0 flex-col gap-1`,
      children: [
        (0, X.jsx)(`div`, {
          className: `font-medium wrap-anywhere text-default`,
          children:
            e.name ||
            e.id ||
            (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.unknownExtension`,
              defaultMessage: `Unknown extension`,
              description: `Label for an extension import failure whose source metadata has neither a usable name nor a valid extension ID`,
            }),
        }),
        (0, X.jsx)(Y, { reason: e.reason }),
      ],
    },
    e.id ?? t,
  );
}
function Y(e) {
  let t = (0, Ie.c)(17),
    { reason: n } = e;
  switch (n) {
    case `unsupported_installation`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionUnsupportedInstallation`,
              defaultMessage: `This type of extension installation isn’t supported`,
              description: `Reason an extension cannot be imported because it is not a regular installed extension, such as an unpacked development extension, app, or theme`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `managed_extension`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionManaged`,
              defaultMessage: `Managed extensions must be installed by your administrator`,
              description: `Reason an extension installed by Chrome enterprise policy cannot be copied into Codex`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `chrome_component`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionChromeComponent`,
              defaultMessage: `Built-in Chrome components can’t be imported`,
              description: `Reason a built-in Chrome component extension cannot be copied into Codex`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `invalid_metadata`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionInvalidMetadata`,
              defaultMessage: `Chrome’s installation details are missing or invalid`,
              description: `Reason a Chrome extension record cannot be imported because its ID, path, or installation metadata is missing or invalid`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `missing_files`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionMissingFiles`,
              defaultMessage: `The extension’s files are missing from this Chrome profile`,
              description: `Reason an extension cannot be imported because the source profile no longer contains its installation directory`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `invalid_files`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionInvalidFiles`,
              defaultMessage: `The extension’s files couldn’t be safely read`,
              description: `Reason an extension cannot be imported because its files contain symbolic links or are unreadable or invalid`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    case `invalid_manifest`: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionInvalidManifest`,
              defaultMessage: `The extension’s manifest is invalid or doesn’t match its installation`,
              description: `Reason an extension cannot be imported because its manifest, identity key, or version is invalid or inconsistent`,
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    case `invalid_permissions`: {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionInvalidPermissions`,
              defaultMessage: `The saved permissions or enabled state couldn’t be read safely`,
              description: `Reason an extension cannot be imported because Chrome’s saved permissions or enabled and disabled state cannot be interpreted safely`,
            })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
    case `unsupported_permissions`: {
      let e;
      return (
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionUnsupportedPermissions`,
              defaultMessage: `The saved site-access restrictions can’t be preserved in Codex`,
              description: `Reason an extension is not imported because doing so would lose a source site restriction or broaden its permissions in the target profile`,
            })),
            (t[8] = e))
          : (e = t[8]),
        e
      );
    }
    case `copy_failed`: {
      let e;
      return (
        t[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionCopyFailed`,
              defaultMessage: `The extension’s files couldn’t be copied. Check available disk space and try again.`,
              description: `Recovery guidance when extension import cannot create temporary files or copy the installation into Codex`,
            })),
            (t[9] = e))
          : (e = t[9]),
        e
      );
    }
    case `blocked_by_policy`: {
      let e;
      return (
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionBlockedByPolicy`,
              defaultMessage: `Blocked by your administrator`,
              description: `Reason an extension import was rejected by the target browser’s managed installation policy`,
            })),
            (t[10] = e))
          : (e = t[10]),
        e
      );
    }
    case `blocked_by_security`: {
      let e;
      return (
        t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionBlockedBySecurity`,
              defaultMessage: `Blocked by browser security checks`,
              description: `Reason an extension import was rejected because the extension is blocklisted or fails browser security checks`,
            })),
            (t[11] = e))
          : (e = t[11]),
        e
      );
    }
    case `unsupported_requirements`: {
      let e;
      return (
        t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionUnsupportedRequirements`,
              defaultMessage: `This extension requires features that aren’t available in Codex`,
              description: `Reason an extension import was rejected because its runtime requirements are unsupported`,
            })),
            (t[12] = e))
          : (e = t[12]),
        e
      );
    }
    case `dependency_failed`: {
      let e;
      return (
        t[13] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionDependencyFailed`,
              defaultMessage: `A required shared module is missing or incompatible`,
              description: `Reason an extension cannot be installed because another extension it depends on is missing, incompatible, or does not allow this extension to use it`,
            })),
            (t[13] = e))
          : (e = t[13]),
        e
      );
    }
    case `initialization_failed`: {
      let e;
      return (
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionInitializationFailed`,
              defaultMessage: `Codex couldn’t start extension import. Restart Codex and try again.`,
              description: `Recovery guidance when the target profile’s extension system could not be initialized`,
            })),
            (t[14] = e))
          : (e = t[14]),
        e
      );
    }
    case `profile_closed`: {
      let e;
      return (
        t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionProfileClosed`,
              defaultMessage: `The browser profile closed before import finished`,
              description: `Reason an extension import was interrupted by the target profile shutting down`,
            })),
            (t[15] = e))
          : (e = t[15]),
        e
      );
    }
    default: {
      let e;
      return (
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(v, {
              id: `settings.browserUse.profileImport.extensionInstallFailed`,
              defaultMessage: `The extension couldn’t be installed`,
              description: `Reason shown for an extension installation error that has no more specific supported explanation, including unfamiliar reasons from newer runtimes`,
            })),
            (t[16] = e))
          : (e = t[16]),
        e
      );
    }
  }
}
var Ie, X;
function Le() {
  return (Le = e(() => {
    ((Ie = R()), x(), (X = N()));
  }))();
}
function Re(e) {
  let t = (0, at.c)(76),
    {
      activeImportRequest: r,
      cookieAccessFailureMessage: i,
      confirmExtensionImport: a,
      elevatedChromeConsent: o,
      extensionsAvailable: s,
      importCookies: c,
      importExtensions: l,
      importHistory: f,
      importPasswords: p,
      isImporting: m,
      isLoadingProfiles: _,
      showCloseBrowserGuidance: y,
      profilePickerOpen: b,
      profiles: x,
      profilesHaveError: S,
      revealedImportResultRowCount: C,
      requiresElevatedChromeConsent: w,
      result: T,
      selectedProfile: E,
      onCancel: D,
      onElevatedChromeConsentChange: ee,
      onImport: re,
      onImportCookiesChange: O,
      onImportExtensionsChange: k,
      onImportHistoryChange: ae,
      onImportPasswordsChange: oe,
      onProfilePickerOpenChange: se,
      onRetry: ce,
      onSelectProfile: le,
    } = e;
  if (a !== void 0 && a && E != null) {
    let e;
    return (
      t[0] !== D || t[1] !== re || t[2] !== E
        ? ((e = (0, Q.jsx)(He, { profile: E, onCancel: D, onImport: re })),
          (t[0] = D),
          (t[1] = re),
          (t[2] = E),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let A = E != null && c,
    j = E != null && p,
    N = E?.source === `chrome` && f,
    P = s && l;
  if (m || T != null) {
    let e = T?.extensions != null || (r?.importExtensions ?? P),
      n;
    return (
      t[4] !== r ||
      t[5] !== i ||
      t[6] !== A ||
      t[7] !== N ||
      t[8] !== j ||
      t[9] !== m ||
      t[10] !== D ||
      t[11] !== ce ||
      t[12] !== T ||
      t[13] !== C ||
      t[14] !== y ||
      t[15] !== e
        ? ((n = (0, Q.jsx)(We, {
            activeImportRequest: r,
            cookieAccessFailureMessage: i,
            importCookies: A,
            importExtensions: e,
            importHistory: N,
            importPasswords: j,
            isImporting: m,
            revealedImportResultRowCount: C,
            showCloseBrowserGuidance: y,
            result: T,
            onDone: D,
            onRetry: ce,
          })),
          (t[4] = r),
          (t[5] = i),
          (t[6] = A),
          (t[7] = N),
          (t[8] = j),
          (t[9] = m),
          (t[10] = D),
          (t[11] = ce),
          (t[12] = T),
          (t[13] = C),
          (t[14] = y),
          (t[15] = e),
          (t[16] = n))
        : (n = t[16]),
      n
    );
  }
  let F = E == null || (!A && !j && !N && !P) || (w && !o),
    I;
  t[17] === re
    ? (I = t[18])
    : ((I = (e) => {
        (e.preventDefault(), re());
      }),
      (t[17] = re),
      (t[18] = I));
  let ue;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, Q.jsx)(M, {
        asChild: !0,
        children: (0, Q.jsx)(`h2`, {
          className: `sr-only`,
          children: (0, Q.jsx)(v, { ...Oe.title }),
        }),
      })),
      (t[19] = ue))
    : (ue = t[19]);
  let de;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, Q.jsx)(v, { ...Oe.title })), (t[20] = de))
    : (de = t[20]);
  let L;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Q.jsxs)(h, {
        children: [
          ue,
          (0, Q.jsx)(u, {
            title: de,
            subtitle: (0, Q.jsx)(n, {
              asChild: !0,
              children: (0, Q.jsx)(`div`, {
                children: (0, Q.jsx)(v, {
                  id: `settings.browserUse.profileImport.subtitle`,
                  defaultMessage: `Choose data to bring over to the built-in browser`,
                  description: `Subtitle for the browser data import dialog`,
                }),
              }),
            }),
          }),
        ],
      })),
      (t[21] = L))
    : (L = t[21]);
  let fe = m || !x?.length,
    R;
  t[22] !== _ ||
  t[23] !== se ||
  t[24] !== le ||
  t[25] !== b ||
  t[26] !== x ||
  t[27] !== E ||
  t[28] !== fe
    ? ((R = (0, Q.jsx)(ze, {
        disabled: fe,
        isLoading: _,
        open: b,
        profiles: x,
        selectedProfile: E,
        onOpenChange: se,
        onSelectProfile: le,
      })),
      (t[22] = _),
      (t[23] = se),
      (t[24] = le),
      (t[25] = b),
      (t[26] = x),
      (t[27] = E),
      (t[28] = fe),
      (t[29] = R))
    : (R = t[29]);
  let z;
  t[30] === x?.length
    ? (z = t[31])
    : ((z =
        x?.length === 0 &&
        (0, Q.jsx)(`p`, {
          className: `text-sm text-codex-description`,
          children: (0, Q.jsx)(v, {
            id: `settings.browserUse.profileImport.noProfilesDescription`,
            defaultMessage: `No Chrome or Atlas profiles were found on this device`,
            description: `Message shown when no importable browser profiles are found`,
          }),
        })),
      (t[30] = x?.length),
      (t[31] = z));
  let pe;
  t[32] !== E || t[33] !== y
    ? ((pe =
        y &&
        E != null &&
        (0, Q.jsx)(`p`, {
          className: `text-sm text-codex-description`,
          children: (0, Q.jsx)(v, {
            id: `settings.browserUse.profileImport.closeBrowser`,
            defaultMessage: `Close {browserName} completely before importing`,
            description: `Instruction to close the source browser before importing its profile data`,
            values: { browserName: E.appName },
          }),
        })),
      (t[32] = E),
      (t[33] = y),
      (t[34] = pe))
    : (pe = t[34]);
  let B;
  t[35] !== A ||
  t[36] !== P ||
  t[37] !== N ||
  t[38] !== j ||
  t[39] !== s ||
  t[40] !== m ||
  t[41] !== O ||
  t[42] !== k ||
  t[43] !== ae ||
  t[44] !== oe ||
  t[45] !== E
    ? ((B =
        E != null &&
        (0, Q.jsxs)(te, {
          children: [
            (0, Q.jsx)(Z, {
              checked: j,
              disabled: m,
              kind: `passwords`,
              onChange: oe,
            }),
            (0, Q.jsx)(Z, {
              checked: A,
              disabled: m,
              kind: `cookies`,
              onChange: O,
            }),
            E.source === `chrome` &&
              (0, Q.jsx)(Z, {
                checked: N,
                disabled: m,
                kind: `history`,
                onChange: ae,
              }),
            s &&
              (0, Q.jsx)(Z, {
                checked: P,
                disabled: m,
                kind: `extensions`,
                onChange: k,
              }),
          ],
        })),
      (t[35] = A),
      (t[36] = P),
      (t[37] = N),
      (t[38] = j),
      (t[39] = s),
      (t[40] = m),
      (t[41] = O),
      (t[42] = k),
      (t[43] = ae),
      (t[44] = oe),
      (t[45] = E),
      (t[46] = B))
    : (B = t[46]);
  let me;
  t[47] !== o || t[48] !== m || t[49] !== ee || t[50] !== w
    ? ((me = w && (0, Q.jsx)(Ue, { checked: o, disabled: m, onChange: ee })),
      (t[47] = o),
      (t[48] = m),
      (t[49] = ee),
      (t[50] = w),
      (t[51] = me))
    : (me = t[51]);
  let V;
  t[52] === S
    ? (V = t[53])
    : ((V =
        S &&
        (0, Q.jsx)(`p`, {
          className: `px-3 text-sm text-danger`,
          role: `alert`,
          children: (0, Q.jsx)(v, {
            id: `settings.browserUse.profileImport.profilesError`,
            defaultMessage: `We couldn't load browser profiles. Close and reopen this dialog to try again`,
            description: `Error shown when browser profiles cannot be loaded for import`,
          }),
        })),
      (t[52] = S),
      (t[53] = V));
  let H;
  t[54] !== B ||
  t[55] !== me ||
  t[56] !== V ||
  t[57] !== R ||
  t[58] !== z ||
  t[59] !== pe
    ? ((H = (0, Q.jsxs)(h, {
        className: `gap-3`,
        children: [R, z, pe, B, me, V],
      })),
      (t[54] = B),
      (t[55] = me),
      (t[56] = V),
      (t[57] = R),
      (t[58] = z),
      (t[59] = pe),
      (t[60] = H))
    : (H = t[60]);
  let U;
  t[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, Q.jsx)(v, { ...ot.cancel })), (t[61] = U))
    : (U = t[61]);
  let he;
  t[62] !== m || t[63] !== D
    ? ((he = (0, Q.jsx)(g, {
        color: `secondary`,
        disabled: m,
        onClick: D,
        type: `button`,
        children: U,
      })),
      (t[62] = m),
      (t[63] = D),
      (t[64] = he))
    : (he = t[64]);
  let W;
  t[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, Q.jsx)(v, { ...ot.import })), (t[65] = W))
    : (W = t[65]);
  let G;
  t[66] !== F || t[67] !== m
    ? ((G = (0, Q.jsx)(g, {
        color: `primary`,
        disabled: F,
        loading: m,
        type: `submit`,
        children: W,
      })),
      (t[66] = F),
      (t[67] = m),
      (t[68] = G))
    : (G = t[68]);
  let ge;
  t[69] !== he || t[70] !== G
    ? ((ge = (0, Q.jsx)(h, {
        children: (0, Q.jsxs)(ie, { className: d, children: [he, G] }),
      })),
      (t[69] = he),
      (t[70] = G),
      (t[71] = ge))
    : (ge = t[71]);
  let K;
  return (
    t[72] !== H || t[73] !== ge || t[74] !== I
      ? ((K = (0, Q.jsxs)(ne, {
          as: `form`,
          onSubmit: I,
          children: [L, H, ge],
        })),
        (t[72] = H),
        (t[73] = ge),
        (t[74] = I),
        (t[75] = K))
      : (K = t[75]),
    K
  );
}
function ze(e) {
  let t = (0, at.c)(29),
    {
      disabled: n,
      isLoading: r,
      open: i,
      profiles: a,
      selectedProfile: o,
      onOpenChange: s,
      onSelectProfile: c,
    } = e,
    l;
  t[0] === o ? (l = t[1]) : ((l = o ? rt(o) : null), (t[0] = o), (t[1] = l));
  let u = l,
    d;
  t[2] === o ? (d = t[3]) : ((d = o ? it(o) : void 0), (t[2] = o), (t[3] = d));
  let p = d,
    m = a?.length === 1,
    h = m || void 0,
    g = m && `pointer-events-none`,
    y;
  t[4] === g
    ? (y = t[5])
    : ((y = f(`min-w-0 flex-1`, g)), (t[4] = g), (t[5] = y));
  let b = m ? `hidden` : void 0,
    x = m ? void 0 : n,
    S = m ? -1 : void 0,
    C;
  t[6] !== r || t[7] !== o
    ? ((C = (0, Q.jsx)(Ve, { isLoading: r, selectedProfile: o })),
      (t[6] = r),
      (t[7] = o),
      (t[8] = C))
    : (C = t[8]);
  let w;
  t[9] !== p ||
  t[10] !== h ||
  t[11] !== y ||
  t[12] !== b ||
  t[13] !== x ||
  t[14] !== S ||
  t[15] !== C
    ? ((w = (0, Q.jsx)(G, {
        "aria-disabled": h,
        "aria-label": p,
        className: y,
        chevronClassName: b,
        disabled: x,
        tabIndex: S,
        children: C,
      })),
      (t[9] = p),
      (t[10] = h),
      (t[11] = y),
      (t[12] = b),
      (t[13] = x),
      (t[14] = S),
      (t[15] = C),
      (t[16] = w))
    : (w = t[16]);
  let T = w,
    E;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Q.jsx)(`span`, {
        className: `shrink-0 text-sm text-codex-description`,
        children: (0, Q.jsx)(v, {
          id: `settings.browserUse.profileImport.from`,
          defaultMessage: `From`,
          description: `Label before the browser profile selector`,
        }),
      })),
      (t[17] = E))
    : (E = t[17]);
  let D;
  return (
    t[18] !== n ||
    t[19] !== r ||
    t[20] !== s ||
    t[21] !== c ||
    t[22] !== i ||
    t[23] !== a ||
    t[24] !== u ||
    t[25] !== p ||
    t[26] !== m ||
    t[27] !== T
      ? ((D = (0, Q.jsxs)(`div`, {
          className: `flex items-center gap-3`,
          children: [
            E,
            m
              ? T
              : (0, Q.jsx)(L, {
                  align: `end`,
                  contentWidth: `menuWide`,
                  disabled: n,
                  open: i,
                  triggerButton:
                    n || r || p == null
                      ? T
                      : (0, Q.jsx)(Be, {
                          cloneCustomTrigger: !0,
                          tooltipContent: p,
                          openWhen: `trigger-overflows`,
                          children: T,
                        }),
                  onOpenChange: s,
                  children: (0, Q.jsx)(le.Section, {
                    className: `max-h-[250px] overflow-y-auto`,
                    children: a?.map((e) => {
                      let t = rt(e);
                      return (0, Q.jsx)(
                        le.Item,
                        {
                          "aria-label": it(e),
                          rightIconAsset: t === u ? _ : void 0,
                          tooltipText: it(e),
                          onSelect: () => c(e),
                          children: (0, Q.jsx)(et, { profile: e }),
                        },
                        t,
                      );
                    }),
                  }),
                }),
          ],
        })),
        (t[18] = n),
        (t[19] = r),
        (t[20] = s),
        (t[21] = c),
        (t[22] = i),
        (t[23] = a),
        (t[24] = u),
        (t[25] = p),
        (t[26] = m),
        (t[27] = T),
        (t[28] = D))
      : (D = t[28]),
    D
  );
}
function Be(e) {
  let t = (0, at.c)(3),
    n = e[`aria-expanded`] === !0,
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r = (0, Q.jsx)(k, { ...e, triggerPopupOpen: n })),
        (t[0] = e),
        (t[1] = n),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
function Ve(e) {
  let t = (0, at.c)(4),
    { isLoading: n, selectedProfile: r } = e;
  if (n) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsxs)(Q.Fragment, {
            children: [
              (0, Q.jsx)(s, { className: `icon-2xs` }),
              (0, Q.jsx)(v, {
                id: `settings.browserUse.profileImport.loadingProfiles`,
                defaultMessage: `Loading profiles…`,
                description: `Placeholder shown while importable browser profiles load`,
              }),
            ],
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (r == null) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(v, {
            id: `settings.browserUse.profileImport.noProfiles`,
            defaultMessage: `No profiles found`,
            description: `Placeholder shown when no importable browser profiles are found`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, Q.jsx)(et, { profile: r })), (t[2] = r), (t[3] = i)),
    i
  );
}
function He(e) {
  let t = (0, at.c)(22),
    { profile: r, onCancel: i, onImport: a } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(v, {
        id: `settings.browserUse.profileImport.extensionsConfirmationTitle`,
        defaultMessage: `Import unverified extensions?`,
        description: `Title asking for fresh consent before importing unauthenticated extension packages and saved permissions from a Chrome profile`,
      })),
      (t[0] = o))
    : (o = t[0]);
  let s = o,
    c;
  t[1] !== r.appName || t[2] !== r.profileName
    ? ((c = (0, Q.jsx)(v, {
        id: `settings.browserUse.profileImport.extensionsConfirmationDescription`,
        defaultMessage: `Codex can’t verify extensions or saved permissions from this {appName} profile “{profileName}”. If imported, these extensions may run code or access data in Codex. Continue only if you trust the profile.`,
        description: `Security warning that the selected browser profile's extension packages and saved permission grants cannot be authenticated and may access data in Codex`,
        values: { appName: r.appName, profileName: r.profileName },
      })),
      (t[1] = r.appName),
      (t[2] = r.profileName),
      (t[3] = c))
    : (c = t[3]);
  let l = c,
    d;
  t[4] === a
    ? (d = t[5])
    : ((d = (e) => {
        (e.preventDefault(), a());
      }),
      (t[4] = a),
      (t[5] = d));
  let f;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Q.jsx)(M, { className: `sr-only`, children: s })), (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] === l
    ? (p = t[8])
    : ((p = (0, Q.jsx)(n, { className: `sr-only`, children: l })),
      (t[7] = l),
      (t[8] = p));
  let m;
  t[9] === l
    ? (m = t[10])
    : ((m = (0, Q.jsx)(h, {
        children: (0, Q.jsx)(u, { title: s, subtitle: l }),
      })),
      (t[9] = l),
      (t[10] = m));
  let _;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Q.jsx)(v, { ...ot.cancel })), (t[11] = _))
    : (_ = t[11]);
  let y;
  t[12] === i
    ? (y = t[13])
    : ((y = (0, Q.jsx)(g, {
        autoFocus: !0,
        color: `secondary`,
        onClick: i,
        type: `button`,
        children: _,
      })),
      (t[12] = i),
      (t[13] = y));
  let b;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Q.jsx)(g, {
        type: `submit`,
        children: (0, Q.jsx)(v, {
          id: `settings.browserUse.profileImport.extensionsConfirmationAction`,
          defaultMessage: `Import extensions`,
          description: `Button granting explicit consent to import unverified extension packages and their saved permissions from the selected profile`,
        }),
      })),
      (t[14] = b))
    : (b = t[14]);
  let x;
  t[15] === y
    ? (x = t[16])
    : ((x = (0, Q.jsx)(h, { children: (0, Q.jsxs)(ie, { children: [y, b] }) })),
      (t[15] = y),
      (t[16] = x));
  let S;
  return (
    t[17] !== x || t[18] !== d || t[19] !== p || t[20] !== m
      ? ((S = (0, Q.jsxs)(ne, {
          as: `form`,
          onSubmit: d,
          children: [f, p, m, x],
        })),
        (t[17] = x),
        (t[18] = d),
        (t[19] = p),
        (t[20] = m),
        (t[21] = S))
      : (S = t[21]),
    S
  );
}
function Z(e) {
  let t = (0, at.c)(12),
    { checked: n, disabled: r, kind: i, onChange: a } = e,
    o;
  t[0] === i
    ? (o = t[1])
    : ((o = (0, Q.jsx)(Ne, { className: `size-5 text-secondary`, kind: i })),
      (t[0] = i),
      (t[1] = o));
  let s = Oe[i],
    c;
  t[2] === s
    ? (c = t[3])
    : ((c = (0, Q.jsx)(`span`, {
        className: `select-none`,
        children: (0, Q.jsx)(v, { ...s }),
      })),
      (t[2] = s),
      (t[3] = c));
  let l;
  t[4] !== n || t[5] !== r || t[6] !== a
    ? ((l = (e) =>
        (0, Q.jsx)(de, { ...e, checked: n, disabled: r, onChange: a })),
      (t[4] = n),
      (t[5] = r),
      (t[6] = a),
      (t[7] = l))
    : (l = t[7]);
  let u;
  return (
    t[8] !== o || t[9] !== c || t[10] !== l
      ? ((u = (0, Q.jsx)(b, { icon: o, label: c, control: l })),
        (t[8] = o),
        (t[9] = c),
        (t[10] = l),
        (t[11] = u))
      : (u = t[11]),
    u
  );
}
function Ue(e) {
  let t = (0, at.c)(9),
    { checked: n, disabled: r, onChange: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Q.jsx)(`p`, {
        className: `font-medium text-default`,
        children: (0, Q.jsx)(v, {
          id: `settings.browserUse.profileImport.windowsChrome.title`,
          defaultMessage: `Administrator approval required`,
          description: `Title for the Windows Chrome browser import consent notice`,
        }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(`p`, {
        className: `text-codex-description`,
        children: (0, Q.jsx)(v, {
          id: `settings.browserUse.profileImport.windowsChrome.description`,
          defaultMessage: `Windows protects Chrome cookies and passwords with App-Bound Encryption, so ChatGPT also needs administrator approval`,
          description: `Description for the Windows Chrome browser import consent notice`,
        }),
      })),
      (t[1] = o))
    : (o = t[1]);
  let s;
  t[2] !== n || t[3] !== r || t[4] !== i
    ? ((s = (0, Q.jsx)(D, { checked: n, disabled: r, onCheckedChange: i })),
      (t[2] = n),
      (t[3] = r),
      (t[4] = i),
      (t[5] = s))
    : (s = t[5]);
  let c;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Q.jsx)(`span`, {
        children: (0, Q.jsx)(v, {
          id: `settings.browserUse.profileImport.windowsChrome.consent`,
          defaultMessage: `I understand the app will request administrator approval to import this Chrome data`,
          description: `Consent label for elevated Windows Chrome browser data import`,
        }),
      })),
      (t[6] = c))
    : (c = t[6]);
  let l;
  return (
    t[7] === s
      ? (l = t[8])
      : ((l = (0, Q.jsxs)(`div`, {
          className: `flex flex-col gap-2 rounded-lg border border-primary-outline bg-text/[0.025] p-3 text-sm`,
          children: [
            a,
            o,
            (0, Q.jsxs)(`label`, {
              className: `relative flex cursor-interaction items-start gap-2`,
              children: [s, c],
            }),
          ],
        })),
        (t[7] = s),
        (t[8] = l)),
    l
  );
}
function We(e) {
  let t = (0, at.c)(142),
    {
      activeImportRequest: r,
      cookieAccessFailureMessage: i,
      importCookies: a,
      importExtensions: o,
      importHistory: s,
      importPasswords: c,
      isImporting: l,
      revealedImportResultRowCount: f,
      showCloseBrowserGuidance: p,
      result: m,
      onDone: _,
      onRetry: y,
    } = e,
    b = l || f != null,
    x = b ? c : m?.passwords != null,
    S = b ? a : m?.cookies != null,
    C = b ? s : m?.history != null,
    w = b ? o : m?.extensions != null,
    T = l && x && (r?.importPasswords ?? c),
    E = l && S && (r?.importCookies ?? a),
    D = l && C && (r?.importHistory ?? s),
    ee = l && w && (r?.importExtensions ?? o),
    re = m?.cookies?.status === `failed_to_copy`,
    O;
  t[0] !== m || t[1] !== S
    ? ((O = S && m != null && (m.cookies == null || q(m.cookies))),
      (t[0] = m),
      (t[1] = S),
      (t[2] = O))
    : (O = t[2]);
  let k = O,
    ae =
      k &&
      ((m?.cookies?.imported ?? 0) > 0 ||
        (m?.cookies?.status === `partial-success` &&
          m.cookies.imported == null)),
    oe =
      ae &&
      m?.cookies?.error == null &&
      (m?.cookies?.status === `success` ||
        m?.cookies?.status === `partial-success`),
    se = m?.passwords,
    ce = m?.passwords?.profile,
    le = m?.passwords?.account,
    A,
    j,
    N,
    P,
    F,
    I,
    ue,
    de,
    L,
    fe,
    R,
    z;
  if (
    t[3] !== k ||
    t[4] !== T ||
    t[5] !== m ||
    t[6] !== w ||
    t[7] !== C ||
    t[8] !== x ||
    t[9] !== se ||
    t[10] !== ce ||
    t[11] !== le
  ) {
    let e = [se, ce, le],
      n = x && m != null && (m.passwords == null || e.some(q)),
      r = e.some(Ze),
      i = n && e.some(_e);
    de = i && (e.some(Xe) || e.some(Ye)) && e.every(Je);
    let a;
    (t[24] !== m || t[25] !== C
      ? ((a = C && m != null && (m.history == null || q(m.history))),
        (t[24] = m),
        (t[25] = C),
        (t[26] = a))
      : (a = t[26]),
      (I = a),
      (ue =
        I &&
        (m?.history?.imported ?? 0) > 0 &&
        m?.history?.status === `success`));
    let o;
    (t[27] !== m || t[28] !== w
      ? ((o = w && m != null && (m.extensions == null || q(m.extensions))),
        (t[27] = m),
        (t[28] = w),
        (t[29] = o))
      : (o = t[29]),
      (j = o),
      (N = w && (m?.extensions?.skippedInvalid ?? 0) > 0),
      (F = k || n || I || j));
    let s = F || N,
      c;
    (t[30] === m
      ? (c = t[31])
      : ((c = m != null && ge(m)), (t[30] = m), (t[31] = c)),
      (P = c),
      (A = s && !P),
      t[32] !== r || t[33] !== n || t[34] !== i
        ? ((L = n
            ? (0, Q.jsx)($e, { accessFailed: r, partiallyFailed: i })
            : void 0),
          (t[32] = r),
          (t[33] = n),
          (t[34] = i),
          (t[35] = L))
        : (L = t[35]),
      (fe = T),
      (R = `passwords`),
      (z = e.some(_e)),
      (t[3] = k),
      (t[4] = T),
      (t[5] = m),
      (t[6] = w),
      (t[7] = C),
      (t[8] = x),
      (t[9] = se),
      (t[10] = ce),
      (t[11] = le),
      (t[12] = A),
      (t[13] = j),
      (t[14] = N),
      (t[15] = P),
      (t[16] = F),
      (t[17] = I),
      (t[18] = ue),
      (t[19] = de),
      (t[20] = L),
      (t[21] = fe),
      (t[22] = R),
      (t[23] = z));
  } else
    ((A = t[12]),
      (j = t[13]),
      (N = t[14]),
      (P = t[15]),
      (F = t[16]),
      (I = t[17]),
      (ue = t[18]),
      (de = t[19]),
      (L = t[20]),
      (fe = t[21]),
      (R = t[22]),
      (z = t[23]));
  let pe;
  t[36] !== de ||
  t[37] !== x ||
  t[38] !== L ||
  t[39] !== fe ||
  t[40] !== R ||
  t[41] !== z
    ? ((pe = {
        failureMessage: L,
        importing: fe,
        kind: R,
        succeeded: z,
        visible: x,
        warning: de,
      }),
      (t[36] = de),
      (t[37] = x),
      (t[38] = L),
      (t[39] = fe),
      (t[40] = R),
      (t[41] = z),
      (t[42] = pe))
    : (pe = t[42]);
  let B;
  t[43] !== re ||
  t[44] !== i ||
  t[45] !== k ||
  t[46] !== ae ||
  t[47] !== m ||
  t[48] !== p
    ? ((B =
        m != null && k
          ? (0, Q.jsx)(Qe, {
              accessFailed: re,
              showCloseBrowserGuidance: p,
              message: i,
              partiallyFailed: ae,
              source: m.source,
            })
          : void 0),
      (t[43] = re),
      (t[44] = i),
      (t[45] = k),
      (t[46] = ae),
      (t[47] = m),
      (t[48] = p),
      (t[49] = B))
    : (B = t[49]);
  let me = m?.cookies,
    V;
  t[50] === me ? (V = t[51]) : ((V = _e(me)), (t[50] = me), (t[51] = V));
  let H;
  t[52] !== oe || t[53] !== E || t[54] !== S || t[55] !== B || t[56] !== V
    ? ((H = {
        failureMessage: B,
        importing: E,
        kind: `cookies`,
        succeeded: V,
        visible: S,
        warning: oe,
      }),
      (t[52] = oe),
      (t[53] = E),
      (t[54] = S),
      (t[55] = B),
      (t[56] = V),
      (t[57] = H))
    : (H = t[57]);
  let U;
  t[58] === I
    ? (U = t[59])
    : ((U = I
        ? (0, Q.jsx)(v, {
            id: `settings.browserUse.profileImport.historyRetryGuidance`,
            defaultMessage: `Make sure Chrome is fully closed`,
            description: `Recovery guidance shown when Chrome browsing history could not be imported completely`,
          })
        : void 0),
      (t[58] = I),
      (t[59] = U));
  let he = m?.history,
    W;
  t[60] === he ? (W = t[61]) : ((W = _e(he)), (t[60] = he), (t[61] = W));
  let G;
  t[62] !== ue || t[63] !== D || t[64] !== C || t[65] !== U || t[66] !== W
    ? ((G = {
        failureMessage: U,
        importing: D,
        kind: `history`,
        succeeded: W,
        visible: C,
        warning: ue,
      }),
      (t[62] = ue),
      (t[63] = D),
      (t[64] = C),
      (t[65] = U),
      (t[66] = W),
      (t[67] = G))
    : (G = t[67]);
  let K;
  t[68] !== j || t[69] !== N || t[70] !== m?.extensions
    ? ((K = j || N ? (0, Q.jsx)(Pe, { result: m?.extensions }) : void 0),
      (t[68] = j),
      (t[69] = N),
      (t[70] = m?.extensions),
      (t[71] = K))
    : (K = t[71]);
  let ve = m?.extensions,
    ye;
  t[72] === ve ? (ye = t[73]) : ((ye = _e(ve)), (t[72] = ve), (t[73] = ye));
  let be = m?.extensions,
    xe;
  t[74] === be ? (xe = t[75]) : ((xe = _e(be)), (t[74] = be), (t[75] = xe));
  let Se;
  t[76] !== ee || t[77] !== w || t[78] !== K || t[79] !== ye || t[80] !== xe
    ? ((Se = {
        failureMessage: K,
        importing: ee,
        kind: `extensions`,
        succeeded: ye,
        visible: w,
        warning: xe,
      }),
      (t[76] = ee),
      (t[77] = w),
      (t[78] = K),
      (t[79] = ye),
      (t[80] = xe),
      (t[81] = Se))
    : (Se = t[81]);
  let Ce;
  t[82] !== H || t[83] !== G || t[84] !== Se || t[85] !== pe
    ? ((Ce = [pe, H, G, Se].filter(qe)),
      (t[82] = H),
      (t[83] = G),
      (t[84] = Se),
      (t[85] = pe),
      (t[86] = Ce))
    : (Ce = t[86]);
  let we = Ce,
    Te;
  t[87] !== P || t[88] !== l || t[89] !== we
    ? ((Te = !l && P && we.some(Ke)),
      (t[87] = P),
      (t[88] = l),
      (t[89] = we),
      (t[90] = Te))
    : (Te = t[90]);
  let Ee = Te,
    De;
  t[91] === we
    ? (De = t[92])
    : ((De = we.filter(Ge)), (t[91] = we), (t[92] = De));
  let ke = De,
    Ae = f ?? 0,
    je = ot.complete;
  l ? (je = Oe.title) : A && (je = ot.failed);
  let J;
  if (l) {
    let e = ke[Math.min(Ae, ke.length - 1)]?.kind ?? `passwords`,
      n;
    t[93] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = {
          cookies: ot.importingCookies,
          history: ot.importingHistory,
          passwords: ot.importingPasswords,
          extensions: ot.importingExtensions,
        }),
        (t[93] = n))
      : (n = t[93]);
    let r = n[e],
      i;
    (t[94] === r
      ? (i = t[95])
      : ((i = (0, Q.jsx)(v, { ...r })), (t[94] = r), (t[95] = i)),
      (J = i));
  } else if (A) {
    let e;
    (t[96] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(v, {
          id: `settings.browserUse.profileImport.failedSummary`,
          defaultMessage: `We were unable to import your browsing data`,
          description: `Description shown when every selected category of browser data fails to import`,
        })),
        (t[96] = e))
      : (e = t[96]),
      (J = e));
  } else if (P) {
    let e;
    (t[97] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(v, {
          id: `settings.browserUse.profileImport.completeDescription`,
          defaultMessage: `Your data is now available in the built-in browser`,
          description: `Description shown after browser data import completes`,
        })),
        (t[97] = e))
      : (e = t[97]),
      (J = e));
  } else {
    let e;
    (t[98] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(v, {
          id: `settings.browserUse.profileImport.noDataDescription`,
          defaultMessage: `No browser data was available to import`,
          description: `Description shown when browser profile import finds no available data in any selected category`,
        })),
        (t[98] = e))
      : (e = t[98]),
      (J = e));
  }
  let Me;
  t[99] === je
    ? (Me = t[100])
    : ((Me = (0, Q.jsx)(M, {
        asChild: !0,
        children: (0, Q.jsx)(`h2`, {
          className: `sr-only`,
          children: (0, Q.jsx)(v, { ...je }),
        }),
      })),
      (t[99] = je),
      (t[100] = Me));
  let Ne;
  t[101] !== Ee || t[102] !== J
    ? ((Ne =
        Ee &&
        (0, Q.jsx)(n, {
          asChild: !0,
          children: (0, Q.jsx)(`div`, { className: `sr-only`, children: J }),
        })),
      (t[101] = Ee),
      (t[102] = J),
      (t[103] = Ne))
    : (Ne = t[103]);
  let Fe;
  t[104] === je
    ? (Fe = t[105])
    : ((Fe = (0, Q.jsx)(v, { ...je })), (t[104] = je), (t[105] = Fe));
  let Y;
  t[106] !== Ee || t[107] !== J
    ? ((Y = Ee
        ? void 0
        : (0, Q.jsx)(n, {
            asChild: !0,
            children: (0, Q.jsx)(`div`, { children: J }),
          })),
      (t[106] = Ee),
      (t[107] = J),
      (t[108] = Y))
    : (Y = t[108]);
  let Ie;
  t[109] !== Fe || t[110] !== Y
    ? ((Ie = (0, Q.jsx)(u, { title: Fe, subtitle: Y })),
      (t[109] = Fe),
      (t[110] = Y),
      (t[111] = Ie))
    : (Ie = t[111]);
  let X;
  t[112] !== Me || t[113] !== Ne || t[114] !== Ie
    ? ((X = (0, Q.jsxs)(h, { children: [Me, Ne, Ie] })),
      (t[112] = Me),
      (t[113] = Ne),
      (t[114] = Ie),
      (t[115] = X))
    : (X = t[115]);
  let Le;
  t[116] !== ke || t[117] !== f || t[118] !== Ae || t[119] !== we
    ? ((Le = (0, Q.jsx)(h, {
        className: `max-h-80 overflow-y-auto`,
        children: (0, Q.jsx)(te, {
          className: `shrink-0`,
          children: we.map((e, t) => {
            let n = e.importing && Ae <= ke.indexOf(e);
            return (0, Q.jsx)(
              tt,
              {
                animationDelay: f == null ? t * 0.25 : 0,
                failureMessage: n ? void 0 : e.failureMessage,
                kind: e.kind,
                showSpinner: n,
                succeeded: e.succeeded,
                warning: e.warning,
              },
              e.kind,
            );
          }),
        }),
      })),
      (t[116] = ke),
      (t[117] = f),
      (t[118] = Ae),
      (t[119] = we),
      (t[120] = Le))
    : (Le = t[120]);
  let Re;
  t[121] !== l || t[122] !== _
    ? ((Re =
        l &&
        (0, Q.jsx)(g, {
          color: `secondary`,
          disabled: !0,
          onClick: _,
          type: `button`,
          children: (0, Q.jsx)(v, { ...ot.cancel }),
        })),
      (t[121] = l),
      (t[122] = _),
      (t[123] = Re))
    : (Re = t[123]);
  let ze;
  t[124] !== F || t[125] !== l || t[126] !== y
    ? ((ze =
        !l &&
        F &&
        y != null &&
        (0, Q.jsx)(g, {
          color: `secondary`,
          onClick: y,
          type: `button`,
          children: (0, Q.jsx)(v, { ...ot.retry }),
        })),
      (t[124] = F),
      (t[125] = l),
      (t[126] = y),
      (t[127] = ze))
    : (ze = t[127]);
  let Be = l ? ot.import : ot.done,
    Ve;
  t[128] === Be
    ? (Ve = t[129])
    : ((Ve = (0, Q.jsx)(v, { ...Be })), (t[128] = Be), (t[129] = Ve));
  let He;
  t[130] !== l || t[131] !== _ || t[132] !== Ve
    ? ((He = (0, Q.jsx)(g, {
        color: `primary`,
        disabled: l,
        loading: l,
        onClick: _,
        type: `button`,
        children: Ve,
      })),
      (t[130] = l),
      (t[131] = _),
      (t[132] = Ve),
      (t[133] = He))
    : (He = t[133]);
  let Z;
  t[134] !== Re || t[135] !== ze || t[136] !== He
    ? ((Z = (0, Q.jsx)(h, {
        children: (0, Q.jsxs)(ie, {
          className: d,
          expandSingleButton: !1,
          children: [Re, ze, He],
        }),
      })),
      (t[134] = Re),
      (t[135] = ze),
      (t[136] = He),
      (t[137] = Z))
    : (Z = t[137]);
  let Ue;
  return (
    t[138] !== X || t[139] !== Le || t[140] !== Z
      ? ((Ue = (0, Q.jsxs)(ne, { children: [X, Le, Z] })),
        (t[138] = X),
        (t[139] = Le),
        (t[140] = Z),
        (t[141] = Ue))
      : (Ue = t[141]),
    Ue
  );
}
function Ge(e) {
  let { importing: t } = e;
  return t;
}
function Ke(e) {
  let { failureMessage: t, warning: n } = e;
  return t != null && !n;
}
function qe(e) {
  let { visible: t } = e;
  return t;
}
function Je(e) {
  return (
    e?.error == null &&
    (e?.status == null ||
      e.status === `success` ||
      e.status === `missing` ||
      e.status === `partial` ||
      e.status === `partial-success`) &&
    (e?.status !== `missing` || (e.failed ?? 0) === 0)
  );
}
function Ye(e) {
  return e?.status === `partial-success` && e.imported == null;
}
function Xe(e) {
  return (e?.imported ?? 0) > 0;
}
function Ze(e) {
  return e?.status === `failed_to_copy`;
}
function Qe(e) {
  let t = (0, at.c)(7),
    {
      accessFailed: n,
      showCloseBrowserGuidance: r,
      message: i,
      partiallyFailed: a,
      source: o,
    } = e;
  if (n) {
    if (i != null) {
      let e;
      return (
        t[0] === i
          ? (e = t[1])
          : ((e = (0, Q.jsx)(Q.Fragment, { children: i })),
            (t[0] = i),
            (t[1] = e)),
        e
      );
    }
    if (!r) {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(v, {
              id: `settings.browserUse.profileImport.cookieAccessError`,
              defaultMessage: `ChatGPT couldn’t access this profile’s cookies. A device security policy may be blocking access`,
              description: `Error shown when device security may have blocked access to cookies during browser profile import`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    switch (o) {
      case `chrome`: {
        let e;
        return (
          t[3] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, Q.jsx)(v, {
                id: `settings.browserUse.profileImport.chromeCookieAccessError`,
                defaultMessage: `ChatGPT couldn’t access this profile’s cookies. Chrome may still be running in the background. Close Chrome completely and try again. A device security policy may also block access`,
                description: `Error shown when Chrome or device security may have blocked access to cookies during browser profile import`,
              })),
              (t[3] = e))
            : (e = t[3]),
          e
        );
      }
      case `atlas`: {
        let e;
        return (
          t[4] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, Q.jsx)(v, {
                id: `settings.browserUse.profileImport.atlasCookieAccessError`,
                defaultMessage: `ChatGPT couldn’t access this profile’s cookies. Atlas may still be running in the background. Close Atlas completely and try again. A device security policy may also block access`,
                description: `Error shown when Atlas or device security may have blocked access to cookies during browser profile import`,
              })),
              (t[4] = e))
            : (e = t[4]),
          e
        );
      }
    }
  }
  if (a) {
    let e;
    return (
      t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(v, {
            id: `settings.browserUse.profileImport.cookiesPartialError`,
            defaultMessage: `Some cookies couldn’t be imported`,
            description: `Error shown when some cookies could not be imported from a browser profile`,
          })),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  let s;
  return (
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, Q.jsx)(v, {
          id: `settings.browserUse.profileImport.cookiesError`,
          defaultMessage: `Cookies couldn’t be imported`,
          description: `Error shown when cookies could not be imported from a browser profile`,
        })),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
function $e(e) {
  let t = (0, at.c)(3),
    { accessFailed: n, partiallyFailed: r } = e;
  if (r) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(v, {
            id: `settings.browserUse.profileImport.passwordsPartialError`,
            defaultMessage: `Some passwords couldn’t be imported`,
            description: `Error shown when some passwords could not be imported from a browser profile`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(v, {
            id: `settings.browserUse.profileImport.passwordAccessError`,
            defaultMessage: `ChatGPT couldn’t access this profile’s passwords. A device security policy may be blocking access`,
            description: `Error shown when device security may have blocked access to passwords during browser profile import`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let i;
  return (
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, Q.jsx)(v, {
          id: `settings.browserUse.profileImport.passwordsError`,
          defaultMessage: `Passwords couldn’t be imported`,
          description: `Error shown when passwords could not be imported from a browser profile`,
        })),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function et(e) {
  let t = (0, at.c)(13),
    { profile: n } = e,
    r = n.source === `atlas` && `rounded-[22%]`,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = f(`size-4 shrink-0`, r)), (t[0] = r), (t[1] = i));
  let a;
  t[2] !== n.source || t[3] !== i
    ? ((a = (0, Q.jsx)(De, { className: i, source: n.source })),
      (t[2] = n.source),
      (t[3] = i),
      (t[4] = a))
    : (a = t[4]);
  let o;
  t[5] === n.appName
    ? (o = t[6])
    : ((o = (0, Q.jsx)(`span`, {
        className: `min-w-0 truncate text-default`,
        children: n.appName,
      })),
      (t[5] = n.appName),
      (t[6] = o));
  let s = n.profileName || n.profileDirectoryName,
    c;
  t[7] === s
    ? (c = t[8])
    : ((c = (0, Q.jsx)(`span`, {
        className: `min-w-0 truncate text-tertiary`,
        "data-tooltip-overflow-target": !0,
        children: s,
      })),
      (t[7] = s),
      (t[8] = c));
  let l;
  return (
    t[9] !== a || t[10] !== o || t[11] !== c
      ? ((l = (0, Q.jsxs)(`span`, {
          className: `flex min-w-0 flex-1 items-center gap-1.5`,
          children: [a, o, c],
        })),
        (t[9] = a),
        (t[10] = o),
        (t[11] = c),
        (t[12] = l))
      : (l = t[12]),
    l
  );
}
function tt(e) {
  let t = (0, at.c)(38),
    {
      animationDelay: n,
      failureMessage: r,
      kind: a,
      succeeded: o,
      showSpinner: c,
      warning: l,
    } = e,
    u = `browser-profile-import-${a}-result-label`,
    d = `browser-profile-import-${a}-result-description`,
    f;
  t[0] === o
    ? (f = t[1])
    : ((f = o
        ? (0, Q.jsx)(I, { className: `size-5 text-chart-green` })
        : (0, Q.jsx)(i, { className: `size-5 text-tertiary` })),
      (t[0] = o),
      (t[1] = f));
  let p = f;
  if (r != null) {
    let e;
    (t[2] === l
      ? (e = t[3])
      : ((e = l
          ? (0, Q.jsx)(be, { className: `size-5 text-warning` })
          : (0, Q.jsx)(E, { className: `size-5 text-danger` })),
        (t[2] = l),
        (t[3] = e)),
      (p = e));
  }
  let m = o || r != null,
    h;
  t[4] !== n || t[5] !== p || t[6] !== m
    ? ((h = (0, Q.jsx)(nt, { animationDelay: n, rotate: m, children: p })),
      (t[4] = n),
      (t[5] = p),
      (t[6] = m),
      (t[7] = h))
    : (h = t[7]);
  let g = h;
  if (c) {
    let e;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(s, { className: `size-5` })), (t[8] = e))
      : (e = t[8]);
    let n;
    (t[9] === u
      ? (n = t[10])
      : ((n = (0, Q.jsx)(`span`, {
          className: `inline-flex size-5 items-center justify-center`,
          "aria-labelledby": u,
          role: `status`,
          children: e,
        })),
        (t[9] = u),
        (t[10] = n)),
      (g = n));
  } else if (!o && r == null) {
    let e;
    (t[11] !== d || t[12] !== u || t[13] !== g
      ? ((e = (0, Q.jsx)(`span`, {
          className: `inline-flex size-5 items-center justify-center`,
          "aria-describedby": d,
          "aria-labelledby": u,
          role: `status`,
          children: g,
        })),
        (t[11] = d),
        (t[12] = u),
        (t[13] = g),
        (t[14] = e))
      : (e = t[14]),
      (g = e));
  }
  let _;
  if (r != null) {
    let e = l ? `text-warning` : `text-danger`,
      n = l ? `status` : `alert`,
      i;
    (t[15] !== r || t[16] !== e || t[17] !== n
      ? ((i = (0, Q.jsx)(`div`, { className: e, role: n, children: r })),
        (t[15] = r),
        (t[16] = e),
        (t[17] = n),
        (t[18] = i))
      : (i = t[18]),
      (_ = i));
  } else if (!o && !c) {
    let e;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(v, {
          id: `settings.browserUse.profileImport.noDataStatus`,
          defaultMessage: `No data was found to import`,
          description: `Visible description for a selected browser data type that has no source data available to import`,
        })),
        (t[19] = e))
      : (e = t[19]);
    let n;
    (t[20] === d
      ? (n = t[21])
      : ((n = (0, Q.jsx)(`span`, {
          id: d,
          className: `text-tertiary`,
          children: e,
        })),
        (t[20] = d),
        (t[21] = n)),
      (_ = n));
  }
  let y;
  t[22] === a
    ? (y = t[23])
    : ((y = (0, Q.jsx)(Ne, { className: `size-5 text-secondary`, kind: a })),
      (t[22] = a),
      (t[23] = y));
  let x = Oe[a],
    S;
  t[24] === x
    ? (S = t[25])
    : ((S = (0, Q.jsx)(v, { ...x })), (t[24] = x), (t[25] = S));
  let C;
  t[26] !== u || t[27] !== S
    ? ((C = (0, Q.jsx)(`span`, { id: u, children: S })),
      (t[26] = u),
      (t[27] = S),
      (t[28] = C))
    : (C = t[28]);
  let w;
  t[29] !== g || t[30] !== y || t[31] !== C
    ? ((w = (0, Q.jsx)(b, { control: g, icon: y, label: C })),
      (t[29] = g),
      (t[30] = y),
      (t[31] = C),
      (t[32] = w))
    : (w = t[32]);
  let T;
  t[33] === _
    ? (T = t[34])
    : ((T =
        _ != null &&
        (0, Q.jsx)(`div`, {
          className: `min-w-0 px-4 pb-3 text-xs leading-4 text-balance text-secondary`,
          children: _,
        })),
      (t[33] = _),
      (t[34] = T));
  let D;
  return (
    t[35] !== w || t[36] !== T
      ? ((D = (0, Q.jsxs)(`div`, { children: [w, T] })),
        (t[35] = w),
        (t[36] = T),
        (t[37] = D))
      : (D = t[37]),
    D
  );
}
function nt(e) {
  let t = (0, at.c)(22),
    { animationDelay: n, children: i, rotate: a } = e,
    o = r(),
    s;
  t[0] === a
    ? (s = t[1])
    : ((s = a
        ? [
            `scale(0.9) rotate(-14deg)`,
            `scale(1.16) rotate(6deg)`,
            `scale(0.94) rotate(-3deg)`,
            `scale(1.04) rotate(1deg)`,
            `scale(1) rotate(0deg)`,
          ]
        : [
            `scale(0.9)`,
            `scale(1.16)`,
            `scale(0.94)`,
            `scale(1.04)`,
            `scale(1)`,
          ]),
      (t[0] = a),
      (t[1] = s));
  let c = o ? `scale(1) rotate(0deg)` : s,
    l;
  t[2] === c
    ? (l = t[3])
    : ((l = { opacity: 1, transform: c }), (t[2] = c), (t[3] = l));
  let u;
  t[4] !== o || t[5] !== a
    ? ((u = !o && {
        opacity: 0,
        transform: a ? `scale(0.9) rotate(-14deg)` : `scale(0.9)`,
      }),
      (t[4] = o),
      (t[5] = a),
      (t[6] = u))
    : (u = t[6]);
  let d = o ? 0 : 0.5,
    f = o ? 0 : n,
    p;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = [0, 0.38, 0.62, 0.82, 1]), (t[7] = p))
    : (p = t[7]);
  let m;
  t[8] !== d || t[9] !== f
    ? ((m = { duration: d, delay: f, times: p, ease: `easeInOut` }),
      (t[8] = d),
      (t[9] = f),
      (t[10] = m))
    : (m = t[10]);
  let h = o ? 0 : 0.18,
    g = o ? 0 : n,
    _;
  t[11] !== g || t[12] !== h
    ? ((_ = { duration: h, delay: g }), (t[11] = g), (t[12] = h), (t[13] = _))
    : (_ = t[13]);
  let v;
  t[14] !== _ || t[15] !== m
    ? ((v = { transform: m, opacity: _ }),
      (t[14] = _),
      (t[15] = m),
      (t[16] = v))
    : (v = t[16]);
  let y;
  return (
    t[17] !== i || t[18] !== v || t[19] !== l || t[20] !== u
      ? ((y = (0, Q.jsx)(ee.span, {
          className: `inline-flex`,
          animate: l,
          initial: u,
          transition: v,
          "aria-hidden": `true`,
          children: i,
        })),
        (t[17] = i),
        (t[18] = v),
        (t[19] = l),
        (t[20] = u),
        (t[21] = y))
      : (y = t[21]),
    y
  );
}
function rt(e) {
  return `${e.source}:${e.profilePath}`;
}
function it(e) {
  let t = e.profileName || e.profileDirectoryName;
  return `${e.appName} ${t}`;
}
var at, Q, ot;
function st() {
  return (st = e(() => {
    ((at = R()),
      y(),
      re(),
      me(),
      x(),
      S(),
      U(),
      z(),
      ae(),
      fe(),
      p(),
      F(),
      T(),
      V(),
      B(),
      O(),
      ye(),
      H(),
      c(),
      W(),
      o(),
      ke(),
      Le(),
      je(),
      J(),
      K(),
      (Q = N()),
      (ot = a({
        cancel: {
          id: `settings.browserUse.profileImport.cancel`,
          defaultMessage: `Cancel`,
          description: `Button that closes the browser data import dialog`,
        },
        complete: {
          id: `settings.browserUse.profileImport.complete`,
          defaultMessage: `Import complete`,
          description: `Title shown after browser data import completes`,
        },
        done: {
          id: `settings.browserUse.profileImport.done`,
          defaultMessage: `Done`,
          description: `Button that closes the browser data import dialog`,
        },
        failed: {
          id: `settings.browserUse.profileImport.failed`,
          defaultMessage: `Import failed`,
          description: `Title shown when browser data import fails`,
        },
        import: {
          id: `settings.browserUse.profileImport.import`,
          defaultMessage: `Import`,
          description: `Button that starts importing browser data`,
        },
        importingCookies: {
          id: `settings.browserUse.profileImport.importingCookies`,
          defaultMessage: `Importing cookies…`,
          description: `Progress description shown while cookies are being imported from a browser profile`,
        },
        importingHistory: {
          id: `settings.browserUse.profileImport.importingHistory`,
          defaultMessage: `Importing browsing history…`,
          description: `Progress description shown while browsing history is being imported from a browser profile`,
        },
        importingPasswords: {
          id: `settings.browserUse.profileImport.importingPasswords`,
          defaultMessage: `Importing saved passwords…`,
          description: `Progress description shown while saved passwords are being imported from a browser profile`,
        },
        importingExtensions: {
          id: `settings.browserUse.profileImport.importingExtensions`,
          defaultMessage: `Importing extensions…`,
          description: `Progress description shown while Chrome extensions, pins, and permissions are being imported`,
        },
        retry: {
          id: `settings.browserUse.profileImport.retry`,
          defaultMessage: `Retry`,
          description: `Button that retries browser data import`,
        },
      })));
  }))();
}
function ct(e) {
  let n = (0, mt.c)(105),
    { entryPoint: r, flowId: i, onClose: a, service: o } = e,
    s = ue(l),
    [c, u] = (0, $.useState)(``),
    [d, f] = (0, $.useState)(!0),
    [p, m] = (0, $.useState)(!0),
    [h, g] = (0, $.useState)(!0),
    [_, v] = (0, $.useState)(!1),
    [y, b] = (0, $.useState)(null),
    x = ce(t, `2982604767`),
    [S, w] = (0, $.useState)(void 0),
    [T, E] = (0, $.useState)(null),
    D = (0, $.useRef)(`before-attempt`),
    ee = (0, $.useRef)(!1),
    te = (0, $.useRef)(`close-button`),
    ne = (0, $.useRef)(!1),
    re = (0, $.useRef)(!1),
    O = (0, $.useRef)(null),
    ie;
  n[0] === o ? (ie = n[1]) : ((ie = Me(o, !0)), (n[0] = o), (n[1] = ie));
  let k = j(ie),
    ae;
  n[2] === o
    ? (ae = n[3])
    : ((ae = (e) => {
        let { request: t } = e;
        return o.importBrowserProfile(t);
      }),
      (n[2] = o),
      (n[3] = ae));
  let oe, le;
  n[4] !== r || n[5] !== s
    ? ((oe = (e, t) => {
        let { context: n, request: i } = t;
        ((D.current = `after-request-error`), Ce(s, r, i, n));
      }),
      (le = async (e, t) => {
        let { context: n, previousResult: i, request: a, startedAt: o } = t;
        D.current = `after-result`;
        let c =
            i == null
              ? e
              : {
                  ...i,
                  ...e,
                  cookies: dt(i.cookies, e.cookies),
                  passwords: dt(i.passwords, e.passwords),
                  history: dt(i.history, e.history),
                  extensions: dt(i.extensions, e.extensions),
                },
          l = ge(c);
        (l && s.set(he, !0), ge(e) && s.set(ve, Date.now()), Ce(s, r, a, n, e));
        let u = [
          a.importPasswords,
          a.importCookies,
          a.importHistory,
          a.importExtensions,
        ].filter(lt).length;
        if (!l) {
          w({ result: c, revealedRowCount: u });
          return;
        }
        w({ result: c, revealedRowCount: 0 });
        let d = Math.max(0, gt - (performance.now() - o));
        await Promise.all(
          Array.from({ length: u }, async (e, t) => {
            let n = d + t * _t;
            (n > 0 &&
              (await new Promise((e) => {
                setTimeout(e, n);
              })),
              w({ result: c, revealedRowCount: t + 1 }));
          }),
        );
      }),
      (n[4] = r),
      (n[5] = s),
      (n[6] = oe),
      (n[7] = le))
    : ((oe = n[6]), (le = n[7]));
  let A;
  n[8] !== ae || n[9] !== oe || n[10] !== le
    ? ((A = { mutationFn: ae, onError: oe, onSuccess: le }),
      (n[8] = ae),
      (n[9] = oe),
      (n[10] = le),
      (n[11] = A))
    : (A = n[11]);
  let M = C(A),
    N = k.data,
    P;
  n[12] !== N || n[13] !== c
    ? ((P = N?.find((e) => pt(e) === c) ?? N?.[0] ?? null),
      (n[12] = N),
      (n[13] = c),
      (n[14] = P))
    : (P = n[14]);
  let F = P,
    I = F != null && d,
    de = F != null && p,
    L = F?.source === `chrome` && h,
    fe = x && F?.source === `chrome` && F.hasExtensions != null,
    R = fe && _,
    z =
      typeof document < `u` &&
      document.documentElement.dataset.codexOs === `win32`,
    pe =
      z ||
      (typeof document < `u` &&
        document.documentElement.dataset.codexOs === `darwin`),
    B = z && F?.source === `chrome` && (I || de),
    me;
  n[15] === F
    ? (me = n[16])
    : ((me = F ? pt(F) : null), (n[15] = F), (n[16] = me));
  let V = me,
    H = V != null && T === V,
    U;
  n[17] !== M.isError || n[18] !== M.variables || n[19] !== S?.result
    ? ((U =
        M.isError && M.variables != null
          ? {
              source: M.variables.request.source,
              profilePath: M.variables.request.profilePath,
              ...(M.variables.request.importCookies === !1
                ? {}
                : { cookies: { ...S?.result.cookies, status: `failed` } }),
              ...(M.variables.request.importPasswords === !1
                ? {}
                : { passwords: { ...S?.result.passwords, status: `failed` } }),
              ...(M.variables.request.importHistory === !0
                ? {
                    history: {
                      discovered: 0,
                      imported: 0,
                      skippedExisting: 0,
                      skippedInvalid: 0,
                      failed: 0,
                      ...S?.result.history,
                      status: `failed`,
                    },
                  }
                : {}),
              ...(M.variables.request.importExtensions === !0
                ? { extensions: { ...S?.result.extensions, status: `failed` } }
                : {}),
            }
          : null),
      (n[17] = M.isError),
      (n[18] = M.variables),
      (n[19] = S?.result),
      (n[20] = U))
    : (U = n[20]);
  let W = U,
    G;
  n[21] !== W || n[22] !== M.data || n[23] !== M.isError || n[24] !== S?.result
    ? ((G =
        M.isError && W != null
          ? { ...S?.result, ...W }
          : (S?.result ?? M.data)),
      (n[21] = W),
      (n[22] = M.data),
      (n[23] = M.isError),
      (n[24] = S?.result),
      (n[25] = G))
    : (G = n[25]);
  let K = G,
    q = K ?? null,
    _e;
  n[26] !== r ||
  n[27] !== i ||
  n[28] !== M.isPending ||
  n[29] !== s ||
  n[30] !== F?.source
    ? ((_e = (e) => {
        ee.current ||
          ((ee.current = !0),
          Se(s, r, {
            flowId: i,
            attemptIndex: O.current?.context.attemptIndex,
            source:
              O.current?.request.source ?? (re.current ? `chrome` : F?.source),
            windowsChromeAdminApprovalNoticeRequired:
              O.current?.context.windowsChromeAdminApprovalNoticeRequired ??
              re.current,
            windowsChromeAdminApprovalNoticeAcknowledged:
              O.current?.context.windowsChromeAdminApprovalNoticeAcknowledged ??
              ne.current,
            exitState: M.isPending ? void 0 : D.current,
            dismissalReason: e,
          }));
      }),
      (n[26] = r),
      (n[27] = i),
      (n[28] = M.isPending),
      (n[29] = s),
      (n[30] = F?.source),
      (n[31] = _e))
    : (_e = n[31]);
  let ye = _e,
    be,
    Ee;
  (n[32] !== V || n[33] !== r || n[34] !== i || n[35] !== B || n[36] !== s
    ? ((be = () => {
        B && V != null && !re.current && ((re.current = !0), xe(s, r, i));
      }),
      (Ee = [V, r, i, B, s]),
      (n[32] = V),
      (n[33] = r),
      (n[34] = i),
      (n[35] = B),
      (n[36] = s),
      (n[37] = be),
      (n[38] = Ee))
    : ((be = n[37]), (Ee = n[38])),
    (0, $.useEffect)(be, Ee));
  let De;
  n[39] !== M.isPending || n[40] !== ye || n[41] !== a
    ? ((De = (e) => {
        M.isPending || (ye(e), a());
      }),
      (n[39] = M.isPending),
      (n[40] = ye),
      (n[41] = a),
      (n[42] = De))
    : (De = n[42]);
  let Oe = De,
    ke;
  n[43] !== r ||
  n[44] !== i ||
  n[45] !== H ||
  n[46] !== M ||
  n[47] !== B ||
  n[48] !== s
    ? ((ke = (e, n, a) => {
        if (e.importExtensions === !0 && !s.get(t, `2982604767`)) return;
        let o = {
          flowId: i,
          attemptIndex: (O.current?.context.attemptIndex ?? 0) + 1,
          windowsChromeAdminApprovalNoticeRequired:
            n?.windowsChromeAdminApprovalNoticeRequired ?? B,
          windowsChromeAdminApprovalNoticeAcknowledged:
            n?.windowsChromeAdminApprovalNoticeAcknowledged ?? H,
        };
        ((O.current = {
          context: o,
          previousResult: a,
          request: e,
          startedAt: performance.now(),
        }),
          w(a == null ? void 0 : { result: a, revealedRowCount: 0 }),
          M.reset(),
          we(s, r, e, o),
          M.mutate(O.current));
      }),
      (n[43] = r),
      (n[44] = i),
      (n[45] = H),
      (n[46] = M),
      (n[47] = B),
      (n[48] = s),
      (n[49] = ke))
    : (ke = n[49]);
  let Ae = ke,
    je;
  n[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = {
        onEscapeKeyDown: () => {
          te.current = `escape-key`;
        },
        onPointerDownOutside: () => {
          te.current = `backdrop`;
        },
      }),
      (n[50] = je))
    : (je = n[50]);
  let J;
  n[51] === Oe
    ? (J = n[52])
    : ((J = (e) => {
        e || Oe(te.current);
      }),
      (n[51] = Oe),
      (n[52] = J));
  let Ne = !M.isPending && q == null,
    Pe = M.variables?.request,
    Fe = y != null,
    Y;
  n[53] === K ? (Y = n[54]) : ((Y = void 0), (n[53] = K), (n[54] = Y));
  let Ie = S?.revealedRowCount,
    X = y?.profile ?? F,
    Le;
  n[55] !== Oe || n[56] !== y || n[57] !== q
    ? ((Le = () => {
        y == null
          ? Oe(q == null ? `secondary-button` : `done-button`)
          : b(null);
      }),
      (n[55] = Oe),
      (n[56] = y),
      (n[57] = q),
      (n[58] = Le))
    : (Le = n[58]);
  let ze;
  n[59] !== V || n[60] !== r || n[61] !== i || n[62] !== s
    ? ((ze = (e) => {
        (e && !ne.current && ((ne.current = !0), Te(s, r, i)), E(e ? V : null));
      }),
      (n[59] = V),
      (n[60] = r),
      (n[61] = i),
      (n[62] = s),
      (n[63] = ze))
    : (ze = n[63]);
  let Be;
  n[64] !== y ||
  n[65] !== I ||
  n[66] !== R ||
  n[67] !== L ||
  n[68] !== de ||
  n[69] !== B ||
  n[70] !== F ||
  n[71] !== Ae
    ? ((Be = () => {
        if (y != null) {
          (Ae({ ...y.request, allowUnverifiedExtensions: !0 }), b(null));
          return;
        }
        if (F == null) return;
        let e = ut(F, I, de, L, R, B);
        e.importExtensions ? b({ profile: F, request: e }) : Ae(e);
      }),
      (n[64] = y),
      (n[65] = I),
      (n[66] = R),
      (n[67] = L),
      (n[68] = de),
      (n[69] = B),
      (n[70] = F),
      (n[71] = Ae),
      (n[72] = Be))
    : (Be = n[72]);
  let Ve;
  n[73] !== q || n[74] !== Ae
    ? ((Ve =
        q == null
          ? void 0
          : () => {
              let e = O.current;
              if (e != null) {
                let t = [
                    q.passwords,
                    q.passwords?.profile,
                    q.passwords?.account,
                  ],
                  n = {
                    ...e.request,
                    importCookies:
                      e.request.importCookies !== !1 && ft(q.cookies),
                    importPasswords:
                      e.request.importPasswords !== !1 && ft(...t),
                    importHistory:
                      e.request.importHistory === !0 && ft(q.history),
                    importExtensions:
                      e.request.importExtensions === !0 && ft(q.extensions),
                  };
                (n.importCookies || delete n.cookieDomainAllowlist,
                  Ae(n, e.context, q));
              }
            }),
      (n[73] = q),
      (n[74] = Ae),
      (n[75] = Ve))
    : (Ve = n[75]);
  let He;
  n[76] === M
    ? (He = n[77])
    : ((He = (e) => {
        (u(pt(e)), E(null), w(void 0), M.reset());
      }),
      (n[76] = M),
      (n[77] = He));
  let Z;
  n[78] !== fe ||
  n[79] !== H ||
  n[80] !== d ||
  n[81] !== _ ||
  n[82] !== h ||
  n[83] !== M.isPending ||
  n[84] !== p ||
  n[85] !== N ||
  n[86] !== k.isError ||
  n[87] !== k.isLoading ||
  n[88] !== B ||
  n[89] !== q ||
  n[90] !== Pe ||
  n[91] !== Fe ||
  n[92] !== Y ||
  n[93] !== Ie ||
  n[94] !== X ||
  n[95] !== Le ||
  n[96] !== ze ||
  n[97] !== Be ||
  n[98] !== Ve ||
  n[99] !== He
    ? ((Z = (0, ht.jsx)(Re, {
        activeImportRequest: Pe,
        confirmExtensionImport: Fe,
        cookieAccessFailureMessage: Y,
        elevatedChromeConsent: H,
        extensionsAvailable: fe,
        importCookies: d,
        importExtensions: _,
        importHistory: h,
        importPasswords: p,
        isImporting: M.isPending,
        isLoadingProfiles: k.isLoading,
        showCloseBrowserGuidance: pe,
        profiles: N,
        profilesHaveError: k.isError,
        requiresElevatedChromeConsent: B,
        result: q,
        revealedImportResultRowCount: Ie,
        selectedProfile: X,
        onCancel: Le,
        onElevatedChromeConsentChange: ze,
        onImport: Be,
        onImportCookiesChange: f,
        onImportExtensionsChange: v,
        onImportHistoryChange: g,
        onImportPasswordsChange: m,
        onRetry: Ve,
        onSelectProfile: He,
      })),
      (n[78] = fe),
      (n[79] = H),
      (n[80] = d),
      (n[81] = _),
      (n[82] = h),
      (n[83] = M.isPending),
      (n[84] = p),
      (n[85] = N),
      (n[86] = k.isError),
      (n[87] = k.isLoading),
      (n[88] = B),
      (n[89] = q),
      (n[90] = Pe),
      (n[91] = Fe),
      (n[92] = Y),
      (n[93] = Ie),
      (n[94] = X),
      (n[95] = Le),
      (n[96] = ze),
      (n[97] = Be),
      (n[98] = Ve),
      (n[99] = He),
      (n[100] = Z))
    : (Z = n[100]);
  let Ue;
  return (
    n[101] !== J || n[102] !== Ne || n[103] !== Z
      ? ((Ue = (0, ht.jsx)(se, {
          contentProps: je,
          open: !0,
          onOpenChange: J,
          showDialogClose: Ne,
          size: `default`,
          children: Z,
        })),
        (n[101] = J),
        (n[102] = Ne),
        (n[103] = Z),
        (n[104] = Ue))
      : (Ue = n[104]),
    Ue
  );
}
function lt(e) {
  return e === !0;
}
function ut(e, t, n, r, i, a) {
  let o = {
    source: e.source,
    profilePath: e.profilePath,
    importCookies: t,
    importPasswords: n,
    importHistory: r,
    importExtensions: i,
  };
  return a ? { ...o, allowElevatedChromeDecryption: !0 } : o;
}
function dt(e, t) {
  if (t == null) return e;
  let n = e?.imported ?? 0;
  return n === 0 ? t : { ...t, imported: n + (t.imported ?? 0) };
}
function ft(...e) {
  return !e.some(_e) || e.some(q);
}
function pt(e) {
  return `${e.source}:${e.profilePath}`;
}
var mt, $, ht, gt, _t;
function vt() {
  return (vt = e(() => {
    ((mt = R()),
      oe(),
      pe(),
      P(),
      ($ = A()),
      z(),
      m(),
      w(),
      Ee(),
      st(),
      Ae(),
      K(),
      (ht = N()),
      (gt = 750),
      (_t = 500));
  }))();
}
vt();
export { ct as BrowserProfileImportDialogModal };
//# sourceMappingURL=dialog-6de7506d1210.js.map
