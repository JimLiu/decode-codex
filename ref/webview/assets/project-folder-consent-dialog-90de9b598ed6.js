import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  US as c,
  YS as l,
  ZS as u,
  eC as d,
  eln as f,
  sfn as p,
  tC as m,
} from "./app-shared-122c56612a72.js";
function h(e) {
  let o = (0, _.c)(39),
    {
      folders: s,
      hostName: l,
      explicitlyUntrusted: f,
      onConfirm: p,
      onClose: m,
    } = e,
    h;
  o[0] === m
    ? (h = o[1])
    : ((h = (e) => {
        e || m();
      }),
      (o[0] = m),
      (o[1] = h));
  let y;
  o[2] === p
    ? (y = o[3])
    : ((y = (e) => {
        (e.preventDefault(), p());
      }),
      (o[2] = p),
      (o[3] = y));
  let b;
  o[4] !== f || o[5] !== s.length
    ? ((b = (0, v.jsx)(n, {
        titleClassName: `text-center`,
        title: (0, v.jsx)(d, {
          className: `contents`,
          children: f
            ? (0, v.jsx)(a, {
                id: `projectSetup.consent.untrustedTitle`,
                defaultMessage: `{count, plural, one {This folder is marked untrusted} other {These folders are marked untrusted}}`,
                values: { count: s.length },
                description: `Title explaining that the listed folders are explicitly marked untrusted in configuration`,
              })
            : (0, v.jsx)(a, {
                id: `projectSetup.consent.title`,
                defaultMessage: `{count, plural, one {Trust this folder?} other {Trust these folders?}}`,
                values: { count: s.length },
                description: `Title asking consent before adding one or more project folders`,
              }),
        }),
      })),
      (o[4] = f),
      (o[5] = s.length),
      (o[6] = b))
    : (b = o[6]);
  let x;
  o[7] === l
    ? (x = o[8])
    : ((x =
        l != null &&
        (0, v.jsx)(`p`, { className: `break-all select-text`, children: l })),
      (o[7] = l),
      (o[8] = x));
  let S;
  o[9] !== f || o[10] !== s || o[11] !== l
    ? ((S =
        (!f || s.length > 1 || l != null) &&
        (0, v.jsx)(`ul`, {
          className: `flex flex-col select-text`,
          children: s.map(g),
        })),
      (o[9] = f),
      (o[10] = s),
      (o[11] = l),
      (o[12] = S))
    : (S = o[12]);
  let C;
  o[13] !== f || o[14] !== s.length
    ? ((C = (0, v.jsx)(t, {
        children: f
          ? (0, v.jsx)(a, {
              id: `projectSetup.consent.untrustedDescription`,
              defaultMessage: `{count, plural, one {This folder is marked untrusted in config.toml. ChatGPT will keep it restricted and will not run project code automatically.} other {These folders are marked untrusted in config.toml. ChatGPT will keep them restricted and will not run project code automatically.}}`,
              values: { count: s.length },
              description: `Explains that explicitly untrusted folders retain their restrictions when opened`,
            })
          : (0, v.jsx)(a, {
              id: `projectSetup.consent.description`,
              defaultMessage: `{count, plural, one {ChatGPT can read, edit, and execute files here. Folder settings can also run code automatically, even without a model request. Continue only if you trust these files.} other {ChatGPT can read, edit, and run files in these folders. Folder settings can also run code automatically, even without a model request. Continue only if you trust every folder listed.}}`,
              values: { count: s.length },
              description: `Explains the implications of consenting to use the listed project folders, including automatic code execution`,
            }),
      })),
      (o[13] = f),
      (o[14] = s.length),
      (o[15] = C))
    : (C = o[15]);
  let w;
  o[16] !== x || o[17] !== S || o[18] !== C
    ? ((w = (0, v.jsxs)(`div`, {
        className: `flex flex-col gap-4 text-center text-secondary`,
        children: [x, S, C],
      })),
      (o[16] = x),
      (o[17] = S),
      (o[18] = C),
      (o[19] = w))
    : (w = o[19]);
  let T;
  o[20] !== b || o[21] !== w
    ? ((T = (0, v.jsxs)(`div`, {
        className: `flex flex-col gap-4`,
        children: [b, w],
      })),
      (o[20] = b),
      (o[21] = w),
      (o[22] = T))
    : (T = o[22]);
  let E;
  o[23] !== f || o[24] !== s.length
    ? ((E = (0, v.jsx)(i, {
        className: `justify-center`,
        color: `primary`,
        size: `large`,
        type: `submit`,
        children: f
          ? (0, v.jsx)(a, {
              id: `projectSetup.consent.openRestricted`,
              defaultMessage: `Open restricted`,
              description: `Continue opening explicitly untrusted project folders while keeping their restrictions`,
            })
          : (0, v.jsx)(a, {
              id: `projectSetup.consent.confirm`,
              defaultMessage: `{count, plural, one {Trust folder} other {Trust folders}}`,
              values: { count: s.length },
              description: `Confirm consent and continue adding the listed project folders`,
            }),
      })),
      (o[23] = f),
      (o[24] = s.length),
      (o[25] = E))
    : (E = o[25]);
  let D;
  o[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, v.jsx)(a, {
        id: `projectSetup.consent.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel adding project folders without granting consent`,
      })),
      (o[26] = D))
    : (D = o[26]);
  let O;
  o[27] === m
    ? (O = o[28])
    : ((O = (0, v.jsx)(i, {
        className: `justify-center`,
        color: `outlineGhost`,
        size: `large`,
        onClick: m,
        type: `button`,
        children: D,
      })),
      (o[27] = m),
      (o[28] = O));
  let k;
  o[29] !== O || o[30] !== E
    ? ((k = (0, v.jsxs)(r, { className: `gap-3`, children: [E, O] })),
      (o[29] = O),
      (o[30] = E),
      (o[31] = k))
    : (k = o[31]);
  let A;
  o[32] !== k || o[33] !== y || o[34] !== T
    ? ((A = (0, v.jsxs)(c, {
        className: `select-none`,
        as: `form`,
        size: `viewport`,
        onSubmit: y,
        children: [T, k],
      })),
      (o[32] = k),
      (o[33] = y),
      (o[34] = T),
      (o[35] = A))
    : (A = o[35]);
  let j;
  return (
    o[36] !== h || o[37] !== A
      ? ((j = (0, v.jsx)(u, {
          open: !0,
          size: `feature`,
          variant: `chatgpt`,
          onOpenChange: h,
          children: A,
        })),
        (o[36] = h),
        (o[37] = A),
        (o[38] = j))
      : (j = o[38]),
    j
  );
}
function g(e) {
  return (0, v.jsx)(`li`, { className: `break-all`, children: e }, e);
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = p()), o(), s(), m(), l(), (v = f()));
  }))();
}
y();
export { h as ProjectFolderConsentDialog };
//# sourceMappingURL=project-folder-consent-dialog-90de9b598ed6.js.map
