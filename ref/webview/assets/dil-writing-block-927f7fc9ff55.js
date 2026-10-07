import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import {
  A as r,
  DEn as i,
  E as a,
  EEn as o,
  mo as s,
  po as c,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as l,
  i as u,
} from "./writing-block-directive-renderer-5b6bccdff7b3.js";
import {
  r as d,
  t as f,
} from "./quick-chat-writing-block-adapter-86a0f3a88101.js";
function p(e) {
  let t = (0, m.c)(42),
    {
      contentReferenceIndex: n,
      data: r,
      isLastNodeInMessage: i,
      isStreaming: c,
      readOnly: l,
    } = e,
    d = i !== void 0 && i,
    p = l !== void 0 && l,
    g = s(),
    _,
    v,
    y,
    b,
    x,
    S,
    C,
    w,
    T;
  if (t[0] !== n || t[1] !== r || t[2] !== c || t[3] !== g) {
    T = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = o.safeParse(r);
      if (g == null || !e.success) {
        T = null;
        break bb0;
      }
      _ = e.data;
      let i = g.contentReferenceMessageIds;
      x = i?.[n] ?? g.messageId;
      let s;
      (t[13] !== n || t[14] !== i || t[15] !== x
        ? ((s = i == null ? n : i.slice(0, n).filter((e) => e === x).length),
          (t[13] = n),
          (t[14] = i),
          (t[15] = x),
          (t[16] = s))
        : (s = t[16]),
        (S = s));
      let l = g.contentReferenceMessageStatuses?.[n];
      if (
        ((C = c ?? (l == null ? g.isStreaming : l === `in_progress`)),
        (y = _.id ?? (x == null ? void 0 : `${x}:${S}`)),
        y == null)
      ) {
        T = null;
        break bb0;
      }
      (({ content: v, metadata: b } = a(_, g.contentReferences[n], C)),
        (w = u({ content: v, metadata: b, preserveEmptySections: !C })));
    }
    ((t[0] = n),
      (t[1] = r),
      (t[2] = c),
      (t[3] = g),
      (t[4] = _),
      (t[5] = v),
      (t[6] = y),
      (t[7] = b),
      (t[8] = x),
      (t[9] = S),
      (t[10] = C),
      (t[11] = w),
      (t[12] = T));
  } else
    ((_ = t[4]),
      (v = t[5]),
      (y = t[6]),
      (b = t[7]),
      (x = t[8]),
      (S = t[9]),
      (C = t[10]),
      (w = t[11]),
      (T = t[12]));
  if (T !== Symbol.for(`react.early_return_sentinel`)) return T;
  let E = w,
    D = E?.[0]?.content ?? v,
    O = _.bcc ?? void 0,
    k = _.cc ?? void 0,
    A = _.recipient ?? void 0,
    j = _.subject ?? void 0,
    M;
  t[17] !== O || t[18] !== k || t[19] !== A || t[20] !== j
    ? ((M = { bcc: O, cc: k, recipient: A, subject: j }),
      (t[17] = O),
      (t[18] = k),
      (t[19] = A),
      (t[20] = j),
      (t[21] = M))
    : (M = t[21]);
  let N = _.title ?? _.subject ?? void 0,
    P = _.variant ?? `standard`,
    F;
  t[22] !== v ||
  t[23] !== y ||
  t[24] !== b ||
  t[25] !== M ||
  t[26] !== N ||
  t[27] !== P ||
  t[28] !== D ||
  t[29] !== E
    ? ((F = {
        id: y,
        bodyContent: v,
        content: D,
        emailMetadata: M,
        metadata: b,
        title: N,
        toneSections: E,
        variant: P,
      }),
      (t[22] = v),
      (t[23] = y),
      (t[24] = b),
      (t[25] = M),
      (t[26] = N),
      (t[27] = P),
      (t[28] = D),
      (t[29] = E),
      (t[30] = F))
    : (F = t[30]);
  let I;
  t[31] !== C || t[32] !== g
    ? ((I = { ...g, isStreaming: C }), (t[31] = C), (t[32] = g), (t[33] = I))
    : (I = t[33]);
  let L;
  return (
    t[34] !== y ||
    t[35] !== d ||
    t[36] !== p ||
    t[37] !== x ||
    t[38] !== S ||
    t[39] !== F ||
    t[40] !== I
      ? ((L = (0, h.jsx)(f, {
          id: y,
          directive: F,
          index: S,
          isLastNodeInMessage: d,
          readOnly: p,
          sourceMessageId: x,
          turnContext: I,
        })),
        (t[34] = y),
        (t[35] = d),
        (t[36] = p),
        (t[37] = x),
        (t[38] = S),
        (t[39] = F),
        (t[40] = I),
        (t[41] = L))
      : (L = t[41]),
    L
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = n()), i(), c(), r(), d(), l(), (h = t()));
  }))();
}
g();
export { p as DilWritingBlock };
//# sourceMappingURL=dil-writing-block-927f7fc9ff55.js.map
