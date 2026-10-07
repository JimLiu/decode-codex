import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GJt as n,
  HS as r,
  KJt as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  WS as l,
  YS as u,
  ZS as d,
  _7t as f,
  cfn as p,
  eC as ee,
  eln as m,
  f7t as h,
  m7t as te,
  sfn as g,
  tC as ne,
  y7t as re,
} from "./app-shared-122c56612a72.js";
import { Si as _ } from "./app-initial-69cd8dbddec5.js";
import { m as ie, t as v } from "./src-fedac4a6fc4d.js";
import { n as ae, r as y } from "./plugin-skill-preview-25b58eb94492.js";
import { c as oe, l as se, t as b, u as x } from "./telemetry-996a604a8f4c.js";
function ce(e) {
  let i = (0, S.c)(68),
    { skillData: s, item: c, onClose: u, onCloseAutoFocus: p } = e,
    m = te(n),
    h;
  i[0] === c ? (h = i[1]) : ((h = se(c)), (i[0] = c), (i[1] = h));
  let { title: g, description: ne, icon: _ } = h,
    v = c.pin.artifact_id,
    {
      getSkillName: y,
      getSkillSafetyStatus: b,
      setSkillInstalled: x,
      skillDetail$: ce,
      skillSafetyConfig$: ue,
      skillsAccess$: w,
      skillsCollection$: fe,
    } = s,
    T = re(w),
    E = re(ue),
    { data: D, isError: O, isFetching: k, refetch: A } = f(ce, v),
    { data: pe } = f(fe, `installed`),
    [j, me] = (0, de.useState)(!1),
    [he, ge] = (0, de.useState)(!1),
    M;
  i[2] !== b || i[3] !== E || i[4] !== D
    ? ((M = D == null ? null : b(D, E)),
      (i[2] = b),
      (i[3] = E),
      (i[4] = D),
      (i[5] = M))
    : (M = i[5]);
  let N = M,
    P;
  i[6] !== pe || i[7] !== D?.enabled || i[8] !== v
    ? ((P = D?.enabled || pe?.some((e) => e.id === v)),
      (i[6] = pe),
      (i[7] = D?.enabled),
      (i[8] = v),
      (i[9] = P))
    : (P = i[9]);
  let F = P,
    I = T === !0 && D ? D.description : ne,
    L;
  i[10] === p
    ? (L = i[11])
    : ((L = { onCloseAutoFocus: p }), (i[10] = p), (i[11] = L));
  let R;
  i[12] === u
    ? (R = i[13])
    : ((R = (e) => {
        e || u();
      }),
      (i[12] = u),
      (i[13] = R));
  let z = T !== !0 || D == null || F || N != null,
    B;
  i[14] !== j || i[15] !== m || i[16] !== x || i[17] !== D
    ? ((B = () => {
        D == null ||
          j ||
          (me(!0),
          ge(!1),
          x(m, D, !0)
            .then((e) => {
              oe(m, e ? `success` : `failure`);
            })
            .catch((e) => {
              ((e instanceof Error && e.name === `AbortError`) ||
                oe(m, `failure`),
                ge(!0));
            })
            .finally(() => me(!1)));
      }),
      (i[14] = j),
      (i[15] = m),
      (i[16] = x),
      (i[17] = D),
      (i[18] = B))
    : (B = i[18]);
  let V;
  i[19] === F
    ? (V = i[20])
    : ((V = F
        ? (0, C.jsx)(o, {
            id: `profile.showcase.skill.installed`,
            defaultMessage: `Installed`,
            description: `Status when a showcased skill is already installed`,
          })
        : (0, C.jsx)(o, {
            id: `profile.showcase.skill.installStandalone`,
            defaultMessage: `Install skill`,
            description: `Install the standalone skill shown in the profile Showcase preview`,
          })),
      (i[19] = F),
      (i[20] = V));
  let H;
  i[21] !== j || i[22] !== z || i[23] !== B || i[24] !== V
    ? ((H = (0, C.jsx)(a, {
        color: `primary`,
        loading: j,
        disabled: z,
        onClick: B,
        children: V,
      })),
      (i[21] = j),
      (i[22] = z),
      (i[23] = B),
      (i[24] = V),
      (i[25] = H))
    : (H = i[25]);
  let U;
  i[26] !== T || i[27] !== y || i[28] !== D || i[29] !== g
    ? ((U = T === !0 && D ? y(D) : g),
      (i[26] = T),
      (i[27] = y),
      (i[28] = D),
      (i[29] = g),
      (i[30] = U))
    : (U = i[30]);
  let W;
  i[31] === U
    ? (W = i[32])
    : ((W = (0, C.jsx)(ee, {
        asChild: !0,
        children: (0, C.jsx)(`div`, {
          role: `heading`,
          "aria-level": 2,
          children: U,
        }),
      })),
      (i[31] = U),
      (i[32] = W));
  let G;
  i[33] === I
    ? (G = i[34])
    : ((G =
        I == null
          ? null
          : (0, C.jsx)(t, { className: `sr-only`, children: I })),
      (i[33] = I),
      (i[34] = G));
  let K;
  i[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, C.jsx)(o, {
        id: `common.close`,
        defaultMessage: `Close`,
        description: `Close button label`,
      })),
      (i[35] = K))
    : (K = i[35]);
  let q;
  i[36] === u
    ? (q = i[37])
    : ((q = (0, C.jsx)(l, {
        className: r,
        children: (0, C.jsx)(a, {
          color: `ghost`,
          size: `toolbar`,
          onClick: u,
          children: K,
        }),
      })),
      (i[36] = u),
      (i[37] = q));
  let J;
  i[38] === he
    ? (J = i[39])
    : ((J =
        he &&
        (0, C.jsx)(`p`, {
          role: `alert`,
          children: (0, C.jsx)(o, {
            id: `browserSkills.actionError`,
            defaultMessage: `The skill couldn't be updated. Please try again.`,
            description: `An install, approval, or try-in-chat action failed`,
          }),
        })),
      (i[38] = he),
      (i[39] = J));
  let Y;
  i[40] === T
    ? (Y = i[41])
    : ((Y =
        T === !1 &&
        (0, C.jsx)(`div`, {
          role: `alert`,
          children: (0, C.jsx)(o, {
            id: `browserSkills.unavailable`,
            defaultMessage: `Skills aren't available for this account`,
            description: `Skills access denied message`,
          }),
        })),
      (i[40] = T),
      (i[41] = Y));
  let X;
  i[42] !== T || i[43] !== N || i[44] !== D || i[45] !== s
    ? ((X =
        T === !0 &&
        D != null &&
        (0, C.jsxs)(C.Fragment, {
          children: [
            N != null &&
              (0, C.jsxs)(`div`, {
                role: `alert`,
                children: [
                  N === `blocked`
                    ? (0, C.jsx)(o, {
                        id: `browserSkills.blocked`,
                        defaultMessage: `This skill is blocked by its safety review`,
                        description: `A skill cannot be installed or invoked due to its safety scan`,
                      })
                    : (0, C.jsx)(o, {
                        id: `browserSkills.needsReview`,
                        defaultMessage: `Review this skill's files before approving it for use`,
                        description: `Safety warning requiring a skill owner or editor to approve the skill`,
                      }),
                  D.safety_scan?.justification &&
                    (0, C.jsx)(`p`, { children: D.safety_scan.justification }),
                ],
              }),
            (0, C.jsx)(le, { skillData: s, skill: D }),
          ],
        })),
      (i[42] = T),
      (i[43] = N),
      (i[44] = D),
      (i[45] = s),
      (i[46] = X))
    : (X = i[46]);
  let Z;
  i[47] !== T || i[48] !== O || i[49] !== k || i[50] !== A || i[51] !== D
    ? ((Z =
        T !== !1 &&
        (T !== !0 || D == null) &&
        (0, C.jsx)(ae, {
          markdown: void 0,
          isError: T === !0 && O,
          isFetching: k,
          refetch: () => void A(),
          shouldBlockExternalEgress: !1,
        })),
      (i[47] = T),
      (i[48] = O),
      (i[49] = k),
      (i[50] = A),
      (i[51] = D),
      (i[52] = Z))
    : (Z = i[52]);
  let Q;
  i[53] !== _ ||
  i[54] !== I ||
  i[55] !== W ||
  i[56] !== G ||
  i[57] !== q ||
  i[58] !== J ||
  i[59] !== Y ||
  i[60] !== X ||
  i[61] !== Z
    ? ((Q = (0, C.jsxs)(ie, {
        icon: _,
        title: W,
        description: I,
        accessibleDescription: G,
        footer: q,
        children: [J, Y, X, Z],
      })),
      (i[53] = _),
      (i[54] = I),
      (i[55] = W),
      (i[56] = G),
      (i[57] = q),
      (i[58] = J),
      (i[59] = Y),
      (i[60] = X),
      (i[61] = Z),
      (i[62] = Q))
    : (Q = i[62]);
  let $;
  return (
    i[63] !== Q || i[64] !== L || i[65] !== R || i[66] !== H
      ? (($ = (0, C.jsx)(d, {
          open: !0,
          size: `editor`,
          contentProps: L,
          onOpenChange: R,
          headerActions: H,
          children: Q,
        })),
        (i[63] = Q),
        (i[64] = L),
        (i[65] = R),
        (i[66] = H),
        (i[67] = $))
      : ($ = i[67]),
    $
  );
}
function le(e) {
  let t = (0, S.c)(7),
    { skillData: n, skill: r } = e,
    i;
  t[0] === r.files
    ? (i = t[1])
    : ((i = _(Object.keys(r.files))), (t[0] = r.files), (t[1] = i));
  let a = i;
  if (a == null || r.permissions?.can_read === !1) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, C.jsx)(`p`, {
            role: `status`,
            children: (0, C.jsx)(o, {
              id: `skills.card.contentsError`,
              defaultMessage: `Unable to load skill contents.`,
              description: `Error message when a skill file preview fails`,
            }),
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let s;
  return (
    t[3] !== a || t[4] !== r || t[5] !== n
      ? ((s = (0, C.jsx)(ue, { skillData: n, skill: r, path: a })),
        (t[3] = a),
        (t[4] = r),
        (t[5] = n),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
function ue(e) {
  let t = (0, S.c)(10),
    { skillData: n, skill: r, path: i } = e,
    a;
  t[0] !== i || t[1] !== r
    ? ((a = { skill: r, path: i }), (t[0] = i), (t[1] = r), (t[2] = a))
    : (a = t[2]);
  let { data: o, isError: s, isFetching: c, refetch: l } = f(n.skillFile$, a),
    u;
  t[3] === l ? (u = t[4]) : ((u = () => void l()), (t[3] = l), (t[4] = u));
  let d;
  return (
    t[5] !== o || t[6] !== s || t[7] !== c || t[8] !== u
      ? ((d = (0, C.jsx)(ae, {
          markdown: o,
          isError: s,
          isFetching: c,
          refetch: u,
          shouldBlockExternalEgress: !1,
        })),
        (t[5] = o),
        (t[6] = s),
        (t[7] = c),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
var S, de, C;
function w() {
  return (w = e(() => {
    ((S = g()),
      v(),
      h(),
      (de = p()),
      s(),
      c(),
      ne(),
      u(),
      b(),
      i(),
      y(),
      x(),
      (C = m()));
  }))();
}
w();
export { ce as PluginShowcaseSkillDetails };
//# sourceMappingURL=skill-details-b5bea1f50fea.js.map
