import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as n,
  D7 as r,
  GJt as i,
  Gvt as a,
  Hcn as o,
  Hdn as s,
  KJt as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  R7t as p,
  Rin as m,
  Sdn as h,
  Ucn as g,
  _B as _,
  bln as v,
  cfn as y,
  eln as b,
  f7t as x,
  ikt as S,
  j7t as C,
  lkt as w,
  m7t as T,
  mkt as E,
  sfn as D,
  udn as O,
  vB as k,
  vtt as A,
  y7t as j,
} from "./app-shared-122c56612a72.js";
import {
  Jf as M,
  Mqt as N,
  Uz as P,
  Wz as F,
  Yf as I,
  jqt as ee,
} from "./app-initial-69cd8dbddec5.js";
import { mi as L, pi as R } from "./app-primary-1a9a7a89414a.js";
var z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (x(),
      O(),
      E(),
      a(),
      c(),
      _(),
      (z = 3e5),
      (B = {
        staleTime: z,
        refetchInterval: z,
        refetchOnMount: `always`,
        refetchOnWindowFocus: `always`,
        refetchOnReconnect: `always`,
      }),
      (V = C(i, ({ get: e }) => {
        let t = e(S),
          r = e(w);
        return {
          ...B,
          enabled: t != null && r != null,
          queryKey: [`chatgpt-images`, `catalog`, t, r],
          queryFn: ({ signal: e }) =>
            n.safeGet(`/images/init`, {
              additionalHeaders:
                t == null ? void 0 : { "ChatGPT-Account-ID": t },
              signal: e,
            }),
        };
      })),
      (H = C(i, ({ get: e }) => {
        let t = e(S),
          r = e(w);
        return {
          ...B,
          enabled: t != null && r != null,
          queryKey: [`chatgpt-images`, `styles`, t, r],
          queryFn: ({ signal: e }) =>
            n.safeGet(`/images/styles`, {
              additionalHeaders:
                t == null ? void 0 : { "ChatGPT-Account-ID": t },
              parameters: { query: { include_image_suggestions: !0 } },
              signal: e,
            }),
        };
      })),
      (U = p(i, ({ get: e }) => {
        let t = e(V),
          n = e(H);
        if (t.isPending || n.isPending) return;
        let r = t.data?.groups;
        if (t.isSuccess && r == null) return [];
        let i = n.data?.image_suggestions;
        if (r == null || i == null || i.length === 0) return r;
        let a = new Set(n.data?.styles?.map((e) => e.id)),
          o = r.find(
            (e) =>
              (e.kind == null || e.kind === `prompt_collection`) &&
              e.items?.some((e) => a.has(e.id)),
          );
        return r.map((e) => (e === o ? { ...e, items: i } : e));
      })),
      (W = p(i, ({ get: e }) => {
        let t = e(k, `3939855767`),
          n = h(s()).safeParse(t?.value.section_order);
        return n.success ? n.data : void 0;
      })));
  }))();
}
function te(e, t = []) {
  return [
    ...new Set(
      e.flatMap((e) =>
        e.kind == null || e.kind === `prompt_collection`
          ? (e.items?.map((e) => e.section || ``) ?? [])
          : [],
      ),
    ),
  ].sort((e, n) => {
    let r = t.indexOf(e || `trending`),
      i = t.indexOf(n || `trending`);
    return (r === -1 ? t.length : r) - (i === -1 ? t.length : i);
  });
}
function ne(e, t, n) {
  if (e.trim() === ``) return t;
  let r = n ? e.match(new RegExp((0, K.default)(n), `i`)) : null;
  return r?.index == null
    ? `${t}\n\n${e}`
    : `${e.slice(0, r.index)}${t}${e.slice(r.index + r[0].length)}`;
}
var K;
function q() {
  return (q = e(() => {
    K = t(v(), 1);
  }))();
}
function re(e) {
  let t = (0, X.c)(19),
    {
      disabled: n,
      excludedPromptId: r,
      hidden: i,
      onBeforeSelectPrompt: a,
      onSelectPrompt: o,
      surface: s,
      trackImpressions: c,
      uploadCard: l,
    } = e,
    u = j(w) != null,
    d = j(U),
    f = j(W),
    { isError: p, refetch: m } = j(V),
    { isError: h, refetch: g } = j(H),
    _;
  t[0] !== r || t[1] !== d || t[2] !== u
    ? ((_ = d?.flatMap((e) => {
        let t = e.items?.filter(
          (t) =>
            t.id !== r &&
            (u ||
              (t.action ?? e.action).input_requirements?.source !== `sketch`),
        );
        return t?.length === 0 ? [] : [{ ...e, items: t }];
      })),
      (t[0] = r),
      (t[1] = d),
      (t[2] = u),
      (t[3] = _))
    : (_ = t[3]);
  let v = p || h,
    y;
  t[4] !== m || t[5] !== g
    ? ((y = () => {
        Promise.all([m(), g()]);
      }),
      (t[4] = m),
      (t[5] = g),
      (t[6] = y))
    : (y = t[6]);
  let b;
  return (
    t[7] !== n ||
    t[8] !== i ||
    t[9] !== a ||
    t[10] !== o ||
    t[11] !== f ||
    t[12] !== s ||
    t[13] !== _ ||
    t[14] !== v ||
    t[15] !== y ||
    t[16] !== c ||
    t[17] !== l
      ? ((b = (0, Q.jsx)(ie, {
          disabled: n,
          groups: _,
          hidden: i,
          isError: v,
          sectionOrder: f,
          surface: s,
          trackImpressions: c,
          uploadCard: l,
          onRetry: y,
          onBeforeSelectPrompt: a,
          onSelectPrompt: o,
        })),
        (t[7] = n),
        (t[8] = i),
        (t[9] = a),
        (t[10] = o),
        (t[11] = f),
        (t[12] = s),
        (t[13] = _),
        (t[14] = v),
        (t[15] = y),
        (t[16] = c),
        (t[17] = l),
        (t[18] = b))
      : (b = t[18]),
    b
  );
}
function ie(e) {
  let t = (0, X.c)(60),
    {
      disabled: n,
      groups: r,
      hidden: i,
      isError: a,
      onBeforeSelectPrompt: s,
      onRetry: c,
      onSelectPrompt: d,
      sectionOrder: f,
      surface: p,
      trackImpressions: h,
      uploadCard: g,
    } = e,
    _ = m(),
    v = (0, Z.useId)(),
    [y, b] = (0, Z.useState)(null),
    x = p === `home` ? `grid-cols-4` : `grid-cols-5`,
    S;
  t[0] === x ? (S = t[1]) : ((S = o(`grid gap-2`, x)), (t[0] = x), (t[1] = S));
  let C = S,
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    F,
    I,
    L;
  if (
    t[2] !== n ||
    t[3] !== r ||
    t[4] !== i ||
    t[5] !== C ||
    t[6] !== _ ||
    t[7] !== a ||
    t[8] !== s ||
    t[9] !== c ||
    t[10] !== d ||
    t[11] !== v ||
    t[12] !== f ||
    t[13] !== y ||
    t[14] !== p ||
    t[15] !== h ||
    t[16] !== g
  ) {
    let e = r == null ? [] : te(r, f),
      m = y != null && e.includes(y) ? y : (e[0] ?? ``),
      x = e.some(oe),
      S = r?.flatMap((e) => {
        if (
          (e.kind != null && e.kind !== `prompt_collection`) ||
          e.items == null
        )
          return [];
        let t = e.items.filter((e) => !x || (e.section || ``) === m);
        return t.length === 0 ? [] : [{ ...e, items: t }];
      });
    ((D = `flex min-w-0 flex-col gap-4`), (O = i));
    let R;
    t[30] === _
      ? (R = t[31])
      : ((R = _.formatMessage({
          id: `imagesApp.promptSections.tabs.ariaLabel`,
          defaultMessage: `Image prompt categories`,
          description: `Accessible name for image prompt category tabs below the image composer on the ChatGPT Images page. Includes Trending and any additional categories provided by the server.`,
        })),
        (t[30] = _),
        (t[31] = R));
    let z = (e.length === 0 ? [``] : e).map((e) => ({
      key: e,
      panelId: e === m ? v : void 0,
      name:
        e ||
        (0, Q.jsx)(u, {
          id: `imagesApp.promptSections.tab.trending`,
          defaultMessage: `Trending`,
          description: `Short tab label below the image composer on the ChatGPT Images page. Selecting it shows uncategorized popular image creation prompts; neighboring tabs show other available prompt categories.`,
        }),
    }));
    (t[32] !== m || t[33] !== R || t[34] !== z
      ? ((k = (0, Q.jsx)(P, {
          ariaLabel: R,
          variant: `browse`,
          scrollable: !0,
          selectedKey: m,
          onSelect: b,
          tabs: z,
        })),
        (t[32] = m),
        (t[33] = R),
        (t[34] = z),
        (t[35] = k))
      : (k = t[35]),
      (A = v),
      (j = `flex min-w-0 flex-col gap-8`),
      (M = `tabpanel`),
      (N = `${v}-tab`),
      (F = r == null && !a),
      (I = 0),
      t[36] !== a || t[37] !== c
        ? ((L = a
            ? (0, Q.jsxs)(`div`, {
                role: `alert`,
                className: `flex flex-wrap items-center gap-2 text-sm text-secondary`,
                children: [
                  (0, Q.jsx)(u, {
                    id: `images.catalog.loadError`,
                    defaultMessage: `Some image prompts couldn't be loaded`,
                    description: `Error above image creation prompt cards when the catalog or styles request fails. The neighboring Retry button reloads the missing prompts.`,
                  }),
                  (0, Q.jsx)(l, {
                    color: `secondary`,
                    onClick: c,
                    children: (0, Q.jsx)(u, {
                      id: `images.catalog.retry`,
                      defaultMessage: `Retry`,
                      description: `Button on the Images page that retries loading failed image creation prompt collections.`,
                    }),
                  }),
                ],
              })
            : null),
          (t[36] = a),
          (t[37] = c),
          (t[38] = L))
        : (L = t[38]),
      t[39] !== r || t[40] !== C || t[41] !== a || t[42] !== p
        ? ((w =
            r == null && !a
              ? (0, Q.jsx)(`div`, {
                  className: C,
                  "aria-hidden": !0,
                  children: Array.from({ length: p === `home` ? 12 : 15 }, ae),
                })
              : null),
          (t[39] = r),
          (t[40] = C),
          (t[41] = a),
          (t[42] = p),
          (t[43] = w))
        : (w = t[43]),
      (T =
        S?.length === 0 && !a
          ? (0, Q.jsx)(ee, {
              title: (0, Q.jsx)(u, {
                id: `images.catalog.empty`,
                defaultMessage: `Start with your own idea`,
                description: `Empty state on the Images page when no image creation prompts are available. Users can still create images by writing in the composer above.`,
              }),
              description: (0, Q.jsx)(u, {
                id: `images.catalog.emptyDescription`,
                defaultMessage: `Describe the image you want to create`,
                description: `Instruction in the Images page's empty prompt catalog, directing the user to the image creation composer.`,
              }),
            })
          : null),
      (E = S?.map((e, t) => {
        let r =
          e.presentation === `image_card` || e.presentation === `portrait`;
        return (0, Q.jsxs)(
          `section`,
          {
            className: `flex min-w-0 flex-col gap-4`,
            "aria-label": e.title,
            children: [
              t > 0 && e.title
                ? (0, Q.jsx)(`h2`, {
                    className: `text-base font-medium text-default select-none`,
                    children: e.title,
                  })
                : null,
              t === 0 && g != null && !r
                ? (0, Q.jsx)(`div`, { className: C, children: g })
                : null,
              (0, Q.jsxs)(`div`, {
                className: o(
                  e.presentation === `text_pill` &&
                    `flex flex-col items-start gap-2`,
                  e.presentation === `icon_pill` && `grid grid-cols-2 gap-4`,
                  r && C,
                ),
                children: [
                  t === 0 && r ? g : null,
                  e.items.map((t) =>
                    (0, Q.jsx)(
                      J,
                      {
                        disabled: n,
                        item: t,
                        group: e,
                        visible: !i,
                        surface: p,
                        trackImpressions: h,
                        onBeforeSelect: s,
                        onSelect: () => d(t, e),
                      },
                      t.id,
                    ),
                  ),
                ],
              }),
            ],
          },
          e.id,
        );
      })),
      (t[2] = n),
      (t[3] = r),
      (t[4] = i),
      (t[5] = C),
      (t[6] = _),
      (t[7] = a),
      (t[8] = s),
      (t[9] = c),
      (t[10] = d),
      (t[11] = v),
      (t[12] = f),
      (t[13] = y),
      (t[14] = p),
      (t[15] = h),
      (t[16] = g),
      (t[17] = w),
      (t[18] = T),
      (t[19] = E),
      (t[20] = D),
      (t[21] = O),
      (t[22] = k),
      (t[23] = A),
      (t[24] = j),
      (t[25] = M),
      (t[26] = N),
      (t[27] = F),
      (t[28] = I),
      (t[29] = L));
  } else
    ((w = t[17]),
      (T = t[18]),
      (E = t[19]),
      (D = t[20]),
      (O = t[21]),
      (k = t[22]),
      (A = t[23]),
      (j = t[24]),
      (M = t[25]),
      (N = t[26]),
      (F = t[27]),
      (I = t[28]),
      (L = t[29]));
  let R;
  t[44] !== w ||
  t[45] !== T ||
  t[46] !== E ||
  t[47] !== A ||
  t[48] !== j ||
  t[49] !== M ||
  t[50] !== N ||
  t[51] !== F ||
  t[52] !== I ||
  t[53] !== L
    ? ((R = (0, Q.jsxs)(`div`, {
        id: A,
        className: j,
        role: M,
        "aria-labelledby": N,
        "aria-busy": F,
        tabIndex: I,
        children: [L, w, T, E],
      })),
      (t[44] = w),
      (t[45] = T),
      (t[46] = E),
      (t[47] = A),
      (t[48] = j),
      (t[49] = M),
      (t[50] = N),
      (t[51] = F),
      (t[52] = I),
      (t[53] = L),
      (t[54] = R))
    : (R = t[54]);
  let z;
  return (
    t[55] !== D || t[56] !== O || t[57] !== k || t[58] !== R
      ? ((z = (0, Q.jsxs)(`div`, {
          className: D,
          hidden: O,
          children: [k, R],
        })),
        (t[55] = D),
        (t[56] = O),
        (t[57] = k),
        (t[58] = R),
        (t[59] = z))
      : (z = t[59]),
    z
  );
}
function ae(e, t) {
  return (0, Q.jsx)(M, { className: `aspect-[4/5] rounded-2xl` }, t);
}
function oe(e) {
  return !!e;
}
function J(e) {
  let t = (0, X.c)(61),
    {
      disabled: n,
      item: r,
      group: a,
      onBeforeSelect: s,
      onSelect: c,
      presentation: u,
      surface: d,
      trackImpressions: f,
      visible: p,
    } = e,
    m = d === void 0 ? `images` : d,
    h = T(i),
    g = u ?? a.presentation,
    _ = (0, Z.useRef)(!1),
    v;
  t[0] !== a || t[1] !== r || t[2] !== h || t[3] !== m || t[4] !== f
    ? ((v = () => {
        (f ?? m === `home`) &&
          !_.current &&
          ((_.current = !0), L(h, `impression`, r, a, m));
      }),
      (t[0] = a),
      (t[1] = r),
      (t[2] = h),
      (t[3] = m),
      (t[4] = f),
      (t[5] = v))
    : (v = t[5]);
  let y = (0, Z.useEffectEvent)(v),
    b;
  t[6] !== y || t[7] !== p
    ? ((b = () => {
        p && y();
      }),
      (t[6] = y),
      (t[7] = p),
      (t[8] = b))
    : (b = t[8]);
  let x;
  (t[9] !== m || t[10] !== f || t[11] !== p
    ? ((x = [m, f, p]), (t[9] = m), (t[10] = f), (t[11] = p), (t[12] = x))
    : (x = t[12]),
    (0, Z.useEffect)(b, x));
  let S;
  t[13] !== a ||
  t[14] !== r ||
  t[15] !== s ||
  t[16] !== c ||
  t[17] !== h ||
  t[18] !== m
    ? ((S = () => {
        s?.() !== !1 && (L(h, `selected`, r, a, m), c());
      }),
      (t[13] = a),
      (t[14] = r),
      (t[15] = s),
      (t[16] = c),
      (t[17] = h),
      (t[18] = m),
      (t[19] = S))
    : (S = t[19]);
  let C = S,
    w;
  t[20] !== r.image_alt || t[21] !== r.title
    ? ((w = new Set([r.title, r.image_alt].filter(ce))),
      (t[20] = r.image_alt),
      (t[21] = r.title),
      (t[22] = w))
    : (w = t[22]);
  let E;
  t[23] === w ? (E = t[24]) : ((E = [...w]), (t[23] = w), (t[24] = E));
  let D = E.join(`, `),
    O;
  t[25] !== r.image_url ||
  t[26] !== r.image_variant_urls ||
  t[27] !== r.image_variants
    ? ((O = [
        r.image_url,
        ...(r.image_variant_urls ?? []),
        ...(r.image_variants ?? []),
      ].find(se)),
      (t[25] = r.image_url),
      (t[26] = r.image_variant_urls),
      (t[27] = r.image_variants),
      (t[28] = O))
    : (O = t[28]);
  let k = O;
  if (g === `text_pill`) {
    let e;
    t[29] === r.title
      ? (e = t[30])
      : ((e = (0, Q.jsx)(`span`, { className: `truncate`, children: r.title })),
        (t[29] = r.title),
        (t[30] = e));
    let i;
    return (
      t[31] !== n || t[32] !== C || t[33] !== D || t[34] !== e
        ? ((i = (0, Q.jsx)(l, {
            className: `max-w-full`,
            color: `secondary`,
            radius: `full`,
            size: `medium`,
            allowShrink: !0,
            "aria-label": D,
            disabled: n,
            onClick: C,
            children: e,
          })),
          (t[31] = n),
          (t[32] = C),
          (t[33] = D),
          (t[34] = e),
          (t[35] = i))
        : (i = t[35]),
      i
    );
  }
  if (g === `icon_pill`) {
    let e;
    t[36] === k
      ? (e = t[37])
      : ((e = (0, Q.jsx)(`div`, {
          className: `size-12 shrink-0 overflow-hidden rounded-xl bg-surface-secondary`,
          children: (0, Q.jsx)(Y, { src: k }, k),
        })),
        (t[36] = k),
        (t[37] = e));
    let i;
    t[38] === r.title
      ? (i = t[39])
      : ((i = (0, Q.jsx)(`span`, {
          className: `line-clamp-2 text-sm text-secondary group-hover/use:text-default`,
          children: r.title,
        })),
        (t[38] = r.title),
        (t[39] = i));
    let a;
    return (
      t[40] !== n || t[41] !== C || t[42] !== D || t[43] !== i || t[44] !== e
        ? ((a = (0, Q.jsxs)(`button`, {
            type: `button`,
            className: `group/use flex w-full cursor-interaction items-center gap-3 rounded-xl text-start outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
            "aria-label": D,
            disabled: n,
            onClick: C,
            children: [e, i],
          })),
          (t[40] = n),
          (t[41] = C),
          (t[42] = D),
          (t[43] = i),
          (t[44] = e),
          (t[45] = a))
        : (a = t[45]),
      a
    );
  }
  let A;
  t[46] === k
    ? (A = t[47])
    : ((A = (0, Q.jsx)(Y, { src: k }, k)), (t[46] = k), (t[47] = A));
  let j = r.section
      ? `from-media-background/20 via-media-background/10`
      : `from-media-background/80 via-media-background/30`,
    M;
  t[48] === j
    ? (M = t[49])
    : ((M = o(
        `pointer-events-none absolute inset-x-0 bottom-0 flex min-h-14 items-end bg-linear-to-t to-transparent px-3 pt-8 pb-3 text-media-foreground`,
        j,
      )),
      (t[48] = j),
      (t[49] = M));
  let N;
  t[50] === r.title
    ? (N = t[51])
    : ((N = (0, Q.jsx)(`span`, {
        className: `line-clamp-2 w-full text-start text-sm leading-5 font-medium wrap-break-word [text-box-trim:trim-both]`,
        children: r.title,
      })),
      (t[50] = r.title),
      (t[51] = N));
  let P;
  t[52] !== M || t[53] !== N
    ? ((P = (0, Q.jsx)(`div`, { className: M, children: N })),
      (t[52] = M),
      (t[53] = N),
      (t[54] = P))
    : (P = t[54]);
  let F;
  return (
    t[55] !== n || t[56] !== C || t[57] !== D || t[58] !== P || t[59] !== A
      ? ((F = (0, Q.jsxs)(`button`, {
          type: `button`,
          className: `group/use relative flex aspect-[4/5] w-full cursor-interaction flex-col overflow-hidden rounded-2xl bg-surface-secondary text-start outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
          "aria-label": D,
          disabled: n,
          onClick: C,
          children: [A, P],
        })),
        (t[55] = n),
        (t[56] = C),
        (t[57] = D),
        (t[58] = P),
        (t[59] = A),
        (t[60] = F))
      : (F = t[60]),
    F
  );
}
function se(e) {
  return e?.trim();
}
function ce(e) {
  return !!e;
}
function Y(e) {
  let t = (0, X.c)(3),
    { src: n } = e,
    [i, a] = (0, Z.useState)(!1),
    o;
  return (
    t[0] !== i || t[1] !== n
      ? ((o =
          n && !i
            ? (0, Q.jsx)(`img`, {
                className: `h-full w-full object-cover`,
                src: n,
                alt: ``,
                loading: `lazy`,
                draggable: !1,
                onError: () => a(!0),
              })
            : (0, Q.jsx)(`div`, {
                className: `flex h-full w-full items-center justify-center text-tertiary`,
                children: (0, Q.jsx)(r, {}),
              })),
        (t[0] = i),
        (t[1] = n),
        (t[2] = o))
      : (o = t[2]),
    o
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = D()),
      g(),
      x(),
      (Z = y()),
      d(),
      E(),
      R(),
      f(),
      A(),
      N(),
      I(),
      F(),
      c(),
      G(),
      q(),
      (Q = b()));
  }))();
}
export { q as a, G as c, ne as i, J as n, V as o, $ as r, H as s, re as t };
//# sourceMappingURL=prompts-b1dd031014c8.js.map
