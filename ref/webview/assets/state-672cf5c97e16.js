import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BPt as n,
  Bvt as r,
  DCt as i,
  F7t as a,
  GJt as o,
  Gvt as s,
  KJt as c,
  L7t as l,
  OCt as u,
  P7t as d,
  R7t as f,
  UPt as p,
  W7t as m,
  YPt as h,
  ZRt as ee,
  Zft as te,
  aqt as ne,
  cdn as re,
  cft as ie,
  f7t as ae,
  fqt as g,
  jjt as oe,
  kjt as _,
  ldn as se,
  lkt as ce,
  m9t as v,
  mkt as le,
  oA as ue,
  oft as de,
  pz as fe,
  rFt as pe,
  rz as me,
  sA as he,
  tFt as y,
  uz as ge,
  zPt as _e,
} from "./app-shared-122c56612a72.js";
import {
  Ao as ve,
  Bz as ye,
  D5t as b,
  Fz as be,
  G5t as xe,
  GQ as Se,
  J9t as Ce,
  Jen as x,
  Lz as we,
  Mz as Te,
  Po as Ee,
  Ptn as De,
  Rz as Oe,
  S9t as ke,
  Ubn as Ae,
  Y5t as je,
  Y9t as Me,
  Yen as Ne,
  Z5t as Pe,
  aen as Fe,
  cen as Ie,
  ctn as Le,
  den as Re,
  fen as ze,
  g5t as Be,
  g9t as Ve,
  gen as S,
  gnn as C,
  hen as He,
  hnn as Ue,
  len as We,
  m5t as Ge,
  m9t as w,
  men as T,
  mnn as E,
  oen as D,
  pen as Ke,
  pnn as O,
  qQ as qe,
  s7t as Je,
  sen as Ye,
  uen as Xe,
  wbn as Ze,
  wnn as Qe,
  x5t as $e,
  zz as et,
} from "./app-initial-69cd8dbddec5.js";
import { i as tt, n as nt } from "./page-data-fd2cea1980f0.js";
function rt(e, n, r) {
  e.get(N)[n] !== r &&
    (e.set(N, (e) => ({ ...e, [n]: r })),
    t(e, O, {
      action: E.CODEX_SPACES_ONBOARDING_ACTION_WELCOME_PAGE_READY,
      item: C.CODEX_SPACES_ONBOARDING_ITEM_WELCOME,
      pageId: r,
    }));
}
var k, A, j, M, N;
function P() {
  return (P = e(() => {
    (Qe(),
      ee(),
      i(),
      (k = `space-personal-getting-started-drive-v2`),
      (A = u(`space-welcome-creation-keys-v1`, {})),
      (j = u(`space-welcome-creation-requests-v1`, {})),
      (M = u(`space-welcome-page-ids-v1`, {})),
      (N = u(`space-welcome-confirmed-page-ids-v1`, {})));
  }))();
}
function it(e) {
  return e.formatMessage({
    id: `space.gettingStartedPages.pageTitle`,
    defaultMessage: `Your guide to pages`,
    description: `Title of the introductory Getting Started Page`,
  });
}
function at(e, t) {
  let n = e.formatMessage(
    {
      id: `space.gettingStartedPages.starterBody.guide`,
      defaultMessage: `> [!CALLOUT] 💡
>
> Pages are a place for you to write, build, and collaborate with ChatGPT and your teammates. Use this page as your playground to learn the basics — and have fun!

## Getting started

- [ ] **Play with this page.** Type \`/\` to add headings, images, checklists, tables, and more. Try it out in the empty space below 👇

- [ ] **Work with ChatGPT.** Type \`@ChatGPT\`, followed by your request, and ChatGPT will jump in to help with whatever you need.

- [ ] **Get organized.** Instead of folders, organize information by nesting pages *inside of* pages. Type \`/page\` to create a page inside this one.

- [ ] When your masterpiece is ready, **share** it with your teammates (using the share button in the upper-right), **collaborate**, and fiercely debate in the **comments**.

## Imagine anything, and make it real

Create **interactive visualizations** by typing \`/visualize\` and describing your idea, whether it’s *“Show me how my savings could grow with an interactive calculator”*, *“Simulate the solar system”*, or even *“Create a playable mini-piano.”*

{savings}

{solar}

{piano}

---

- [ ] Try it out yourself: In the empty space below, type \`/visualize\` and describe your idea 👇

---

## Put ChatGPT to work

You can add instructions to pages, and ChatGPT will do the work for you, like creating a self-updating to-do list or comprehensive trip planner. Here are a couple examples of pages ChatGPT can create for you.

\`\`\`codex-prompt
Create a daily list of prioritized tasks from my email, messages, and calendar, and update it every morning
\`\`\`

\`\`\`codex-prompt
Create a new trip planner page with flight details, hotel reservations, and tour info, pulled from my emails
\`\`\``,
      description: `Initial Markdown for each user's editable guide to Pages. Preserve headings, the light-bulb callout, pointing-down emoji, checkboxes, emphasis, dividers, code fences, and the literal commands /, /page, @ChatGPT, /visualize, and codex-prompt. Preserve the savings, solar, and piano placeholders: each inserts a complete interactive visualization.`,
    },
    {
      savings:
        t?.savings == null
          ? ``
          : w(
              t.savings,
              e.formatMessage({
                id: `space.welcome.demo.savingsAlt`,
                defaultMessage: `Savings growth calculator`,
                description: `Accessible title for the embedded interactive savings calculator in the Welcome Page`,
              }),
            ),
      solar:
        t?.solar == null
          ? ``
          : w(
              t.solar,
              e.formatMessage({
                id: `space.welcome.demo.solarAlt`,
                defaultMessage: `Solar system explorer`,
                description: `Accessible title for the embedded interactive solar system in the Welcome Page`,
              }),
            ),
      piano:
        t?.piano == null
          ? ``
          : w(
              t.piano,
              e.formatMessage({
                id: `space.welcome.demo.pianoAlt`,
                defaultMessage: `Mini Piano`,
                description: `Accessible title for the embedded playable piano in the Welcome Page`,
              }),
            ),
    },
  );
  return De(n).flatMap((e) => (e.startsWith(`- [ ] `) ? [e, ``] : [e]));
}
function ot(e) {
  let t = ct.find((t) => e.endsWith(t));
  return t == null ? e : e.slice(0, -t.length);
}
var st, ct;
function F() {
  return (F = e(() => {
    (Le(),
      Ve(),
      (st = [
        `Welcome to Space`,
        `🚀 Getting started with pages`,
        `Getting started with pages`,
      ]),
      (ct = [`⁣⁣`, `⁣⁤`]));
  }))();
}
async function lt(e, n, i = !1, a = `onboarding`, o) {
  let s = e.get(W);
  if (i && s != null && (e.get(I, s.key) === `creating` || e.get(G, s.key)))
    throw Error(`Welcome Page is busy; retry reset after it finishes`);
  let c = s == null ? void 0 : e.get(M)[s.key];
  if (
    s == null ||
    (a === `onboarding` && !i && !e.get(Z).includes(`welcome`)) ||
    (!i && c != null) ||
    e.get(I, s.key) === `creating`
  )
    return;
  let l = Ne(e, s.accountId, s.userId),
    u = new AbortController(),
    d = e.watch(({ get: e }) => {
      a === `onboarding` && !e(S) && u.abort();
    }),
    f = AbortSignal.any([l.signal, u.signal]),
    p = e.get(ue);
  (p.count(`codex_pages`, `welcome_creation`, {
    outcome: e.get(I, s.key) === `failed` ? `retry` : `started`,
  }),
    e.set(I, s.key, `creating`),
    i && e.set(K, s.key, `unknown`));
  let m = e.get(j)[s.key],
    h =
      o ??
      e.get(A)[s.key] ??
      m?.idempotency_key ??
      `space-personal-getting-started-drive-v2`;
  if ((m?.idempotency_key !== h && (m = void 0), m == null && o == null)) {
    let e = h.startsWith(`space-welcome-readable:`)
        ? `space-welcome-readable:`
        : ``,
      t = h.slice(e.length);
    t.startsWith(`space-personal-getting-started-drive-v2`) ||
      (h = e + k + `:` + t);
  }
  try {
    (m == null || i) && Se(e);
    let t = () => {
      m?.idempotency_key !== h &&
        (Se(e),
        (m = {
          idempotency_key: h,
          destination: `personal_file_drive`,
          title: it(n),
          initial_blocks: at(n, ke),
          parent_page_id: null,
        }));
      let t = m;
      return e.get(Be).mutateAsync({
        accountId: s.accountId,
        requestBody: t,
        assertRequestCurrent: () => {
          (f.throwIfAborted(),
            e.get(j)[s.key]?.idempotency_key !== t.idempotency_key && Se(e),
            v(e, (e) => {
              (e.set(A, (e) => ({ ...e, [s.key]: h })),
                e.set(j, (e) => ({ ...e, [s.key]: t })));
            }));
        },
        signal: f,
        isExpectedError: (e) =>
          !i &&
          !h.startsWith(`space-welcome-readable:`) &&
          ((e.status === 403 && e.errorCode === `page_read_forbidden`) ||
            (e.status === 404 && e.errorCode === `page_not_found`)),
      });
    };
    if (i) {
      let n = c,
        i = !1;
      try {
        ((n ??= (await t()).metadata.page_id), f.throwIfAborted());
        try {
          (await r.safePost(`/pages/{page_id}/delete`, {
            parameters: { path: { page_id: n } },
            signal: f,
            isExpectedError: (e) =>
              (e.status === 403 && e.errorCode === `page_write_forbidden`) ||
              (e.status === 410 && e.errorCode === `page_deleted`),
          }),
            (i = !0));
        } catch (e) {
          (f.throwIfAborted(),
            (i =
              e instanceof _ &&
              e.status === 410 &&
              e.errorCode === `page_deleted`));
        }
      } catch (e) {
        if (
          !(e instanceof _) ||
          e.status !== 410 ||
          e.errorCode !== `page_deleted`
        )
          throw e;
        i = !0;
      }
      (f.throwIfAborted(),
        (h = k + `:reset:` + (n ?? crypto.randomUUID())),
        v(e, (e) => {
          (e.set(A, (e) => ({ ...e, [s.key]: h })), ft(e, s.key));
        }),
        i && n != null && $e(e, [n], s.accountId, { unavailablePageIds: [n] }));
    }
    let a = await t().catch(async (n) => {
      if (
        !i &&
        n instanceof _ &&
        ((n.status === 403 && n.errorCode === `page_read_forbidden`) ||
          (n.status === 404 && n.errorCode === `page_not_found`)) &&
        !h.startsWith(`space-welcome-readable:`)
      )
        return (
          f.throwIfAborted(),
          (h = `space-welcome-readable:` + h),
          e.set(A, (e) => ({ ...e, [s.key]: h })),
          t()
        );
      if (
        !i ||
        !(n instanceof _) ||
        n.status !== 410 ||
        n.errorCode !== `page_deleted`
      )
        throw n;
      return (
        f.throwIfAborted(),
        (h = k + `:reset:` + crypto.randomUUID()),
        e.set(A, (e) => ({ ...e, [s.key]: h })),
        t()
      );
    });
    if (
      (f.throwIfAborted(), rt(e, s.key, a.metadata.page_id), a.content == null)
    )
      throw Error(`Welcome Page content could not be read`);
    (Ge(e, s.accountId, a),
      v(e, (e) => {
        (e.set(K, s.key, `available`),
          e.set(M, (e) => ({ ...e, [s.key]: a.metadata.page_id })),
          e.set(I, s.key, `idle`));
      }),
      p.count(`codex_pages`, `welcome_creation`, { outcome: `bound` }));
  } catch (n) {
    let r =
      !i && !f.aborted && n instanceof _ && n.errorCode === `page_deleted`;
    (r
      ? bt(e, `welcome`)
      : f.aborted ||
        (e.set(K, s.key, `failed`),
        t(e, O, {
          action: E.CODEX_SPACES_ONBOARDING_ACTION_WELCOME_PAGE_FAILED,
          item: C.CODEX_SPACES_ONBOARDING_ITEM_WELCOME,
          pageId: e.get(N)[s.key],
          failureOperation: Ue.CODEX_SPACES_ONBOARDING_FAILURE_OPERATION_CREATE,
        })),
      e.set(I, s.key, f.aborted || r ? `idle` : `failed`));
    let o = r ? `deleted` : `failed`;
    if (
      (f.aborted && (o = `cancelled`),
      p.count(`codex_pages`, `welcome_creation`, { outcome: o }),
      i || a === `legacy`)
    )
      throw n;
  } finally {
    (d(), l.stop());
  }
}
var I;
function L() {
  return (L = e(() => {
    (Qe(),
      ae(),
      he(),
      s(),
      ee(),
      c(),
      oe(),
      qe(),
      b(),
      Ve(),
      P(),
      J(),
      T(),
      $(),
      F(),
      (I = l(o, (e) => `idle`)));
  }))();
}
async function ut(e, t, n, r) {
  let i = e.get(W),
    a = r ?? e.get(_t, it(n)),
    { pathname: o, search: s } = e.get(y);
  if (i == null || a == null) return;
  let c = await dt(e, n, a.pageId);
  if (
    c == null ||
    e.get(W)?.key !== i.key ||
    e.get(y).pathname !== o ||
    e.get(y).search !== s ||
    r?.isCurrent?.() === !1
  )
    return;
  let l = e.get(H);
  (r?.onOpenPage == null
    ? await t(`/space/${c}`, {
        state: { spaceSidebarAccountId: i.accountId, spaceSidebarPersonal: !0 },
      })
    : r.onOpenPage(c),
    l != null &&
      e.get(H) === l &&
      e.get(W)?.key === i.key &&
      e.set(H, { ...l, awaitingPaint: !0 }));
}
async function dt(e, n, r) {
  let i = e.get(W);
  if (
    !e.get(fe) ||
    i == null ||
    e.get(G, i.key) ||
    (e.get(I, i.key) === `creating` && (r != null || e.get(M)[i.key] != null))
  )
    return null;
  let a = e.get(S),
    o = Ne(e, i.accountId, i.userId);
  e.set(G, i.key, !0);
  let s = e.get(H),
    c = e.get(M)[i.key],
    l = r ?? c ?? (s?.identityKey === i.key ? s.pageId : null);
  try {
    if (
      l == null &&
      (await lt(e, n, !1, a ? `onboarding` : `legacy`),
      await e.when(
        ({ get: e }) => e(W)?.key !== i.key || e(I, i.key) !== `creating`,
      ),
      o.signal.throwIfAborted(),
      (l = e.get(M)[i.key] ?? null),
      l == null)
    )
      return null;
    ((s?.identityKey !== i.key || s.pageId !== l) &&
      e.set(H, { identityKey: i.key, pageId: l, awaitingPaint: !1 }),
      e.get(U, i.key).visible && e.set(U, i.key, { visible: !0, pageId: l }));
    try {
      await e.query.fetch(xe, l);
    } catch (t) {
      o.signal.throwIfAborted();
      let r = e.get(A)[i.key] ?? e.get(j)[i.key]?.idempotency_key,
        s = r ?? `space-personal-getting-started-drive-v2`;
      if (
        !a ||
        !e.get(S) ||
        !e.get(Z).includes(`welcome`) ||
        l !== c ||
        !(t instanceof _) ||
        !(
          (t.status === 403 && t.errorCode === `page_read_forbidden`) ||
          (t.status === 404 && t.errorCode === `page_not_found`)
        ) ||
        (t.status === 404 && r == null) ||
        (t.status !== 404 && s.startsWith(`space-welcome-readable:`))
      )
        throw t;
      if (
        (v(e, (e) => {
          (t.status !== 404 &&
            e.set(A, (e) => ({ ...e, [i.key]: `space-welcome-readable:` + s })),
            ft(e, i.key));
        }),
        await lt(e, n, !1, `onboarding`, t.status === 404 ? s : void 0),
        o.signal.throwIfAborted(),
        (l = e.get(M)[i.key] ?? null),
        l == null)
      )
        return null;
      (e.set(H, { identityKey: i.key, pageId: l, awaitingPaint: !1 }),
        await e.query.fetch(xe, l));
    }
    return (
      o.signal.throwIfAborted(),
      a && e.get(S) && e.get(M)[i.key] === l && rt(e, i.key, l),
      e.set(M, (e) => ({ ...e, [i.key]: l })),
      e.set(K, i.key, `available`),
      l
    );
  } catch (r) {
    if (!o.signal.aborted) {
      if (a && r instanceof _ && r.errorCode === `page_deleted`)
        return (bt(e, `welcome`), e.set(H, null), null);
      (a &&
        e.get(S) &&
        t(e, O, {
          action: E.CODEX_SPACES_ONBOARDING_ACTION_WELCOME_PAGE_FAILED,
          item: C.CODEX_SPACES_ONBOARDING_ITEM_WELCOME,
          pageId: l ?? void 0,
          failureOperation: Ue.CODEX_SPACES_ONBOARDING_FAILURE_OPERATION_OPEN,
        }),
        e.set(K, i.key, `failed`),
        e.get(h).danger(
          n.formatMessage({
            id: `space.gettingStartedPages.openError`,
            defaultMessage: `Could not open the Getting Started Page. Try again.`,
            description: `Error when creating or opening the Getting Started Page fails; the welcome card remains available to retry`,
          }),
          {
            errorAnalytics: {
              toastId: `space.gettingStartedPages.openError`,
            },
          },
        ));
    }
    return null;
  } finally {
    (o.stop(), e.set(G, i.key, !1));
  }
}
function ft(e, t) {
  (e.set(K, t, `unknown`),
    e.set(M, (e) => {
      let { [t]: n, ...r } = e;
      return r;
    }),
    e.set(N, (e) => {
      let { [t]: n, ...r } = e;
      return r;
    }),
    e.get(H)?.identityKey === t && e.set(H, null),
    e.set(U, t, { visible: !1, pageId: null }));
}
function pt(e, n) {
  let r = e.get(H);
  if (r?.pageId !== n) return;
  let i = e.get(W);
  i == null ||
    r.identityKey !== i.key ||
    e.get(Ke, i.key) ||
    (e.get(S) &&
      t(e, O, {
        action: E.CODEX_SPACES_ONBOARDING_ACTION_WELCOME_PAGE_OPENED,
        item: C.CODEX_SPACES_ONBOARDING_ITEM_WELCOME,
        pageId: n,
      }),
    e.get(U, i.key).visible && e.set(U, i.key, { visible: !1, pageId: n }),
    g(z, { entries: { [i.key]: { value: `pending` } } }),
    e.set(H, null),
    mt(e));
}
async function mt(e) {
  if (!e.get(fe)) return;
  let t = e.get(W);
  if (
    t == null ||
    e.get(Ke, t.key) ||
    e.get(B)[t.key] !== `pending` ||
    e.get(V, t.key)
  )
    return;
  let n = Ne(e, t.accountId, t.userId);
  e.set(V, t.key, !0);
  try {
    if (
      (await Ze(e, R, !1, n.signal),
      n.signal.throwIfAborted(),
      e.get(B)[t.key] !== `pending`)
    )
      return;
    (g(z, { entries: { [t.key]: { value: `saved` } } }),
      await e.query.snapshot(de).invalidate());
  } catch {
    n.signal.aborted || se.warning(`Failed to save Space welcome dismissal`);
  } finally {
    (n.stop(), e.set(V, t.key, !1));
  }
}
var R, z, B, V, H, U, W, ht, G, K, gt, q, _t;
function J() {
  return (J = e(() => {
    (Qe(),
      ae(),
      pe(),
      le(),
      Ae(),
      ie(),
      p(),
      me(),
      ee(),
      c(),
      re(),
      ne(),
      i(),
      oe(),
      b(),
      T(),
      Ye(),
      L(),
      $(),
      F(),
      tt(),
      P(),
      (R = `oai/apps/hasOpenedSpaceWelcome`),
      (z = `space-welcome-dismissal-v1`),
      (B = u(z, {})),
      (V = l(o, (e) => !1)),
      (H = m(o, () => null)),
      (U = l(o, (e) => ({ visible: !1, pageId: null }))),
      (W = f(o, ({ get: e }) => {
        let t = e(x),
          n = e(ce);
        return t != null && n != null && t === e(te)
          ? { accountId: t, userId: n, key: JSON.stringify([t, n]) }
          : null;
      })),
      (ht = d(o, (e, { get: t }) => {
        let n = t(W);
        return n != null && t(M)[n.key] === e;
      })),
      (G = l(o, (e) => !1)),
      (K = l(o, (e) => `unknown`)),
      (gt = d(o, (e, { get: t }) => {
        let n = t(H);
        return (
          t(S) &&
          n?.awaitingPaint === !0 &&
          !t(Ke, n.identityKey) &&
          n.pageId === e &&
          n.identityKey === t(W)?.key
        );
      })),
      (q = f(o, ({ get: e }) => {
        let t = e(W);
        if (t == null) return;
        let n = e(B)[t.key];
        if (n != null) return n !== !1;
        let r = e(de);
        if (r.isSuccess && !r.isPlaceholderData)
          return Object.hasOwn(r.data.seenAnnouncements ?? {}, R);
      })),
      (_t = d(o, (e, { get: t }) => {
        if (!t(fe)) return null;
        let n = t(W);
        if (n == null) return null;
        let r = t(U, n.key);
        if (r.visible) return { pageId: r.pageId };
        if (t(q) !== !1) return null;
        let i = t(Pe),
          a = t(Je);
        if (
          !t(je) ||
          !i.isSuccess ||
          !i.isFetched ||
          i.isFetching ||
          i.isPlaceholderData ||
          !a.isSuccess ||
          !a.isFetched ||
          a.isFetching
        )
          return null;
        let o = t(nt)?.filter(({ personal: e }) => e);
        if (o == null) return null;
        if (o.length === 0) return { pageId: null };
        let s = o[0].page;
        return o.length === 1 &&
          (s.title === e ||
            s.title === `Your guide to pages` ||
            st.some((e) => s.title === e))
          ? { pageId: null }
          : null;
      })));
  }))();
}
function vt(e, t) {
  let n = e.get(ce);
  n == null ||
    (e.get(Me).length === 0 && e.get(Ce).length === 0) ||
    e.get(ze)[JSON.stringify([t, n])] != null ||
    Xe(e, t, n);
}
async function yt(e) {
  if (!e.get(S)) return;
  let t = e.get(x);
  (t != null && vt(e, t), await e.when(({ get: e }) => e(x) != null || !e(S)));
  let r = e.get(x);
  if (r == null || !e.get(S)) return;
  (vt(e, r), await e.when(({ get: e }) => e(W) != null || e(x) !== r || !e(S)));
  let i = e.get(W);
  if (
    (i?.accountId === r &&
      (g(Fe, {
        entries: { [i.key]: { value: e.get(Re)[i.key] ?? Date.now() } },
        maxEntries: 100,
      }),
      vt(e, r)),
    i?.accountId !== r || !e.get(Z).includes(`welcome`))
  )
    return;
  let a = e.get(M)[i.key],
    o = await dt(e, e.get(n), a ?? null);
  o != null &&
    e.get(W)?.key === i.key &&
    e.get(Z).includes(`welcome`) &&
    e.get(ge) &&
    e.query.getOrFetch(Ee, o).catch(() => {});
}
function bt(e, t) {
  let n = e.get(W);
  if (n != null) {
    if (t !== `welcome` && t !== `templates`) {
      g(Ie(n.key), { entries: { [t]: { value: !0 } }, maxEntries: St });
      return;
    }
    e.set(D, (e) => ({
      ...e,
      [n.key]: [...new Set([...(e[n.key] ?? []), t])],
    }));
  }
}
function xt(e) {
  let t = e.get(W);
  t != null && e.set(D, (e) => ({ ...e, [t.key]: Y }));
}
var Y, St, Ct, wt, Tt, X, Z, Q, Et;
function $() {
  return ($ = e(() => {
    (ae(),
      le(),
      _e(),
      c(),
      ne(),
      me(),
      ve(),
      b(),
      P(),
      J(),
      T(),
      et(),
      Oe(),
      Te(),
      Ye(),
      (Y = [`welcome`, `templates`]),
      (St = 100),
      (Ct = 12096e5),
      (wt = a(
        o,
        (e) => Date.now() >= e + Ct,
        (e, { set: t }) => {
          let n,
            r = () => {
              let i = e + Ct - Date.now();
              (t(i <= 0),
                i > 0 && (n = setTimeout(r, Math.min(i, 2147483647))));
            };
          return (r(), () => clearTimeout(n));
        },
        { autoDispose: !0 },
      )),
      (Tt = f(o, ({ get: e }) => {
        let t = e(W);
        if (t == null) return [];
        let r = e(D)[t.key];
        return Y.filter(
          (t) =>
            !r?.includes(t) &&
            (t !== `templates` || (e(He) && we(e(n), e(ye)?.value).length > 0)),
        );
      })),
      (X = f(o, ({ get: e }) => {
        let t = e(W);
        if (t == null || !e(S)) return !1;
        let n = e(D)[t.key];
        if (Y.every((e) => n?.includes(e))) return !1;
        let r = e(ze)[t.key];
        if (r === !0 || (r == null && (e(Me).length > 0 || e(Ce).length > 0)))
          return !1;
        let i = e(Re)[t.key];
        return i != null && e(wt, i)
          ? !1
          : e(Tt).length > 0 || (e(Q)?.length ?? 0) > 0;
      })),
      (Z = f(o, ({ get: e }) => (e(X) ? e(Tt) : []))),
      (Q = f(o, ({ get: e }) => {
        let t = e(W),
          n = t == null ? void 0 : e(We, t.key);
        return e(be, `getting-started`)?.filter(
          (e) => !n?.[`personalized:${e.id}`],
        );
      })),
      (Et = f(o, ({ get: e }) => {
        if (!e(X)) return null;
        let t = e(W),
          n = e(K, t?.key ?? ``),
          r = e(Z).filter((e) => e !== `welcome` || n !== `unknown`),
          i = r.indexOf(`templates`);
        return (
          r.splice(
            i === -1 ? r.length : i,
            0,
            ...(e(Q)?.map((e) => e.id) ?? []),
          ),
          JSON.stringify(r)
        );
      })));
  }))();
}
export {
  F as C,
  N as D,
  P as E,
  M as O,
  it as S,
  rt as T,
  G as _,
  $ as a,
  L as b,
  X as c,
  pt as d,
  ut as f,
  q as g,
  W as h,
  Et as i,
  J as l,
  K as m,
  bt as n,
  Q as o,
  mt as p,
  Z as r,
  yt as s,
  xt as t,
  ht as u,
  gt as v,
  ot as w,
  I as x,
  _t as y,
};
//# sourceMappingURL=state-672cf5c97e16.js.map
