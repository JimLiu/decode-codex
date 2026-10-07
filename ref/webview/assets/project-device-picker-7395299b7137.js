import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  Cot as n,
  GJt as r,
  KJt as i,
  LE as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  Q3 as u,
  RDt as d,
  RE as f,
  Rin as ee,
  Sot as p,
  Y5t as m,
  _5 as h,
  cC as g,
  eln as _,
  f7t as v,
  h5 as y,
  i6 as b,
  i7t as x,
  m7t as S,
  n7t as C,
  oC as w,
  pC as T,
  q7 as E,
  sfn as D,
  vtt as O,
  y7t as k,
} from "./app-shared-122c56612a72.js";
import {
  M3 as A,
  MJt as j,
  NJt as M,
  _on as N,
  a_n as P,
  c5t as F,
  ixt as I,
  j3 as L,
  l5t as R,
  o_n as z,
  rin as B,
  rxt as V,
  tin as H,
  von as U,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as W,
  t as G,
} from "./remote-connection-editor-draft-b47fb251f601.js";
function K(e) {
  let t = (0, Z.c)(42),
    {
      selectedHostId: n,
      onSelect: r,
      remoteOnly: i,
      readOnly: a,
      disabled: o,
    } = e,
    c = i !== void 0 && i,
    l = a !== void 0 && a,
    f = o !== void 0 && o,
    p = ee(),
    { remoteConnections: m } = k(z),
    _ = A(m),
    v = B(),
    x = I(),
    S = k(R),
    C = k(d),
    T = k(U),
    E = !c && S && !x && (T === `codex` || C),
    D = v && (!x || c),
    O;
  if (t[0] !== m || t[1] !== n) {
    let e;
    (t[3] === n
      ? (e = t[4])
      : ((e = (e) => e.hostId === n), (t[3] = n), (t[4] = e)),
      (O = m.find(e)),
      (t[0] = m),
      (t[1] = n),
      (t[2] = O));
  } else O = t[2];
  let j = O;
  if (l) {
    let e;
    t[5] === n
      ? (e = t[6])
      : ((e = n === `local` ? (0, Q.jsx)(y, {}) : (0, Q.jsx)(h, {})),
        (t[5] = n),
        (t[6] = e));
    let r;
    t[7] !== j?.displayName || t[8] !== n
      ? ((r =
          n === `local`
            ? (0, Q.jsx)(s, {
                id: `projectSetup.device.thisComputer`,
                defaultMessage: `This computer`,
                description: `Label for source folders on the current computer`,
              })
            : j?.displayName),
        (t[7] = j?.displayName),
        (t[8] = n),
        (t[9] = r))
      : (r = t[9]);
    let i;
    t[10] === r
      ? (i = t[11])
      : ((i = (0, Q.jsx)(`span`, {
          className: `min-w-0 truncate`,
          children: r,
        })),
        (t[10] = r),
        (t[11] = i));
    let a;
    return (
      t[12] !== e || t[13] !== i
        ? ((a = (0, Q.jsxs)(`span`, {
            className: `flex max-w-full min-w-0 items-center gap-2 text-sm text-secondary select-none`,
            children: [e, i],
          })),
          (t[12] = e),
          (t[13] = i),
          (t[14] = a))
        : (a = t[14]),
      a
    );
  }
  let M;
  t[15] !== j?.displayName || t[16] !== n
    ? ((M =
        n === `local`
          ? (0, Q.jsx)(s, {
              id: `projectSetup.device.localPrompt`,
              defaultMessage: `Add a folder on <device>this computer</device>`,
              description: `Prompt to add source folders. The device tag highlights the selected local computer`,
              values: { device: J },
            })
          : (0, Q.jsx)(s, {
              id: `projectSetup.device.remotePrompt`,
              defaultMessage: `Add a folder on <device>{deviceName}</device>`,
              description: `Prompt to add source folders. deviceName is the selected remote computer; the device tag highlights it`,
              values: { deviceName: j?.displayName ?? ``, device: q },
            })),
      (t[15] = j?.displayName),
      (t[16] = n),
      (t[17] = M))
    : (M = t[17]);
  let N = M,
    P;
  t[18] === p
    ? (P = t[19])
    : ((P = p.formatMessage({
        id: `projectSetup.device.label`,
        defaultMessage: `Project device`,
        description: `Accessible label for selecting the computer containing project source folders`,
      })),
      (t[18] = p),
      (t[19] = P));
  let F;
  t[20] !== N || t[21] !== n
    ? ((F = (0, Q.jsx)(`span`, {
        className: `min-w-0 truncate`,
        children:
          n == null
            ? (0, Q.jsx)(s, {
                id: `projectSetup.device.choose`,
                defaultMessage: `Choose a device`,
                description: `Prompt to select a computer for project source folders`,
              })
            : N,
      })),
      (t[20] = N),
      (t[21] = n),
      (t[22] = F))
    : (F = t[22]);
  let L;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Q.jsx)(b, { className: `text-default` })), (t[23] = L))
    : (L = t[23]);
  let V;
  t[24] !== f || t[25] !== P || t[26] !== F
    ? ((V = (0, Q.jsxs)(`button`, {
        type: `button`,
        disabled: f,
        "aria-label": P,
        className: `flex max-w-full min-w-0 cursor-interaction items-center justify-center gap-1 text-sm text-secondary`,
        children: [F, L],
      })),
      (t[24] = f),
      (t[25] = P),
      (t[26] = F),
      (t[27] = V))
    : (V = t[27]);
  let H;
  t[28] !== E || t[29] !== r || t[30] !== n
    ? ((H = E
        ? (0, Q.jsx)(g.Item, {
            LeftIcon: y,
            RightIcon: n === `local` ? u : void 0,
            onSelect: () => r(`local`),
            children: (0, Q.jsx)(s, {
              id: `projectSetup.device.thisComputer`,
              defaultMessage: `This computer`,
              description: `Label for source folders on the current computer`,
            }),
          })
        : null),
      (t[28] = E),
      (t[29] = r),
      (t[30] = n),
      (t[31] = H))
    : (H = t[31]);
  let W;
  t[32] !== D || t[33] !== _ || t[34] !== r || t[35] !== n
    ? ((W = D
        ? (0, Q.jsxs)(Q.Fragment, {
            children: [
              (0, Q.jsxs)(g.Section, {
                children: [
                  (0, Q.jsx)(g.SectionLabel, {
                    children: (0, Q.jsx)(s, {
                      id: `projectSetup.device.remoteDevices`,
                      defaultMessage: `Remote devices`,
                      description: `Heading for connected remote computers in the project device menu`,
                    }),
                  }),
                  _.map((e) =>
                    (0, Q.jsx)(
                      g.Item,
                      {
                        LeftIcon: h,
                        RightIcon: n === e.hostId ? u : void 0,
                        onSelect: () => r(e.hostId),
                        children: (0, Q.jsx)(`span`, {
                          className: `min-w-0 truncate`,
                          children: e.displayName,
                        }),
                      },
                      e.hostId,
                    ),
                  ),
                  _.length === 0
                    ? (0, Q.jsx)(g.Item, {
                        disabled: !0,
                        children: (0, Q.jsx)(s, {
                          id: `workspaceRootDialog.remoteEmpty`,
                          defaultMessage: `No connected remotes`,
                          description: `Label shown when no connected remotes are available in the remote workspace path dialog`,
                        }),
                      })
                    : null,
                ],
              }),
              (0, Q.jsx)(Q.Fragment, {
                children: (0, Q.jsx)(X, { onConnected: r }),
              }),
            ],
          })
        : null),
      (t[32] = D),
      (t[33] = _),
      (t[34] = r),
      (t[35] = n),
      (t[36] = W))
    : (W = t[36]);
  let G;
  return (
    t[37] !== f || t[38] !== H || t[39] !== W || t[40] !== V
      ? ((G = (0, Q.jsxs)(w, {
          align: `center`,
          disabled: f,
          modal: !0,
          contentWidth: `menuBounded`,
          contentMaxHeight: `list`,
          triggerButton: V,
          children: [H, W],
        })),
        (t[37] = f),
        (t[38] = H),
        (t[39] = W),
        (t[40] = V),
        (t[41] = G))
      : (G = t[41]),
    G
  );
}
function q(e) {
  return (0, Q.jsx)(`span`, { className: `text-default`, children: e });
}
function J(e) {
  return (0, Q.jsx)(`span`, { className: `text-default`, children: e });
}
function Y(e) {
  let t = (0, Z.c)(8),
    { children: n, onAdd: r, disabled: i } = e,
    c = i !== void 0 && i,
    l,
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(a, { asset: p })),
      (u = (0, Q.jsx)(s, {
        id: `projectSetup.sources.add`,
        defaultMessage: `Add`,
        description: `Button that opens the folder picker for the selected project device`,
      })),
      (t[0] = l),
      (t[1] = u))
    : ((l = t[0]), (u = t[1]));
  let d;
  t[2] !== c || t[3] !== r
    ? ((d = (0, Q.jsxs)(o, {
        color: `secondary`,
        radius: `full`,
        type: `button`,
        disabled: c,
        onClick: r,
        children: [l, u],
      })),
      (t[2] = c),
      (t[3] = r),
      (t[4] = d))
    : (d = t[4]);
  let f;
  return (
    t[5] !== n || t[6] !== d
      ? ((f = (0, Q.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center justify-center gap-3 p-6 select-none`,
          children: [n, d],
        })),
        (t[5] = n),
        (t[6] = d),
        (t[7] = f))
      : (f = t[7]),
    f
  );
}
function X(e) {
  let t = (0, Z.c)(11),
    { onConnected: n } = e,
    i = S(r),
    a = C(),
    o = x(),
    c;
  t[0] !== a.hash ||
  t[1] !== a.pathname ||
  t[2] !== a.search ||
  t[3] !== a.state ||
  t[4] !== o ||
  t[5] !== n ||
  t[6] !== i
    ? ((c = () => {
        let e = `${a.pathname}${a.search}${a.hash}`;
        (i.set(M, {
          draft: G(),
          hostId: null,
          onCancel: () => {
            (i.set(M, null), o(e, { replace: !0, state: a.state }));
          },
          onConnected: (t) => {
            (n(t), i.set(M, null), o(e, { replace: !0, state: a.state }));
          },
        }),
          o(`/settings/connections/ssh/add`));
      }),
      (t[0] = a.hash),
      (t[1] = a.pathname),
      (t[2] = a.search),
      (t[3] = a.state),
      (t[4] = o),
      (t[5] = n),
      (t[6] = i),
      (t[7] = c))
    : (c = t[7]);
  let l;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(s, {
        id: `projectSetupDialog.addRemoteConnection`,
        defaultMessage: `Add remote`,
        description: `Menu item that sets up a new SSH connection while creating a remote project`,
      })),
      (t[8] = l))
    : (l = t[8]);
  let u;
  return (
    t[9] === c
      ? (u = t[10])
      : ((u = (0, Q.jsx)(g.Item, { LeftIcon: E, onSelect: c, children: l })),
        (t[9] = c),
        (t[10] = u)),
    u
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = D()),
      n(),
      v(),
      c(),
      m(),
      L(),
      t(),
      l(),
      T(),
      f(),
      O(),
      V(),
      j(),
      W(),
      H(),
      P(),
      i(),
      F(),
      N(),
      (Q = _()));
  }))();
}
export { Y as n, $ as r, K as t };
//# sourceMappingURL=project-device-picker-7395299b7137.js.map
