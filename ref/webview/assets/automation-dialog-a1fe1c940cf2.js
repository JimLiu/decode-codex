import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CG as t,
  Dqt as n,
  EU as r,
  GJt as i,
  Gjt as a,
  HB as o,
  Hcn as s,
  Hdn as c,
  Hh as l,
  JU as u,
  KJt as d,
  KNt as f,
  Ldn as p,
  ME as m,
  MO as h,
  Mst as ee,
  NO as te,
  Nin as g,
  Nst as _,
  Oin as v,
  PE as y,
  QT as b,
  QU as x,
  Rdn as S,
  Rin as C,
  SG as w,
  Sdn as T,
  UB as ne,
  Ucn as E,
  Uh as D,
  Wjt as O,
  XT as k,
  XU as A,
  YH as j,
  YU as M,
  ZU as N,
  ajt as P,
  b3t as F,
  cC as I,
  cfn as L,
  cjt as re,
  eU as ie,
  eln as ae,
  f7t as R,
  gU as oe,
  i6 as se,
  ikt as ce,
  j7t as le,
  lkt as ue,
  mkt as de,
  oC as z,
  pC as B,
  qU as V,
  sfn as H,
  udn as fe,
  vYt as U,
  vtt as pe,
  w3t as me,
  wG as he,
  x3t as ge,
  xG as _e,
  y7t as ve,
} from "./app-shared-122c56612a72.js";
import {
  Cl as ye,
  Du as be,
  Eu as xe,
  FBt as Se,
  NBt as W,
  Njt as G,
  Ou as Ce,
  P2t as we,
  Pjt as K,
  Qc as Te,
  Tzt as q,
  Xl as J,
  Zl as Ee,
  aGt as Y,
  au as De,
  cl as Oe,
  cu as ke,
  eGt as X,
  eMn as Ae,
  ku as je,
  sMn as Me,
  su as Ne,
  vbn as Pe,
  wzt as Fe,
  ybn as Ie,
} from "./app-initial-69cd8dbddec5.js";
import {
  $d as Le,
  Jg as Re,
  Kg as ze,
  Qd as Be,
  qg as Ve,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as He,
  t as Ue,
} from "./model-and-reasoning-effort-translations-a7cd15d79855.js";
function We(e) {
  let t = (0, qe.c)(2),
    n;
  return (
    t[0] === e ? (n = t[1]) : ((n = { enabled: e }), (t[0] = e), (t[1] = n)),
    ve(Ye, n)
  );
}
function Ge(e) {
  return Je.parse(e)
    .models.filter((e) => e.visibility === `list`)
    .sort((e, t) => e.priority - t.priority)
    .map((e, t) => ({
      id: e.slug,
      upgrade: null,
      upgradeInfo: null,
      availabilityNux: null,
      modelSpecialty: null,
      availableAccessPrograms: null,
      model: e.slug,
      displayName: e.display_name,
      description: e.description ?? ``,
      hidden: !1,
      isDefault: t === 0,
      defaultReasoningEffort: e.default_reasoning_level,
      supportedReasoningEfforts: e.supported_reasoning_levels.flatMap((e) => {
        let t = F.safeParse(e.effort);
        return t.success
          ? [{ reasoningEffort: t.data, description: e.description }]
          : [];
      }),
      inputModalities: [],
      supportsPersonality: !1,
      multiAgentVersion: null,
      additionalSpeedTiers: [],
      serviceTiers: [],
      defaultServiceTier: null,
    }));
}
function Ke(e, t) {
  return t?.isLoading
    ? null
    : t == null
      ? e == null || e.length === 0
        ? null
        : Fe({
            userSavedModelString: null,
            userSavedReasoningEffort: null,
            listModelsData: {
              models: e,
              defaultModel: e.find((e) => e.isDefault) ?? null,
              hasModelSupportingMaxReasoningEffort: e.some((e) =>
                e.supportedReasoningEfforts.some(
                  (e) => e.reasoningEffort === `max`,
                ),
              ),
              hasModelSupportingUltraReasoningEffort: e.some((e) =>
                e.supportedReasoningEfforts.some(
                  (e) => e.reasoningEffort === `ultra`,
                ),
              ),
            },
          })
      : { ...t, reasoningEffort: me(t.reasoningEffort) };
}
var qe, Je, Ye;
function Xe() {
  return (Xe = e(() => {
    ((qe = H()),
      R(),
      U(),
      fe(),
      de(),
      d(),
      q(),
      a(),
      re(),
      (Je = S({
        models: T(
          S({
            slug: c(),
            display_name: c(),
            description: c().nullish(),
            visibility: c(),
            priority: p(),
            default_reasoning_level: F,
            supported_reasoning_levels: T(S({ effort: c(), description: c() })),
          }),
        ),
      })),
      (Ye = le(i, ({ get: e }) => {
        let t = e(ce),
          n = e(ue);
        return {
          queryKey: [`cloud-automation-models`, t, n],
          enabled: t != null && n != null,
          staleTime: O.FIVE_MINUTES,
          retry: !1,
          queryFn: async ({ signal: e }) => {
            if (t == null || n == null)
              throw Error(`Sign in to load automation models`);
            return Ge(
              await P.safeGet(`/wham/models`, {
                parameters: { query: { client_version: `0.160.1` } },
                additionalHeaders: { "ChatGPT-Account-ID": t },
                expectedIdentity: { accountId: t, userId: n },
                signal: e,
              }),
            );
          },
        };
      })));
  }))();
}
function Ze(e) {
  let t = (0, Z.c)(14),
    { id: n, value: r, autoFocus: i, readOnly: a, onChange: o } = e,
    s = a !== void 0 && a,
    c = C(),
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = c.formatMessage({
        id: `settings.automations.nameLabel`,
        defaultMessage: `Name`,
        description: `Label for automation name input`,
      })),
      (t[0] = c),
      (t[1] = l));
  let u;
  t[2] === c
    ? (u = t[3])
    : ((u = c.formatMessage({
        id: `settings.automations.namePlaceholder`,
        defaultMessage: `Scheduled task title`,
        description: `Placeholder for scheduled task name input`,
      })),
      (t[2] = c),
      (t[3] = u));
  let d;
  t[4] === o
    ? (d = t[5])
    : ((d =
        o == null
          ? void 0
          : (e) => {
              o(e.target.value);
            }),
      (t[4] = o),
      (t[5] = d));
  let f;
  return (
    t[6] !== i ||
    t[7] !== n ||
    t[8] !== s ||
    t[9] !== l ||
    t[10] !== u ||
    t[11] !== d ||
    t[12] !== r
      ? ((f = (0, $.jsx)(`input`, {
          id: n,
          "data-testid": `automation-title-input`,
          autoFocus: i,
          className: st,
          "aria-label": l,
          readOnly: s,
          value: r,
          placeholder: u,
          onChange: d,
        })),
        (t[6] = i),
        (t[7] = n),
        (t[8] = s),
        (t[9] = l),
        (t[10] = u),
        (t[11] = d),
        (t[12] = r),
        (t[13] = f))
      : (f = t[13]),
    f
  );
}
function Qe(e) {
  let t = (0, Z.c)(11),
    { isReadOnlySandbox: n, isDangerFullAccess: r } = e,
    i = C(),
    a;
  t[0] !== r || t[1] !== n
    ? ((a = (0, $.jsx)(tt, { isReadOnlySandbox: n, isDangerFullAccess: r })),
      (t[0] = r),
      (t[1] = n),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === i
    ? (o = t[4])
    : ((o = i.formatMessage({
        id: `settings.automations.banner.tooltipLabel`,
        defaultMessage: `Scheduled task sandbox details`,
        description: `Aria label for the scheduled task sandbox details tooltip trigger`,
      })),
      (t[3] = i),
      (t[4] = o));
  let s;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(G, { className: `icon-sm` })), (t[5] = s))
    : (s = t[5]);
  let c;
  t[6] === o
    ? (c = t[7])
    : ((c = (0, $.jsx)(m, {
        className: `shrink-0`,
        "aria-label": o,
        color: `ghostTertiary`,
        size: `inline`,
        children: s,
      })),
      (t[6] = o),
      (t[7] = c));
  let l;
  return (
    t[8] !== a || t[9] !== c
      ? ((l = (0, $.jsx)(k, {
          cloneCustomTrigger: !0,
          tooltipContent: a,
          side: `top`,
          align: `center`,
          interactive: !0,
          tooltipClassName: `max-w-md text-start`,
          children: c,
        })),
        (t[8] = a),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function $e(e) {
  let t = (0, Z.c)(79),
    {
      draft: r,
      setDraft: i,
      roots: a,
      onSubmit: o,
      formId: s,
      disablePromptAutoFocus: c,
      promptSize: d,
    } = e,
    f = c !== void 0 && c,
    p = d === void 0 ? `default` : d,
    m = C(),
    h = (0, Q.useRef)(null),
    ee = (0, Q.useRef)(null),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () =>
        ye(``, {
          defaultTextKind: `prompt`,
          enableFileMentions: !0,
          enableSelectedTextLinks: !0,
          enableSkillMentions: !1,
          enterBehavior: `newline`,
          restoreMarkdownLinksAsTextLinks: !0,
        })),
      (t[0] = g))
    : (g = t[0]);
  let [_] = (0, Q.useState)(g),
    v;
  t[1] === r ? (v = t[2]) : ((v = te(r)), (t[1] = r), (t[2] = v));
  let y = v,
    b;
  t[3] !== y || t[4] !== a
    ? ((b = y ? [] : a), (t[3] = y), (t[4] = a), (t[5] = b))
    : (b = t[5]);
  let S = b,
    T = Ee(_),
    ne;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = { enabled: !0, hostId: n }), (t[6] = ne))
    : (ne = t[6]);
  let E = Me(ne),
    D;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = { enabled: !0, hostId: n }), (t[7] = D))
    : (D = t[7]);
  let O = w(D),
    k;
  t[8] !== O || t[9] !== S
    ? ((k = { enabled: O, hostId: n, roots: S }),
      (t[8] = O),
      (t[9] = S),
      (t[10] = k))
    : (k = t[10]);
  let { data: j } = ie(k),
    M;
  t[11] === O
    ? (M = t[12])
    : ((M = { enabled: O, hostId: n }), (t[11] = O), (t[12] = M));
  let N = he(M),
    P;
  t[13] === N
    ? (P = t[14])
    : ((P = { computerUseAvailability: N, hostId: n }),
      (t[13] = N),
      (t[14] = P));
  let F = u(P),
    I;
  t[15] === O
    ? (I = t[16])
    : ((I = { enabled: O, hostId: n }), (t[15] = O), (t[16] = I));
  let L = x(I),
    re;
  t[17] === O
    ? (re = t[18])
    : ((re = { enabled: O, hostId: n }), (t[17] = O), (t[18] = re));
  let ae = A(re),
    R,
    se;
  t[19] !== N || t[20] !== L || t[21] !== ae || t[22] !== j || t[23] !== F
    ? ((R =
        j == null
          ? void 0
          : oe({
              plugins: j,
              isComputerUseAvailable: N.available,
              isExternalBrowserUseAvailable: L.available,
              isInAppBrowserUseAvailable: ae.available,
              isMessagesAvailable: F.available,
            })),
      (se = R == null ? void 0 : Ce(R)),
      (t[19] = N),
      (t[20] = L),
      (t[21] = ae),
      (t[22] = j),
      (t[23] = F),
      (t[24] = R),
      (t[25] = se))
    : ((R = t[24]), (se = t[25]));
  let ce = se != null,
    le;
  t[26] === ce
    ? (le = t[27])
    : ((le = { enabled: ce }), (t[26] = ce), (t[27] = le));
  let { nativeApps: ue } = be(le),
    de;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = { enabled: !0 }), (t[28] = de))
    : (de = t[28]);
  let { skills: z } = Ie(S, void 0, de),
    B,
    V;
  (t[29] !== E || t[30] !== R || t[31] !== z || t[32] !== ue || t[33] !== _
    ? ((B = () => {
        _.syncMentionMetadata({
          skills: z,
          apps: E,
          plugins: R ?? [],
          nativeApps: ue,
        });
      }),
      (V = [E, R, z, ue, _]),
      (t[29] = E),
      (t[30] = R),
      (t[31] = z),
      (t[32] = ue),
      (t[33] = _),
      (t[34] = B),
      (t[35] = V))
    : ((B = t[34]), (V = t[35])),
    (0, Q.useEffect)(B, V));
  let H, fe;
  (t[36] !== r.prompt || t[37] !== _
    ? ((H = () => {
        _.getText() !== r.prompt && _.setPromptText(r.prompt);
      }),
      (fe = [r.prompt, _]),
      (t[36] = r.prompt),
      (t[37] = _),
      (t[38] = H),
      (t[39] = fe))
    : ((H = t[38]), (fe = t[39])),
    (0, Q.useEffect)(H, fe));
  let U, pe;
  (t[40] !== _ || t[41] !== i
    ? ((U = () =>
        we(_.view, () => {
          let e = _.getText();
          i((t) => (t.prompt === e ? t : { ...t, prompt: e }));
        })),
      (pe = [_, i]),
      (t[40] = _),
      (t[41] = i),
      (t[42] = U),
      (t[43] = pe))
    : ((U = t[42]), (pe = t[43])),
    (0, Q.useEffect)(U, pe));
  let me;
  t[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = () => {
        h.current?.requestSubmit();
      }),
      (t[44] = me))
    : (me = t[44]);
  let ge = me,
    _e = p === `compact` ? lt : ct,
    ve = T.ui?.active ?? !1,
    xe = T.ui?.query ?? ``,
    Se = T.ui?.source ?? null,
    W;
  t[45] !== r.model ||
  t[46] !== T.addMention ||
  t[47] !== T.closeAutocomplete ||
  t[48] !== T.setSelectedMention ||
  t[49] !== S ||
  t[50] !== xe ||
  t[51] !== Se
    ? ((W = (0, $.jsx)(ke, {
        hostId: n,
        onAddContext: T.addMention,
        onRequestClose: T.closeAutocomplete,
        onUpdateSelectedMention: T.setSelectedMention,
        query: xe,
        fileSearchRootPaths: S,
        selectedModel: r.model,
        skillRoots: S,
        source: Se,
      })),
      (t[45] = r.model),
      (t[46] = T.addMention),
      (t[47] = T.closeAutocomplete),
      (t[48] = T.setSelectedMention),
      (t[49] = S),
      (t[50] = xe),
      (t[51] = Se),
      (t[52] = W))
    : (W = t[52]);
  let G;
  t[53] !== T.ui || t[54] !== _ || t[55] !== ve || t[56] !== W
    ? ((G = (0, $.jsx)(l, {
        anchorRef: ee,
        composerController: _,
        isActive: ve,
        mentionUiState: T.ui,
        placement: `bottom`,
        portalRoot: `body`,
        zIndexClassName: `z-[10000]`,
        children: W,
      })),
      (t[53] = T.ui),
      (t[54] = _),
      (t[55] = ve),
      (t[56] = W),
      (t[57] = G))
    : (G = t[57]);
  let K;
  t[58] === m
    ? (K = t[59])
    : ((K = m.formatMessage({
        id: `settings.automations.promptLabel`,
        defaultMessage: `Prompt`,
        description: `Label for automation prompt input`,
      })),
      (t[58] = m),
      (t[59] = K));
  let Te = p === `compact` ? `4rem` : `16rem`,
    q;
  t[60] === m
    ? (q = t[61])
    : ((q = m.formatMessage({
        id: `settings.automations.promptPlaceholderChatGPT`,
        defaultMessage: `Describe what ChatGPT should do`,
        description: `Placeholder text for the scheduled task prompt input`,
      })),
      (t[60] = m),
      (t[61] = q));
  let J;
  t[62] === T.handleMentionEvent
    ? (J = t[63])
    : ((J = (e) => {
        De(e, { onAtMention: T.handleMentionEvent, onSkillMention: et });
      }),
      (t[62] = T.handleMentionEvent),
      (t[63] = J));
  let Y;
  t[64] !== f ||
  t[65] !== _ ||
  t[66] !== _e ||
  t[67] !== K ||
  t[68] !== Te ||
  t[69] !== q ||
  t[70] !== J
    ? ((Y = (0, $.jsx)(Oe, {
        className: _e,
        composerController: _,
        ariaLabel: K,
        minHeight: Te,
        disableAutoFocus: f,
        placeholder: q,
        onSuggestionHandler: J,
        onSubmit: ge,
      })),
      (t[64] = f),
      (t[65] = _),
      (t[66] = _e),
      (t[67] = K),
      (t[68] = Te),
      (t[69] = q),
      (t[70] = J),
      (t[71] = Y))
    : (Y = t[71]);
  let X;
  t[72] !== G || t[73] !== Y
    ? ((X = (0, $.jsx)(`div`, {
        className: `flex flex-col gap-4`,
        children: (0, $.jsx)(`div`, {
          className: `flex flex-col gap-2`,
          children: (0, $.jsxs)(`div`, {
            ref: ee,
            className: `relative`,
            children: [G, Y],
          }),
        }),
      })),
      (t[72] = G),
      (t[73] = Y),
      (t[74] = X))
    : (X = t[74]);
  let Ae;
  return (
    t[75] !== s || t[76] !== o || t[77] !== X
      ? ((Ae = (0, $.jsx)(`form`, {
          id: s,
          ref: h,
          className: `flex flex-col gap-0`,
          onSubmit: o,
          children: X,
        })),
        (t[75] = s),
        (t[76] = o),
        (t[77] = X),
        (t[78] = Ae))
      : (Ae = t[78]),
    Ae
  );
}
function et() {}
function tt(e) {
  let t = (0, Z.c)(3),
    { isReadOnlySandbox: n, isDangerFullAccess: r } = e;
  if (r) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`div`, {
            className: `flex flex-col gap-1`,
            children: (0, $.jsx)(`p`, {
              className: `text-danger`,
              children: (0, $.jsx)(g, {
                id: `settings.automations.banner.dangerChatGPT`,
                defaultMessage: `Scheduled tasks run with your default sandbox settings, which are currently set to Full Access. Running scheduled tasks in the background with Full Access carries elevated risk, as ChatGPT may modify files, run commands, and access network without asking. Consider updating sandbox settings to workspace write, and using <rulesDocsLink>rules</rulesDocsLink> to selectively define which commands the agent can run with full access.`,
                description: `Warning shown in the scheduled task editor when dangerous sandbox mode is enabled`,
                values: { rulesDocsLink: rt },
              }),
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, $.jsx)(`div`, {
          className: `flex flex-col gap-1`,
          children: (0, $.jsx)(`p`, {
            children: n
              ? (0, $.jsx)(g, {
                  id: `settings.automations.banner.defaultHowTo.readOnly`,
                  defaultMessage: `Scheduled tasks run with your default sandbox settings, which are set to read-only. Tool calls will fail if they require modifying files, accessing network, or working with apps on your computer. Consider updating sandbox settings to workspace write.`,
                  description: `Follow-up guidance shown in the scheduled task editor when default sandbox mode is read-only`,
                })
              : (0, $.jsx)(g, {
                  id: `settings.automations.banner.defaultHowTo.configuredSandbox`,
                  defaultMessage: `Scheduled tasks use your configured sandbox settings. Projectless tasks can write files in their generated workspace, and their network access follows your configured setting. They run without approval prompts unless your organization requires them. You can selectively allowlist commands to run outside the sandbox using <rulesDocsLink>rules</rulesDocsLink>.`,
                  description: `Follow-up guidance shown in the scheduled task editor when default sandbox mode is workspace write`,
                  values: { rulesDocsLink: nt },
                }),
          }),
        })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function nt(e) {
  let t = Array.isArray(e) ? e.join(``) : e;
  return (0, $.jsx)(`a`, {
    className: `text-info underline-offset-2 hover:underline`,
    href: X,
    rel: `noreferrer`,
    target: `_blank`,
    children: t,
  });
}
function rt(e) {
  let t = Array.isArray(e) ? e.join(``) : e;
  return (0, $.jsx)(`a`, {
    className: `text-danger underline underline-offset-2 hover:underline`,
    href: X,
    rel: `noreferrer`,
    target: `_blank`,
    children: t,
  });
}
function it(e) {
  let t = (0, Z.c)(60),
    {
      field: n,
      catalog: r,
      variant: i,
      selectedModel: a,
      reasoningEffort: o,
      align: c,
      className: l,
      onSelect: u,
    } = e,
    d = r === void 0 ? `local` : r,
    f = i === void 0 ? `default` : i,
    p = c === void 0 ? `start` : c,
    h = C(),
    te = (0, Q.useRef)(null),
    _ = d === `local`,
    v;
  t[0] === a
    ? (v = t[1])
    : ((v = a == null ? void 0 : new Set([a])), (t[0] = a), (t[1] = v));
  let y;
  t[2] !== _ || t[3] !== v
    ? ((y = { enabled: _, additionalAvailableModels: v }),
      (t[2] = _),
      (t[3] = v),
      (t[4] = y))
    : (y = t[4]);
  let b = Se(y),
    x = We(d === `cloud`),
    S = d === `cloud` ? x : b,
    w = d === `cloud` ? x.data : b.data?.models;
  if (w == null && S.isError) {
    let e = f === `form` && `not-disabled:not-aria-disabled:text-secondary`,
      n;
    t[5] === e ? (n = t[6]) : ((n = s(e)), (t[5] = e), (t[6] = n));
    let r;
    t[7] === S
      ? (r = t[8])
      : ((r = () => void S.refetch()), (t[7] = S), (t[8] = r));
    let i;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(g, {
          id: `automations.models.retry`,
          defaultMessage: `Couldn’t load models. Retry`,
          description: `Retry loading the automation model catalog after a failure`,
        })),
        (t[9] = i))
      : (i = t[9]);
    let a;
    return (
      t[10] !== n || t[11] !== r
        ? ((a = (0, $.jsx)(m, {
            className: n,
            color: `ghostTertiary`,
            size: `formValue`,
            onClick: r,
            children: i,
          })),
          (t[10] = n),
          (t[11] = r),
          (t[12] = a))
        : (a = t[12]),
      a
    );
  }
  let T, E, D, O, k, A, j, M, N, P;
  if (
    t[13] !== p ||
    t[14] !== l ||
    t[15] !== n ||
    t[16] !== h ||
    t[17] !== w ||
    t[18] !== u ||
    t[19] !== o ||
    t[20] !== a ||
    t[21] !== f
  ) {
    let e = w?.find((e) => e.model === a) ?? null,
      r = ge({ model: e, reasoningEffort: o }),
      i = ne(r) ? r : null,
      c = ze(w, a ?? ``).filter(ot),
      d = c.length === 0 ? null : Ve(i, c),
      _ = w == null || (n === `reasoning` && (e == null || c.length === 0)),
      v;
    t[32] !== n || t[33] !== h
      ? ((v =
          n === `model`
            ? h.formatMessage({
                id: `settings.automations.model.ariaLabel`,
                defaultMessage: `Model`,
                description: `Aria label for the scheduled task model dropdown`,
              })
            : h.formatMessage({
                id: `settings.automations.reasoning.ariaLabel`,
                defaultMessage: `Reasoning`,
                description: `Aria label for the scheduled task reasoning level dropdown`,
              })),
        (t[32] = n),
        (t[33] = h),
        (t[34] = v))
      : (v = t[34]);
    let y = v;
    ((T = z),
      (P = !0),
      (E = p),
      (D = te),
      t[35] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (e) => {
            let t = te.current?.querySelector(`[data-selected="true"]`);
            t != null &&
              (e.preventDefault(),
              t.focus({ preventScroll: !0 }),
              requestAnimationFrame(() => {
                t.scrollIntoView({ block: `nearest` });
              }));
          }),
          (t[35] = O))
        : (O = t[35]),
      (k = `menuNarrow`),
      (A = _));
    let b = f === `form` && `not-disabled:not-aria-disabled:text-secondary`,
      x;
    t[36] !== l || t[37] !== b
      ? ((x = s(`min-w-0`, b, l)), (t[36] = l), (t[37] = b), (t[38] = x))
      : (x = t[38]);
    let S = f === `form` ? `ghostTertiary` : `ghost`,
      C = f === `form` ? `formValue` : `composerSm`,
      F =
        n === `model`
          ? a != null && a.trim().length > 0
            ? (0, $.jsx)(Be, {
                displayName: e?.displayName ?? a,
                labelClassName: f === "default" ? `text-default` : void 0,
                model: a,
              })
            : w == null
              ? (0, $.jsx)(`span`, {
                  className: s(`truncate`, f === "default" && `text-default`),
                  children: (0, $.jsx)(g, {
                    id: `settings.automations.model.loading`,
                    defaultMessage: `Loading model`,
                    description: `Fallback label while automation model options are loading`,
                  }),
                })
              : (0, $.jsx)(`span`, {
                  className: s(`truncate`, f === "default" && `text-default`),
                  children: (0, $.jsx)(g, {
                    id: `settings.automations.model.select`,
                    defaultMessage: `Select model`,
                    description: `Placeholder for the scheduled task model dropdown`,
                  }),
                })
          : (0, $.jsx)(`span`, {
              className: f === "default" ? `text-default` : void 0,
              children:
                d == null
                  ? (0, $.jsx)(g, {
                      id: `settings.automations.reasoning.unavailable`,
                      defaultMessage: `Unavailable`,
                      description: `Reasoning effort dropdown label when the selected task model has no supported effort options`,
                    })
                  : (0, $.jsx)(Ue, { effort: d }),
            }),
      L;
    (t[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((L = (0, $.jsx)(se, { className: `text-tertiary` })), (t[39] = L))
      : (L = t[39]),
      t[40] !== y ||
      t[41] !== _ ||
      t[42] !== x ||
      t[43] !== S ||
      t[44] !== C ||
      t[45] !== F
        ? ((j = (0, $.jsxs)(m, {
            "aria-label": y,
            className: x,
            color: S,
            disabled: _,
            size: C,
            children: [F, L],
          })),
          (t[40] = y),
          (t[41] = _),
          (t[42] = x),
          (t[43] = S),
          (t[44] = C),
          (t[45] = F),
          (t[46] = j))
        : (j = t[46]),
      (M = `vertical-scroll-fade-mask flex max-h-[250px] flex-col overflow-y-auto`),
      (N =
        n === `model`
          ? w?.map((e) =>
              (0, $.jsx)(
                I.Item,
                {
                  "data-selected": e.model === a,
                  rightIconAsset: e.model === a ? ee : void 0,
                  onSelect: () => {
                    let t = ge({ model: e, reasoningEffort: o }),
                      n = ze(w, e.model).filter(at);
                    u(e.model, n.length === 0 ? null : Ve(t, n));
                  },
                  children: (0, $.jsx)(Be, {
                    displayName: e.displayName,
                    model: e.model,
                  }),
                },
                e.model,
              ),
            )
          : c.map((e) =>
              (0, $.jsx)(
                I.Item,
                {
                  "data-selected": e.reasoningEffort === d,
                  rightIconAsset: e.reasoningEffort === d ? ee : void 0,
                  onSelect: () => {
                    a != null && u(a, e.reasoningEffort);
                  },
                  children: (0, $.jsx)(Ue, { effort: e.reasoningEffort }),
                },
                e.reasoningEffort,
              ),
            )),
      (t[13] = p),
      (t[14] = l),
      (t[15] = n),
      (t[16] = h),
      (t[17] = w),
      (t[18] = u),
      (t[19] = o),
      (t[20] = a),
      (t[21] = f),
      (t[22] = T),
      (t[23] = E),
      (t[24] = D),
      (t[25] = O),
      (t[26] = k),
      (t[27] = A),
      (t[28] = j),
      (t[29] = M),
      (t[30] = N),
      (t[31] = P));
  } else
    ((T = t[22]),
      (E = t[23]),
      (D = t[24]),
      (O = t[25]),
      (k = t[26]),
      (A = t[27]),
      (j = t[28]),
      (M = t[29]),
      (N = t[30]),
      (P = t[31]));
  let F;
  t[47] !== M || t[48] !== N
    ? ((F = (0, $.jsx)(`div`, { className: M, children: N })),
      (t[47] = M),
      (t[48] = N),
      (t[49] = F))
    : (F = t[49]);
  let L;
  return (
    t[50] !== T ||
    t[51] !== E ||
    t[52] !== D ||
    t[53] !== O ||
    t[54] !== k ||
    t[55] !== A ||
    t[56] !== j ||
    t[57] !== F ||
    t[58] !== P
      ? ((L = (0, $.jsx)(T, {
          modal: P,
          align: E,
          contentRef: D,
          onOpenAutoFocus: O,
          contentWidth: k,
          disabled: A,
          triggerButton: j,
          children: F,
        })),
        (t[50] = T),
        (t[51] = E),
        (t[52] = D),
        (t[53] = O),
        (t[54] = k),
        (t[55] = A),
        (t[56] = j),
        (t[57] = F),
        (t[58] = P),
        (t[59] = L))
      : (L = t[59]),
    L
  );
}
function at(e) {
  return e.reasoningEffort !== `persistent`;
}
function ot(e) {
  return e.reasoningEffort !== `persistent`;
}
var Z, Q, $, st, ct, lt;
function ut() {
  return (ut = e(() => {
    ((Z = H()),
      _(),
      E(),
      U(),
      o(),
      (Q = L()),
      v(),
      Ae(),
      h(),
      Xe(),
      D(),
      Ne(),
      je(),
      He(),
      Le(),
      Re(),
      J(),
      xe(),
      Y(),
      y(),
      B(),
      pe(),
      b(),
      t(),
      N(),
      M(),
      _e(),
      V(),
      K(),
      j(),
      r(),
      Te(),
      W(),
      f(),
      Pe(),
      ($ = ae()),
      (st = `text-default placeholder:text-tertiary m-0 w-full min-w-0 appearance-none bg-transparent p-0 text-lg leading-tight outline-none`),
      (ct = s(
        `text-default placeholder:text-tertiary w-full text-base outline-none`,
        `max-h-[32rem]`,
        `[&_.ProseMirror]:leading-relaxed`,
        `extension:[&_.ProseMirror]:leading-normal`,
        `[&_.ProseMirror]:px-0`,
        `[&_.ProseMirror]:py-0`,
      )),
      (lt = s(
        `text-default placeholder:text-tertiary w-full text-base outline-none`,
        `max-h-64`,
        `[&_.ProseMirror]:leading-relaxed`,
        `extension:[&_.ProseMirror]:leading-normal`,
        `[&_.ProseMirror]:p-4`,
      )));
  }))();
}
export {
  ut as a,
  We as c,
  Ze as i,
  it as n,
  Ke as o,
  Qe as r,
  Xe as s,
  $e as t,
};
//# sourceMappingURL=automation-dialog-a1fe1c940cf2.js.map
