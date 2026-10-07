import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
import {
  B as i,
  N as a,
  Z as o,
  ft as s,
  rt as c,
  tt as l,
  yt as u,
} from "./dist-83074df72a1b.js";
import { n as d, r as f } from "./text-file-editor-extensions-ed65cc323b6a.js";
function p(e) {
  let t = (0, y.c)(39),
    {
      id: n,
      ariaLabel: r,
      autoFocus: i,
      disabled: o,
      hostId: l,
      onChange: u,
      onSave: f,
      placeholder: p,
      showSource: C,
      value: w,
    } = e,
    [T, E] = (0, b.useState)(null),
    D;
  t[0] === w
    ? (D = t[1])
    : ((D = () =>
        w.match(/\r\n?|\n/)?.[0] ??
        `
`),
      (t[0] = w),
      (t[1] = D));
  let [O] = (0, b.useState)(D),
    [k] = (0, b.useState)(v),
    A = (0, b.useRef)(null),
    j;
  t[2] !== O || t[3] !== u
    ? ((j = (e) => {
        u(
          e.replaceAll(
            `
`,
            O,
          ),
        );
      }),
      (t[2] = O),
      (t[3] = u),
      (t[4] = j))
    : (j = t[4]);
  let M = (0, b.useEffectEvent)(j),
    N = (0, b.useEffectEvent)(f),
    P;
  t[5] !== i || t[6] !== k || t[7] !== M || t[8] !== w
    ? ((P = (e) => {
        let t = new a({
          parent: e,
          doc: w,
          extensions: [
            k.of([]),
            a.updateListener.of((e) => {
              e.transactions.some(_) && M(e.state.doc.toString());
            }),
          ],
        });
        return (
          t.scrollDOM.classList.add(`justify-center`),
          (A.current = t),
          i && t.focus(),
          () => {
            ((A.current = null), t.destroy());
          }
        );
      }),
      (t[5] = i),
      (t[6] = k),
      (t[7] = M),
      (t[8] = w),
      (t[9] = P))
    : (P = t[9]);
  let F = (0, b.useEffectEvent)(P),
    I;
  t[10] !== T || t[11] !== F
    ? ((I = () => {
        if (T != null) return F(T);
      }),
      (t[10] = T),
      (t[11] = F),
      (t[12] = I))
    : (I = t[12]);
  let L;
  (t[13] === T ? (L = t[14]) : ((L = [T]), (t[13] = T), (t[14] = L)),
    (0, b.useLayoutEffect)(I, L));
  let R;
  t[15] !== r ||
  t[16] !== k ||
  t[17] !== o ||
  t[18] !== l ||
  t[19] !== n ||
  t[20] !== N ||
  t[21] !== p ||
  t[22] !== C
    ? ((R = () => {
        A.current?.dispatch({
          effects: k.reconfigure([
            ...d({
              fileKind: C ? `plain-text` : `markdown`,
              onChange: g,
              onSave: N,
              onSelectionChange: h,
              onSelectionStart: m,
              originHostId: l,
              placeholderText: p,
            }),
            c.readOnly.of(o),
            a.editable.of(!o),
            a.contentAttributes.of({
              class: `w-full max-w-(--thread-content-max-width)`,
              id: n,
              "aria-label": r,
              "aria-multiline": `true`,
              "aria-disabled": String(o),
            }),
          ]),
        });
      }),
      (t[15] = r),
      (t[16] = k),
      (t[17] = o),
      (t[18] = l),
      (t[19] = n),
      (t[20] = N),
      (t[21] = p),
      (t[22] = C),
      (t[23] = R))
    : (R = t[23]);
  let z;
  (t[24] !== r ||
  t[25] !== k ||
  t[26] !== T ||
  t[27] !== o ||
  t[28] !== l ||
  t[29] !== n ||
  t[30] !== p ||
  t[31] !== C
    ? ((z = [r, k, T, o, l, n, p, C]),
      (t[24] = r),
      (t[25] = k),
      (t[26] = T),
      (t[27] = o),
      (t[28] = l),
      (t[29] = n),
      (t[30] = p),
      (t[31] = C),
      (t[32] = z))
    : (z = t[32]),
    (0, b.useLayoutEffect)(R, z));
  let B;
  t[33] === w
    ? (B = t[34])
    : ((B = () => {
        let e = A.current;
        e != null &&
          e.state.doc.toString() !==
            w.replaceAll(
              /\r\n?/g,
              `
`,
            ) &&
          e.dispatch({
            changes: { from: 0, to: e.state.doc.length, insert: w },
            annotations: [S.of(!0), s.addToHistory.of(!1)],
          });
      }),
      (t[33] = w),
      (t[34] = B));
  let V;
  (t[35] !== T || t[36] !== w
    ? ((V = [T, w]), (t[35] = T), (t[36] = w), (t[37] = V))
    : (V = t[37]),
    (0, b.useLayoutEffect)(B, V));
  let H;
  return (
    t[38] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((H = (0, x.jsx)(`div`, {
          ref: E,
          className: `h-full min-h-0 w-full`,
        })),
        (t[38] = H))
      : (H = t[38]),
    H
  );
}
function m() {}
function h() {}
function g() {}
function _(e) {
  return e.docChanged && !e.annotation(S);
}
function v() {
  return new l();
}
var y, b, x, S;
function C() {
  return (C = e(() => {
    ((y = r()), u(), i(), (b = t()), f(), (x = n()), (S = o.define()));
  }))();
}
C();
export { p as AgentsMdEditor };
//# sourceMappingURL=agents-md-editor-cf5c175d8eb9.js.map
