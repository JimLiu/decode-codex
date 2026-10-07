import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Cq as t,
  GJt as n,
  Gq as r,
  KJt as i,
  Kmt as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  Rin as u,
  Uq as d,
  XX as f,
  ZX as p,
  _7t as m,
  cfn as h,
  dYt as ee,
  eln as g,
  f7t as _,
  m7t as te,
  sfn as v,
  uYt as y,
  vq as b,
  xq as ne,
  y7t as re,
  zdt as ie,
} from "./app-shared-122c56612a72.js";
import {
  Ai as ae,
  Akn as oe,
  Bwn as se,
  DUn as ce,
  Hz as x,
  Jd as S,
  Jin as le,
  Jz as ue,
  Mwn as de,
  Vz as fe,
  Wxn as C,
  Xkn as pe,
  di as w,
  j1t as me,
  ji as he,
  jwn as ge,
  k1t as _e,
  kUn as T,
  li as ve,
  mo as ye,
  nAn as be,
  po as E,
  qd as xe,
  qz as Se,
  ran as Ce,
  ui as we,
} from "./app-initial-69cd8dbddec5.js";
async function Te(e) {
  if (e.byteLength > 26214400)
    throw Error(`Template archive exceeds the upload limit`);
  let t = 0,
    n = T(e, {
      filter: (e) => {
        if (
          ((t += e.originalSize),
          t > 104857600 || e.name.split(`/`).includes(`..`))
        )
          throw Error(`Invalid template archive`);
        return !e.name.endsWith(`/`);
      },
    }),
    r = Object.keys(n).filter((e) => /(^|\/)SKILL\.md$/.test(e));
  if (r.length !== 1) return null;
  let i = r[0].slice(0, -8),
    o = n[`${i}artifact-template.json`];
  if (!o) return null;
  let s = new TextDecoder(),
    c = b(s.decode(o)),
    l = a(s.decode(n[r[0]])),
    u = l?.entries.find((e) => e.key === `name`)?.value,
    d = l?.entries.find((e) => e.key === `description`)?.value;
  if (
    !c ||
    !l ||
    typeof u != `string` ||
    !u.startsWith(`artifact-template-`) ||
    typeof d != `string`
  )
    return null;
  let f = p(c.galleryKind);
  if (f == null) return null;
  let m = l.body.match(/^#\s+(.+)$/m)?.[1]?.trim() || u,
    h = new TextEncoder(),
    ee = [
      h.encode(
        `applied-skills-checksum/v1\n${u
          .replace(
            /\r\n/g,
            `
`,
          )
          .trim()}|${d
          .replace(
            /\r\n/g,
            `
`,
          )
          .trim()}|`,
      ),
    ];
  for (let e of Object.keys(n).sort()) {
    let t = e.slice(i.length);
    if (
      !e.startsWith(i) ||
      t.toLowerCase().startsWith(`agents/`) ||
      t.toLowerCase() === `assets/icon.svg`
    )
      continue;
    let r = n[e];
    ee.push(h.encode(`${t}|${r.length}|`), Uint8Array.from(r), h.encode(`|`));
  }
  let g = new Uint8Array(ee.reduce((e, t) => e + t.length, 0)),
    _ = 0;
  for (let e of ee) (g.set(e, _), (_ += e.length));
  let te = await crypto.subtle.digest(`SHA-256`, g),
    v = Array.from(new Uint8Array(te), (e) =>
      e.toString(16).padStart(2, `0`),
    ).join(``);
  return {
    name: u,
    displayName: m,
    description: d,
    type: f,
    instructions: l.body,
    checksum: v,
    preview: n[`${i}assets/preview.png`],
  };
}
function D() {
  return (D = e(() => {
    (f(), ce(), t());
  }))();
}
function O(e) {
  let t = (0, Ee.c)(6),
    { reference: n, fallback: r, skillData: i } = e,
    a = re(i.skillsIdentity$),
    o = re(i.skillsAccess$);
  if (!a || o !== !0) return r;
  let s = `${a.accountId}:${a.userId}`,
    c;
  return (
    t[0] !== r || t[1] !== a || t[2] !== n || t[3] !== i || t[4] !== s
      ? ((c = (0, j.jsx)(
          k,
          { reference: n, fallback: r, skillData: i, identity: a },
          s,
        )),
        (t[0] = r),
        (t[1] = a),
        (t[2] = n),
        (t[3] = i),
        (t[4] = s),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function k(e) {
  let t = (0, Ee.c)(106),
    { reference: i, fallback: a, skillData: c, identity: l } = e,
    d = te(n),
    f = u(),
    p = ye(),
    h = m(oe, p?.conversationId ?? null),
    g = m(be, p?.conversationId ?? null),
    _ = m(pe, p?.conversationId ?? null),
    v = re(c.skillsCanUpload$),
    y = re(c.skillSafetyConfig$),
    { data: b, isLoading: ae, isError: se } = m(c.skillsCollection$, `created`),
    ce = p?.messageId,
    x;
  t[0] !== i || t[1] !== ce
    ? ((x = de(i, { fileName: `skill.zip`, messageId: ce })),
      (t[0] = i),
      (t[1] = ce),
      (t[2] = x))
    : (x = t[2]);
  let S = x,
    C = h ?? p?.conversationId,
    w;
  t[3] !== C ||
  t[4] !== l.accountId ||
  t[5] !== l.userId ||
  t[6] !== g ||
  t[7] !== S
    ? ((w = [`template-result`, l.accountId, l.userId, C, g, S]),
      (t[3] = C),
      (t[4] = l.accountId),
      (t[5] = l.userId),
      (t[6] = g),
      (t[7] = S),
      (t[8] = w))
    : (w = t[8]);
  let me = !!S && !!C && !p?.shouldBlockExternalEgress && !p?.isStreaming,
    T;
  t[9] !== C || t[10] !== _ || t[11] !== d || t[12] !== g || t[13] !== S
    ? ((T = async (e) => {
        let { signal: t } = e;
        if (!S) throw Error(`Missing template archive`);
        let n = await ge({
            conversationId: C,
            sharedConversationId: g,
            gizmoId: _,
            target: xe(d, C, S),
            signal: t,
          }),
          r = await Te(new Uint8Array(await n.arrayBuffer()));
        return r
          ? {
              archive: r,
              blob: n,
              thumbnail: r.preview
                ? {
                    uri: await ie(
                      new Blob([Uint8Array.from(r.preview)], {
                        type: `image/png`,
                      }),
                    ),
                    alt: ``,
                  }
                : void 0,
            }
          : null;
      }),
      (t[9] = C),
      (t[10] = _),
      (t[11] = d),
      (t[12] = g),
      (t[13] = S),
      (t[14] = T))
    : (T = t[14]);
  let E;
  t[15] !== w || t[16] !== me || t[17] !== T
    ? ((E = {
        queryKey: w,
        enabled: me,
        staleTime: 1 / 0,
        retry: 1,
        queryFn: T,
      }),
      (t[15] = w),
      (t[16] = me),
      (t[17] = T),
      (t[18] = E))
    : (E = t[18]);
  let { data: Se, isError: Ce, refetch: D } = ee(E),
    [O, k] = (0, A.useState)(!1),
    [M, De] = (0, A.useState)(!1),
    Oe = (0, A.useRef)(!1),
    [N, ke] = (0, A.useState)(!1),
    [Ae, je] = (0, A.useState)(!1);
  if (Ce) {
    let e;
    t[19] === D
      ? (e = t[20])
      : ((e = () => void D()), (t[19] = D), (t[20] = e));
    let n;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, j.jsx)(s, {
          id: `artifactTemplate.result.retryPreview`,
          defaultMessage: `Retry template preview`,
          description: `Retry loading a generated template archive after the preview download failed`,
        })),
        (t[21] = n))
      : (n = t[21]);
    let r;
    t[22] === e
      ? (r = t[23])
      : ((r = (0, j.jsx)(o, {
          color: `ghost`,
          size: `toolbar`,
          onClick: e,
          children: n,
        })),
        (t[22] = e),
        (t[23] = r));
    let i;
    return (
      t[24] !== a || t[25] !== r
        ? ((i = (0, j.jsxs)(j.Fragment, { children: [a, r] })),
          (t[24] = a),
          (t[25] = r),
          (t[26] = i))
        : (i = t[26]),
      i
    );
  }
  if (!Se || !p) return a;
  let { archive: P, blob: Me, thumbnail: Ne } = Se,
    F,
    I,
    Pe,
    L,
    R,
    z,
    B,
    V;
  if (
    t[27] !== P.checksum ||
    t[28] !== P.description ||
    t[29] !== P.displayName ||
    t[30] !== P.name ||
    t[31] !== P.type ||
    t[32] !== Me ||
    t[33] !== v ||
    t[34] !== N ||
    t[35] !== p ||
    t[36] !== l ||
    t[37] !== f ||
    t[38] !== M ||
    t[39] !== y ||
    t[40] !== d ||
    t[41] !== g ||
    t[42] !== c ||
    t[43] !== b ||
    t[44] !== se ||
    t[45] !== ae ||
    t[46] !== Ne
  ) {
    B = {
      id: P.name,
      name: P.displayName,
      type: P.type,
      description: P.description,
      thumbnail: Ne,
    };
    let e = b?.find(
        (e) => e.name === P.name && e.check_sum_hash === P.checksum,
      ),
      n = b?.some((e) => e.name === P.name) === !0;
    V =
      e?.enabled === !0 &&
      c.getSkillSafetyStatus(e, y) == null &&
      c.isSkillAvailableOnSurface(
        e,
        p.conversationOrigin === `tpp` ? `tpp` : `chat`,
      );
    let i;
    t[55] !== l.accountId ||
    t[56] !== l.userId ||
    t[57] !== d ||
    t[58] !== c.skillsIdentity$
      ? ((i = () => {
          let e = d.get(c.skillsIdentity$);
          return e?.accountId === l.accountId && e.userId === l.userId;
        }),
        (t[55] = l.accountId),
        (t[56] = l.userId),
        (t[57] = d),
        (t[58] = c.skillsIdentity$),
        (t[59] = i))
      : (i = t[59]);
    let a = i;
    ((I = async () => {
      let t = V ? e : await L();
      t &&
        a() &&
        c.getSkillSafetyStatus(t, y) == null &&
        c.isSkillAvailableOnSurface(
          t,
          p.conversationOrigin === `tpp` ? `tpp` : `chat`,
        ) &&
        (le(
          f.formatMessage(
            {
              id: `home.artifactTemplates.useTemplate.prompt`,
              defaultMessage: `Use the {templateName} template.`,
              description: `Composer text added after selecting an artifact template`,
            },
            { templateName: r(`@${B.name}`, _e(t.id, l)) },
          ),
        ),
        k(!1));
    }),
      (L = async () =>
        Oe.current || !v || g || !a()
          ? null
          : ((Oe.current = !0),
            De(!0),
            je(!1),
            (async () => {
              if (e)
                return (
                  await c.setSkillInstalled(d, e, !0),
                  a() ? { ...e, enabled: !0 } : null
                );
              let t = await c.uploadSkill(
                d,
                new File([Me], `skill.zip`, { type: `application/zip` }),
                N,
              );
              return a()
                ? (ke(t.status === `conflict`),
                  je(t.status === `error`),
                  t.status === `complete`
                    ? (t.skills.find((e) => e.name === P.name) ?? null)
                    : null)
                : null;
            })()
              .catch(() => (a() && je(!0), null))
              .finally(() => {
                ((Oe.current = !1), a() && De(!1));
              }))),
      (Pe = n || N ? `saveChanges` : `save`),
      (F =
        M ||
        ae ||
        se ||
        (!V &&
          (!v || !!g || (e != null && c.getSkillSafetyStatus(e, y) != null)))),
      (R =
        e && !g
          ? () => {
              a() &&
                (le(
                  f.formatMessage(
                    c.canEditSkill(e, l.userId)
                      ? ue.editTemplatePrompt
                      : ue.customizeTemplatePrompt,
                    {
                      template: r(B.name, _e(e.id, l)),
                      templateCreator: ne(`hosted`),
                    },
                  ),
                ),
                k(!1));
            }
          : void 0),
      (z =
        e?.enabled && !e.id.startsWith(`system_`) && !g
          ? async () => {
              a() && (await c.setSkillInstalled(d, e, !1), a() && k(!1));
            }
          : void 0),
      (t[27] = P.checksum),
      (t[28] = P.description),
      (t[29] = P.displayName),
      (t[30] = P.name),
      (t[31] = P.type),
      (t[32] = Me),
      (t[33] = v),
      (t[34] = N),
      (t[35] = p),
      (t[36] = l),
      (t[37] = f),
      (t[38] = M),
      (t[39] = y),
      (t[40] = d),
      (t[41] = g),
      (t[42] = c),
      (t[43] = b),
      (t[44] = se),
      (t[45] = ae),
      (t[46] = Ne),
      (t[47] = F),
      (t[48] = I),
      (t[49] = Pe),
      (t[50] = L),
      (t[51] = R),
      (t[52] = z),
      (t[53] = B),
      (t[54] = V));
  } else
    ((F = t[47]),
      (I = t[48]),
      (Pe = t[49]),
      (L = t[50]),
      (R = t[51]),
      (z = t[52]),
      (B = t[53]),
      (V = t[54]));
  let H;
  t[60] !== R || t[61] !== z
    ? ((H = { onEdit: R, onDisable: z }), (t[60] = R), (t[61] = z), (t[62] = H))
    : (H = t[62]);
  let U = H,
    W;
  t[63] === Ae
    ? (W = t[64])
    : ((W = Ae
        ? (0, j.jsx)(`p`, {
            role: `alert`,
            children: (0, j.jsx)(s, {
              id: `artifactTemplate.result.saveFailed`,
              defaultMessage: `Couldn’t save the template. Try again`,
              description: `Error shown when saving a generated template fails, with retry available on the save button`,
            }),
          })
        : null),
      (t[63] = Ae),
      (t[64] = W));
  let G;
  t[65] === N
    ? (G = t[66])
    : ((G = N
        ? (0, j.jsx)(`p`, {
            role: `status`,
            children: (0, j.jsx)(s, {
              id: `artifactTemplate.result.conflict`,
              defaultMessage: `A template with this name exists. Choose Save changes to replace it`,
              description: `Confirmation explaining that another click on Save changes will replace the existing template`,
            }),
          })
        : null),
      (t[65] = N),
      (t[66] = G));
  let Fe;
  t[67] !== W || t[68] !== G
    ? ((Fe = (0, j.jsxs)(j.Fragment, { children: [W, G] })),
      (t[67] = W),
      (t[68] = G),
      (t[69] = Fe))
    : (Fe = t[69]);
  let K = Fe,
    Ie;
  t[70] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = () => k(!0)), (t[70] = Ie))
    : (Ie = t[70]);
  let Le = V ? `use` : Pe,
    q;
  t[71] !== I || t[72] !== L || t[73] !== V
    ? ((q = () => {
        V ? I() : L();
      }),
      (t[71] = I),
      (t[72] = L),
      (t[73] = V),
      (t[74] = q))
    : (q = t[74]);
  let J;
  t[75] !== F || t[76] !== M || t[77] !== Le || t[78] !== q
    ? ((J = { kind: Le, loading: M, disabled: F, onSelect: q }),
      (t[75] = F),
      (t[76] = M),
      (t[77] = Le),
      (t[78] = q),
      (t[79] = J))
    : (J = t[79]);
  let Y;
  t[80] !== U || t[81] !== J || t[82] !== B
    ? ((Y = (0, j.jsx)(he, {
        menuModal: !1,
        template: B,
        onOpen: Ie,
        menu: U,
        primaryAction: J,
      })),
      (t[80] = U),
      (t[81] = J),
      (t[82] = B),
      (t[83] = Y))
    : (Y = t[83]);
  let X;
  t[84] === P.instructions
    ? (X = t[85])
    : ((X = { status: `ready`, data: { instructions: P.instructions } }),
      (t[84] = P.instructions),
      (t[85] = X));
  let Z;
  t[86] !== F || t[87] !== I || t[88] !== U || t[89] !== X || t[90] !== B
    ? ((Z = (0, j.jsx)(we, {
        template: B,
        details: X,
        onUse: I,
        callbacks: U,
        disabled: F,
      })),
      (t[86] = F),
      (t[87] = I),
      (t[88] = U),
      (t[89] = X),
      (t[90] = B),
      (t[91] = Z))
    : (Z = t[91]);
  let Q;
  t[92] !== F || t[93] !== I || t[94] !== N
    ? ((Q = N
        ? (0, j.jsx)(o, {
            disabled: F,
            onClick: () => void I(),
            children: (0, j.jsx)(s, {
              id: `artifactTemplate.result.confirmReplacement`,
              defaultMessage: `Save changes`,
              description: `Confirm replacing a saved template before using the generated template`,
            }),
          })
        : null),
      (t[92] = F),
      (t[93] = I),
      (t[94] = N),
      (t[95] = Q))
    : (Q = t[95]);
  let $;
  t[96] !== P.displayName ||
  t[97] !== O ||
  t[98] !== K ||
  t[99] !== Z ||
  t[100] !== Q
    ? (($ = (0, j.jsxs)(ve, {
        open: O,
        onOpenChange: k,
        title: P.displayName,
        children: [Z, K, Q],
      })),
      (t[96] = P.displayName),
      (t[97] = O),
      (t[98] = K),
      (t[99] = Z),
      (t[100] = Q),
      (t[101] = $))
    : ($ = t[101]);
  let Re;
  return (
    t[102] !== K || t[103] !== Y || t[104] !== $
      ? ((Re = (0, j.jsxs)(fe, { children: [Y, K, $] })),
        (t[102] = K),
        (t[103] = Y),
        (t[104] = $),
        (t[105] = Re))
      : (Re = t[105]),
    Re
  );
}
var Ee, A, j;
function M() {
  return (M = e(() => {
    ((Ee = v()),
      ae(),
      y(),
      _(),
      (A = h()),
      c(),
      se(),
      C(),
      E(),
      S(),
      me(),
      Ce(),
      d(),
      l(),
      i(),
      t(),
      D(),
      Se(),
      w(),
      x(),
      (j = g()));
  }))();
}
M();
export { O as HostedTemplateResult };
//# sourceMappingURL=hosted-template-result-e63759a10ff6.js.map
