import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  _tt as s,
  eC as c,
  eln as l,
  sfn as u,
  tC as d,
  vtt as f,
} from "./app-shared-122c56612a72.js";
import { Uln as p, Vln as m } from "./app-initial-69cd8dbddec5.js";
var h, g, _, v;
function y() {
  return (y = e(() => {
    ((h = `_enterpriseContent_1qzfw_1`),
      (g = `_modeToggle_1qzfw_8`),
      (_ = `_closeButton_1qzfw_13`),
      (v = { enterpriseContent: h, modeToggle: g, closeButton: _ }));
  }))();
}
function b(e) {
  let i = (0, x.c)(41),
    {
      ref: o,
      action: l,
      allowRemoteImages: u,
      enterprisePresentation: d,
      learnMoreHref: f,
      onClose: p,
      showWorkDefaultAnnouncement: h,
    } = e,
    g = u === void 0 || u,
    _ = d !== void 0 && d,
    y = h !== void 0 && h,
    b = a(),
    w = _ ? v.enterpriseContent : `min-h-full`,
    T;
  i[0] === w
    ? (T = i[1])
    : ((T = n(`flex flex-col bg-surface bg-top bg-no-repeat select-none`, w)),
      (i[0] = w),
      (i[1] = T));
  let E = g ? `url(${C})` : void 0,
    D;
  i[2] === E
    ? (D = i[3])
    : ((D = { backgroundImage: E, backgroundSize: `100% auto` }),
      (i[2] = E),
      (i[3] = D));
  let O = _ ? v.modeToggle : `shadow-lg`,
    k;
  i[4] === O
    ? (k = i[5])
    : ((k = n(
        `relative h-[46px] w-[199px] rounded-full text-[17.5px] leading-none font-medium before:absolute before:inset-0 before:rounded-full before:bg-white/50 before:mix-blend-overlay before:content-['']`,
        O,
      )),
      (i[4] = O),
      (i[5] = k));
  let A;
  i[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, S.jsx)(`span`, {
        className: `absolute inset-y-0 start-0 z-10 flex w-1/2 items-center ps-9.5 text-black/40`,
        children: (0, S.jsx)(r, {
          id: `composer.home.modeToggle.chat`,
          defaultMessage: `Chat`,
          description: `Label for Chat mode in the Home composer mode toggle`,
        }),
      })),
      (i[6] = A))
    : (A = i[6]);
  let j;
  i[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, S.jsx)(`span`, {
        className: `absolute end-0 top-1/2 z-10 flex h-12 -translate-y-1/2 items-center justify-center rounded-full bg-white px-[30px] text-black/90`,
        children: (0, S.jsx)(r, {
          id: `composer.home.modeToggle.work`,
          defaultMessage: `Work`,
          description: `Label for Work mode in the Home composer mode toggle`,
        }),
      })),
      (i[7] = j))
    : (j = i[7]);
  let M;
  i[8] === k
    ? (M = i[9])
    : ((M = (0, S.jsxs)(`div`, {
        "aria-hidden": `true`,
        className: k,
        children: [A, j],
      })),
      (i[8] = k),
      (i[9] = M));
  let N;
  i[10] !== b || i[11] !== p
    ? ((N =
        p == null
          ? null
          : (0, S.jsx)(`button`, {
              type: `button`,
              className: n(
                `absolute end-5 top-5 z-10 flex size-9 cursor-interaction items-center justify-center rounded-lg bg-transparent focus-visible:outline-2`,
                v.closeButton,
              ),
              "aria-label": b.formatMessage({
                id: `chatgpt.tpp.nux_modal.close`,
                defaultMessage: `Close`,
                description: `Accessible label for the close button in the Enterprise ChatGPT Work introduction modal`,
              }),
              onClick: p,
              children: (0, S.jsx)(s, {}),
            })),
      (i[10] = b),
      (i[11] = p),
      (i[12] = N))
    : (N = i[12]);
  let P;
  i[13] !== M || i[14] !== N
    ? ((P = (0, S.jsxs)(`div`, {
        className: `relative flex h-[123px] shrink-0 items-end justify-center`,
        children: [M, N],
      })),
      (i[13] = M),
      (i[14] = N),
      (i[15] = P))
    : (P = i[15]);
  let F = _ ? `min-h-0 px-12` : `px-6 sm:px-12`,
    I;
  i[16] === F
    ? (I = i[17])
    : ((I = n(`flex flex-1 flex-col pb-8 text-center`, F)),
      (i[16] = F),
      (i[17] = I));
  let L = _ ? `min-h-0` : `py-6`,
    R;
  i[18] === L
    ? (R = i[19])
    : ((R = n(`flex flex-1 flex-col justify-center gap-2`, L)),
      (i[18] = L),
      (i[19] = R));
  let z;
  i[20] === y
    ? (z = i[21])
    : ((z = (0, S.jsx)(c, {
        asChild: !0,
        children: (0, S.jsx)(`h2`, {
          className: `m-0 text-xl leading-7 font-medium`,
          children: y
            ? (0, S.jsx)(r, {
                id: `chatgpt.tpp.nux_modal.title.work_default.v2`,
                defaultMessage: `ChatGPT now starts in Work`,
                description: `Title of the announcement that new sessions in this workspace start in Work mode`,
              })
            : (0, S.jsx)(r, {
                id: `chatgpt.tpp.nux_modal.title`,
                defaultMessage: `Meet ChatGPT Work`,
                description: `Title of the modal introducing ChatGPT Work before trying Work or upgrading. Meet means Discover or Introducing. Keep ChatGPT Work unchanged.`,
              }),
        }),
      })),
      (i[20] = y),
      (i[21] = z));
  let B;
  i[22] !== f || i[23] !== y
    ? ((B = (0, S.jsx)(t, {
        asChild: !0,
        children: y
          ? (0, S.jsxs)(`div`, {
              className: `flex flex-col items-center gap-4 text-base leading-6 text-secondary`,
              children: [
                (0, S.jsx)(`p`, {
                  className: `m-0`,
                  children: (0, S.jsx)(r, {
                    id: `chatgpt.tpp.nux_start_page.description.capabilities.work_default.v2`,
                    defaultMessage: `Research, use connected apps, and create docs, slides, and spreadsheets with Work.`,
                    description: `Capabilities paragraph in the Work-default announcement; Work is the product mode name`,
                  }),
                }),
                (0, S.jsx)(`p`, {
                  className: `m-0`,
                  children: (0, S.jsx)(r, {
                    id: `chatgpt.tpp.nux_start_page.description.default_behavior.work_default.v2`,
                    defaultMessage: `For quick questions, you can switch back to Chat. New sessions in this workspace start in Work.`,
                    description: `Explains the workspace default and reassures users they can switch back to Chat; Chat and Work are product mode names`,
                  }),
                }),
                (0, S.jsx)(m, {
                  href: `https://learn.chatgpt.com/training/walkthroughs/getting-started`,
                  initiator: `open_in_browser_bridge`,
                  openTarget: `external-browser`,
                  underline: `always`,
                  children: (0, S.jsx)(r, {
                    id: `chatgpt.tpp.nux_start_page.link.explore_work.label.v2`,
                    defaultMessage: `Explore what Work can do`,
                    description: `Opens the Getting Started training walkthrough from the Work-default announcement`,
                  }),
                }),
              ],
            })
          : (0, S.jsx)(`p`, {
              className: `m-0 text-base leading-6 text-secondary`,
              children: (0, S.jsx)(r, {
                id: `chatgpt.tpp.nux_start_page.subtitle.branded`,
                defaultMessage: `Use {productName} when a task needs more than a quick answer. ChatGPT can gather context, organize the work, and create polished docs, slides, spreadsheets, and more. <link>Learn more</link>`,
                description: `Supporting paragraph in the ChatGPT Work introduction modal. The productName placeholder is the brand name ChatGPT Work. The link opens more information about Work.`,
                values: {
                  productName: `ChatGPT Work`,
                  link: (e) =>
                    (0, S.jsx)(
                      m,
                      {
                        href: f,
                        initiator: `open_in_browser_bridge`,
                        openTarget: `external-browser`,
                        underline: `always`,
                        children: e,
                      },
                      `learn-more`,
                    ),
                },
              }),
            }),
      })),
      (i[22] = f),
      (i[23] = y),
      (i[24] = B))
    : (B = i[24]);
  let V;
  i[25] !== R || i[26] !== z || i[27] !== B
    ? ((V = (0, S.jsxs)(`div`, { className: R, children: [z, B] })),
      (i[25] = R),
      (i[26] = z),
      (i[27] = B),
      (i[28] = V))
    : (V = i[28]);
  let H;
  i[29] === l
    ? (H = i[30])
    : ((H =
        l == null
          ? null
          : (0, S.jsx)(`div`, {
              className: `flex w-full items-center justify-center gap-2`,
              children: l,
            })),
      (i[29] = l),
      (i[30] = H));
  let U;
  i[31] !== I || i[32] !== V || i[33] !== H
    ? ((U = (0, S.jsxs)(`div`, { className: I, children: [V, H] })),
      (i[31] = I),
      (i[32] = V),
      (i[33] = H),
      (i[34] = U))
    : (U = i[34]);
  let W;
  return (
    i[35] !== o || i[36] !== P || i[37] !== U || i[38] !== T || i[39] !== D
      ? ((W = (0, S.jsxs)(`div`, {
          ref: o,
          className: T,
          style: D,
          children: [P, U],
        })),
        (i[35] = o),
        (i[36] = P),
        (i[37] = U),
        (i[38] = T),
        (i[39] = D),
        (i[40] = W))
      : (W = i[40]),
    W
  );
}
var x, S, C;
function w() {
  return (w = e(() => {
    ((x = u()),
      o(),
      i(),
      d(),
      p(),
      f(),
      y(),
      (S = l()),
      (C = `https://persistent.oaistatic.com/chatgpt/tpp/nux-modal-background.webp`));
  }))();
}
export { w as n, b as t };
//# sourceMappingURL=introduction-content-bf0b367c1c7a.js.map
