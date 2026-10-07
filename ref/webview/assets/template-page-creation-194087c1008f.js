import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  ADt as n,
  Bt as r,
  GJt as i,
  Hcn as a,
  IDt as o,
  KJt as s,
  LE as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  RDt as p,
  RE as m,
  Rin as h,
  UPt as g,
  Ucn as _,
  V0t as v,
  W7t as y,
  Y5t as b,
  YPt as x,
  ZRt as S,
  _7t as ee,
  cdn as C,
  cfn as w,
  eln as T,
  f7t as E,
  gtt as te,
  i7t as ne,
  ldn as D,
  lkt as re,
  m7t as ie,
  mkt as O,
  q6 as k,
  rFt as A,
  sfn as j,
  tFt as M,
  vYt as N,
  vtt as P,
  y7t as F,
  z0t as I,
  zDt as L,
  zt as ae,
} from "./app-shared-122c56612a72.js";
import {
  Cnn as R,
  D5t as z,
  Jen as B,
  Mz as V,
  Nz as oe,
  Pz as se,
  Snn as H,
  U5t as U,
  X$ as ce,
  Yen as le,
  Z$ as ue,
  gnn as de,
  hen as W,
  jZ as fe,
  kZ as pe,
  men as me,
  mnn as he,
  pnn as ge,
  wnn as _e,
  xnn as ve,
} from "./app-initial-69cd8dbddec5.js";
import { n as ye, r as be } from "./error-21e6fb16598c.js";
import {
  a as G,
  d as K,
  i as xe,
  r as Se,
  t as Ce,
  u as we,
} from "./prompt-chat-dc6ffbe90b0d.js";
import { s as Te, t as Ee } from "./library-item-layout-4b6fd15870ae.js";
import { a as De, n as Oe } from "./state-672cf5c97e16.js";
import { n as ke, r as Ae } from "./document-baf329830b4f.js";
import { n as q, t as je } from "./template-setup-state-4ffc77a2fa62.js";
function Me(e) {
  let t = (0, Ne.c)(16),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ children: n, icon: r, preview: i, ...a } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o;
  t[5] !== r || t[6] !== i
    ? ((o =
        i ??
        (0, J.jsx)(`span`, {
          className: `tortilla-gallery-fallback flex size-full items-center justify-center bg-(--color-surface-secondary) dark:bg-inherit`,
          children: r,
        })),
      (t[5] = r),
      (t[6] = i),
      (t[7] = o))
    : (o = t[7]);
  let s;
  t[8] === o
    ? (s = t[9])
    : ((s = (0, J.jsx)(`div`, {
        className: `tortilla-gallery-preview relative box-border block aspect-179/204 w-full overflow-hidden rounded-xl border border-solid border-default transition-transform duration-basic ease-basic group-hover/card:-translate-y-1 group-hover/card:border-strong group-hover/card:shadow-card group-focus-visible/card:border-strong group-focus-visible/card:shadow-card motion-reduce:transition-none dark:bg-surface-elevated-secondary`,
        children: o,
      })),
      (t[8] = o),
      (t[9] = s));
  let c;
  t[10] === n
    ? (c = t[11])
    : ((c = (0, J.jsx)(`span`, {
        className: `tortilla-gallery-name box-border line-clamp-2 w-full px-2 text-center text-[0.875rem] break-words whitespace-normal`,
        children: n,
      })),
      (t[10] = n),
      (t[11] = c));
  let u;
  return (
    t[12] !== a || t[13] !== s || t[14] !== c
      ? ((u = (0, J.jsxs)(l, {
          unstyled: !0,
          type: `button`,
          className: `tortilla-gallery-tile-button group/card peer/card flex w-full min-w-0 flex-col gap-3 rounded-xl border-0 bg-transparent p-0 pb-2 text-start enabled:cursor-pointer`,
          ...a,
          children: [s, c],
        })),
        (t[12] = a),
        (t[13] = s),
        (t[14] = c),
        (t[15] = u))
      : (u = t[15]),
    u
  );
}
var Ne, J;
function Y() {
  return (Y = e(() => {
    ((Ne = j()), f(), (J = T()));
  }))();
}
function Pe(e) {
  let n = (0, X.c)(45),
    {
      suggestion: r,
      surface: o,
      selectionSurface: s,
      onOpen: d,
      onOpenPage: f,
      isCurrent: p,
    } = e,
    m = ie(i),
    g = h(),
    _ = ne(),
    v = F(B),
    y = F(re),
    b;
  n[0] !== v || n[1] !== y
    ? ((b = JSON.stringify([v, y])), (n[0] = v), (n[1] = y), (n[2] = b))
    : (b = n[2]);
  let x = ee(se, b),
    S = (0, Z.useRef)(null),
    C,
    w;
  (n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = () => () => S.current?.abort()), (w = []), (n[3] = C), (n[4] = w))
    : ((C = n[3]), (w = n[4])),
    (0, Z.useEffect)(C, w));
  let T;
  n[5] !== x || n[6] !== r.id
    ? ((T =
        x === r.id
          ? (0, Q.jsx)(`span`, {
              role: `status`,
              className: `text-secondary`,
              children: (0, Q.jsx)(u, {
                id: `space.personalizedPages.creating`,
                defaultMessage: `Creating your Page…`,
                description: `Status on a personalized Page suggestion card in Spaces or the template modal while generating and saving its private Page after selection.`,
              }),
            })
          : null),
      (n[5] = x),
      (n[6] = r.id),
      (n[7] = T))
    : (T = n[7]);
  let E = T,
    D =
      o === `onboarding`
        ? `w-full min-w-0 gap-2 text-onboarding-body`
        : `gap-1`,
    O;
  n[8] === D
    ? (O = n[9])
    : ((O = a(`flex flex-col items-start p-4`, D)), (n[8] = D), (n[9] = O));
  let A;
  n[10] === o
    ? (A = n[11])
    : ((A =
        o === `onboarding`
          ? (0, Q.jsx)(c, { className: `text-purple`, asset: ae })
          : (0, Q.jsx)(k, { className: `text-purple` })),
      (n[10] = o),
      (n[11] = A));
  let j = o === `onboarding` && `line-clamp-2 w-full break-words`,
    M;
  n[12] === j
    ? (M = n[13])
    : ((M = a(`font-medium`, j)), (n[12] = j), (n[13] = M));
  let N;
  n[14] !== r.title || n[15] !== M
    ? ((N = (0, Q.jsx)(`span`, { className: M, children: r.title })),
      (n[14] = r.title),
      (n[15] = M),
      (n[16] = N))
    : (N = n[16]);
  let P;
  n[17] !== r.description || n[18] !== o
    ? ((P =
        o === `gallery` && r.description != null
          ? (0, Q.jsx)(`span`, {
              className: `text-secondary`,
              children: r.description,
            })
          : null),
      (n[17] = r.description),
      (n[18] = o),
      (n[19] = P))
    : (P = n[19]);
  let I;
  n[20] !== E || n[21] !== N || n[22] !== P || n[23] !== O || n[24] !== A
    ? ((I = (0, Q.jsxs)(`div`, { className: O, children: [A, N, P, E] })),
      (n[20] = E),
      (n[21] = N),
      (n[22] = P),
      (n[23] = O),
      (n[24] = A),
      (n[25] = I))
    : (I = n[25]);
  let L = I,
    z;
  n[26] !== g ||
  n[27] !== p ||
  n[28] !== _ ||
  n[29] !== d ||
  n[30] !== f ||
  n[31] !== m ||
  n[32] !== s ||
  n[33] !== r ||
  n[34] !== o
    ? ((z = () => {
        (t(m, ve, {
          action:
            o === `gallery`
              ? H.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_TEMPLATE_SELECTED
              : H.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_HOME_TILE_SELECTED,
          category: `personalized_page`,
          selectionSurface:
            o === `gallery`
              ? (s ?? R.CODEX_SPACES_TEMPLATE_SELECTION_SURFACE_MODAL)
              : R.CODEX_SPACES_TEMPLATE_SELECTION_SURFACE_SPACE_HOME_TILE,
        }),
          (S.current ??= new AbortController()),
          oe({
            scope: m,
            suggestion: r,
            navigate: _,
            intl: g,
            onOpen: d,
            onOpenPage: f,
            isCurrent: p,
            signal: S.current.signal,
          }));
      }),
      (n[26] = g),
      (n[27] = p),
      (n[28] = _),
      (n[29] = d),
      (n[30] = f),
      (n[31] = m),
      (n[32] = s),
      (n[33] = r),
      (n[34] = o),
      (n[35] = z))
    : (z = n[35]);
  let V = z,
    U;
  return (
    n[36] !== g ||
    n[37] !== V ||
    n[38] !== x ||
    n[39] !== L ||
    n[40] !== m ||
    n[41] !== E ||
    n[42] !== r ||
    n[43] !== o
      ? ((U =
          o === `gallery`
            ? (0, Q.jsx)(Me, {
                "aria-label": r.title,
                preview: (0, Q.jsxs)(`div`, {
                  className: `flex h-full min-h-0 flex-col`,
                  children: [
                    (0, Q.jsx)(`div`, {
                      className: `px-3 pt-3`,
                      children: (0, Q.jsx)(k, { className: `text-purple` }),
                    }),
                    (0, Q.jsx)(`div`, {
                      className: `min-h-0 flex-1`,
                      children: (0, Q.jsx)(Fe, { suggestion: r }),
                    }),
                    E,
                  ],
                }),
                disabled: x != null,
                onClick: V,
                children: r.title,
              })
            : (0, Q.jsx)(Ee, {
                name: r.title,
                square: !1,
                stretch: !0,
                onOpen: x == null ? V : void 0,
                actions: (0, Q.jsx)(l, {
                  color: `ghostMuted`,
                  size: `compact`,
                  uniform: !0,
                  disabled: x === r.id,
                  "aria-label": g.formatMessage(
                    {
                      id: `space.gettingStarted.dismissPersonalizedPage`,
                      defaultMessage: `Dismiss {title}`,
                      description: `Accessible label for removing a personalized Page suggestion from Space Getting started. The title is the suggestion's name; dismissing does not create or delete a Page and leaves it available in the template gallery.`,
                    },
                    { title: r.title },
                  ),
                  onClick: () => {
                    (t(m, ge, {
                      action: he.CODEX_SPACES_ONBOARDING_ACTION_ITEM_DISMISSED,
                      item: de.CODEX_SPACES_ONBOARDING_ITEM_PERSONALIZED_PAGE,
                    }),
                      Oe(m, `personalized:${r.id}`));
                  },
                  children: (0, Q.jsx)(te, {}),
                }),
                children: L,
              })),
        (n[36] = g),
        (n[37] = V),
        (n[38] = x),
        (n[39] = L),
        (n[40] = m),
        (n[41] = E),
        (n[42] = r),
        (n[43] = o),
        (n[44] = U))
      : (U = n[44]),
    U
  );
}
function Fe(e) {
  let t = (0, X.c)(13),
    { suggestion: n } = e,
    r = h(),
    i;
  if (t[0] !== r.formatMessage || t[1] !== n.description || t[2] !== n.title) {
    let e = ce(r.formatMessage),
      a = e.schema();
    ((i = e.serialize(
      a.nodes.doc.create(null, [
        a.nodes.heading.create({ level: 1 }, a.text(n.title)),
        a.nodes.paragraph.create(
          null,
          n.description ? a.text(n.description) : null,
        ),
      ]),
    )),
      (t[0] = r.formatMessage),
      (t[1] = n.description),
      (t[2] = n.title),
      (t[3] = i));
  } else i = t[3];
  let a = i,
    o = `personalized-template-preview-${n.id}`,
    s;
  t[4] === a
    ? (s = t[5])
    : ((s = [{ kind: `markdown`, markdown: a }]), (t[4] = a), (t[5] = s));
  let c;
  t[6] !== a || t[7] !== n.title || t[8] !== s
    ? ((c = { title: n.title, markdown: a, units: s }),
      (t[6] = a),
      (t[7] = n.title),
      (t[8] = s),
      (t[9] = c))
    : (c = t[9]);
  let l;
  return (
    t[10] !== o || t[11] !== c
      ? ((l = (0, Q.jsx)(ke, { pageId: o, document: c })),
        (t[10] = o),
        (t[11] = c),
        (t[12] = l))
      : (l = t[12]),
    l
  );
}
var X, Z, Q;
function Ie() {
  return (Ie = e(() => {
    ((X = j()),
      _e(),
      r(),
      _(),
      E(),
      (Z = w()),
      d(),
      b(),
      O(),
      f(),
      m(),
      P(),
      Te(),
      ue(),
      Ae(),
      z(),
      S(),
      s(),
      Y(),
      V(),
      De(),
      (Q = T()));
  }))();
}
async function Le({
  scope: e,
  title: t,
  prompt: n,
  prefillPrompt: r,
  initialDocument: i,
  setupQuestion: a,
  revealSetupComment: s = !1,
  navigate: c,
  intl: l,
  onOpen: u,
}) {
  let d = e.get(B);
  if (d == null || e.get($) || !e.get(W)) return;
  let f = e.get(L).status === `allowed`;
  e.set($, !0);
  let m = le(e, d),
    h = new AbortController(),
    g = AbortSignal.any([m.signal, h.signal]),
    _ = e.get(M),
    y,
    b = e.watch(({ get: e }) => {
      let t = e(M),
        n = e(q);
      (!e(W) ||
        (f && e(L).status !== `allowed`) ||
        (f && a != null && y != null && n == null) ||
        (t !== _ &&
          (y == null ||
            (t.pathname !== `/space/${y}` &&
              t.pathname !== `/space/${e(U, y)}`)))) &&
        h.abort();
    });
  try {
    let m = v(),
      h = fe(
        e,
        {
          title: t,
          initialDocument: i,
          initializePage:
            i == null
              ? void 0
              : (e, t) =>
                  e.flush({ scope: `current`, timeoutMs: null, signal: t }),
        },
        m.resolve,
      );
    (h.completion.catch(() => {}),
      (y = h.pageId),
      f &&
        a != null &&
        e.set(q, {
          accountId: d,
          pageId: y,
          question: a,
          answer: ``,
          status: `answering`,
        }));
    let b = f && e.get(o) && !e.get(p);
    (b && e.set(Se, { accountId: d, pageId: y, prompt: n }),
      u?.(),
      c(`/space/${y}`));
    let x = I(m.promise, g);
    if (!f) {
      let t = await x;
      g.throwIfAborted();
      try {
        await K(
          e,
          {
            accountId: d,
            pageId: t.metadata.page_id,
            prompt: r,
            project: void 0,
            prefillOnly: !0,
          },
          ({ get: e }) => {
            let n = e(M),
              r =
                n === _ ||
                n.pathname === `/space/${y}` ||
                n.pathname === `/space/${t.metadata.page_id}`;
            return (
              g.aborted || e(B) !== d || !e(W) || e(L).status !== `denied` || !r
            );
          },
        );
      } catch (e) {
        g.aborted ||
          D.warning(`Failed to prefill Page template chat`, {
            safe: {},
            sensitive: { error: e },
          });
      }
      return;
    }
    let [S] = await Promise.all([
      x,
      b
        ? G(e, { accountId: d, pageId: h.pageId }, g)
        : x.then(() => G(e, { accountId: d, pageId: h.pageId }, g)),
    ]);
    for (g.throwIfAborted(), s && we(e, { accountId: d, pageId: y }); ; ) {
      g.throwIfAborted();
      try {
        await K(
          e,
          {
            accountId: d,
            pageId: S.metadata.page_id,
            prompt: n,
            setupInstructions:
              `For this initial setup request, the app has already created and opened the destination Page (page_id: ${S.metadata.page_id}). The user's request, even if it says "create a new page", describes what to put in this existing Page; the creation step is complete. Use this exact page_id when following the setup prompt's instructions, including any questions it asks you to ask before editing. Do not call create_page or create a replacement Page for this setup. Preserve any user edits. If this Page cannot be edited, report the problem in chat instead of creating another Page.` +
              (i == null
                ? ``
                : `

` +
                  l.formatMessage({
                    id: `space.pageTemplates.sampleContentInstructions`,
                    defaultMessage: `This Page starts with illustrative template content, not facts about the user or their work. Read the Page before editing and preserve any user edits. Replace sample content with relevant, source-backed information; do not treat sample content as evidence. Maintain the useful structure and expand it where needed. If essential information is missing, ask a focused question rather than guessing. The Page title is displayed separately; do not repeat it as a heading in the body. If the Page title has no emoji, prepend one relevant emoji without changing the rest of the title. Leave up to three comments where specific user input is needed, attached to the relevant content. Do not add comments unnecessarily or repeat the same question across comments and chat.`,
                    description: `Hidden model instructions for Page template setup: use real sources, preserve user edits, keep the title separate, and ask for input through relevant comments without repeating questions in chat`,
                  })) +
              ` For the Page body, do not add introductory paragraphs, conclusions, coverage summaries, methodology, scheduling details, or explanations of how you maintain the checklist. Avoid boilerplate such as ‘source deadlines are preserved,’ ‘completion is not yet established,’ or ‘this is a focused checklist.’ Keep substantive project overviews and progress updates, actionable content, supported task deadlines, product limitations, risks, and availability qualifiers beside the relevant entries in the Page. Put only drafting and maintenance commentary or related questions in comments or chat instead of adding boilerplate to the Page. Save these presentation rules in the Page’s durable instructions when maintaining it.`,
            project: null,
            keepPageOpen: !0,
            onSubmitStart: () => {
              let t = e.get(q);
              t != null && e.set(q, { ...t, status: `submitting` });
            },
            getPrompt:
              a == null
                ? void 0
                : (e) => {
                    let t = e.get(q);
                    return t?.status === `queued`
                      ? [
                          n,
                          l.formatMessage({
                            id: `space.pageTemplates.answeredSetupInstructions`,
                            defaultMessage: `The initial setup question has already been answered in the Page setup form. Use the answer below and proceed with the Page. Do not repeat that question; ask a follow-up only if essential information is still missing.`,
                            description: `Instructions to the model before the opening question and user answer, so it proceeds without asking the same setup question again`,
                          }),
                          t.question,
                          l.formatMessage(
                            {
                              id: `space.pageTemplates.setupAnswerPrompt`,
                              defaultMessage: `User answer: {answer}`,
                              description: `Label for the user's setup answer in the first Page chat turn`,
                            },
                            { answer: t.answer.trim() },
                          ),
                        ].join(`

`)
                      : null;
                  },
          },
          ({ get: e }) =>
            g.aborted ||
            e(B) !== d ||
            !e(W) ||
            e(L).status !== `allowed` ||
            (a != null && e(q) == null) ||
            (e(M) !== _ &&
              e(M).pathname !== `/space/${y}` &&
              e(M).pathname !== `/space/${S.metadata.page_id}`),
        );
        break;
      } catch (t) {
        let n = e.get(q);
        if (a == null || n == null || g.aborted) throw t;
        (e.set(q, { ...n, status: t instanceof ye ? `unconfirmed` : `error` }),
          await I(
            e.when(({ get: e }) => {
              let t = e(q);
              return t == null || t.status === `queued`;
            }),
            g,
          ));
      }
    }
  } catch {
    (e.get(xe)?.request.pageId === y && e.set(xe, null),
      g.aborted ||
        e.get(x).danger(
          f
            ? l.formatMessage({
                id: `space.pageSetup.startFailed`,
                defaultMessage: `Could not start page setup. Open a new chat on the page to try again.`,
                description: `Error when a Page is created from a template but its setup chat could not start`,
              })
            : l.formatMessage({
                id: `space.pageTemplates.createFailed`,
                defaultMessage: `Could not create the Page from this template`,
                description: `Error when a prefilled Page could not be created from a template without Work access`,
              }),
          {
            errorAnalytics: {
              toastId: f
                ? `space.pageSetup.startFailed`
                : `space.pageTemplates.createFailed`,
            },
          },
        ));
  } finally {
    (h.abort(), e.set(q, null), e.set(Se, null), b(), m.stop(), e.set($, !1));
  }
}
var $;
function Re() {
  return (Re = e(() => {
    (E(),
      N(),
      A(),
      n(),
      g(),
      pe(),
      be(),
      Ce(),
      z(),
      s(),
      C(),
      me(),
      je(),
      ($ = y(i, !1)));
  }))();
}
export { Ie as a, Pe as i, Le as n, Me as o, $ as r, Y as s, Re as t };
//# sourceMappingURL=template-page-creation-194087c1008f.js.map
