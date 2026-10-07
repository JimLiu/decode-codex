import { n as e, o as t, r as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as r,
  BC as i,
  Bvt as a,
  EJt as o,
  Ejt as s,
  F5 as c,
  FE as ee,
  GJt as l,
  Gvt as u,
  HUt as te,
  Hdn as d,
  I5 as ne,
  IE as f,
  JJt as re,
  Jen as ie,
  KJt as p,
  KS as ae,
  ME as oe,
  MKt as m,
  Nin as h,
  Oin as g,
  PE as se,
  QJt as ce,
  Qht as le,
  Rdn as ue,
  Rin as de,
  Stn as _,
  Tdt as fe,
  UJt as pe,
  UPt as me,
  UTt as he,
  VC as ge,
  WJt as v,
  WS as _e,
  X6 as ve,
  XNt as y,
  Xen as b,
  YPt as ye,
  YS as be,
  Yen as x,
  ZJt as xe,
  ZNt as Se,
  ZS as Ce,
  Zht as we,
  _4t as S,
  _E as Te,
  _Yt as Ee,
  cfn as C,
  dYt as De,
  eA as w,
  eln as T,
  f7t as Oe,
  gYt as ke,
  hE as Ae,
  iYt as je,
  itn as Me,
  kAt as Ne,
  kjt as Pe,
  kqt as E,
  l$t as Fe,
  m7t as Ie,
  nWt as Le,
  ptt as Re,
  qJt as D,
  qKt as O,
  qTt as ze,
  qen as Be,
  rtn as Ve,
  sfn as He,
  tC as Ue,
  uYt as We,
  udn as k,
  vtt as Ge,
  wJt as A,
  wdt as Ke,
  xtn as j,
  y7t as qe,
  yJt as Je,
} from "./app-shared-122c56612a72.js";
import {
  CJ as Ye,
  DUn as Xe,
  EYt as M,
  Hvt as Ze,
  JO as Qe,
  NYt as $e,
  Uvt as et,
  YO as tt,
  bbn as nt,
  jUn as rt,
  wJ as it,
  xbn as at,
} from "./app-initial-69cd8dbddec5.js";
import {
  F as ot,
  I as st,
  L as ct,
  R as lt,
  V as ut,
  t as N,
  z as dt,
} from "./src-fedac4a6fc4d.js";
import { n as ft, r as pt, t as mt } from "./pin-analytics-65b5da507dbc.js";
import { n as ht, t as gt } from "./site-preview-d32d91decbe9.js";
import { l as P, s as _t, t as vt, u as yt } from "./telemetry-996a604a8f4c.js";
function F(e) {
  return (
    e.eligibility === `eligible` ||
    (e.eligibility === `requires_sharing` && e.requiredSharingAudience != null)
  );
}
function bt(e, t, n, r) {
  let i = Array.from(new Set([...e, ...r.keys()]));
  return {
    orderedIds: i,
    selectedIds: i.filter((e) => t.includes(e)),
    unavailableAdditionIds: t.filter((e) => {
      let t = r.get(e);
      return !n.has(e) && (t == null || !F(t));
    }),
    itemsToShare: i.flatMap((e) => {
      let i = r.get(e);
      return i != null &&
        t.includes(e) &&
        !n.has(e) &&
        i.eligibility === `requires_sharing`
        ? [i]
        : [];
    }),
  };
}
function xt(e, t) {
  return e.some(
    (e) =>
      !t?.some(
        (t) =>
          t.id === e.id &&
          t.requiredSharingAudience === e.requiredSharingAudience,
      ),
  );
}
function St() {
  return (St = e(() => {}))();
}
async function Ct(e, t, n, r) {
  if (t.hostId !== `local`)
    throw Error(`Only local skills can be uploaded to the showcase`);
  let { uploadSkill: i, skillsIdentity$: a } = await $e(),
    o = e.get(a);
  if (o?.accountId !== n || o.userId !== r || !o.isWorkspace)
    throw Error(`The showcase account has changed`);
  let s = await wt(e, t),
    c = await new Promise((e, t) => {
      rt(Object.fromEntries(s), (n, r) => {
        n == null ? e(new Uint8Array(r)) : t(n);
      });
    }),
    ee = e.get(a);
  if (ee?.accountId !== n || ee.userId !== r)
    throw Error(`The showcase account has changed`);
  let l = await i(
    e,
    new File([c], `${t.localSkill.name}.zip`, { type: `application/zip` }),
  );
  if (l.status !== `complete` || l.skills.length !== 1)
    throw Error(`The local skill could not be uploaded`);
  return l.skills[0].id;
}
async function wt(e, t) {
  let n = Je(t.localSkill.path);
  if (n == null || A(t.localSkill.path) !== `SKILL.md`)
    throw Error(`Invalid local skill path`);
  let i = pe(e, t.hostId),
    a = await i.sendRequest(`fs/getMetadata`, { path: n });
  if (!a.isDirectory || a.isSymlink)
    throw Error(`The skill directory is unavailable`);
  let o = [],
    s = [``],
    c = 0,
    ee = 0;
  for (let e of s) {
    let { entries: a } = await i.sendRequest(`fs/readDirectory`, {
      path: e === `` ? n : S(n, e),
    });
    for (let { fileName: u } of a) {
      if (u.startsWith(`.`) || u === `node_modules` || u === `__pycache__`)
        continue;
      if (++ee > Et) throw Error(`The skill contains too many files`);
      if (u === `` || /[\\/]/.test(u)) throw Error(`Invalid skill file name`);
      let a = Tt.default.posix.join(e, u),
        te = S(n, a);
      if (e !== `` && u.toLowerCase() === `skill.md`)
        throw Error(`Nested skills cannot be uploaded together`);
      let d = await i.sendRequest(`fs/getMetadata`, { path: te });
      if (d.isSymlink) throw Error(`Skill files cannot be symbolic links`);
      if (d.isDirectory) s.push(a);
      else if (d.isFile)
        try {
          var l = O();
          let e = l.u(
            await r.workspaceFiles.read({
              hostId: t.hostId,
              path: te,
              maxBytes: I - c,
              representation: `blob`,
            }),
          );
          if (!(`blob` in e)) throw Error(`The skill file could not be read`);
          let n = le(e.blob);
          ((c += n.byteLength), o.push([a, n]));
        } catch (e) {
          l.e = e;
        } finally {
          l.d();
        }
      else throw Error(`Unsupported skill file type`);
    }
  }
  if (!o.some(([e]) => e === `SKILL.md`))
    throw Error(`The skill file is missing`);
  return o;
}
var Tt, I, Et;
function Dt() {
  return (Dt = e(() => {
    (M(),
      Xe(),
      (Tt = t(Fe(), 1)),
      v(),
      w(),
      E(),
      we(),
      o(),
      (I = 26214400),
      (Et = 1024));
  }))();
}
function Ot(e, t, n, r = []) {
  let i = new Map();
  for (let n of e.values())
    t.has(n.pin_id) &&
      i.set(
        n.pin_id,
        n.kind === `site`
          ? { id: n.pin_id, kind: `site`, site: n }
          : { id: n.pin_id, kind: `skill`, pin: n },
      );
  for (let {
    pin: e,
    eligibility: t,
    sharing_audience: r,
    required_sharing_audience: a,
  } of n)
    i.set(e.pin_id, {
      ...(e.kind === `site`
        ? { id: e.pin_id, kind: `site`, site: e }
        : { id: e.pin_id, kind: `skill`, pin: e }),
      eligibility: t,
      sharingAudience: r,
      requiredSharingAudience: a,
    });
  for (let e of r) i.set(e.id, e);
  return i;
}
function kt(e, t, n, r) {
  return e.flatMap((e) => {
    let i = t.get(e);
    if (i == null || (n !== `all` && i.kind !== n)) return [];
    let { title: a, description: o } = P(i);
    return `${a} ${o ?? ``}`
      .toLocaleLowerCase()
      .includes(r.trim().toLocaleLowerCase())
      ? [i]
      : [];
  });
}
function L() {
  return (L = e(() => {
    (N(), yt());
  }))();
}
function At(e) {
  let { title: t, icon: n } = P(e);
  return {
    id: e.id,
    kind: e.kind,
    title: t,
    sharingAudience: e.sharingAudience,
    selectable: F(e),
    subtitle:
      e.kind === `site`
        ? Qe(e.site.open_url)
        : (0, R.jsx)(h, {
            id: `profile.showcase.editor.skill`,
            defaultMessage: `Skill`,
            description: `Item type label for a skill in the profile Showcase editor.`,
          }),
    preview:
      e.kind === `site`
        ? (0, R.jsx)(gt, {
            screenshotUrl: e.site.thumbnail_url ?? null,
            variant: `flat`,
            viewMode: `list`,
          })
        : (0, R.jsx)(`span`, {
            className: `flex size-12 items-center justify-center rounded-xl border border-subtle bg-surface`,
            children: n,
          }),
  };
}
var R;
function jt() {
  return (jt = e(() => {
    (g(), tt(), yt(), ht(), L(), (R = T()));
  }))();
}
function z(e) {
  let t = (0, B.c)(10),
    { id: n, children: r, onDragEnd: i } = e,
    a = Me(),
    o;
  t[0] === a ? (o = t[1]) : ((o = (e) => a.start(e)), (t[0] = a), (t[1] = o));
  let s;
  t[2] !== r || t[3] !== o
    ? ((s = r(o)), (t[2] = r), (t[3] = o), (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] !== a || t[6] !== n || t[7] !== i || t[8] !== s
      ? ((c = (0, V.jsx)(Be, {
          className: `relative`,
          value: n,
          dragListener: !1,
          dragControls: a,
          onDragEnd: i,
          children: s,
        })),
        (t[5] = a),
        (t[6] = n),
        (t[7] = i),
        (t[8] = s),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
var B, V;
function Mt() {
  return (Mt = e(() => {
    ((B = He()), ie(), Ve(), (V = T()));
  }))();
}
function Nt(e) {
  let t = (0, W.c)(8),
    n = de(),
    r;
  t[0] === e.visibleItems
    ? (r = t[1])
    : ((r = e.visibleItems.map(At)), (t[0] = e.visibleItems), (t[1] = r));
  let a, o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = {
        search: (0, G.jsx)(Ae, { icon: { 16: c, 20: ne } }),
        clear: (0, G.jsx)(Re, {}),
        drag: (0, G.jsx)(ve, {}),
        check: (0, G.jsx)(i, { className: `icon-xxs` }),
      }),
      (o = (0, G.jsx)(ee, {})),
      (t[2] = a),
      (t[3] = o))
    : ((a = t[2]), (o = t[3]));
  let s;
  return (
    t[4] !== n || t[5] !== e || t[6] !== r
      ? ((s = (0, G.jsx)(lt, {
          ...e,
          intl: n,
          FormattedMessage: U,
          visibleItems: r,
          icons: a,
          loadingIndicator: o,
          ReorderRow: z,
          renderList: H,
        })),
        (t[4] = n),
        (t[5] = e),
        (t[6] = r),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function H(e) {
  let { className: t, children: n, ids: r, filterKey: i, onReorder: a } = e;
  return (0, G.jsx)(_.div, {
    className: t,
    layoutScroll: !0,
    children: (0, G.jsx)(
      x,
      { axis: `y`, values: r, onReorder: a, children: n },
      i,
    ),
  });
}
function U(e) {
  return (0, G.jsx)(h, { ...e });
}
var W, G;
function Pt() {
  return (Pt = e(() => {
    ((W = He()),
      N(),
      j(),
      b(),
      g(),
      Ge(),
      f(),
      Te(),
      ge(),
      jt(),
      Mt(),
      (G = T()));
  }))();
}
function Ft(e) {
  let t = (0, K.c)(8),
    { titleId: n, items: r } = e,
    i;
  t[0] === r ? (i = t[1]) : ((i = r.map(At)), (t[0] = r), (t[1] = i));
  let a;
  t[2] === r ? (a = t[3]) : ((a = r.every(Lt)), (t[2] = r), (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a || t[6] !== n
      ? ((o = (0, q.jsx)(dt, {
          titleId: n,
          items: i,
          workspaceOnly: a,
          FormattedMessage: It,
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = n),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
function It(e) {
  return (0, q.jsx)(h, { ...e });
}
function Lt(e) {
  return e.requiredSharingAudience === `workspace`;
}
var K, q;
function Rt() {
  return (Rt = e(() => {
    ((K = He()), N(), g(), jt(), (q = T()));
  }))();
}
var zt = n({ ProfileShowcaseEditor: () => J });
function J(e) {
  let t = (0, nn.c)(143),
    {
      accountId: n,
      userId: r,
      allowSkills: i,
      allowLocalSkills: o,
      pageScope: s,
      savedItems: c,
      onClose: u,
      onReturnFocus: d,
    } = e,
    ne = o !== void 0 && o,
    f = Ie(l),
    ie = de(),
    p = (0, Y.useId)(),
    [m, g] = (0, Y.useState)(null),
    [se, le] = (0, Y.useState)(``),
    ue;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = []), (t[0] = ue))
    : (ue = t[0]);
  let [_, pe] = (0, Y.useState)(ue),
    me;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = []), (t[1] = me))
    : (me = t[1]);
  let [he, ge] = (0, Y.useState)(me),
    v = Ee(),
    [ve] = Se(`host_config`),
    y = ve?.id ?? `local`,
    b = i && ne && y === `local`,
    be;
  t[2] === b ? (be = t[3]) : ((be = { enabled: b }), (t[2] = b), (t[3] = be));
  let {
      data: x,
      isFetched: xe,
      isLoading: we,
      isError: S,
      refetch: Te,
    } = qe(ze, be),
    C;
  t[4] === x?.roots
    ? (C = t[5])
    : ((C = x?.roots ?? []), (t[4] = x?.roots), (t[5] = C));
  let w;
  t[6] !== y || t[7] !== C
    ? ((w = [`skills`, y, C]), (t[6] = y), (t[7] = C), (t[8] = w))
    : (w = t[8]);
  let T;
  t[9] !== y || t[10] !== x?.roots || t[11] !== f
    ? ((T = () => at(f, y, x?.roots)),
      (t[9] = y),
      (t[10] = x?.roots),
      (t[11] = f),
      (t[12] = T))
    : (T = t[12]);
  let Oe = b && xe,
    ke;
  t[13] !== w || t[14] !== T || t[15] !== Oe
    ? ((ke = { queryKey: w, queryFn: T, enabled: Oe, staleTime: 0 }),
      (t[13] = w),
      (t[14] = T),
      (t[15] = Oe),
      (t[16] = ke))
    : (ke = t[16]);
  let { data: Ae, isLoading: Me, isError: Ne, refetch: Pe } = De(ke),
    E;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = new Map()), (t[17] = E))
    : (E = t[17]);
  let [Fe, Re] = (0, Y.useState)(E),
    D;
  t[18] !== n || t[19] !== r
    ? ((D = [`browser-skills`, n, r, `collection`, `created`]),
      (t[18] = n),
      (t[19] = r),
      (t[20] = D))
    : (D = t[20]);
  let O;
  t[21] === n
    ? (O = t[22])
    : ((O = async () =>
        (
          await a.safeGet(`/hazelnuts`, {
            additionalHeaders: { "ChatGPT-Account-ID": n },
            parameters: {
              query: { scope: `created`, include_permissions: !0 },
            },
          })
        ).hazelnuts),
      (t[21] = n),
      (t[22] = O));
  let Be;
  t[23] !== b || t[24] !== D || t[25] !== O
    ? ((Be = { queryKey: D, enabled: b, staleTime: 0, queryFn: O }),
      (t[23] = b),
      (t[24] = D),
      (t[25] = O),
      (t[26] = Be))
    : (Be = t[26]);
  let { data: Ve, isLoading: He, isError: Ue, refetch: We } = De(Be),
    [k, Ge] = (0, Y.useState)(`all`),
    A = [`profile`, `pin-options`, r, n],
    Ke = function (e, t) {
      let r = t === void 0 || t;
      return je({
        queryKey: [...A, e],
        enabled: r,
        staleTime: 0,
        gcTime: 0,
        initialPageParam: ``,
        queryFn: (t) => {
          let { signal: r, pageParam: i } = t;
          return a.safeGet(`/profiles/me/page/pin_options`, {
            signal: r,
            additionalHeaders: { "ChatGPT-Account-ID": n },
            parameters: {
              query: {
                kind: e,
                limit: k === `all` ? 10 : 20,
                cursor: i || null,
              },
            },
          });
        },
        getNextPageParam: en,
      });
    },
    {
      data: j,
      isFetching: Je,
      isFetchedAfterMount: Xe,
      isError: M,
      refetch: Ze,
      fetchNextPage: Qe,
      hasNextPage: $e,
      isFetchingNextPage: tt,
      isFetchNextPageError: nt,
    } = re(Ke(`site`)),
    {
      data: rt,
      isLoading: it,
      isError: lt,
      refetch: N,
      fetchNextPage: dt,
      hasNextPage: mt,
      isFetchingNextPage: ht,
      isFetchNextPageError: gt,
    } = re(Ke(`skill`, i)),
    [P, vt] = (0, Y.useState)(null),
    yt = [
      ...(j?.pages.flatMap($t) ?? []),
      ...(i ? (rt?.pages.flatMap(Qt) ?? []) : []),
    ],
    F = new Set(
      (P ?? j?.pages[0])?.pinned_ids.filter((e) => i || e.startsWith(`site:`)),
    ),
    St = b
      ? (0, rn.default)(Ae?.data.flatMap(Zt), Xt)
          .filter(Yt)
          .map((e) => ({
            id: `local-skill:${JSON.stringify([y, e.path])}`,
            kind: `skill`,
            localSkill: e,
            hostId: y,
            eligibility: `requires_sharing`,
            sharingAudience: `private`,
            requiredSharingAudience: `workspace`,
          }))
          .filter((e) => !F.has(`skill:${Fe.get(e.id)}`))
      : [],
    wt = [...c.map(Jt), ...yt.map(qt)],
    Tt = Array.from(F).some((e) => !wt.some((t) => t.pin_id === e)),
    I;
  t[27] === n
    ? (I = t[28])
    : ((I = (e) => {
        let { signal: t } = e;
        return a.safeGet(`/profiles/me/page/pins`, {
          signal: t,
          additionalHeaders: { "ChatGPT-Account-ID": n },
        });
      }),
      (t[27] = n),
      (t[28] = I));
  let {
      data: Et,
      isFetching: Dt,
      isError: L,
      refetch: At,
    } = De({
      queryKey: [...A, `saved`],
      enabled: Tt,
      staleTime: 0,
      gcTime: 0,
      queryFn: I,
    }),
    R = new Map([...wt.map(Kt), ...(Et?.pins?.items?.map(Gt) ?? [])]),
    jt = new Set(
      Ve?.filter((e) =>
        Array.from(R.values()).some(
          (t) => t.kind === `skill` && t.artifact_id === e.id,
        ),
      ).map(Wt),
    ),
    z = Array.from(F).some((e) => !R.has(e));
  P == null &&
    Xe &&
    !Je &&
    !M &&
    !z &&
    j != null &&
    (vt(j.pages[0]), pe(Array.from(F)), ge(Array.from(F)));
  let B = Ot(
      R,
      F,
      yt.filter((e) => {
        let { pin: t } = e;
        return (
          F.has(t.pin_id) || !Array.from(Fe.values()).includes(t.artifact_id)
        );
      }),
      St.filter(
        (e) => Fe.has(e.id) || !jt.has(e.localSkill.name.trim().toLowerCase()),
      ),
    ),
    V;
  t[29] !== n || t[30] !== m || t[31] !== v || t[32] !== f || t[33] !== r
    ? ((V = (e, t) => {
        (_t(f, t == null ? `success` : `failure`),
          v.invalidateQueries({ queryKey: [`browser-skills`, n, r] }),
          fe(v, m?.flatMap(Ut) ?? []));
      }),
      (t[29] = n),
      (t[30] = m),
      (t[31] = v),
      (t[32] = f),
      (t[33] = r),
      (t[34] = V))
    : (V = t[34]);
  let {
      mutate: Mt,
      isPending: H,
      error: U,
      reset: W,
    } = ce({
      mutationFn: async (e) => {
        let t = e.map((e) => {
            let t = B.get(e),
              n = m?.find((t) => t.id === e);
            if (t != null && `localSkill` in t) {
              if (n?.requiredSharingAudience !== `workspace`)
                throw Error(`Local skill sharing must be confirmed`);
              return t;
            }
            let r = R.get(e);
            if (r == null) throw Error(`Missing profile pin reference`);
            return {
              kind: r.kind,
              artifact_id: r.artifact_id,
              sharing_target:
                !F.has(e) &&
                t?.eligibility === `requires_sharing` &&
                n?.requiredSharingAudience != null &&
                n.requiredSharingAudience === t.requiredSharingAudience
                  ? n.requiredSharingAudience
                  : void 0,
            };
          }),
          i = [];
        for (let e of t) {
          if (!(`localSkill` in e)) {
            i.push(e);
            continue;
          }
          let t = Fe.get(e.id);
          if (t == null) {
            t = await Ct(f, e, n, r);
            let i = t;
            Re((t) => new Map(t).set(e.id, i));
          }
          i.push({
            kind: `skill`,
            artifact_id: t,
            sharing_target: `workspace`,
          });
        }
        let o = await a.safePut(`/profiles/me/page/pins`, {
          expectedErrorStatuses: [409, 422, 503],
          additionalHeaders: { "ChatGPT-Account-ID": n },
          requestBody: { pins: i, expected_version: P?.page_version ?? null },
        });
        if (o.error != null || o.pins == null)
          throw Error(`Profile pins could not be saved`);
        return (
          P != null &&
            ft(
              f,
              Array.from(F).flatMap((e) => {
                let t = R.get(e);
                return t == null ? [] : [t];
              }),
              i,
              te.CODEX_PROFILE_PIN_ENTRY_POINT_PROFILE_PICKER,
            ),
          { ...o, pins: o.pins }
        );
      },
      onError: () => {
        (v.invalidateQueries({ queryKey: et(n, r).queryKey }),
          v.invalidateQueries({ queryKey: A }));
      },
      onSettled: V,
      onSuccess: async (e) => {
        let t = et(n, r).queryKey;
        (await v.cancelQueries({ queryKey: t }),
          v.setQueriesData({ queryKey: t }, (t) =>
            t?.is_self && t.can_edit
              ? {
                  ...t,
                  page: {
                    ...t.page,
                    pins: e.pins,
                    page_version: e.page_version,
                  },
                }
              : t,
          ),
          v.invalidateQueries({ queryKey: A }),
          f.get(ye).success(
            ie.formatMessage({
              id: `profile.showcase.saved`,
              defaultMessage: `Showcase saved`,
              description: `Success toast after sharing any required items and saving the profile showcase`,
            }),
            {
              variant: `successNeutral`,
              position: `top-center`,
              hasCloseButton: !1,
            },
          ),
          u());
      },
    }),
    G = (P == null && Je) || (i && it) || (b && (we || Me || He)) || (z && Dt),
    Pt = M || (i && lt) || (b && (S || Ne || Ue)) || (z && !Dt),
    It = P?.max_pins,
    Lt;
  t[35] !== z || t[36] !== U || t[37] !== P
    ? ((Lt =
        P == null ||
        z ||
        (U != null && tn(U) === `profile_page_update_conflict`)),
      (t[35] = z),
      (t[36] = U),
      (t[37] = P),
      (t[38] = Lt))
    : (Lt = t[38]);
  let K = Lt,
    {
      orderedIds: q,
      selectedIds: Rt,
      unavailableAdditionIds: zt,
      itemsToShare: J,
    } = bt(he, _, F, B),
    Z = P == null ? [] : kt(q, B, k, se),
    an = Z.map(Ht),
    Q = zt.length > 0,
    on;
  t[39] !== H || t[40] !== u
    ? ((on = (e) => {
        !e && !H && u();
      }),
      (t[39] = H),
      (t[40] = u),
      (t[41] = on))
    : (on = t[41]);
  let sn;
  t[42] === d
    ? (sn = t[43])
    : ((sn =
        d == null
          ? void 0
          : (e) => {
              (e.preventDefault(), d());
            }),
      (t[42] = d),
      (t[43] = sn));
  let cn;
  t[44] !== sn || t[45] !== p
    ? ((cn = {
        "aria-labelledby": p,
        onOpenAutoFocus: Vt,
        onCloseAutoFocus: sn,
      }),
      (t[44] = sn),
      (t[45] = p),
      (t[46] = cn))
    : (cn = t[46]);
  let ln;
  t[47] !== Q || t[48] !== H || t[49] !== W || t[50] !== zt
    ? ((ln =
        Q &&
        (0, X.jsxs)(`div`, {
          role: `alert`,
          children: [
            (0, X.jsx)(`p`, {
              className: `text-sm text-danger`,
              children: (0, X.jsx)(h, {
                id: `profile.showcase.editor.unavailableAdditions`,
                defaultMessage: `Some newly selected items are no longer available to showcase`,
                description: `Error in the Showcase editor when an item selected during this edit disappears or its sharing no longer permits showcasing. The user can remove these new selections with the adjacent button to save their other changes.`,
              }),
            }),
            (0, X.jsx)(oe, {
              color: `ghost`,
              disabled: H,
              onClick: () => {
                (pe((e) => e.filter((e) => !zt.includes(e))), g(null), W());
              },
              children: (0, X.jsx)(h, {
                id: `profile.showcase.editor.removeUnavailableAdditions`,
                defaultMessage: `Remove unavailable selections`,
                description: `Button in the Showcase editor that removes newly selected items which disappeared or are no longer shared broadly enough. Existing saved pins and other draft selections are kept.`,
              }),
            }),
          ],
        })),
      (t[47] = Q),
      (t[48] = H),
      (t[49] = W),
      (t[50] = zt),
      (t[51] = ln))
    : (ln = t[51]);
  let un;
  t[52] === U
    ? (un = t[53])
    : ((un =
        U &&
        (0, X.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-danger`,
          children: (0, X.jsx)(ct, { code: tn(U), FormattedMessage: Bt }),
        })),
      (t[52] = U),
      (t[53] = un));
  let dn =
      (m != null || U != null) &&
      (0, X.jsx)(ot, {
        color: `ghost`,
        type: `button`,
        disabled: H,
        onClick: () => {
          (U != null && (v.resetQueries({ queryKey: A }), vt(null)),
            g(null),
            W());
        },
        children: (0, X.jsx)(h, {
          id: `profile.showcase.sharingBack`,
          defaultMessage: `Back`,
          description: `Return to the showcase selection rows. After a failed save, reload the latest saved selection and sharing state.`,
        }),
      }),
    fn;
  t[54] !== m || t[55] !== H || t[56] !== u
    ? ((fn =
        m == null &&
        (0, X.jsx)(ot, {
          color: `ghost`,
          type: `button`,
          disabled: H,
          onClick: u,
          children: (0, X.jsx)(h, {
            id: `profile.showcase.editor.cancel`,
            defaultMessage: `Cancel`,
            description: `Discards changes and closes the Showcase editor.`,
          }),
        })),
      (t[54] = m),
      (t[55] = H),
      (t[56] = u),
      (t[57] = fn))
    : (fn = t[57]);
  let pn = m == null ? `edit` : `confirm`,
    mn = m != null,
    $;
  t[58] === H
    ? ($ = t[59])
    : (($ = H ? (0, X.jsx)(ee, { className: `icon-xxs` }) : void 0),
      (t[58] = H),
      (t[59] = $));
  let hn = K || Q,
    gn;
  t[60] !== m || t[61] !== J
    ? ((gn =
        m == null &&
        J.length > 0 &&
        (0, X.jsx)(h, {
          id: `profile.showcase.sharingContinue`,
          defaultMessage: `Continue`,
          description: `Review broader sharing required by newly selected showcase items`,
        })),
      (t[60] = m),
      (t[61] = J),
      (t[62] = gn))
    : (gn = t[62]);
  let _n;
  t[63] === m
    ? (_n = t[64])
    : ((_n =
        m != null &&
        (0, X.jsx)(h, {
          id: `profile.showcase.sharingPublishAndSave`,
          defaultMessage: `Publish and save`,
          description: `Primary button on the Showcase publishing confirmation. Publishes the listed sites or skills to the stated audience and saves the selected items and their order to the profile Showcase.`,
        })),
      (t[63] = m),
      (t[64] = _n));
  let vn;
  t[65] !== m || t[66] !== J
    ? ((vn =
        m == null &&
        J.length === 0 &&
        (0, X.jsx)(h, {
          id: `profile.showcase.editor.save`,
          defaultMessage: `Save`,
          description: `Applies the selected items and their order to the profile Showcase.`,
        })),
      (t[65] = m),
      (t[66] = J),
      (t[67] = vn))
    : (vn = t[67]);
  let yn;
  t[68] !== pn ||
  t[69] !== mn ||
  t[70] !== $ ||
  t[71] !== hn ||
  t[72] !== gn ||
  t[73] !== _n ||
  t[74] !== vn
    ? ((yn = (0, X.jsxs)(
        ot,
        {
          type: `submit`,
          autoFocus: mn,
          loadingIndicator: $,
          disabled: hn,
          children: [gn, _n, vn],
        },
        pn,
      )),
      (t[68] = pn),
      (t[69] = mn),
      (t[70] = $),
      (t[71] = hn),
      (t[72] = gn),
      (t[73] = _n),
      (t[74] = vn),
      (t[75] = yn))
    : (yn = t[75]);
  let bn;
  t[76] !== dn || t[77] !== fn || t[78] !== yn
    ? ((bn = (0, X.jsxs)(_e, { children: [dn, fn, yn] })),
      (t[76] = dn),
      (t[77] = fn),
      (t[78] = yn),
      (t[79] = bn))
    : (bn = t[79]);
  let xn;
  t[80] !== ln || t[81] !== un || t[82] !== bn
    ? ((xn = (0, X.jsxs)(ae, { children: [ln, un, bn] })),
      (t[80] = ln),
      (t[81] = un),
      (t[82] = bn),
      (t[83] = xn))
    : (xn = t[83]);
  let Sn;
  t[84] !== m ||
  t[85] !== Q ||
  t[86] !== H ||
  t[87] !== J ||
  t[88] !== W ||
  t[89] !== K ||
  t[90] !== Mt ||
  t[91] !== Rt
    ? ((Sn = () => {
        if (!(H || K || Q)) {
          if (xt(J, m)) {
            (g(J), W());
            return;
          }
          Mt(Rt);
        }
      }),
      (t[84] = m),
      (t[85] = Q),
      (t[86] = H),
      (t[87] = J),
      (t[88] = W),
      (t[89] = K),
      (t[90] = Mt),
      (t[91] = Rt),
      (t[92] = Sn))
    : (Sn = t[92]);
  let Cn;
  t[93] !== i ||
  t[94] !== b ||
  t[95] !== m ||
  t[96] !== Qe ||
  t[97] !== dt ||
  t[98] !== k ||
  t[99] !== z ||
  t[100] !== $e ||
  t[101] !== mt ||
  t[102] !== Ue ||
  t[103] !== Pt ||
  t[104] !== tt ||
  t[105] !== ht ||
  t[106] !== G ||
  t[107] !== Ne ||
  t[108] !== S ||
  t[109] !== L ||
  t[110] !== H ||
  t[111] !== M ||
  t[112] !== nt ||
  t[113] !== lt ||
  t[114] !== gt ||
  t[115] !== B ||
  t[116] !== q ||
  t[117] !== s ||
  t[118] !== We ||
  t[119] !== Pe ||
  t[120] !== Te ||
  t[121] !== At ||
  t[122] !== Ze ||
  t[123] !== N ||
  t[124] !== f ||
  t[125] !== se ||
  t[126] !== _ ||
  t[127] !== It ||
  t[128] !== j?.pages ||
  t[129] !== rt?.pages ||
  t[130] !== P ||
  t[131] !== p ||
  t[132] !== an ||
  t[133] !== Z
    ? ((Cn =
        m == null
          ? (0, X.jsx)(Nt, {
              titleId: p,
              allowSkills: i,
              selectionLimit: It,
              search: se,
              filter: k,
              selection: _,
              visibleItems: Z,
              isSaving: H,
              isLoading: G,
              isError: Pt,
              onSearchChange: le,
              onFilterChange: Ge,
              onToggle: (e) => {
                let t = B.get(e);
                if (t == null) return;
                let n = _.includes(e);
                (pt(
                  f,
                  n
                    ? Le.CODEX_PROFILE_SHOWCASE_EDIT_ACTION_TYPE_REMOVE
                    : Le.CODEX_PROFILE_SHOWCASE_EDIT_ACTION_TYPE_ADD,
                  t.kind,
                  te.CODEX_PROFILE_PIN_ENTRY_POINT_PROFILE_PICKER,
                  s,
                ),
                  pe((t) =>
                    t.includes(e) ? t.filter((t) => t !== e) : [...t, e],
                  ));
              },
              onReorder: (e) => ge(ut(q, an, e)),
              onReorderComplete: (e) =>
                pt(
                  f,
                  Le.CODEX_PROFILE_SHOWCASE_EDIT_ACTION_TYPE_REORDER,
                  e,
                  te.CODEX_PROFILE_PIN_ENTRY_POINT_PROFILE_PICKER,
                  s,
                ),
              onRetry: () =>
                void Promise.all([
                  ...(b && S ? [Te()] : []),
                  ...(b && Ne ? [Pe()] : []),
                  ...(b && Ue ? [We()] : []),
                  ...(z || L ? [At()] : []),
                  ...(M || (P == null && z) ? [nt ? Qe() : Ze()] : []),
                  ...(i && lt ? [gt ? dt() : N()] : []),
                ]),
              pagination: (0, X.jsxs)(X.Fragment, {
                children: [
                  k !== `skill` &&
                    (0, X.jsx)(
                      Ye,
                      {
                        hasNextPage: $e && !nt,
                        isFetchingNextPage: tt,
                        onLoadNextPage: () => void Qe(),
                      },
                      `site:${j?.pages.at(-1)?.next_cursor ?? `end`}`,
                    ),
                  i &&
                    k !== `site` &&
                    (0, X.jsx)(
                      Ye,
                      {
                        hasNextPage: mt && !gt,
                        isFetchingNextPage: ht,
                        onLoadNextPage: () => void dt(),
                      },
                      `skill:${rt?.pages.at(-1)?.next_cursor ?? `end`}`,
                    ),
                ],
              }),
            })
          : (0, X.jsx)(Ft, { titleId: p, items: m })),
      (t[93] = i),
      (t[94] = b),
      (t[95] = m),
      (t[96] = Qe),
      (t[97] = dt),
      (t[98] = k),
      (t[99] = z),
      (t[100] = $e),
      (t[101] = mt),
      (t[102] = Ue),
      (t[103] = Pt),
      (t[104] = tt),
      (t[105] = ht),
      (t[106] = G),
      (t[107] = Ne),
      (t[108] = S),
      (t[109] = L),
      (t[110] = H),
      (t[111] = M),
      (t[112] = nt),
      (t[113] = lt),
      (t[114] = gt),
      (t[115] = B),
      (t[116] = q),
      (t[117] = s),
      (t[118] = We),
      (t[119] = Pe),
      (t[120] = Te),
      (t[121] = At),
      (t[122] = Ze),
      (t[123] = N),
      (t[124] = f),
      (t[125] = se),
      (t[126] = _),
      (t[127] = It),
      (t[128] = j?.pages),
      (t[129] = rt?.pages),
      (t[130] = P),
      (t[131] = p),
      (t[132] = an),
      (t[133] = Z),
      (t[134] = Cn))
    : (Cn = t[134]);
  let wn;
  t[135] !== xn || t[136] !== Sn || t[137] !== Cn
    ? ((wn = (0, X.jsx)(st, { actions: xn, onSubmit: Sn, children: Cn })),
      (t[135] = xn),
      (t[136] = Sn),
      (t[137] = Cn),
      (t[138] = wn))
    : (wn = t[138]);
  let Tn;
  return (
    t[139] !== on || t[140] !== cn || t[141] !== wn
      ? ((Tn = (0, X.jsx)(Ce, {
          open: !0,
          onOpenChange: on,
          contentProps: cn,
          children: wn,
        })),
        (t[139] = on),
        (t[140] = cn),
        (t[141] = wn),
        (t[142] = Tn))
      : (Tn = t[142]),
    Tn
  );
}
function Bt(e) {
  return (0, X.jsx)(h, { ...e });
}
function Vt(e) {
  (e.preventDefault(),
    e.currentTarget instanceof HTMLElement && e.currentTarget.focus());
}
function Ht(e) {
  return e.id;
}
function Ut(e) {
  return e.kind === `site` ? [e.site.artifact_id] : [];
}
function Wt(e) {
  return e.name.trim().toLowerCase();
}
function Gt(e) {
  return [e.pin_id, e];
}
function Kt(e) {
  return [e.pin_id, e];
}
function qt(e) {
  let { pin: t } = e;
  return t;
}
function Jt(e) {
  return e.kind === `site` ? e.site : e.pin;
}
function Yt(e) {
  return e.scope === `user` && e.pluginId == null;
}
function Xt(e) {
  return e.path;
}
function Zt(e) {
  return e.skills;
}
function Qt(e) {
  return e.items;
}
function $t(e) {
  return e.items;
}
function en(e) {
  return e.next_cursor;
}
function tn(e) {
  if (e instanceof Pe)
    try {
      return ue({ error: d() }).safeParse(JSON.parse(e.message)).data?.error;
    } catch {
      return;
    }
}
var nn, rn, Y, X;
function Z() {
  return (Z = e(() => {
    ((nn = He()),
      m(),
      N(),
      D(),
      xe(),
      We(),
      ke(),
      (rn = t(Ne(), 1)),
      Oe(),
      (Y = C()),
      g(),
      k(),
      Ke(),
      u(),
      se(),
      Ue(),
      be(),
      it(),
      f(),
      me(),
      vt(),
      p(),
      he(),
      Ze(),
      E(),
      y(),
      nt(),
      s(),
      mt(),
      Dt(),
      L(),
      Pt(),
      Rt(),
      (X = T()));
  }))();
}
export { Z as n, St as r, zt as t };
//# sourceMappingURL=dialog-a66e697bcfee.js.map
