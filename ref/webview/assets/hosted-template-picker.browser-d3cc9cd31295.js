import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BX as t,
  Cq as n,
  EU as r,
  GJt as i,
  GX as a,
  Gq as o,
  KJt as s,
  Oin as c,
  QJt as l,
  Rin as ee,
  SG as u,
  Sq as d,
  UX as f,
  Uq as p,
  XX as m,
  YH as h,
  ZJt as g,
  _7t as _,
  cfn as v,
  dYt as y,
  eU as b,
  eln as x,
  f7t as S,
  m7t as C,
  pU as te,
  qX as w,
  sfn as T,
  uYt as E,
  xG as D,
  xq as O,
  y7t as k,
  zdt as ne,
} from "./app-shared-122c56612a72.js";
import {
  $In as A,
  Cbt as j,
  ERt as M,
  GRt as N,
  Ggn as P,
  Gz as re,
  HIn as F,
  Ibn as ie,
  Jz as ae,
  Kz as oe,
  MRt as I,
  Mkt as se,
  ORt as ce,
  Okt as le,
  SRt as ue,
  Sbt as L,
  Ubn as R,
  WRt as z,
  byn as de,
  ci as fe,
  di as B,
  e_n as V,
  iAt as H,
  j1t as U,
  jRt as W,
  k1t as pe,
  qz as G,
  rAt as me,
  si as he,
  vRt as ge,
  yRt as _e,
  yyn as K,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as ve,
  n as ye,
  r as be,
} from "./hosted-template-catalog-f7b775a076c7.js";
import { n as q, t as J } from "./template-browser-view-ccc22f9fae02.js";
function Y(e) {
  let n = (0, Te.c)(14),
    {
      skillData: r,
      hostId: s,
      categories: c,
      enabled: d,
      onPrompt: f,
      onUseTemplate: p,
      onCreate: m,
      onClose: h,
      children: g,
    } = e,
    v = C(i),
    x = ee(),
    S = k(r.skillsIdentity$),
    w = k(r.skillsAccess$),
    T = k(r.skillSafetyConfig$),
    E;
  n[0] === s ? (E = n[1]) : ((E = { hostId: s }), (n[0] = s), (n[1] = E));
  let D = u(E),
    A = d && D,
    j;
  n[2] !== s || n[3] !== A
    ? ((j = { hostId: s, roots: void 0, enabled: A }),
      (n[2] = s),
      (n[3] = A),
      (n[4] = j))
    : (j = n[4]);
  let { data: M, isLoading: N, isError: P, refetch: F } = b(j),
    I;
  n[5] === d ? (I = n[6]) : ((I = { enabled: d }), (n[5] = d), (n[6] = I));
  let {
      data: se,
      isLoading: ce,
      isError: ue,
      refetch: L,
    } = _(r.skillsCollection$, `installed`, I),
    R = d && D,
    z;
  n[7] === R ? (z = n[8]) : ((z = { enabled: R }), (n[7] = R), (n[8] = z));
  let { data: B } = k(ie, z),
    V = Object.entries(me(le(B, M)) ?? {}).find(we),
    H = new Map(),
    U = new Map(),
    W = [];
  if (w === !0)
    for (let e of se ?? []) {
      let t = ye(e);
      t &&
        e.enabled &&
        e.permissions?.can_read !== !1 &&
        r.isSkillAvailableOnSurface(e, `tpp`) &&
        r.getSkillSafetyStatus(e, T) == null &&
        (H.set(e.id, e),
        W.push({
          enabled: !0,
          personal: !0,
          template: {
            id: e.id,
            name: r.getSkillName(e),
            type: t,
            description: e.description,
            creatorName: e.creator_name ?? void 0,
          },
        }));
    }
  let G = [...H.values()].filter(Ce),
    { data: ge } = y({
      queryKey: [
        `hosted-template-previews`,
        S?.accountId,
        S?.userId,
        G.map(Se),
      ],
      enabled: d && w === !0 && S != null && G.length > 0,
      staleTime: 3e5,
      queryFn: async (e) => {
        let { signal: t } = e;
        if (S == null) return new Map();
        let n = await Promise.all(
          G.map(async (e) => {
            try {
              let { bytes: n } = await r.downloadSkillFile(
                S.accountId,
                e,
                `assets/preview.png`,
                t,
              );
              return [e.id, await ne(new Blob([n], { type: `image/png` }))];
            } catch (e) {
              let n = e;
              if (t.aborted) throw n;
              return null;
            }
          }),
        );
        return new Map(n.filter(xe));
      },
    });
  for (let e of W) {
    let t = ge?.get(e.template.id);
    t && (e.template.thumbnail = { uri: t, alt: `` });
  }
  if (D)
    for (let e of be(M ?? [])) {
      U.set(e.skill.plugin_release_skill_id, e);
      let t = e.skill.interface?.icon_large_url;
      W.push({
        enabled: !0,
        personal: !1,
        template: {
          id: e.skill.plugin_release_skill_id,
          name: e.skill.interface?.display_name || e.skill.name,
          type: e.type,
          description: e.skill.description,
          thumbnail: t ? { uri: t, alt: `` } : void 0,
        },
      });
    }
  let _e = c.map((e) => {
      let n;
      return (
        (n =
          (w === !0 && ue) || (D && P)
            ? {
                status: `error`,
                message: x.formatMessage({
                  id: `home.artifactTemplates.loadError`,
                  defaultMessage: `Unable to load templates`,
                  description: `Template catalog loading failure`,
                }),
              }
            : S == null || w == null || (w === !0 && ce) || (D && N)
              ? { status: `loading` }
              : { status: `ready`, data: a(W, e) }),
        {
          id: e,
          label: x.formatMessage(re[e]),
          templateTypes: t(e),
          templates: n,
        }
      );
    }),
    K = async (e) => {
      S != null &&
        v.get(r.skillsIdentity$) === S &&
        p(e, pe(e.id, S), H.has(e.id));
    },
    { mutateAsync: ve, isPending: q } = l({
      mutationFn: async (e) => {
        if (S == null || v.get(r.skillsIdentity$) !== S) return;
        let t = H.get(e.id);
        if (t) await r.setSkillInstalled(v, t, !1);
        else {
          let t = U.get(e.id);
          if (!t) return;
          (await de({
            pluginId: t.plugin.id,
            skillName: t.skill.name,
            enabled: !1,
          }),
            await Promise.all([
              v.queryClient.invalidateQueries({ queryKey: te }),
              v.queryClient.invalidateQueries({
                queryKey: [`chatgpt-system-hints`, `plugins`],
              }),
            ]));
        }
        v.get(r.skillsIdentity$) === S && h?.();
      },
    }),
    J = (e) => {
      let t = H.get(e.id);
      return {
        onEdit:
          S && (t || U.has(e.id))
            ? () => {
                v.get(r.skillsIdentity$) === S &&
                  f(
                    x.formatMessage(
                      t && r.canEditSkill(t, S.userId)
                        ? ae.editTemplatePrompt
                        : ae.customizeTemplatePrompt,
                      {
                        template: o(e.name, pe(e.id, S)),
                        templateCreator: O(`hosted`),
                      },
                    ),
                  );
              }
            : void 0,
        onDisable:
          (t && !t.id.startsWith(`system_`)) || U.has(e.id)
            ? () => ve(e)
            : void 0,
      };
    },
    Y;
  return (
    n[9] !== w || n[10] !== D || n[11] !== F || n[12] !== L
      ? ((Y = async () => {
          await Promise.all([w === !0 ? L() : void 0, D ? F() : void 0]);
        }),
        (n[9] = w),
        (n[10] = D),
        (n[11] = F),
        (n[12] = L),
        (n[13] = Y))
      : (Y = n[13]),
    g({
      groups: _e,
      onRetry: Y,
      onCreateTemplate: V
        ? (e) => {
            (m?.(V[0]),
              f(
                x.formatMessage(oe[e ?? `all`], {
                  templateCreator: O(`hosted`),
                }),
              ));
          }
        : void 0,
      onUseTemplate: K,
      templateActions: J,
      disabled: q,
      detail: (e) => {
        let t = H.get(e.id);
        if (t)
          return (0, X.jsx)(
            he,
            {
              template: e,
              skill: t,
              skillData: r,
              onUse: () => K(e),
              callbacks: J(e),
              disabled: q,
            },
            e.id,
          );
        let n = U.get(e.id);
        return (0, X.jsx)(
          fe,
          {
            template: e,
            path: null,
            hostId: s,
            remotePluginSkill: n
              ? {
                  remotePluginId: n.plugin.id,
                  skillName: n.skill.name,
                  remoteMarketplaceName: `openai-curated-remote`,
                }
              : null,
            onUse: () => K(e),
            callbacks: J(e),
            disabled: q,
          },
          e.id,
        );
      },
    })
  );
}
function xe(e) {
  return e != null;
}
function Se(e) {
  return [e.id, e.sediment_id, e.check_sum_hash];
}
function Ce(e) {
  return e.files[`assets/preview.png`]?.length > 0;
}
function we(e) {
  let [t] = e;
  return t === d(`hosted`);
}
var Te, X;
function Z() {
  return (Z = e(() => {
    ((Te = T()),
      f(),
      g(),
      E(),
      S(),
      c(),
      H(),
      R(),
      se(),
      U(),
      p(),
      D(),
      K(),
      h(),
      r(),
      s(),
      n(),
      ve(),
      G(),
      B(),
      (X = x()));
  }))();
}
function Ee(e) {
  let t = (0, Q.c)(3),
    n = k(e.skillData.skillsIdentity$),
    r = `${n?.accountId}:${n?.userId}`,
    i;
  return (
    t[0] !== e || t[1] !== r
      ? ((i = (0, $.jsx)(De, { ...e }, r)), (t[0] = e), (t[1] = r), (t[2] = i))
      : (i = t[2]),
    i
  );
}
function De(e) {
  let t = (0, Q.c)(31),
    { category: n, visible: r, placement: i, skillData: a } = e,
    o = C(F),
    s = j(),
    c = ee(),
    l = k(V),
    [u, d] = (0, Oe.useState)(!1),
    f;
  t[0] !== s || t[1] !== o
    ? ((f = () => {
        (d(!1), ge(o), s.focus());
      }),
      (t[0] = s),
      (t[1] = o),
      (t[2] = f))
    : (f = t[2]);
  let p = f,
    m;
  t[3] === n ? (m = t[4]) : ((m = [n]), (t[3] = n), (t[4] = m));
  let h = r || u,
    g;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () => d(!1)), (t[5] = g))
    : (g = t[5]);
  let _;
  t[6] === o ? (_ = t[7]) : ((_ = (e) => M(o, e)), (t[6] = o), (t[7] = _));
  let v;
  t[8] !== p || t[9] !== s
    ? ((v = (e) => {
        (s.appendPromptText(e), p());
      }),
      (t[8] = p),
      (t[9] = s),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] !== p || t[12] !== s || t[13] !== c || t[14] !== o
    ? ((y = (e, t, n) => {
        (N(
          s,
          {
            kind: `browser-skill`,
            name: e.name,
            displayName: e.name,
            path: t,
            description: e.description ?? ``,
            iconSmall: ``,
            skillIcon: w(e.type),
          },
          c,
        ),
          ce(o, {
            templateOrigin: n
              ? W.CODEX_ARTIFACT_TEMPLATE_ORIGIN_USER_SKILL
              : W.CODEX_ARTIFACT_TEMPLATE_ORIGIN_SYSTEM_SKILL,
            inclusion: { type: `mention`, path: t },
          }),
          p());
      }),
      (t[11] = p),
      (t[12] = s),
      (t[13] = c),
      (t[14] = o),
      (t[15] = y))
    : (y = t[15]);
  let b;
  t[16] !== n || t[17] !== p || t[18] !== u || t[19] !== i || t[20] !== r
    ? ((b = (e) =>
        (0, $.jsx)(J, {
          ...e,
          category: n,
          visible: r,
          placement: i,
          galleryOpen: u,
          setGalleryOpen: d,
          closeBrowser: p,
        })),
      (t[16] = n),
      (t[17] = p),
      (t[18] = u),
      (t[19] = i),
      (t[20] = r),
      (t[21] = b))
    : (b = t[21]);
  let x;
  return (
    t[22] !== l ||
    t[23] !== a ||
    t[24] !== m ||
    t[25] !== h ||
    t[26] !== _ ||
    t[27] !== v ||
    t[28] !== y ||
    t[29] !== b
      ? ((x = (0, $.jsx)(Y, {
          skillData: a,
          hostId: l,
          categories: m,
          enabled: h,
          onClose: g,
          onCreate: _,
          onPrompt: v,
          onUseTemplate: y,
          children: b,
        })),
        (t[22] = l),
        (t[23] = a),
        (t[24] = m),
        (t[25] = h),
        (t[26] = _),
        (t[27] = v),
        (t[28] = y),
        (t[29] = b),
        (t[30] = x))
      : (x = t[30]),
    x
  );
}
var Q, Oe, $;
function ke() {
  return (ke = e(() => {
    ((Q = T()),
      I(),
      m(),
      S(),
      (Oe = v()),
      c(),
      L(),
      A(),
      P(),
      z(),
      ue(),
      _e(),
      Z(),
      q(),
      ($ = x()));
  }))();
}
ke();
export { Ee as BrowserTemplatePicker };
//# sourceMappingURL=hosted-template-picker.browser-d3cc9cd31295.js.map
