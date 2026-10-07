import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  I1t as t,
  Nin as n,
  O$ as r,
  Oin as i,
  P$ as a,
  Rin as o,
  cfn as s,
  eln as c,
  sfn as l,
  vYt as u,
} from "./app-shared-122c56612a72.js";
import {
  QN as d,
  ZN as f,
  a9 as p,
  s9 as m,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as h,
  n as g,
  r as _,
  t as v,
} from "./local-conversation-summary-panel-artifacts-section-49e1815489c6.js";
function y(e) {
  let i = (0, b.c)(19),
    { conversationId: a, onOpenPullRequestSidePanel: s } = e,
    c = o(),
    l = (0, x.useId)(),
    [u, d] = (0, x.useState)(``),
    m;
  i[0] === c
    ? (m = i[1])
    : ((m = c.formatMessage({
        id: `restricted.aeon.outputs.search`,
        defaultMessage: `Search outputs`,
        description: `Accessible label and placeholder for searching outputs produced by this dot`,
      })),
      (i[0] = c),
      (i[1] = m));
  let h = m,
    g = `/local/${a}`,
    y;
  i[2] === g
    ? (y = i[3])
    : ((y = r({
        pathname: g,
        routeTemplate: `/local/:conversationId`,
        search: `?hostId=${t}`,
      })),
      (i[2] = g),
      (i[3] = y));
  let C, w;
  i[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, S.jsx)(n, {
        id: `codex.localConversation.outputs.title.v2`,
        defaultMessage: `Outputs`,
        description: `Title for files, documents, links, and other results produced by Codex. 'Outputs' means produced results or artifacts, not exits or audio/video ports.`,
      })),
      (w = (0, S.jsx)(_, { variant: `icon` })),
      (i[4] = C),
      (i[5] = w))
    : ((C = i[4]), (w = i[5]));
  let T;
  i[6] !== l || i[7] !== h || i[8] !== u
    ? ((T = {
        id: l,
        label: h,
        placeholder: h,
        searchQuery: u,
        onSearchQueryChange: d,
      }),
      (i[6] = l),
      (i[7] = h),
      (i[8] = u),
      (i[9] = T))
    : (T = i[9]);
  let E;
  i[10] !== s || i[11] !== u
    ? ((E = (0, S.jsx)(v, {
        isVisible: !0,
        presentation: `list`,
        searchQuery: u,
        onOpenPullRequestSidePanel: s,
      })),
      (i[10] = s),
      (i[11] = u),
      (i[12] = E))
    : (E = i[12]);
  let D;
  i[13] !== T || i[14] !== E
    ? ((D = (0, S.jsx)(`div`, {
        className: `flex h-full min-h-0 flex-col bg-surface`,
        children: (0, S.jsx)(p, {
          headerPlacement: `toolbar`,
          title: C,
          toolbarActions: w,
          search: T,
          children: E,
        }),
      })),
      (i[13] = T),
      (i[14] = E),
      (i[15] = D))
    : (D = i[15]);
  let O;
  return (
    i[16] !== y || i[17] !== D
      ? ((O = (0, S.jsx)(f, { route: y, children: D })),
        (i[16] = y),
        (i[17] = D),
        (i[18] = O))
      : (O = i[18]),
    O
  );
}
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = l()), u(), (x = s()), i(), m(), a(), d(), h(), g(), (S = c()));
  }))();
}
C();
export { y as AeonOutputsTabContent };
//# sourceMappingURL=tab-content-97463478039c.js.map
