import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A0 as t,
  AJt as n,
  Bdn as r,
  EJt as i,
  EVt as a,
  Hcn as o,
  Hdn as s,
  Jmt as c,
  K0 as l,
  MKt as u,
  Mcn as d,
  Ndn as f,
  Nin as p,
  O0 as m,
  OJt as h,
  Oen as g,
  Oin as _,
  Rin as v,
  Ucn as y,
  Umt as b,
  W0 as x,
  Wdn as S,
  Wmt as C,
  Xmt as w,
  Ymt as T,
  cfn as E,
  eln as D,
  j0 as O,
  jcn as k,
  jen as A,
  k0 as j,
  mS as ee,
  pS as M,
  rQ as N,
  sfn as P,
  tQ as te,
  udn as ne,
} from "./app-shared-122c56612a72.js";
import {
  Bln as F,
  Ckn as I,
  Iln as L,
  Jr as R,
  Lln as z,
  Mln as B,
  Nln as V,
  Rln as H,
  qr as U,
  zln as re,
} from "./app-initial-69cd8dbddec5.js";
import { n as ie, t as ae } from "./file-actions-b33b0a976384.js";
function oe(e, r, i) {
  if (
    r == null ||
    (!e.includes(`codex-file-citation`) &&
      !e.includes(`chatgpt-content-reference`) &&
      !e.includes(`](`) &&
      !e.includes(`【`))
  )
    return e;
  let a = new Set(r.paths?.map((e) => h(n(r.cwd ?? ``, e)))),
    o = new Set(r.contentReferenceIndexes),
    s = new Set(
      r.urls?.flatMap((e) => {
        let t = x(e);
        return t?.workspaceDocument == null ? [] : [t.nativeFileId];
      }),
    ),
    l = new Set(r.liveCitationKeys),
    u = new Set(r.inlineFileContentReferenceIndexes),
    d = new Set(r.outputDirectiveContentReferenceIndexes),
    f = new Set(),
    p = new Map(),
    _ = [...k(e).children];
  for (let e of _)
    if (
      e.type === `code` ||
      (e.type === `inlineCode` &&
        e.position?.start.line !== e.position?.end.line) ||
      e.type === `html`
    ) {
      if (e.position)
        for (let t = e.position.start.line; t <= e.position.end.line; t++)
          f.add(t);
    } else if ((e.type === `inlineCode` || e.type === `image`) && e.position) {
      let t = p.get(e.position.start.line) ?? [];
      (t.push({
        start: e.position.start.column - 1,
        end: e.position.end.column - 1,
      }),
        p.set(e.position.start.line, t));
    } else `children` in e && _.push(...e.children);
  return e
    .split(
      `
`,
    )
    .flatMap((e, _) => {
      if (f.has(_ + 1)) return [e];
      let v = [],
        y = 0;
      if (
        (g(C(e, i), (i) => {
          if (i.type === `codexDirective`) {
            let e = W.safeParse(i.attributes);
            if (!e.success) return;
            let c = e.data;
            if (i.name === `chatgpt-content-reference`) {
              let e = Number(c.index);
              if ((d.has(e) && !o.has(e)) || (!u.has(e) && !o.has(e))) return;
            } else if (i.name === `codex-file-citation`) {
              let e = O(c);
              if (
                e == null ||
                (e.purpose != null &&
                  e.purpose !== `source` &&
                  e.purpose !== `output`)
              )
                return;
              let i = e.target,
                o = !1;
              if (
                (i.type === `artifact-session`
                  ? (o = l.has(m(i)))
                  : i.type === `google-drive`
                    ? (o = s.has(i.id))
                    : i.type === `file` &&
                      (o = a.has(h(n(r.cwd ?? ``, e.path)))),
                t(e, r.defaultCitationPurpose ?? `output`) && !o)
              )
                return;
            } else return;
          } else if (i.type === `link` && typeof i.href == `string`) {
            let e = i.href;
            try {
              e = decodeURI(e);
            } catch {}
            let t =
              c(i.href) ??
              (N(e)
                ? w(e).path.replaceAll(/%23/gi, `#`).replaceAll(/%3F/gi, `?`)
                : null);
            if (t == null || !a.has(h(n(r.cwd ?? ``, t)))) return;
          } else return;
          let f = i.raw.trimEnd(),
            g = e.indexOf(f, y);
          for (; g !== -1; ) {
            let t = g + f.length;
            if (
              (/\\+$/.exec(e.slice(0, g))?.[0].length ?? 0) % 2 == 0 &&
              !p.get(_ + 1)?.some((e) => g < e.end && t > e.start)
            ) {
              (v.push({ start: g, end: t }), (y = t));
              return;
            }
            g = e.indexOf(f, t);
          }
        }),
        v.length === 0)
      )
        return [e];
      let b = e;
      for (let e of v.toReversed()) b = b.slice(0, e.start) + b.slice(e.end);
      return /^\s*(?:\d+[.)]\s*)?[\s*_~>#.,;:!?()[\]{}+-]*$/.test(b) ? [] : [e];
    }).join(`
`);
}
var W;
function G() {
  return (G = e(() => {
    (l(),
      A(),
      d(),
      I(),
      j(),
      T(),
      ne(),
      i(),
      te(),
      b(),
      (W = r(s(), S([s(), f(!0)]))));
  }))();
}
function se(e) {
  let t = (0, K.c)(57),
    { conversationId: n, hostId: r, resource: i } = e,
    s = v(),
    c;
  t[0] !== n || t[1] !== r || t[2] !== i
    ? ((c = { resource: i, conversationId: n, hostId: r }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = c))
    : (c = t[3]);
  let l = R(c),
    u,
    d,
    f,
    m,
    h,
    g,
    _,
    y;
  if (t[4] !== s || t[5] !== i || t[6] !== l) {
    let { title: e, pageId: n, onOpen: r, isAvailable: a } = l;
    ((h = n),
      (m = r),
      (d = a),
      (y = e),
      ({ kind: f } = i),
      (y ??=
        f === `presentation`
          ? s.formatMessage({
              id: `artifactSession.endResource.untitledPresentation`,
              defaultMessage: `Slide`,
              description: `Fallback title for a presentation Artifact Session resource card`,
            })
          : s.formatMessage({
              id: `artifactSession.endResource.untitledSpreadsheet`,
              defaultMessage: `Sheet`,
              description: `Fallback title for a spreadsheet Artifact Session resource card`,
            })),
      (u = ee[f][20]),
      (g = `group/resource-card relative`),
      (_ =
        m != null &&
        (0, q.jsx)(V, {
          "aria-label": s.formatMessage(
            {
              id: `artifactSession.endResource.open`,
              defaultMessage: `Open {title}`,
              description: `Accessible label for opening a live Artifact Session resource card`,
            },
            { title: y },
          ),
          onClick: () => {
            m(y);
          },
        })),
      (t[4] = s),
      (t[5] = i),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f),
      (t[10] = m),
      (t[11] = h),
      (t[12] = g),
      (t[13] = _),
      (t[14] = y));
  } else
    ((u = t[7]),
      (d = t[8]),
      (f = t[9]),
      (m = t[10]),
      (h = t[11]),
      (g = t[12]),
      (_ = t[13]),
      (y = t[14]));
  let b =
      h &&
      m != null &&
      `peer-hover/resource-card:[&_.end-resource-default-subtitle]:hidden peer-hover/resource-card:[&_.end-resource-hover-subtitle]:inline-flex`,
    x;
  t[15] === b
    ? (x = t[16])
    : ((x = o(`pointer-events-none relative z-10`, b)),
      (t[15] = b),
      (t[16] = x));
  let S = f === `presentation` ? `text-orange` : `text-green`,
    C;
  t[17] !== u || t[18] !== S
    ? ((C = (0, q.jsx)(z, { children: (0, q.jsx)(u, { className: S }) })),
      (t[17] = u),
      (t[18] = S),
      (t[19] = C))
    : (C = t[19]);
  let w;
  t[20] === f
    ? (w = t[21])
    : ((w =
        f === `presentation` &&
        (0, q.jsx)(p, {
          id: `artifactSession.endResource.presentationSubtitle`,
          defaultMessage: `Slide`,
          description: `Subtitle for a presentation Artifact Session resource card`,
        })),
      (t[20] = f),
      (t[21] = w));
  let T;
  t[22] === f
    ? (T = t[23])
    : ((T =
        f === `spreadsheet` &&
        (0, q.jsx)(p, {
          id: `artifactSession.endResource.spreadsheetSubtitle`,
          defaultMessage: `Sheet`,
          description: `Subtitle for a spreadsheet Artifact Session resource card`,
        })),
      (t[22] = f),
      (t[23] = T));
  let E;
  t[24] !== T || t[25] !== w
    ? ((E = (0, q.jsxs)(`span`, {
        className: `end-resource-default-subtitle`,
        children: [w, T],
      })),
      (t[24] = T),
      (t[25] = w),
      (t[26] = E))
    : (E = t[26]);
  let D;
  t[27] !== m || t[28] !== h
    ? ((D =
        h &&
        m != null &&
        (0, q.jsx)(`span`, {
          className: `end-resource-hover-subtitle hidden items-center gap-1`,
          children: (0, q.jsx)(p, {
            id: `localConversation.endResource.openPreview`,
            defaultMessage: `Open preview`,
            description: `Hover subtitle for opening a conversation resource preview`,
          }),
        })),
      (t[27] = m),
      (t[28] = h),
      (t[29] = D))
    : (D = t[29]);
  let O;
  t[30] !== E || t[31] !== D
    ? ((O = (0, q.jsxs)(q.Fragment, { children: [E, D] })),
      (t[30] = E),
      (t[31] = D),
      (t[32] = O))
    : (O = t[32]);
  let k;
  t[33] !== m || t[34] !== h
    ? ((k =
        h &&
        m != null &&
        (0, q.jsx)(H, {
          label: (0, q.jsx)(p, {
            id: `codex.space.endResource.openButton`,
            defaultMessage: `Open`,
            description: `Action on a Page or Space citation card`,
          }),
        })),
      (t[33] = m),
      (t[34] = h),
      (t[35] = k))
    : (k = t[35]);
  let A;
  t[36] !== n ||
  t[37] !== r ||
  t[38] !== d ||
  t[39] !== f ||
  t[40] !== h ||
  t[41] !== i.artifactRef ||
  t[42] !== y
    ? ((A =
        d &&
        !h &&
        (0, q.jsx)(`span`, {
          className: `flex flex-col justify-center self-stretch`,
          children: (0, q.jsx)(ae, {
            analyticsClickSource:
              a.CODEX_GOOGLE_WORKSPACE_RESOURCE_CLICK_SOURCE_END_RESOURCE_EXPORT_MENU,
            artifactRef: i.artifactRef,
            hostId: r,
            kind: f,
            threadId: n,
            title: y,
          }),
        })),
      (t[36] = n),
      (t[37] = r),
      (t[38] = d),
      (t[39] = f),
      (t[40] = h),
      (t[41] = i.artifactRef),
      (t[42] = y),
      (t[43] = A))
    : (A = t[43]);
  let j;
  t[44] !== k || t[45] !== A
    ? ((j = (0, q.jsxs)(q.Fragment, { children: [k, A] })),
      (t[44] = k),
      (t[45] = A),
      (t[46] = j))
    : (j = t[46]);
  let M;
  t[47] !== O || t[48] !== j || t[49] !== x || t[50] !== C || t[51] !== y
    ? ((M = (0, q.jsx)(re, {
        className: x,
        icon: C,
        subtitle: O,
        title: y,
        titleTooltip: y,
        trailing: j,
      })),
      (t[47] = O),
      (t[48] = j),
      (t[49] = x),
      (t[50] = C),
      (t[51] = y),
      (t[52] = M))
    : (M = t[52]);
  let N;
  return (
    t[53] !== M || t[54] !== g || t[55] !== _
      ? ((N = (0, q.jsxs)(`div`, { className: g, children: [_, M] })),
        (t[53] = M),
        (t[54] = g),
        (t[55] = _),
        (t[56] = N))
      : (N = t[56]),
    N
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = P()), u(), y(), _(), F(), M(), ie(), U(), (q = D()));
  }))();
}
function ce(e) {
  let t = (0, Y.c)(21),
    { children: n, showLessLabel: r, showMoreLabel: i, variant: a } = e,
    s = a === void 0 ? `default` : a,
    [c, l] = (0, X.useState)(!1),
    u = (0, X.useId)();
  if (n.length === 0) return null;
  let d = s === "default" ? `divide-y divide-border` : void 0,
    f = s === `artifact-list` ? `divide-border-subtle` : `divide-border`,
    p;
  t[0] === f
    ? (p = t[1])
    : ((p = o(`flex flex-col divide-y`, f)), (t[0] = f), (t[1] = p));
  let m;
  t[2] !== n || t[3] !== c
    ? ((m = c ? n : n.slice(0, Q)), (t[2] = n), (t[3] = c), (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] !== u || t[6] !== p || t[7] !== m
    ? ((h = (0, Z.jsx)(`div`, { id: u, className: p, children: m })),
      (t[5] = u),
      (t[6] = p),
      (t[7] = m),
      (t[8] = h))
    : (h = t[8]);
  let g;
  t[9] !== n.length ||
  t[10] !== c ||
  t[11] !== u ||
  t[12] !== r ||
  t[13] !== i ||
  t[14] !== s
    ? ((g =
        n.length > Q
          ? (0, Z.jsx)(L, {
              ariaControls: u,
              isExpanded: c,
              variant: s,
              onClick: () => {
                l(le);
              },
              children: c ? r : i(n.length - Q),
            })
          : null),
      (t[9] = n.length),
      (t[10] = c),
      (t[11] = u),
      (t[12] = r),
      (t[13] = i),
      (t[14] = s),
      (t[15] = g))
    : (g = t[15]);
  let _;
  return (
    t[16] !== d || t[17] !== h || t[18] !== g || t[19] !== s
      ? ((_ = (0, Z.jsxs)(B, { className: d, variant: s, children: [h, g] })),
        (t[16] = d),
        (t[17] = h),
        (t[18] = g),
        (t[19] = s),
        (t[20] = _))
      : (_ = t[20]),
    _
  );
}
function le(e) {
  return !e;
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = P()), y(), (X = E()), F(), (Z = D()), (Q = 3));
  }))();
}
export { G as a, J as i, $ as n, oe as o, se as r, ce as t };
//# sourceMappingURL=resource-card-list-b7c5fce304cd.js.map
