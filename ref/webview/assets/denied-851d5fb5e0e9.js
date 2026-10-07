import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gvt as r,
  KJt as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  Y5t as l,
  _7t as u,
  cfn as d,
  dYt as f,
  eln as p,
  f7t as m,
  fz as h,
  hz as g,
  i7t as _,
  ikt as v,
  lkt as y,
  m7t as b,
  mkt as x,
  n7t as S,
  pz as C,
  rz as w,
  sfn as T,
  skt as E,
  uYt as D,
  ukt as O,
  y7t as k,
} from "./app-shared-122c56612a72.js";
import {
  $qt as A,
  D5t as j,
  G5t as M,
  GV as N,
  Jen as P,
  Mqt as F,
  Q5t as I,
  Qqt as L,
  WV as R,
  Yen as z,
  atn as B,
  jqt as V,
  otn as ee,
  s7t as te,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as ne,
  n as re,
  r as ie,
  t as ae,
} from "./recipient-invitation-c038882ed35a.js";
import { a as oe, c as se, o as ce } from "./state-23564e76f3cf.js";
function H(e) {
  let t = (0, W.c)(21),
    { target: n, invitationId: r, children: i, onAccepted: a, viewOnly: o } = e,
    s = o !== void 0 && o,
    c = k(v),
    l = k(y),
    u = k(E),
    d = k(s ? g : h);
  if (!u || d === `loading`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, K.jsx)(L, {})), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (d !== `enabled` || c == null || l == null) {
    let e;
    return (
      t[1] !== i || t[2] !== r || t[3] !== s
        ? ((e = r == null ? i : (0, K.jsx)(U, { viewOnly: s })),
          (t[1] = i),
          (t[2] = r),
          (t[3] = s),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let f;
  t[5] !== c ||
  t[6] !== r ||
  t[7] !== n.id ||
  t[8] !== n.kind ||
  t[9] !== l ||
  t[10] !== s
    ? ((f = JSON.stringify([c, l, n.kind, n.id, r, s])),
      (t[5] = c),
      (t[6] = r),
      (t[7] = n.id),
      (t[8] = n.kind),
      (t[9] = l),
      (t[10] = s),
      (t[11] = f))
    : (f = t[11]);
  let p;
  return (
    t[12] !== c ||
    t[13] !== i ||
    t[14] !== r ||
    t[15] !== a ||
    t[16] !== f ||
    t[17] !== n ||
    t[18] !== l ||
    t[19] !== s
      ? ((p = (0, K.jsx)(
          le,
          {
            target: n,
            invitationId: r,
            accountId: c,
            userId: l,
            onAccepted: a,
            viewOnly: s,
            children: i,
          },
          f,
        )),
        (t[12] = c),
        (t[13] = i),
        (t[14] = r),
        (t[15] = a),
        (t[16] = f),
        (t[17] = n),
        (t[18] = l),
        (t[19] = s),
        (t[20] = p))
      : (p = t[20]),
    p
  );
}
function le(e) {
  let r = (0, W.c)(50),
    {
      target: i,
      invitationId: a,
      accountId: o,
      userId: s,
      children: c,
      onAccepted: l,
      viewOnly: u,
    } = e,
    d = b(n),
    p = S(),
    m = _(),
    [h, x] = (0, G.useState)(!1),
    w = (0, G.useRef)(!1),
    T,
    E;
  (r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = () => (
        (w.current = !0),
        () => {
          w.current = !1;
        }
      )),
      (E = []),
      (r[0] = T),
      (r[1] = E))
    : ((T = r[0]), (E = r[1])),
    (0, G.useEffect)(T, E));
  let D;
  r[2] !== o || r[3] !== a || r[4] !== i.id || r[5] !== i.kind || r[6] !== s
    ? ((D = [`page-invitation`, o, s, i.kind, i.id, a]),
      (r[2] = o),
      (r[3] = a),
      (r[4] = i.id),
      (r[5] = i.kind),
      (r[6] = s),
      (r[7] = D))
    : (D = r[7]);
  let O;
  r[8] !== o ||
  r[9] !== a ||
  r[10] !== d ||
  r[11] !== i.id ||
  r[12] !== i.kind ||
  r[13] !== s
    ? ((O = async (e) => {
        let { signal: n } = e,
          r = z(d, o, s),
          c = AbortSignal.any([n, r.signal]);
        return (
          i.kind === `page`
            ? t.safeGet(`/pages/{page_id}/invitation`, {
                parameters: {
                  path: { page_id: i.id },
                  query: { invitation_id: a ?? void 0 },
                },
                additionalHeaders: { "ChatGPT-Account-ID": o },
                expectedErrorStatuses: [403, 404],
                signal: c,
              })
            : t.safeGet(`/spaces/v2/{space_id}/invitation`, {
                parameters: {
                  path: { space_id: i.id },
                  query: { invitation_id: a ?? void 0 },
                },
                additionalHeaders: { "ChatGPT-Account-ID": o },
                expectedErrorStatuses: [403, 404],
                signal: c,
              })
        )
          .then((e) => (c.throwIfAborted(), e))
          .finally(() => r.stop());
      }),
      (r[8] = o),
      (r[9] = a),
      (r[10] = d),
      (r[11] = i.id),
      (r[12] = i.kind),
      (r[13] = s),
      (r[14] = O))
    : (O = r[14]);
  let k;
  r[15] !== D || r[16] !== O
    ? ((k = {
        queryKey: D,
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        refetchOnMount: `always`,
        queryFn: O,
      }),
      (r[15] = D),
      (r[16] = O),
      (r[17] = k))
    : (k = r[17]);
  let { data: A, isPending: j, isError: P, refetch: F } = f(k);
  if (h) return c;
  if (j) {
    let e;
    return (
      r[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, K.jsx)(L, {})), (r[18] = e))
        : (e = r[18]),
      e
    );
  }
  if (P) {
    let e;
    return (
      r[19] !== c || r[20] !== a || r[21] !== F || r[22] !== u
        ? ((e =
            a == null
              ? c
              : (0, K.jsx)(U, { viewOnly: u, onRetry: () => void F() })),
          (r[19] = c),
          (r[20] = a),
          (r[21] = F),
          (r[22] = u),
          (r[23] = e))
        : (e = r[23]),
      e
    );
  }
  if (A == null) {
    let e;
    return (
      r[24] !== c || r[25] !== a || r[26] !== u
        ? ((e = a == null ? c : (0, K.jsx)(U, { viewOnly: u })),
          (r[24] = c),
          (r[25] = a),
          (r[26] = u),
          (r[27] = e))
        : (e = r[27]),
      e
    );
  }
  let R;
  r[28] !== a || r[29] !== m || r[30] !== u
    ? ((R = () => {
        u
          ? window.location.assign(`/`)
          : a == null
            ? x(!0)
            : m(`/space`, { replace: !0 });
      }),
      (r[28] = a),
      (r[29] = m),
      (r[30] = u),
      (r[31] = R))
    : (R = r[31]);
  let B;
  r[32] !== o ||
  r[33] !== p ||
  r[34] !== m ||
  r[35] !== l ||
  r[36] !== d ||
  r[37] !== i.id ||
  r[38] !== i.kind ||
  r[39] !== s ||
  r[40] !== u
    ? ((B = async () => {
        if (
          (await Promise.allSettled([
            ...(i.kind === `page`
              ? [
                  d.query.invalidate(M, i.id),
                  ...(u
                    ? []
                    : [d.query.invalidate(N, { type: `page`, id: i.id })]),
                ]
              : [d.query.invalidate(I, i.id)]),
            ...(u ? [] : [d.query.invalidate(te)]),
          ]),
          !w.current ||
            d.get(v) !== o ||
            d.get(y) !== s ||
            (u ? d.get(g) !== `enabled` : !d.get(C)))
        )
          return;
        (x(!0), l?.());
        let e = new URLSearchParams(p.search);
        (e.delete(`invitation_id`),
          m(
            { pathname: p.pathname, search: e.toString(), hash: p.hash },
            { replace: !0, state: p.state },
          ));
      }),
      (r[32] = o),
      (r[33] = p),
      (r[34] = m),
      (r[35] = l),
      (r[36] = d),
      (r[37] = i.id),
      (r[38] = i.kind),
      (r[39] = s),
      (r[40] = u),
      (r[41] = B))
    : (B = r[41]);
  let V;
  return (
    r[42] !== o ||
    r[43] !== A ||
    r[44] !== R ||
    r[45] !== B ||
    r[46] !== i.kind ||
    r[47] !== s ||
    r[48] !== u
      ? ((V = (0, K.jsx)(
          ue,
          {
            invitation: A,
            kind: i.kind,
            accountId: o,
            userId: s,
            viewOnly: u,
            onExit: R,
            onAccepted: B,
          },
          A.invitation_id,
        )),
        (r[42] = o),
        (r[43] = A),
        (r[44] = R),
        (r[45] = B),
        (r[46] = i.kind),
        (r[47] = s),
        (r[48] = u),
        (r[49] = V))
      : (V = r[49]),
    V
  );
}
function ue(e) {
  let t = (0, W.c)(38),
    {
      invitation: r,
      kind: i,
      accountId: a,
      userId: s,
      onAccepted: c,
      onExit: l,
      viewOnly: u,
    } = e,
    d = u !== void 0 && u,
    f = b(n),
    p = k(O),
    m;
  t[0] === r.inviter_name
    ? (m = t[1])
    : ((m = r.inviter_name?.trim()), (t[0] = r.inviter_name), (t[1] = m));
  let h = m,
    _;
  t[2] === r.inviter_email
    ? (_ = t[3])
    : ((_ = r.inviter_email?.trim()), (t[2] = r.inviter_email), (t[3] = _));
  let x = _,
    S;
  t[4] === r.resource_name
    ? (S = t[5])
    : ((S = r.resource_name?.trim()), (t[4] = r.resource_name), (t[5] = S));
  let w = S,
    T = `viewer`;
  r.role_id === `role-file-drive-entry-editor`
    ? (T = `editor`)
    : r.role_id === `role-file-drive-entry-commenter` && (T = `commenter`);
  let D =
      p.status === `allowed` &&
      `accountStructure` in p &&
      p.accountStructure === `personal` &&
      !!h &&
      !!x,
    A;
  t[6] !== a || t[7] !== f || t[8] !== s || t[9] !== d
    ? ((A = () =>
        (d ? f.get(g) === `enabled` : f.get(C)) &&
        f.get(E) &&
        f.get(v) === a &&
        f.get(y) === s),
      (t[6] = a),
      (t[7] = f),
      (t[8] = s),
      (t[9] = d),
      (t[10] = A))
    : (A = t[10]);
  let j;
  t[11] !== h || t[12] !== i || t[13] !== w || t[14] !== T
    ? ((j =
        i === `space`
          ? (0, K.jsx)(o, {
              id: `codex.pages.invitation.spaceTitle`,
              defaultMessage: `{hasInviter, select, yes {{inviter} invited you} other {You’ve been invited}} to join {hasName, select, yes {the “{name}” space} other {a space}}`,
              description: `Space invitation heading. Inviter is the sender's display name when available; name is the space title. Joining still requires explicit acceptance. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
              values: {
                hasInviter: h ? `yes` : `no`,
                inviter: h,
                hasName: w ? `yes` : `no`,
                name: w,
              },
            })
          : (0, K.jsx)(o, {
              id: `codex.pages.invitation.pageTitle`,
              defaultMessage: `{hasInviter, select, yes {{inviter} invited you} other {You’ve been invited}} to {role, select, editor {edit} commenter {comment on} other {view}} {hasName, select, yes {“{name}”} other {a page}}`,
              description: `Page invitation heading with the offered permission. Inviter is the sender's display name when available; name is the page title.`,
              values: {
                hasInviter: h ? `yes` : `no`,
                inviter: h,
                role: T,
                hasName: w ? `yes` : `no`,
                name: w,
              },
            })),
      (t[11] = h),
      (t[12] = i),
      (t[13] = w),
      (t[14] = T),
      (t[15] = j))
    : (j = t[15]);
  let M = h ? `yes` : `no`,
    N = x ? `yes` : `no`,
    P;
  t[16] !== x ||
  t[17] !== h ||
  t[18] !== i ||
  t[19] !== T ||
  t[20] !== M ||
  t[21] !== N
    ? ((P = (0, K.jsx)(o, {
        id: `codex.pages.invitation.senderDescription`,
        defaultMessage: `{hasInviter, select, yes {{inviter}{hasEmail, select, yes { ({email})} other {}} invited you} other {You’ve been invited}} to {role, select, editor {edit} commenter {comment on} other {view}} {kind, select, space {a space} other {a page}}. Only accept {kind, select, space {spaces} other {pages}} from people you know.`,
        description: `Explains the sender, offered permission, and safety guidance before accepting a page or space invitation. Inviter is a display name; email is shown beside it when available. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        values: {
          hasInviter: M,
          inviter: h,
          hasEmail: N,
          email: x,
          role: T,
          kind: i,
        },
      })),
      (t[16] = x),
      (t[17] = h),
      (t[18] = i),
      (t[19] = T),
      (t[20] = M),
      (t[21] = N),
      (t[22] = P))
    : (P = t[22]);
  let F;
  t[23] === r.inviter_name
    ? (F = t[24])
    : ((F = (0, K.jsx)(o, {
        id: `codex.pages.invitation.trust`,
        defaultMessage: `Always accept pages and spaces from {name}`,
        description: `Explicit opt-in to future Page and Space invitations from this sender; does not apply to Library files or folders. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        values: { name: r.inviter_name },
      })),
      (t[23] = r.inviter_name),
      (t[24] = F));
  let I;
  t[25] === d
    ? (I = t[26])
    : ((I = d
        ? (0, K.jsx)(o, {
            id: `pages.sharedViewer.returnToChatGPT`,
            defaultMessage: `Back to ChatGPT`,
            description: `Leave the shared Page viewer and return to the normal ChatGPT website`,
          })
        : (0, K.jsx)(o, {
            id: `codex.pages.invitation.back`,
            defaultMessage: `Back to Space`,
            description: `Return to the Space home after an unavailable invitation. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })),
      (t[25] = d),
      (t[26] = I));
  let L;
  return (
    t[27] !== a ||
    t[28] !== r ||
    t[29] !== c ||
    t[30] !== l ||
    t[31] !== P ||
    t[32] !== F ||
    t[33] !== I ||
    t[34] !== D ||
    t[35] !== A ||
    t[36] !== j
      ? ((L = (0, K.jsx)(ae, {
          invitation: r,
          accountId: a,
          canTrust: D,
          isSessionCurrent: A,
          onAccepted: c,
          onExit: l,
          title: j,
          description: P,
          trustLabel: F,
          backLabel: I,
        })),
        (t[27] = a),
        (t[28] = r),
        (t[29] = c),
        (t[30] = l),
        (t[31] = P),
        (t[32] = F),
        (t[33] = I),
        (t[34] = D),
        (t[35] = A),
        (t[36] = j),
        (t[37] = L))
      : (L = t[37]),
    L
  );
}
function U(e) {
  let t = (0, W.c)(7),
    { onRetry: n, viewOnly: r } = e,
    i = _(),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, K.jsx)(o, {
        id: `codex.pages.invitation.unavailable`,
        defaultMessage: `This invitation is unavailable`,
        description: `A Page or Space invitation could not be found or loaded for this account; reveals no resource metadata`,
      })),
      (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] !== i || t[2] !== n || t[3] !== r
    ? ((c =
        n == null
          ? !r &&
            (0, K.jsx)(a, {
              onClick: () => void i(`/space`, { replace: !0 }),
              children: (0, K.jsx)(o, {
                id: `codex.pages.invitation.back`,
                defaultMessage: `Back to Space`,
                description: `Return to the Space home after an unavailable invitation. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
              }),
            })
          : (0, K.jsx)(a, {
              onClick: n,
              children: (0, K.jsx)(o, {
                id: `codex.pages.invitation.retry`,
                defaultMessage: `Try again`,
                description: `Retry loading a Page or Space invitation after a connection failure`,
              }),
            })),
      (t[1] = i),
      (t[2] = n),
      (t[3] = r),
      (t[4] = c))
    : (c = t[4]);
  let l;
  return (
    t[5] === c
      ? (l = t[6])
      : ((l = (0, K.jsx)(V, { layout: `page`, title: s, actions: c })),
        (t[5] = c),
        (t[6] = l)),
    l
  );
}
var W, G, K;
function q() {
  return (q = e(() => {
    ((W = T()),
      D(),
      m(),
      (G = d()),
      s(),
      l(),
      x(),
      r(),
      c(),
      F(),
      A(),
      w(),
      j(),
      i(),
      re(),
      R(),
      (K = p()));
  }))();
}
function de(e) {
  let r = (0, J.c)(22),
    { target: i, accountId: a, userId: o, children: s } = e,
    c = b(n),
    l = S(),
    u;
  r[0] !== l.pathname ||
  r[1] !== l.search ||
  r[2] !== l.state?.accountSwitchReturnPath
    ? ((u =
        new URLSearchParams(l.search).get(`account_switch`) === `true` ||
        l.state?.accountSwitchReturnPath === l.pathname),
      (r[0] = l.pathname),
      (r[1] = l.search),
      (r[2] = l.state?.accountSwitchReturnPath),
      (r[3] = u))
    : (u = r[3]);
  let d = u,
    p = !d,
    m;
  r[4] !== a || r[5] !== i.id || r[6] !== i.kind || r[7] !== o
    ? ((m = [`page-link-workspace`, o, a, i.kind, i.id]),
      (r[4] = a),
      (r[5] = i.id),
      (r[6] = i.kind),
      (r[7] = o),
      (r[8] = m))
    : (m = r[8]);
  let h;
  r[9] !== a || r[10] !== c || r[11] !== i || r[12] !== o
    ? ((h = (e) => {
        let { signal: n } = e,
          r = z(c, a, o),
          s = AbortSignal.any([n, r.signal]);
        return t
          .safePost(`/pages/link-workspace`, {
            requestBody: i,
            signal: s,
            expectedErrorStatuses: [401, 403, 404, 405],
          })
          .then((e) => (s.throwIfAborted(), e))
          .finally(r.stop);
      }),
      (r[9] = a),
      (r[10] = c),
      (r[11] = i),
      (r[12] = o),
      (r[13] = h))
    : (h = r[13]);
  let g;
  r[14] !== p || r[15] !== m || r[16] !== h
    ? ((g = {
        enabled: p,
        queryKey: m,
        queryFn: h,
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (r[14] = p),
      (r[15] = m),
      (r[16] = h),
      (r[17] = g))
    : (g = r[17]);
  let { data: _ } = f(g);
  if (d) return s;
  let v;
  return (
    r[18] !== a || r[19] !== s || r[20] !== _
      ? ((v =
          _?.account_id != null && _.account_id !== a
            ? (0, Y.jsx)(ie, { accountId: _.account_id })
            : s),
        (r[18] = a),
        (r[19] = s),
        (r[20] = _),
        (r[21] = v))
      : (v = r[21]),
    v
  );
}
var J, Y;
function X() {
  return (X = e(() => {
    ((J = T()), D(), m(), l(), r(), ne(), i(), j(), (Y = p()));
  }))();
}
function fe(e) {
  let t = (0, Z.c)(17),
    { target: n, canRequestAccess: r, onRetry: i, recoverWorkspace: a } = e,
    o = a !== void 0 && a,
    s = k(oe) && r !== !1,
    c = k(P),
    l = k(y),
    u = `${s}:${l}:${c}:${n.kind}:${n.id}`,
    d;
  t[0] !== c ||
  t[1] !== s ||
  t[2] !== i ||
  t[3] !== u ||
  t[4] !== n ||
  t[5] !== l
    ? ((d = (0, $.jsx)(
        pe,
        { target: n, canRequest: s, onRetry: i, accountId: c, userId: l },
        u,
      )),
      (t[0] = c),
      (t[1] = s),
      (t[2] = i),
      (t[3] = u),
      (t[4] = n),
      (t[5] = l),
      (t[6] = d))
    : (d = t[6]);
  let f = d,
    p;
  t[7] !== i || t[8] !== f || t[9] !== n
    ? ((p = (0, $.jsx)(H, {
        target: n,
        invitationId: null,
        onAccepted: i,
        children: f,
      })),
      (t[7] = i),
      (t[8] = f),
      (t[9] = n),
      (t[10] = p))
    : (p = t[10]);
  let m = p,
    h;
  return (
    t[11] !== c || t[12] !== o || t[13] !== m || t[14] !== n || t[15] !== l
      ? ((h =
          o && c != null && l != null
            ? (0, $.jsx)(
                de,
                { target: n, accountId: c, userId: l, children: m },
                `${l}:${c}:${n.kind}:${n.id}`,
              )
            : m),
        (t[11] = c),
        (t[12] = o),
        (t[13] = m),
        (t[14] = n),
        (t[15] = l),
        (t[16] = h))
      : (h = t[16]),
    h
  );
}
function pe(e) {
  let t = (0, Z.c)(32),
    { target: r, canRequest: i, accountId: s, userId: c, onRetry: l } = e,
    d = b(n),
    f;
  t[0] !== s || t[1] !== r || t[2] !== c
    ? ((f = { accountId: s, userId: c, target: r }),
      (t[0] = s),
      (t[1] = r),
      (t[2] = c),
      (t[3] = f))
    : (f = t[3]);
  let p = u(B, f),
    [m, h] = (0, Q.useState)(`idle`),
    g;
  t[4] !== p || t[5] !== i || t[6] !== d || t[7] !== m || t[8] !== r
    ? ((g = async () => {
        i &&
          m !== `submitting` &&
          !p &&
          (h(`submitting`),
          await se(d, r)
            .then(() => h(`idle`))
            .catch(() => h(`error`)));
      }),
      (t[4] = p),
      (t[5] = i),
      (t[6] = d),
      (t[7] = m),
      (t[8] = r),
      (t[9] = g))
    : (g = t[9]);
  let _ = g,
    v;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, $.jsx)(o, {
        id: `codex.pages.accessDenied.requestAccessDescription`,
        defaultMessage: `Request access to this item or its containing space`,
        description: `Explanation on a title-free denied Page or Space screen; a request may grant access to a personal Page or to the containing Space without confirming which resource exists. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
      })),
      (t[10] = v))
    : (v = t[10]);
  let y = v;
  if (p) {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(o, {
          id: `codex.pages.accessDenied.requestAccessAccepted`,
          defaultMessage: `If this item can be shared, its owner will receive your request`,
          description: `Privacy-preserving acknowledgement after requesting access from a denied Page or Space link; the conditional wording must not confirm that the item or owner exists`,
        })),
        (t[11] = e))
      : (e = t[11]),
      (y = e));
  } else if (m === `error`) {
    let e;
    (t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(o, {
          id: `codex.pages.accessDenied.error`,
          defaultMessage: `Could not send your request. Try again.`,
          description: `Recoverable error after requesting access to a Page or Space`,
        })),
        (t[12] = e))
      : (e = t[12]),
      (y = e));
  }
  let x;
  t[13] !== p || t[14] !== i
    ? ((x =
        i && p
          ? (0, $.jsx)(o, {
              id: `codex.pages.accessDenied.requestAccessAcceptedTitle`,
              defaultMessage: `Request submitted`,
              description: `Heading acknowledging submission of an access request from a denied Page or Space link; does not confirm that the resource or owner exists, that the request was delivered, or that access was granted`,
            })
          : (0, $.jsx)(o, {
              id: `codex.pages.accessDenied.title`,
              defaultMessage: `You need access to open this link`,
              description: `Generic Page or Space denial without revealing whether the resource exists`,
            })),
      (t[13] = p),
      (t[14] = i),
      (t[15] = x))
    : (x = t[15]);
  let S;
  t[16] !== i || t[17] !== y || t[18] !== m
    ? ((S = i
        ? (0, $.jsx)(`div`, {
            role: m === `error` ? `alert` : `status`,
            children: y,
          })
        : (0, $.jsx)(o, {
            id: `codex.pages.accessDenied.askSender`,
            defaultMessage: `Ask the person who shared this link for access, then check again`,
            description: `Guidance on a denied Page or Space link when access requests are unavailable; does not confirm whether the linked resource exists`,
          })),
      (t[16] = i),
      (t[17] = y),
      (t[18] = m),
      (t[19] = S))
    : (S = t[19]);
  let C;
  t[20] !== p ||
  t[21] !== s ||
  t[22] !== i ||
  t[23] !== l ||
  t[24] !== m ||
  t[25] !== _ ||
  t[26] !== c
    ? ((C =
        i && !p
          ? (0, $.jsx)(a, {
              color: `primary`,
              size: `medium`,
              loading: m === `submitting`,
              disabled: s == null || c == null || m === `submitting`,
              onClick: () => void _(),
              children: (0, $.jsx)(o, {
                id: `codex.pages.accessDenied.requestAccess`,
                defaultMessage: `Request access`,
                description: `Button on a denied Page or Space screen asking the owner for access; the owner may choose the granted role`,
              }),
            })
          : l != null &&
            (0, $.jsx)(a, {
              color: `secondary`,
              onClick: l,
              children: (0, $.jsx)(o, {
                id: `codex.pages.accessDenied.retryOpen`,
                defaultMessage: `Check access`,
                description: `Check whether access to a previously denied Page or Space has been granted`,
              }),
            })),
      (t[20] = p),
      (t[21] = s),
      (t[22] = i),
      (t[23] = l),
      (t[24] = m),
      (t[25] = _),
      (t[26] = c),
      (t[27] = C))
    : (C = t[27]);
  let w;
  return (
    t[28] !== x || t[29] !== S || t[30] !== C
      ? ((w = (0, $.jsx)(V, {
          layout: `page`,
          title: x,
          description: S,
          actions: C,
        })),
        (t[28] = x),
        (t[29] = S),
        (t[30] = C),
        (t[31] = w))
      : (w = t[31]),
    w
  );
}
var Z, Q, $;
function me() {
  return (me = e(() => {
    ((Z = T()),
      m(),
      (Q = d()),
      s(),
      x(),
      c(),
      F(),
      q(),
      j(),
      X(),
      i(),
      ee(),
      ce(),
      ($ = p()));
  }))();
}
export { q as i, me as n, H as r, fe as t };
//# sourceMappingURL=denied-851d5fb5e0e9.js.map
