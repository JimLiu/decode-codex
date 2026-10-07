import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  B2 as n,
  D$ as r,
  Din as i,
  Kpt as a,
  Nin as o,
  Oin as s,
  P$ as c,
  Rin as l,
  V2 as u,
  Xpt as d,
  ZRt as f,
  Zpt as p,
  _E as m,
  cC as h,
  cfn as g,
  e4 as _,
  eln as v,
  f7t as y,
  hE as b,
  m7t as x,
  mS as S,
  oC as C,
  pC as w,
  pS as T,
  q7 as E,
  qpt as D,
  sfn as O,
  t4 as k,
  vtt as A,
  y7t as j,
} from "./app-shared-122c56612a72.js";
import {
  Ibn as M,
  JY as N,
  Ubn as P,
  YY as F,
} from "./app-initial-69cd8dbddec5.js";
function I(e) {
  let n = (0, L.c)(22),
    { composerActions: i, open: s, onInteractOutside: c, onOpenChange: u } = e,
    f = x(r),
    p = l(),
    m = (0, R.useRef)(!1),
    g;
  n[0] === s ? (g = n[1]) : ((g = { enabled: s }), (n[0] = s), (n[1] = g));
  let { isError: _, isLoading: v } = j(M, g),
    y = C,
    b = (e) => {
      m.current &&= (e.preventDefault(), !1);
    },
    S;
  n[2] === p
    ? (S = n[3])
    : ((S = p.formatMessage({
        id: `chatgptConversations.summaryPanel.create.label`,
        defaultMessage: `Create file or site`,
        description: `Accessible label for the plus button in the Work task Outputs heading. Opens a menu to prefill a document, presentation, spreadsheet, or website request.`,
      })),
      (n[2] = p),
      (n[3] = S));
  let w;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, z.jsx)(E, {})), (n[4] = w))
    : (w = n[4]);
  let T;
  n[5] === S
    ? (T = n[6])
    : ((T = (0, z.jsx)(N.IconButton, {
        disableTooltip: !0,
        label: S,
        children: w,
      })),
      (n[5] = S),
      (n[6] = T));
  let O = B.map((e) => {
      let { kind: n, icon: r } = e,
        s = i.availableArtifactKinds.includes(n);
      return (0, z.jsx)(
        h.Item,
        {
          disabled: !s,
          leftIcon: r,
          onSelect: () => {
            s &&
              (n === `site` &&
                t(f, a, {
                  source: d.CHATGPT_SITES_SOURCE_SIDEBAR,
                  interactionType:
                    D.CHATGPT_SITES_INTERACTION_TYPE_CREATE_SITE_CLICKED,
                }),
              (m.current = i.createArtifact(n)));
          },
          children: (0, z.jsx)(o, { ...V[n] }),
        },
        n,
      );
    }),
    k;
  n[7] === v
    ? (k = n[8])
    : ((k = v
        ? (0, z.jsx)(h.Message, {
            compact: !0,
            role: `status`,
            children: (0, z.jsx)(o, {
              id: `chatgptConversations.summaryPanel.create.loading`,
              defaultMessage: `Loading apps…`,
              description: `Status in the Work output creation menu while available artifact creation apps load`,
            }),
          })
        : null),
      (n[7] = v),
      (n[8] = k));
  let A;
  n[9] !== _ || n[10] !== f
    ? ((A = _
        ? (0, z.jsx)(h.Item, {
            onSelect: () => void f.query.invalidate(M),
            children: (0, z.jsx)(o, {
              id: `chatgptConversations.summaryPanel.create.retry`,
              defaultMessage: `Retry loading apps`,
              description: `Action in the Work output creation menu to retry loading available apps after a request failed`,
            }),
          })
        : null),
      (n[9] = _),
      (n[10] = f),
      (n[11] = A))
    : (A = n[11]);
  let P;
  return (
    n[12] !== y ||
    n[13] !== c ||
    n[14] !== u ||
    n[15] !== s ||
    n[16] !== k ||
    n[17] !== A ||
    n[18] !== b ||
    n[19] !== T ||
    n[20] !== O
      ? ((P = (0, z.jsxs)(y, {
          align: `end`,
          contentWidth: `sm`,
          open: s,
          onInteractOutside: c,
          onOpenChange: u,
          onCloseAutoFocus: b,
          triggerButton: T,
          children: [O, k, A],
        })),
        (n[12] = y),
        (n[13] = c),
        (n[14] = u),
        (n[15] = s),
        (n[16] = k),
        (n[17] = A),
        (n[18] = b),
        (n[19] = T),
        (n[20] = O),
        (n[21] = P))
      : (P = n[21]),
    P
  );
}
var L, R, z, B, V;
function H() {
  return (H = e(() => {
    ((L = O()),
      p(),
      y(),
      (R = g()),
      s(),
      w(),
      A(),
      m(),
      T(),
      k(),
      u(),
      f(),
      c(),
      F(),
      P(),
      (z = v()),
      (B = [
        { kind: `document`, icon: (0, z.jsx)(_, { className: `icon-xs` }) },
        { kind: `presentation`, icon: (0, z.jsx)(b, { icon: S.presentation }) },
        { kind: `spreadsheet`, icon: (0, z.jsx)(b, { icon: S.spreadsheet }) },
        { kind: `site`, icon: (0, z.jsx)(n, { className: `icon-xs` }) },
      ]),
      (V = i({
        document: {
          id: `chatgptConversations.summaryPanel.create.document`,
          defaultMessage: `Document`,
          description: `Menu item in the Work task Outputs section that prefills the composer to create a document`,
        },
        presentation: {
          id: `chatgptConversations.summaryPanel.create.presentation`,
          defaultMessage: `Presentation`,
          description: `Menu item in the Work task Outputs section that prefills the composer to create a slide presentation`,
        },
        spreadsheet: {
          id: `chatgptConversations.summaryPanel.create.spreadsheet`,
          defaultMessage: `Spreadsheet`,
          description: `Menu item in the Work task Outputs section that prefills the composer to create a spreadsheet`,
        },
        site: {
          id: `chatgptConversations.summaryPanel.create.site`,
          defaultMessage: `Site`,
          description: `Menu item in the Work task Outputs section that prefills the composer to create a hosted website`,
        },
      })));
  }))();
}
H();
export { I as ChatGptCreateOutputMenu };
//# sourceMappingURL=create-output-menu-eb44097cf597.js.map
