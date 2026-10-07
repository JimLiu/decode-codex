import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BQ as t,
  FQ as n,
  GQ as r,
  HMt as i,
  IQ as a,
  JQ as o,
  KQ as s,
  LQ as c,
  Nin as l,
  Oin as u,
  PQ as ee,
  RQ as te,
  UQ as ne,
  VQ as re,
  WMt as d,
  WQ as f,
  YMt as p,
  YQ as m,
  _7t as h,
  cfn as g,
  eln as _,
  f7t as v,
  qQ as ie,
  sfn as y,
  zQ as ae,
} from "./app-shared-122c56612a72.js";
import {
  $a as b,
  A as oe,
  D as se,
  JEn as ce,
  O as le,
  Qa as x,
  YEn as ue,
  aDn as S,
  c2 as de,
  eDn as fe,
  l2 as C,
  u2 as w,
} from "./app-initial-69cd8dbddec5.js";
import { n as T, t as pe } from "./editable-writing-block-ddbe880393a5.js";
import {
  n as E,
  t as me,
} from "./writing-block-app-capabilities-9cc11163cc68.js";
import {
  a as D,
  i as he,
  n as O,
  r as k,
  t as A,
} from "./writing-block-directive-renderer-5b6bccdff7b3.js";
import {
  a as j,
  i as M,
  n as ge,
  o as _e,
  r as ve,
  t as ye,
} from "./writing-block-content-update-9701ddd686f3.js";
function N(e) {
  let t = (0, I.c)(8),
    { attributes: n, name: r, rawText: i } = e,
    a = (0, L.useContext)(x),
    o = a?.isStreaming ?? !1,
    s;
  t[0] === a
    ? (s = t[1])
    : ((s = (e) => {
        if (a == null) return null;
        let t = k(e);
        return e.variant === `slides`
          ? (0, R.jsx)(P, { id: t, context: a, directive: e })
          : (0, R.jsx)(F, { id: t, context: a, directive: e });
      }),
      (t[0] = a),
      (t[1] = s));
  let c;
  return (
    t[2] !== n || t[3] !== r || t[4] !== i || t[5] !== o || t[6] !== s
      ? ((c = (0, R.jsx)(A, {
          attributes: n,
          isStreaming: o,
          name: r,
          rawText: i,
          renderPersisted: s,
          testId: `codex-writing-block`,
        })),
        (t[2] = n),
        (t[3] = r),
        (t[4] = i),
        (t[5] = o),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function P(e) {
  let t = (0, I.c)(10),
    { id: n, context: r, directive: i } = e,
    a = d(`423161634`),
    o = p(`2470976080`),
    s;
  t[0] !== o || t[1] !== a
    ? ((s = a || o.get(`enabled`, !1)), (t[0] = o), (t[1] = a), (t[2] = s))
    : (s = t[2]);
  let c = s,
    l;
  t[3] !== i || t[4] !== c
    ? ((l = c ? i : { ...i, variant: `standard` }),
      (t[3] = i),
      (t[4] = c),
      (t[5] = l))
    : (l = t[5]);
  let u;
  return (
    t[6] !== r || t[7] !== n || t[8] !== l
      ? ((u = (0, R.jsx)(F, { id: n, context: r, directive: l })),
        (t[6] = r),
        (t[7] = n),
        (t[8] = l),
        (t[9] = u))
      : (u = t[9]),
    u
  );
}
function F(e) {
  let i = (0, I.c)(47),
    { context: u, directive: d, id: f } = e,
    p;
  i[0] !== u.conversationId || i[1] !== u.turnId || i[2] !== f
    ? ((p = ne(u.conversationId, u.turnId, f)),
      (i[0] = u.conversationId),
      (i[1] = u.turnId),
      (i[2] = f),
      (i[3] = p))
    : (p = i[3]);
  let g = p,
    _ = h(c, g),
    v = h(te, g),
    y = h(ee, g),
    b = h(n, g),
    oe = h(a, g),
    ce = h(ae, g),
    x = h(t, g),
    S = be(le(d.metadata, u), v),
    w = _ ?? se(d.bodyContent, u),
    [T, E] = (0, L.useState)(null),
    D = T?.source === w ? T.value : w,
    O = he({ content: D, metadata: S, preserveEmptySections: !u.isStreaming }),
    k = O?.[0]?.content ?? D,
    A;
  i[4] === g
    ? (A = i[5])
    : ((A = (e) => {
        o(g, e);
      }),
      (i[4] = g),
      (i[5] = A));
  let j = _e({
      isPersistenceReady: !0,
      isStreaming: u.isStreaming,
      metadata: S,
      onPersistSelection: A,
      storedActiveToneSectionId: y,
      toneSections: O,
    }),
    M = ve(j.displayedToneSections, j.activeToneSectionId),
    N = {
      metadata: ge(
        {
          ...S,
          subject: v?.subject ?? x ?? S?.subject ?? d.emailMetadata.subject,
        },
        O,
      ),
      title: d.title,
    };
  x != null &&
    v?.subject == null &&
    fe(v).length === 0 &&
    (N.metadata = { ...N.metadata, ...C(N, { isOriginal: !0 }, x) });
  let P = de(N, M),
    F = `${g}\n${j.activeToneSectionId ?? ``}`,
    [z, xe] = (0, L.useState)({ key: F, value: P }),
    Se =
      j.activeToneSectionId == null ||
      O?.some((e) => e.id === j.activeToneSectionId) === !0;
  Se && (z.key !== F || z.value !== P) && xe({ key: F, value: P });
  let B = b ?? d.emailMetadata.bcc,
    V = oe ?? d.emailMetadata.cc,
    H = ce ?? d.emailMetadata.recipient,
    U = u.isStreaming && !Se && z.key === F ? z.value : P,
    W;
  i[6] !== B || i[7] !== V || i[8] !== H || i[9] !== U || i[10] !== S
    ? ((W = {
        bcc: B,
        cc: V,
        recipient: H,
        subject: U,
        writingBlockMetadata: S,
      }),
      (i[6] = B),
      (i[7] = V),
      (i[8] = H),
      (i[9] = U),
      (i[10] = S),
      (i[11] = W))
    : (W = i[11]);
  let G = W,
    K = !u.isStreaming,
    q;
  i[12] === g
    ? (q = i[13])
    : ((q = () => {
        re(g);
      }),
      (i[12] = g),
      (i[13] = q));
  let J;
  i[14] !== g || i[15] !== E || i[16] !== w || i[17] !== O
    ? ((J = (e, t) => {
        let n = ye({ nextContent: e, toneSectionId: t, toneSections: O }),
          i =
            n.activeToneSectionId != null && n.toneSections != null
              ? ue(n.toneSections)
              : n.content;
        (E({ source: w, value: i }), r(g, i));
      }),
      (i[14] = g),
      (i[15] = E),
      (i[16] = w),
      (i[17] = O),
      (i[18] = J))
    : (J = i[18]);
  let Y;
  i[19] === g
    ? (Y = i[20])
    : ((Y = (e, t) => {
        s(g, e, t);
      }),
      (i[19] = g),
      (i[20] = Y));
  let X = (e) => {
      (M.isOriginal && ie(g, e), m(g, C(N, M, e)));
    },
    Z;
  i[21] !== u.conversationId ||
  i[22] !== u.isStreaming ||
  i[23] !== d.title ||
  i[24] !== d.variant ||
  i[25] !== g ||
  i[26] !== G ||
  i[27] !== f
    ? ((Z = (e) =>
        (0, R.jsx)(me, {
          conversationId: u.conversationId,
          context: e,
          editorKey: g,
          emailMetadata: G,
          enableAiTools: !u.isStreaming,
          isStreaming: u.isStreaming,
          onEmailMetadataChange: (e) => {
            m(g, e);
          },
          showMagicEditAction: !u.isStreaming,
          title: d.title,
          variant: d.variant,
          writingBlockId: f,
        })),
      (i[21] = u.conversationId),
      (i[22] = u.isStreaming),
      (i[23] = d.title),
      (i[24] = d.variant),
      (i[25] = g),
      (i[26] = G),
      (i[27] = f),
      (i[28] = Z))
    : (Z = i[28]);
  let Q;
  i[29] !== d.title || i[30] !== d.variant
    ? ((Q =
        d.title ??
        (d.variant === `slides`
          ? (0, R.jsx)(l, {
              id: `codex.writingBlock.slides.header.title.fallback`,
              defaultMessage: `Presentation outline`,
              description: `Fallback header title for a completed presentation outline writing block in a Codex task when the outline does not provide its own title`,
            })
          : void 0)),
      (i[29] = d.title),
      (i[30] = d.variant),
      (i[31] = Q))
    : (Q = i[31]);
  let $;
  return (
    i[32] !== d.variant ||
    i[33] !== k ||
    i[34] !== g ||
    i[35] !== G ||
    i[36] !== J ||
    i[37] !== Y ||
    i[38] !== X ||
    i[39] !== Z ||
    i[40] !== Q ||
    i[41] !== K ||
    i[42] !== q ||
    i[43] !== j.activeToneSectionId ||
    i[44] !== j.displayedToneSections ||
    i[45] !== j.selectToneSection
      ? (($ = (0, R.jsx)(pe, {
          activeToneSectionId: j.activeToneSectionId,
          content: k,
          editorKey: g,
          emailMetadata: G,
          isEditable: K,
          onBlur: q,
          onContentChange: J,
          onRecipientChange: Y,
          onSubjectChange: X,
          onToneSectionSelect: j.selectToneSection,
          render: Z,
          testId: `codex-writing-block`,
          title: Q,
          toneSections: j.displayedToneSections,
          variant: d.variant,
        })),
        (i[32] = d.variant),
        (i[33] = k),
        (i[34] = g),
        (i[35] = G),
        (i[36] = J),
        (i[37] = Y),
        (i[38] = X),
        (i[39] = Z),
        (i[40] = Q),
        (i[41] = K),
        (i[42] = q),
        (i[43] = j.activeToneSectionId),
        (i[44] = j.displayedToneSections),
        (i[45] = j.selectToneSection),
        (i[46] = $))
      : ($ = i[46]),
    $
  );
}
function be(e, t) {
  return t == null ? e : { ...e, ...t };
}
var I, L, R;
function z() {
  return (z = e(() => {
    ((I = y()),
      w(),
      S(),
      ce(),
      v(),
      (L = g()),
      u(),
      i(),
      f(),
      T(),
      j(),
      E(),
      M(),
      D(),
      O(),
      b(),
      oe(),
      (R = _()));
  }))();
}
z();
export { N as CodexWritingBlockDirectiveRenderer };
//# sourceMappingURL=codex-writing-block-directive-renderer-272f0183ecaa.js.map
