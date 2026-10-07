const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./site-automation-create-dialog-b2c07bfbd1dc.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./configuration-schedule-d30cfac74968.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./schedule-draft-7ab5d6eee4c0.js",
      "./automation-destination-dropdowns-b656cea4c259.js",
      "./automation-dialog-a1fe1c940cf2.js",
      "./model-and-reasoning-effort-translations-a7cd15d79855.js",
      "./automation-frequency-section-5fa30e5f7829.js",
      "./DatePicker-8cabde08f47b.js",
      "./helpers-ee511de65035.js",
      "./PlatformUIKitContext-bcfa568f1b5b.js",
      "./ChevronRight-9285a7eb380e.js",
      "./DatePicker-c4bc775bfdef.css",
      "./PlatformUIKitProvider-640386cd109b.js",
      "./plugins-state-909dd7d227cb.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Bvt as n,
  D$ as r,
  DO as i,
  Ejt as a,
  FG as o,
  Fd as ee,
  GD as te,
  Gvt as s,
  HE as c,
  HMt as l,
  Id as u,
  LE as ne,
  ME as d,
  MO as f,
  Nin as p,
  Oin as m,
  P$ as h,
  PE as g,
  PG as _,
  Qun as v,
  RE as y,
  Rin as re,
  TE as b,
  UPt as x,
  VE as ie,
  WMt as ae,
  Y5t as S,
  YPt as oe,
  ZO as C,
  _7t as w,
  cD as T,
  cO as E,
  eD as D,
  eln as O,
  f7t as k,
  fD as se,
  hdt as ce,
  i7t as le,
  kjt as A,
  lkt as j,
  m7t as ue,
  mD as de,
  mkt as M,
  oD as fe,
  sfn as N,
  tk as pe,
  uO as me,
  wE as P,
  wdt as F,
} from "./app-shared-122c56612a72.js";
import {
  Gin as I,
  IPn as he,
  LPn as L,
  Uin as ge,
  Win as _e,
  jAn as R,
  kAn as ve,
  nZt as z,
  tZt as B,
} from "./app-initial-69cd8dbddec5.js";
import { o as V, t as ye } from "./appgen-access-e71011dbf77a.js";
import { r as H, t as be } from "./appgen-automations-state-ff9ef18eefe9.js";
import {
  n as xe,
  r as U,
  t as W,
} from "./site-automation-setup-state-39372f78d74f.js";
import {
  i as G,
  n as Se,
  r as Ce,
  t as we,
} from "./automation-detail-panel-1f14031f0700.js";
function Te(e) {
  let t = (0, Oe.c)(98),
    a = ue(r),
    { proposal: s } = e,
    c = re(),
    l = le(),
    u = ae(`282477705`),
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = { name: `automations.cloud` }), (t[0] = f))
    : (f = t[0]);
  let { isCapable: m } = w(ie, f),
    { data: h, refetch: g } = w(ce, s.projectId),
    { accountId: _, userId: v } = o(),
    y;
  t[1] !== _ || t[2] !== s.projectId || t[3] !== v
    ? ((y = JSON.stringify([_, v, s.projectId])),
      (t[1] = _),
      (t[2] = s.projectId),
      (t[3] = v),
      (t[4] = y))
    : (y = t[4]);
  let b = y,
    x = w(U, b),
    S = x?.status === `pending`,
    C = x?.status === `failed`,
    T;
  t[5] === c
    ? (T = t[6])
    : ((T = c.formatMessage({
        id: `siteAutomation.createError`,
        defaultMessage: `Couldn’t finish setting up this scheduled task. Try again here to continue.`,
        description: `Error when saving, linking, or enabling a Site schedule fails; retry reuses the paused task if it was already created`,
      })),
      (t[5] = c),
      (t[6] = T));
  let E = T,
    O;
  t[7] !== e.presentation || t[8] !== e.tabState || t[9] !== x
    ? ((O = x?.status === `saved` ? x.automationId : null),
      O == null &&
        e.presentation !== `dialog` &&
        (O = e.tabState.savedAutomationId),
      (t[7] = e.presentation),
      (t[8] = e.tabState),
      (t[9] = x),
      (t[10] = O))
    : (O = t[10]);
  let k;
  t[11] !== s.prompt ||
  t[12] !== s.rrule ||
  t[13] !== s.title ||
  t[14] !== x?.draft
    ? ((k = x?.draft ?? {
        ...me,
        kind: `cron`,
        name: s.title,
        prompt: s.prompt,
        scheduleConfig: pe(s.rrule ?? null),
      }),
      (t[11] = s.prompt),
      (t[12] = s.rrule),
      (t[13] = s.title),
      (t[14] = x?.draft),
      (t[15] = k))
    : (k = t[15]);
  let A = k,
    M;
  t[16] !== A || t[17] !== a || t[18] !== b
    ? ((M = (e) => {
        let t = a.get(U, b);
        t?.status !== `pending` &&
          t?.status !== `saved` &&
          a.set(U, b, {
            automationId: t?.automationId ?? null,
            status: `draft`,
            draft: typeof e == `function` ? e(t?.draft ?? A) : e,
          });
      }),
      (t[16] = A),
      (t[17] = a),
      (t[18] = b),
      (t[19] = M))
    : (M = t[19]);
  let N = M,
    P;
  t[20] !== _ ||
  t[21] !== A ||
  t[22] !== u ||
  t[23] !== m ||
  t[24] !== O ||
  t[25] !== S ||
  t[26] !== h ||
  t[27] !== v
    ? ((P =
        u &&
        m &&
        ye(h) &&
        h?.status === `active` &&
        _ != null &&
        v != null &&
        !S &&
        O == null &&
        i(A, `cloud`).canSave),
      (t[20] = _),
      (t[21] = A),
      (t[22] = u),
      (t[23] = m),
      (t[24] = O),
      (t[25] = S),
      (t[26] = h),
      (t[27] = v),
      (t[28] = P))
    : (P = t[28]);
  let F = P,
    I;
  t[29] !== e || t[30] !== a || t[31] !== b
    ? ((I = () => {
        if (e.presentation === `dialog`) {
          e.onClose();
          return;
        }
        a.get(U, b)?.status === `saved` && a.set(U, b, null);
        let t = _e(a, e.tabId);
        t != null && ge(t).closeTab(a, e.tabId);
      }),
      (t[29] = e),
      (t[30] = a),
      (t[31] = b),
      (t[32] = I))
    : (I = t[32]);
  let L = I,
    R;
  t[33] !== _ ||
  t[34] !== F ||
  t[35] !== L ||
  t[36] !== A ||
  t[37] !== E ||
  t[38] !== c ||
  t[39] !== s.closeOnSave ||
  t[40] !== s.projectId ||
  t[41] !== e ||
  t[42] !== g ||
  t[43] !== a ||
  t[44] !== b ||
  t[45] !== v
    ? ((R = async () => {
        let t = a.get(U, b);
        if (!F || t?.status === `pending` || t?.status === `saved`) return;
        let r = t?.automationId ?? null,
          i = (e) => {
            a.set(U, b, {
              draft: A,
              automationId: r,
              status: `failed`,
              errorMessage: ve(e, E),
            });
          };
        a.set(U, b, { draft: A, automationId: r, status: `pending` });
        try {
          let { data: o } = await g({ throwOnError: !0 });
          if (
            a.get(D) !== _ ||
            a.get(j) !== v ||
            !ye(o) ||
            o?.status !== `active`
          ) {
            i();
            return;
          }
          if (r != null) {
            let [e, n] = await Promise.all([
                a.queryClient
                  .fetchQuery({ ...fe(r, _), staleTime: 0 })
                  .catch(De),
                a.get(be, [s.projectId]).refetch(),
              ]),
              { error: o } = n;
            if (a.get(D) !== _ || a.get(j) !== v) {
              i();
              return;
            }
            if (e != null && o != null) {
              i(o);
              return;
            }
            if (e == null || xe(a, s.projectId, t)) {
              a.set(U, b, null);
              return;
            }
          }
          let l = {
              ...te(A, Intl.DateTimeFormat().resolvedOptions().timeZone),
              jawbone_id: r,
              sites_creation_mode: r == null ? `manual` : void 0,
              source_conversation_origin: `tpp`,
              executor: `cloud`,
              is_enabled: !1,
              prompt: `${A.prompt.trim()}\n\nWork on the existing Site with project_id ${s.projectId}. Use the Sites tools to inspect its current implementation before making changes.`,
            },
            u = await a.get(se).mutateAsync({ requestBody: l });
          if (
            ((r = u.id),
            a.set(U, b, { draft: A, automationId: r, status: `pending` }),
            a.get(D) !== _)
          ) {
            i();
            return;
          }
          if (
            (await n.safePost(`/websites/{project_id}/automation-attachments`, {
              parameters: { path: { project_id: s.projectId } },
              requestBody: { automation_id: u.id },
            }),
            a.get(D) !== _)
          ) {
            i();
            return;
          }
          if (
            (a.queryClient.invalidateQueries({
              queryKey: [`site-automation-attachments`],
            }),
            a.queryClient.invalidateQueries({
              queryKey: [`site-automation-backlinks`, _, u.id],
            }),
            await a.get(de).mutateAsync({ automationId: u.id, isEnabled: !0 }),
            a.set(U, b, { draft: A, automationId: u.id, status: `saved` }),
            a.get(D) !== _)
          )
            return;
          (e.presentation !== `dialog` &&
            e.setTabState((e) => ({ ...e, savedAutomationId: u.id })),
            s.closeOnSave &&
              (a.get(oe).success(
                c.formatMessage({
                  id: `appgenAutomations.saved`,
                  defaultMessage: `Schedule saved`,
                  description: `Confirmation after creating, linking, and enabling a Site scheduled task`,
                }),
                { leading: (0, K.jsx)(ne, { asset: ee }) },
              ),
              L()));
        } catch (e) {
          i(e);
        }
      }),
      (t[33] = _),
      (t[34] = F),
      (t[35] = L),
      (t[36] = A),
      (t[37] = E),
      (t[38] = c),
      (t[39] = s.closeOnSave),
      (t[40] = s.projectId),
      (t[41] = e),
      (t[42] = g),
      (t[43] = a),
      (t[44] = b),
      (t[45] = v),
      (t[46] = R))
    : (R = t[46]);
  let z = R,
    V;
  t[47] !== C || t[48] !== E || t[49] !== x?.errorMessage
    ? ((V = C
        ? (0, K.jsx)(B, { type: `error`, content: x?.errorMessage ?? E })
        : null),
      (t[47] = C),
      (t[48] = E),
      (t[49] = x?.errorMessage),
      (t[50] = V))
    : (V = t[50]);
  let H = V,
    W;
  t[51] === O
    ? (W = t[52])
    : ((W =
        O == null
          ? null
          : (0, K.jsx)(B, {
              type: `success`,
              content: (0, K.jsx)(p, {
                id: `siteAutomation.created`,
                defaultMessage: `Your Site’s scheduled task is ready and runs in the cloud`,
                description: `Confirmation after saving and linking a cloud schedule to a Site`,
              }),
            })),
      (t[51] = O),
      (t[52] = W));
  let G = W;
  if (e.presentation === `dialog` && q != null) {
    let e = h?.title ?? s.title,
      n = O != null,
      r;
    t[53] === z
      ? (r = t[54])
      : ((r = () => void z()), (t[53] = z), (t[54] = r));
    let i;
    return (
      t[55] !== F ||
      t[56] !== L ||
      t[57] !== G ||
      t[58] !== A ||
      t[59] !== H ||
      t[60] !== S ||
      t[61] !== N ||
      t[62] !== b ||
      t[63] !== e ||
      t[64] !== n ||
      t[65] !== r
        ? ((i = (0, K.jsx)(
            q,
            {
              siteTitle: e,
              draft: A,
              setDraft: N,
              canSave: F,
              isSaving: S,
              disabled: n,
              error: H,
              confirmation: G,
              onClose: L,
              onSubmit: r,
            },
            b,
          )),
          (t[55] = F),
          (t[56] = L),
          (t[57] = G),
          (t[58] = A),
          (t[59] = H),
          (t[60] = S),
          (t[61] = N),
          (t[62] = b),
          (t[63] = e),
          (t[64] = n),
          (t[65] = r),
          (t[66] = i))
        : (i = t[66]),
      i
    );
  }
  if (e.presentation === `dialog`) return null;
  let Se = A.name,
    Te = e.renderSlots,
    J;
  t[67] !== O || t[68] !== S || t[69] !== N
    ? ((J = S || O != null ? null : (e) => N((t) => ({ ...t, name: e }))),
      (t[67] = O),
      (t[68] = S),
      (t[69] = N),
      (t[70] = J))
    : (J = t[70]);
  let Y;
  t[71] === c
    ? (Y = t[72])
    : ((Y = c.formatMessage({
        id: `siteAutomation.close`,
        defaultMessage: `Close scheduled task setup`,
        description: `Accessible label for closing the Site cloud schedule setup panel`,
      })),
      (t[71] = c),
      (t[72] = Y));
  let X;
  t[73] !== L || t[74] !== Y
    ? ((X = { label: Y, onClose: L }), (t[73] = L), (t[74] = Y), (t[75] = X))
    : (X = t[75]);
  let Z;
  t[76] !== F ||
  t[77] !== L ||
  t[78] !== l ||
  t[79] !== e.tabState ||
  t[80] !== O ||
  t[81] !== S
    ? ((Z =
        O == null
          ? (0, K.jsx)(d, {
              type: `submit`,
              form: `site-schedule-${e.tabState.draftInstanceId}`,
              disabled: !F,
              loading: S,
              children: (0, K.jsx)(p, {
                id: `appgenAutomations.create`,
                defaultMessage: `Create scheduled task`,
                description: `Button to open the existing cloud task setup for this Site`,
              }),
            })
          : (0, K.jsx)(d, {
              onClick: () => {
                (L(),
                  l(
                    `${he()}?automationId=${encodeURIComponent(O)}&automationSource=cloud`,
                  ));
              },
              children: (0, K.jsx)(p, {
                id: `siteAutomation.openSchedules`,
                defaultMessage: `Open scheduled tasks`,
                description: `Button after creating a Site schedule that opens it in the Scheduled page`,
              }),
            })),
      (t[76] = F),
      (t[77] = L),
      (t[78] = l),
      (t[79] = e.tabState),
      (t[80] = O),
      (t[81] = S),
      (t[82] = Z))
    : (Z = t[82]);
  let Q;
  t[83] !== G ||
  t[84] !== A ||
  t[85] !== e.tabState ||
  t[86] !== S ||
  t[87] !== N ||
  t[88] !== z
    ? ((Q =
        G ??
        (0, K.jsx)(Ce, {
          allowNewThread: !0,
          disablePromptAutoFocus: !0,
          allowCloudTeamSelection: !1,
          draft: A,
          executionLocation: { selectedLocation: `cloud`, onSelect: void 0 },
          formId: `site-schedule-${e.tabState.draftInstanceId}`,
          setDraft: S ? Ee : N,
          resolvedProjects: [],
          onSubmit: (e) => {
            (e.preventDefault(), z());
          },
        })),
      (t[83] = G),
      (t[84] = A),
      (t[85] = e.tabState),
      (t[86] = S),
      (t[87] = N),
      (t[88] = z),
      (t[89] = Q))
    : (Q = t[89]);
  let $;
  return (
    t[90] !== A.name ||
    t[91] !== H ||
    t[92] !== e.renderSlots ||
    t[93] !== J ||
    t[94] !== X ||
    t[95] !== Z ||
    t[96] !== Q
      ? (($ = (0, K.jsxs)(we, {
          actions: null,
          autoFocusName: !0,
          name: Se,
          renderSlots: Te,
          onNameChange: J,
          closeAction: X,
          footer: Z,
          children: [H, Q],
        })),
        (t[90] = A.name),
        (t[91] = H),
        (t[92] = e.renderSlots),
        (t[93] = J),
        (t[94] = X),
        (t[95] = Z),
        (t[96] = Q),
        (t[97] = $))
      : ($ = t[97]),
    $
  );
}
function Ee() {}
function De(e) {
  if (e instanceof A && e.status === 410) return null;
  throw e;
}
var Oe, K, q;
function J() {
  return (J = e(() => {
    ((Oe = N()),
      u(),
      k(),
      m(),
      S(),
      c(),
      V(),
      H(),
      F(),
      M(),
      _(),
      R(),
      s(),
      z(),
      g(),
      y(),
      P(),
      x(),
      h(),
      l(),
      I(),
      a(),
      Se(),
      G(),
      L(),
      C(),
      f(),
      E(),
      T(),
      W(),
      (K = O()),
      t(),
      (q = b(async () => {
        let { SiteAutomationCreateDialog: e } = await v(
          async () => {
            let { SiteAutomationCreateDialog: e } = await import(
              `./site-automation-create-dialog-b2c07bfbd1dc.js`
            );
            return { SiteAutomationCreateDialog: e };
          },
          __vite__mapDeps([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
            19, 20,
          ]),
          import.meta.url,
        );
        return e;
      })));
  }))();
}
export { J as n, Te as t };
//# sourceMappingURL=site-automation-create-panel-d8596f6986ae.js.map
