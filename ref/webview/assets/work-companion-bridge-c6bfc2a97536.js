import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Hpt as n,
  M$t as ee,
  Oin as r,
  P$ as i,
  Rin as a,
  UTt as o,
  Upt as s,
  WTt as te,
  XI as c,
  ZI as ne,
  _7t as l,
  cfn as u,
  f7t as d,
  m7t as f,
  m9t as p,
  sfn as m,
  tL as h,
  vYt as g,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import {
  $N as v,
  $rn as y,
  Acn as re,
  BZ as ie,
  D5t as b,
  Ecn as ae,
  GIt as x,
  HZ as S,
  Jen as C,
  KIt as w,
  LZ as T,
  Ncn as oe,
  Qrn as E,
  RZ as se,
  Ren as D,
  U5t as ce,
  Ucn as O,
  VZ as le,
  Vkn as ue,
  Wxn as k,
  YZ as A,
  bcn as j,
  eP as M,
  mzt as N,
  nQ as P,
  pzt as F,
  qen as I,
  rSn as L,
  sQ as R,
  vcn as z,
  ycn as B,
  z5t as V,
  zZ as H,
  zen as de,
} from "./app-initial-69cd8dbddec5.js";
import { a as U, t as W } from "./launch-defaults-fb7d860793f7.js";
import { l as G, r as K, s as fe, t as q } from "./prompt-chat-dc6ffbe90b0d.js";
import { r as pe, t as J } from "./template-setup-state-4ffc77a2fa62.js";
import { n as Y, t as me } from "./companion-context-e89b82177f8a.js";
function X(e) {
  let n = (0, Z.c)(36),
    {
      accountId: r,
      disableSubmit: i,
      documentType: o,
      enabled: c,
      getAdditionalUserContext: u,
      pageId: d,
      namespace: m,
      sourceId: g,
      title: v,
    } = e,
    b = f(t),
    w = a(),
    E;
  n[0] !== w || n[1] !== m
    ? ((E =
        m === `meeting_notes`
          ? w.formatMessage({
              id: `codex.page.chat.meetingPlaceholder`,
              defaultMessage: `Ask about this meeting…`,
              description: `Placeholder in the chat composer for a meeting notes Page`,
            })
          : void 0),
      (n[0] = w),
      (n[1] = m),
      (n[2] = E))
    : (E = n[2]);
  let D = E,
    O;
  n[3] === d ? (O = n[4]) : ((O = de(d)), (n[3] = d), (n[4] = O));
  let k = O,
    A = _(K),
    F;
  n[5] !== r || n[6] !== d
    ? ((F = { accountId: r, pageId: d }), (n[5] = r), (n[6] = d), (n[7] = F))
    : (F = n[7]);
  let I = l(k ? se : null, F),
    H = k ? I || (A?.accountId === r && A.pageId === d) : c,
    W;
  n[8] !== d || n[9] !== v
    ? ((W = () => v?.trim() || d), (n[8] = d), (n[9] = v), (n[10] = W))
    : (W = n[10]);
  let q = (0, Q.useEffectEvent)(W),
    J,
    Y;
  (n[11] !== r ||
  n[12] !== H ||
  n[13] !== D ||
  n[14] !== i ||
  n[15] !== o ||
  n[16] !== u ||
  n[17] !== k ||
  n[18] !== m ||
  n[19] !== d ||
  n[20] !== b ||
  n[21] !== g ||
  n[22] !== v
    ? ((J = () => {
        if (H && r != null)
          return b.watch((e) => {
            let { get: t } = e,
              n = T(e, r, d),
              a = t(K),
              s = t(M),
              c = s?.getSession(e),
              l = t(R),
              f = me({
                artifactExecution: `pages-connector`,
                documentType: o,
                pageId: d,
                pageTitle: v?.trim() || d,
                namespace: m,
                spaceContext: t(V, d),
              }),
              _ = {
                kind: `chatgpt`,
                composerPlaceholder: D,
                conversationOrigin: `tpp`,
                turnAttribution: {
                  turn_trigger: `page_prompt`,
                  origin_page_document_type: o ?? `page`,
                },
                disableSubmit: i || k,
                getAdditionalUserContext: () =>
                  [f, u?.()].filter(he).join(`

`),
                page: {
                  accountId: r,
                  pageId: d,
                  sourceId: g,
                  onRunLocationChange:
                    !k &&
                    b.value.persistentWorkspace?.key === `/space` &&
                    c?.accountId === r &&
                    c.conversationId == null &&
                    l != null &&
                    !l.hasConversation
                      ? (e, t) => {
                          if (
                            b.get(P) !== _ ||
                            b.get(C) !== r ||
                            s?.getSession(b)?.clientThreadId !==
                              c.clientThreadId ||
                            b.get(R)?.conversationId !== l.conversationId ||
                            b.get(R)?.hasConversation
                          )
                            return;
                          let n =
                              t == null
                                ? null
                                : {
                                    type: `local`,
                                    projectId: ee(
                                      h(t, b.get(te), b.get(ne)) ?? t,
                                    ),
                                  },
                            { runLocation: i } = b.get(U, n);
                          i.canChooseLocation &&
                            i.unavailableReasons[e] == null &&
                            p(b, () => {
                              (b.set(y, c.clientThreadId, n), b.set(N, e));
                            });
                        }
                      : void 0,
                },
                preferredPresentation: `compact`,
                pendingPrompt:
                  !t(pe, d) && a?.accountId === r && t(ce, a.pageId) === d
                    ? a.prompt
                    : void 0,
                onServerThreadIdChange: (e) => {
                  n != null && le(n, e);
                },
                onNewChat: k ? void 0 : () => ie(b, r, d),
                registerPromptSubmit: (e, t) => G(b, e, t),
              };
            return fe(b, _);
          });
      }),
      (Y = [r, H, D, i, o, u, k, m, d, b, g, v]),
      (n[11] = r),
      (n[12] = H),
      (n[13] = D),
      (n[14] = i),
      (n[15] = o),
      (n[16] = u),
      (n[17] = k),
      (n[18] = m),
      (n[19] = d),
      (n[20] = b),
      (n[21] = g),
      (n[22] = v),
      (n[23] = J),
      (n[24] = Y))
    : ((J = n[23]), (Y = n[24])),
    (0, Q.useLayoutEffect)(J, Y));
  let X;
  n[25] !== r || n[26] !== H || n[27] !== q || n[28] !== d || n[29] !== b
    ? ((X = () => {
        if (!H || r == null) return;
        let e = S(b, { accountId: r, pageId: d, title: q() }),
          t = b.get(R),
          n = b.get(M)?.getSession(b);
        if (
          t != null &&
          !t.hasConversation &&
          b.value.persistentWorkspace?.key === `/space` &&
          n?.accountId === r &&
          n.conversationId == null &&
          b.get(x) == null &&
          !b.get(j, t.conversationId) &&
          b.get(ae, t.conversationId) == null &&
          b.get(re, t.conversationId).length === 0 &&
          b.get(z, t.conversationId).length === 0 &&
          !b.get(B, t.conversationId) &&
          b.get(oe, t.conversationId).length === 0
        ) {
          let { projectId: e } = b.get(U, b.get(y, n.clientThreadId));
          t.projectId !== e &&
            b.set(R, { ...t, projectId: e, projectName: null });
        }
        return (
          t != null &&
            s(t.conversationId) &&
            !b.get(ue, t.conversationId) &&
            L(b, t.conversationId, `tpp`),
          e
        );
      }),
      (n[25] = r),
      (n[26] = H),
      (n[27] = q),
      (n[28] = d),
      (n[29] = b),
      (n[30] = X))
    : (X = n[30]);
  let $;
  return (
    n[31] !== r || n[32] !== H || n[33] !== d || n[34] !== b
      ? (($ = [r, H, d, b]),
        (n[31] = r),
        (n[32] = H),
        (n[33] = d),
        (n[34] = b),
        (n[35] = $))
      : ($ = n[35]),
    (0, Q.useLayoutEffect)(X, $),
    null
  );
}
function he(e) {
  return !!e;
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = m()),
      d(),
      g(),
      (Q = u()),
      r(),
      O(),
      n(),
      k(),
      A(),
      F(),
      w(),
      I(),
      Y(),
      W(),
      D(),
      J(),
      q(),
      b(),
      H(),
      c(),
      E(),
      i(),
      o(),
      v());
  }))();
}
$();
export { X as PageWorkCompanionBridge };
//# sourceMappingURL=work-companion-bridge-c6bfc2a97536.js.map
