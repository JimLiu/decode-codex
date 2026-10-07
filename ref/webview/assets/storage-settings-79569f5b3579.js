import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Ay as n,
  Bvt as r,
  Din as i,
  Ey as a,
  Fy as o,
  GJt as s,
  Gvt as c,
  HMt as l,
  Hcn as ee,
  KJt as u,
  ME as d,
  Nin as f,
  Oin as p,
  PE as m,
  Rin as te,
  Ty as ne,
  UPt as re,
  Ucn as h,
  Y5t as g,
  YPt as ie,
  ZRt as _,
  cfn as v,
  dYt as ae,
  eln as y,
  f7t as b,
  i7t as oe,
  iOt as x,
  l6 as se,
  m7t as ce,
  qMt as le,
  sMt as ue,
  sfn as S,
  uYt as de,
  vtt as C,
} from "./app-shared-122c56612a72.js";
import {
  FWt as fe,
  GD as w,
  JUt as T,
  PWt as E,
  WD as D,
  XS as O,
  YUt as pe,
  ZS as k,
  aO as A,
  adn as me,
  dln as j,
  fdn as M,
  iO as N,
  idn as he,
  lWt as P,
  mln as ge,
  ndn as _e,
  oWt as ve,
  odn as ye,
  rO as be,
  rdn as xe,
  sO as F,
  sdn as Se,
  uln as I,
  vln as Ce,
} from "./app-initial-69cd8dbddec5.js";
import { n as L, r as we } from "./upgrade-eligibility-1bb345315cde.js";
function R() {
  let e = (0, V.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, U.jsx)(A, {
          title: (0, U.jsx)(D, { slug: `storage` }),
          children: (0, U.jsx)(z, {}),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function z() {
  let e = (0, V.c)(67),
    r = ce(s),
    i = te(),
    a = Ce() ? `/space/files` : `/library`,
    o = oe(),
    c = le(),
    l = pe(),
    u = (0, H.useId)(),
    p;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { queryKey: [`4231797315`], queryFn: De, staleTime: 0 }),
      (e[0] = p))
    : (p = e[0]);
  let { data: m, isPending: re, isError: h, refetch: g } = ae(p),
    _ = (0, H.useRef)(!1),
    v = (0, H.useRef)(!1),
    y;
  e[1] !== h || e[2] !== r || e[3] !== m
    ? ((y = () => {
        m == null ||
          h ||
          (_.current ||
            ((_.current = !0),
            t(r, me, {
              ...I(m),
              surface: `settings_storage`,
              source: `settings_storage_page`,
            })),
          !v.current &&
            I(m).fullnessState !==
              xe.CHATGPT_FILE_LIBRARY_STORAGE_FULLNESS_STATE_NORMAL &&
            ((v.current = !0),
            t(r, Se, {
              ...I(m),
              surface: `settings_storage`,
              source: `settings_usage_summary`,
            })));
      }),
      (e[1] = h),
      (e[2] = r),
      (e[3] = m),
      (e[4] = y))
    : (y = e[4]);
  let b = (0, H.useEffectEvent)(y),
    x;
  e[5] === b
    ? (x = e[6])
    : ((x = () => {
        b();
      }),
      (e[5] = b),
      (e[6] = x));
  let S;
  if (
    (e[7] !== h || e[8] !== m
      ? ((S = [m, h]), (e[7] = h), (e[8] = m), (e[9] = S))
      : (S = e[9]),
    (0, H.useEffect)(x, S),
    re)
  ) {
    let t;
    return (
      e[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, U.jsx)(be, {})), (e[10] = t))
        : (t = e[10]),
      t
    );
  }
  if (h) {
    let t;
    e[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, U.jsx)(`p`, {
          role: `alert`,
          children: (0, U.jsx)(f, {
            id: `settings.chatGpt.storage.error`,
            defaultMessage: `Couldn't load storage usage`,
            description: `Error shown in Storage settings when the user's Library cloud storage usage could not be loaded`,
          }),
        })),
        (e[11] = t))
      : (t = e[11]);
    let n;
    e[12] === g
      ? (n = e[13])
      : ((n = () => void g()), (e[12] = g), (e[13] = n));
    let r;
    e[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, U.jsx)(f, {
          id: `settings.chatGpt.storage.retry`,
          defaultMessage: `Retry`,
          description: `Button to retry loading Library cloud storage usage in Storage settings after a request fails`,
        })),
        (e[14] = r))
      : (r = e[14]);
    let i;
    return (
      e[15] === n
        ? (i = e[16])
        : ((i = (0, U.jsxs)(`div`, {
            className: `flex flex-col items-center gap-3 py-4 text-center`,
            children: [
              t,
              (0, U.jsx)(d, { color: `secondary`, onClick: n, children: r }),
            ],
          })),
          (e[15] = n),
          (e[16] = i)),
      i
    );
  }
  let de =
      m.allowed_bytes > 0
        ? Math.min((m.used_bytes / m.allowed_bytes) * 100, 100)
        : 0,
    C;
  e[17] !== i || e[18] !== m.used_bytes
    ? ((C = B(m.used_bytes, i)),
      (e[17] = i),
      (e[18] = m.used_bytes),
      (e[19] = C))
    : (C = e[19]);
  let w = C,
    T;
  e[20] !== i || e[21] !== m.allowed_bytes
    ? ((T = B(m.allowed_bytes, i)),
      (e[20] = i),
      (e[21] = m.allowed_bytes),
      (e[22] = T))
    : (T = e[22]);
  let E = T,
    D =
      m.is_over_limit ||
      m.remaining_bytes <= 0 ||
      (m.used_bytes > 0 &&
        m.allowed_bytes > 0 &&
        m.remaining_bytes <= 1024 &&
        w === E),
    k = null;
  D
    ? (k = W.storageFull)
    : I(m).fullnessState ===
        xe.CHATGPT_FILE_LIBRARY_STORAGE_FULLNESS_STATE_ALMOST_FULL &&
      (k = W.storageAlmostFull);
  let A;
  e[23] !== c || e[24] !== m || e[25] !== k
    ? ((A = k != null && we(m) && fe(c, `library_storage_usage_settings`)),
      (e[23] = c),
      (e[24] = m),
      (e[25] = k),
      (e[26] = A))
    : (A = e[26]);
  let j = A,
    M;
  e[27] !== E || e[28] !== w
    ? ((M = (0, U.jsx)(f, {
        id: `settings.chatGpt.storage.usageSummary`,
        defaultMessage: `{used} of {allowed} used`,
        description: `Summary of used and available ChatGPT library storage`,
        values: { used: w, allowed: E },
      })),
      (e[27] = E),
      (e[28] = w),
      (e[29] = M))
    : (M = e[29]);
  let N;
  e[30] !== u || e[31] !== M
    ? ((N = (0, U.jsx)(`p`, {
        id: u,
        className: `text-sm font-semibold`,
        children: M,
      })),
      (e[30] = u),
      (e[31] = M),
      (e[32] = N))
    : (N = e[32]);
  let P;
  e[33] !== j || e[34] !== l || e[35] !== r || e[36] !== m || e[37] !== k
    ? ((P =
        k != null &&
        (0, U.jsx)(`p`, {
          className: `text-xs text-secondary`,
          children: (0, U.jsx)(f, {
            ...k,
            values: {
              upgrade: (e) =>
                j
                  ? (0, U.jsx)(`span`, {
                      className: `inline-flex`,
                      children: (0, U.jsx)(d, {
                        color: `ghostAccent`,
                        size: `inline`,
                        onClick: (e) => {
                          (t(r, ye, {
                            ...I(m),
                            surface: `settings_storage`,
                            source: `settings_usage_summary`,
                            cta: _e.CHATGPT_FILE_LIBRARY_STORAGE_CTA_UPGRADE,
                            openModalLocation: `library_storage_usage_settings`,
                          }),
                            l({
                              scope: r,
                              currentPlan:
                                m.plan_type === `free_workspace`
                                  ? ue.FREE_WORKSPACE
                                  : (ve(m.plan_type)?.pricePlan ?? null),
                              event: e,
                              chatGptContext: {
                                openModalLocation: `library_storage_usage_settings`,
                              },
                              source: `library_storage_usage_settings`,
                            }));
                        },
                        children: e,
                      }),
                    })
                  : null,
            },
          }),
        })),
      (e[33] = j),
      (e[34] = l),
      (e[35] = r),
      (e[36] = m),
      (e[37] = k),
      (e[38] = P))
    : (P = e[38]);
  let ge = m.allowed_bytes,
    F = Math.min(m.used_bytes, m.allowed_bytes),
    L = m.used_bytes > 0 && `min-w-3`,
    R = m.is_over_limit ? `bg-background-danger-solid` : `bg-text`,
    z;
  e[39] !== L || e[40] !== R
    ? ((z = ee(`h-full rounded-full`, L, R)),
      (e[39] = L),
      (e[40] = R),
      (e[41] = z))
    : (z = e[41]);
  let G = `${de}%`,
    K;
  e[42] === G ? (K = e[43]) : ((K = { width: G }), (e[42] = G), (e[43] = K));
  let q;
  e[44] !== z || e[45] !== K
    ? ((q = (0, U.jsx)(`div`, { className: z, style: K })),
      (e[44] = z),
      (e[45] = K),
      (e[46] = q))
    : (q = e[46]);
  let J;
  e[47] !== u || e[48] !== F || e[49] !== q || e[50] !== m.allowed_bytes
    ? ((J = (0, U.jsx)(`div`, {
        role: `progressbar`,
        "aria-labelledby": u,
        "aria-valuemin": 0,
        "aria-valuemax": ge,
        "aria-valuenow": F,
        className: `h-3 overflow-hidden rounded-full bg-border`,
        children: q,
      })),
      (e[47] = u),
      (e[48] = F),
      (e[49] = q),
      (e[50] = m.allowed_bytes),
      (e[51] = J))
    : (J = e[51]);
  let Y;
  e[52] !== J || e[53] !== N || e[54] !== P
    ? ((Y = (0, U.jsxs)(`section`, {
        className: `flex flex-col gap-3`,
        children: [N, P, J],
      })),
      (e[52] = J),
      (e[53] = N),
      (e[54] = P),
      (e[55] = Y))
    : (Y = e[55]);
  let X;
  e[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = (0, U.jsx)(O.Header, {
        title: (0, U.jsx)(`h2`, {
          children: (0, U.jsx)(f, {
            id: `settings.chatGpt.storage.manageStorage`,
            defaultMessage: `Manage storage`,
            description: `Heading above the Files and Images categories in Storage settings, where users manage saved Library items to free cloud storage`,
          }),
        }),
        subtitle: (0, U.jsx)(f, {
          id: `settings.chatGpt.storage.manageDescription.storage`,
          defaultMessage: `Manage your storage to free up space`,
          description: `Supporting text under Manage storage in Storage settings. Users can open file categories and delete saved items to free cloud storage, not device storage. This wording is shared when either Library or Space is enabled.`,
        }),
      })),
      (e[56] = X))
    : (X = e[56]);
  let Z;
  e[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Z = [
        { tab: `all`, image: !1, label: W.files, detail: W.filesDetail },
        { tab: `images`, image: !0, label: W.images, detail: W.imagesDetail },
      ]),
      (e[57] = Z))
    : (Z = e[57]);
  let Q;
  e[58] !== i || e[59] !== a || e[60] !== o || e[61] !== r || e[62] !== m
    ? ((Q = (0, U.jsxs)(O, {
        children: [
          X,
          (0, U.jsx)(ne, {
            children: Z.map((e) => {
              let s = m.breakdown_by_file_type.filter((t) => {
                  let { file_type: n } = t;
                  return (n === `image`) === e.image;
                }),
                c = B(s.reduce(Ee, 0), i),
                l = s.reduce(Te, 0);
              return (0, U.jsx)(
                n,
                {
                  edgeRounding: `surface`,
                  label: (0, U.jsx)(f, { ...e.label }),
                  description: (0, U.jsx)(f, {
                    ...e.detail,
                    values: { size: c, count: l },
                  }),
                  trailing: (0, U.jsx)(se, { className: `text-secondary` }),
                  onClick: () => {
                    (t(r, he, {
                      ...I(m),
                      surface: `settings_storage`,
                      source: `settings_storage_row`,
                      target: e.image ? `images` : `files`,
                    }),
                      r.get(ie).info(
                        (0, U.jsx)(f, {
                          id: `settings.chatGpt.storage.manageStorageToast`,
                          defaultMessage: `Delete files to free up storage space`,
                          description: `Notification after opening Files or Images from Storage settings. Files refers to all Library items, including images; storage is cloud storage, not device storage.`,
                        }),
                        {
                          id: `library-storage-manage-storage-guidance`,
                          variant: `successNeutral`,
                          hasCloseButton: !1,
                        },
                      ),
                      o(`${a}?tab=${e.tab}&entry_point=settings`));
                  },
                },
                e.tab,
              );
            }),
          }),
        ],
      })),
      (e[58] = i),
      (e[59] = a),
      (e[60] = o),
      (e[61] = r),
      (e[62] = m),
      (e[63] = Q))
    : (Q = e[63]);
  let $;
  return (
    e[64] !== Y || e[65] !== Q
      ? (($ = (0, U.jsxs)(`div`, {
          className: `flex flex-col gap-10`,
          children: [Y, Q],
        })),
        (e[64] = Y),
        (e[65] = Q),
        (e[66] = $))
      : ($ = e[66]),
    $
  );
}
function Te(e, t) {
  return e + t.count;
}
function Ee(e, t) {
  return e + t.used_bytes;
}
function De() {
  return r.safeGet(`/files/library/storage/usage`);
}
function B(e, t) {
  let n = [`B`, `KB`, `MB`, `GB`, `TB`],
    r = e,
    i = 0;
  for (; r >= 1024 && i < n.length - 1; ) ((r /= 1024), (i += 1));
  return `${t.formatNumber(r, Number.isInteger(r) ? { maximumFractionDigits: 0 } : { minimumSignificantDigits: 3, maximumSignificantDigits: 3 })} ${n[i]}`;
}
var V, H, U, W;
function G() {
  return (G = e(() => {
    ((V = S()),
      M(),
      de(),
      h(),
      b(),
      (H = v()),
      p(),
      g(),
      c(),
      m(),
      C(),
      re(),
      E(),
      P(),
      T(),
      ge(),
      j(),
      L(),
      _(),
      u(),
      F(),
      k(),
      N(),
      o(),
      w(),
      a(),
      l(),
      x(),
      (U = y()),
      (W = i({
        storageFull: {
          id: `settings.chatGpt.storage.fullWithUpgrade`,
          defaultMessage: `Your storage is full. <upgrade>Upgrade for more</upgrade>`,
          description: `Warning when Library cloud storage is full. The optional upgrade link opens ChatGPT pricing for more cloud file storage, not device storage.`,
        },
        storageAlmostFull: {
          id: `settings.chatGpt.storage.almostFullWithUpgrade`,
          defaultMessage: `Your storage is almost full. <upgrade>Upgrade for more</upgrade>`,
          description: `Warning when at most ten percent of Library cloud storage remains. The optional upgrade link opens ChatGPT pricing for more cloud file storage, not device storage.`,
        },
        files: {
          id: `settings.chatGpt.storage.files`,
          defaultMessage: `Files`,
          description: `ChatGPT library files storage category`,
        },
        images: {
          id: `settings.chatGpt.storage.images`,
          defaultMessage: `Images`,
          description: `ChatGPT library images storage category`,
        },
        filesDetail: {
          id: `settings.chatGpt.storage.filesDetail`,
          defaultMessage: `{size} • {count, plural, one {# file} other {# files}}`,
          description: `Secondary text for the Files category in Storage settings. Size is formatted cloud storage usage; count is the number of saved non-image Library files.`,
        },
        imagesDetail: {
          id: `settings.chatGpt.storage.imagesDetail`,
          defaultMessage: `{size} • {count, plural, one {# image} other {# images}}`,
          description: `Secondary text for the Images category in Storage settings. Size is formatted cloud storage usage; count is the number of saved Library images.`,
        },
      })));
  }))();
}
G();
export { R as ChatGptStorageSettings };
//# sourceMappingURL=storage-settings-79569f5b3579.js.map
