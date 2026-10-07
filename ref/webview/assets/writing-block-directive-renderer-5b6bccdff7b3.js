import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  RIt as t,
  VIt as n,
  eln as r,
  sfn as i,
  zIt as a,
} from "./app-shared-122c56612a72.js";
import {
  A as o,
  D as s,
  JEn as c,
  Yi as l,
  qEn as u,
} from "./app-initial-69cd8dbddec5.js";
import { n as d, t as f } from "./editable-writing-block-ddbe880393a5.js";
function p({ attributes: e, isStreaming: t, rawText: r }) {
  let i = (r ?? ``).replace(/^\r?\n/, ``).replace(/\r?\n$/, ``),
    a = n(l(e, `metadata`)),
    o = h({ content: i, metadata: a, preserveEmptySections: !t });
  return {
    bodyContent: i,
    content: o?.[0]?.content ?? i,
    emailMetadata: {
      bcc: l(e, `bcc`),
      cc: l(e, `cc`),
      recipient: l(e, `recipient`),
      subject: l(e, `subject`),
    },
    id: l(e, `id`),
    metadata: a,
    title: l(e, `title`),
    toneSections: o,
    variant: l(e, `variant`),
  };
}
function m(e) {
  return t(e);
}
function h({ content: e, metadata: t, preserveEmptySections: n = !1 }) {
  let r = u({ content: e, metadata: t, preserveEmptySections: n }),
    i = u({ content: ``, metadata: t });
  return r == null || i == null
    ? r
    : r.map((e, t) => {
        let n = i[t];
        return n == null || n.tone !== e.tone || n.id === e.id
          ? e
          : { ...e, id: n.id };
      });
}
function g() {
  return (g = e(() => {
    (c(), a());
  }))();
}
function _(e) {
  let t = (0, v.c)(29),
    {
      attributes: n,
      contentReferences: r,
      isStreaming: i,
      rawText: a,
      renderExtension: o,
      renderPersisted: c,
      testId: l,
    } = e,
    u,
    d,
    m,
    h,
    g,
    _,
    b,
    x,
    S,
    C,
    w;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== i ||
    t[3] !== a ||
    t[4] !== o ||
    t[5] !== c ||
    t[6] !== l
  ) {
    w = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      d = p({ attributes: n, isStreaming: i, rawText: a });
      let e = c?.(d);
      if (e != null) {
        w = (0, y.jsx)(y.Fragment, { children: e });
        break bb0;
      }
      ((u = f),
        (m = s(d.content, { contentReferences: r, isStreaming: i })),
        (h = void 0),
        (g = d.emailMetadata),
        (_ = !1),
        (b = o?.(d)),
        (x = l),
        (S = d.title),
        (C =
          d.toneSections?.map((e) => ({
            ...e,
            content: s(e.content, { contentReferences: r, isStreaming: i }),
          })) ?? null));
    }
    ((t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = c),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d),
      (t[9] = m),
      (t[10] = h),
      (t[11] = g),
      (t[12] = _),
      (t[13] = b),
      (t[14] = x),
      (t[15] = S),
      (t[16] = C),
      (t[17] = w));
  } else
    ((u = t[7]),
      (d = t[8]),
      (m = t[9]),
      (h = t[10]),
      (g = t[11]),
      (_ = t[12]),
      (b = t[13]),
      (x = t[14]),
      (S = t[15]),
      (C = t[16]),
      (w = t[17]));
  if (w !== Symbol.for(`react.early_return_sentinel`)) return w;
  let T;
  return (
    t[18] !== u ||
    t[19] !== d.variant ||
    t[20] !== m ||
    t[21] !== h ||
    t[22] !== g ||
    t[23] !== _ ||
    t[24] !== b ||
    t[25] !== x ||
    t[26] !== S ||
    t[27] !== C
      ? ((T = (0, y.jsx)(u, {
          content: m,
          editorKey: h,
          emailMetadata: g,
          isEditable: _,
          render: b,
          testId: x,
          title: S,
          toneSections: C,
          variant: d.variant,
        })),
        (t[18] = u),
        (t[19] = d.variant),
        (t[20] = m),
        (t[21] = h),
        (t[22] = g),
        (t[23] = _),
        (t[24] = b),
        (t[25] = x),
        (t[26] = S),
        (t[27] = C),
        (t[28] = T))
      : (T = t[28]),
    T
  );
}
var v, y;
function b() {
  return (b = e(() => {
    ((v = i()), o(), d(), g(), (y = r()));
  }))();
}
export { g as a, h as i, b as n, m as r, _ as t };
//# sourceMappingURL=writing-block-directive-renderer-5b6bccdff7b3.js.map
