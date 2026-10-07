import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BJt as n,
  F4 as r,
  G6 as i,
  GJt as a,
  GS as o,
  H7t as s,
  Hcn as c,
  KJt as l,
  Lb as u,
  ME as d,
  Nin as f,
  O9 as p,
  Oin as m,
  PE as h,
  Qcn as g,
  Rb as _,
  Rin as v,
  US as y,
  Ucn as b,
  YS as x,
  ZRt as S,
  ZS as C,
  cfn as w,
  eC as T,
  eln as E,
  f7t as D,
  g6 as O,
  m7t as k,
  q3 as A,
  q7 as j,
  r8 as M,
  sfn as N,
  tC as P,
  vtt as F,
  wet as I,
  y6 as L,
  y7t as R,
} from "./app-shared-122c56612a72.js";
import {
  J6t as z,
  Jln as B,
  X6t as V,
  XFt as H,
  Y6t as ee,
  YFt as U,
  Yln as W,
  aNt as te,
  p8t as ne,
  qln as G,
} from "./app-initial-69cd8dbddec5.js";
import { r as re, t as ie } from "./document-title-bf42f134362c.js";
function ae(e, { action: n, step: r }) {
  t(e, ee, { action: oe[n], step: se[r] });
}
var oe, se;
function ce() {
  return (ce = e(() => {
    (ne(),
      S(),
      (oe = {
        step_viewed: z.CHATGPT_WORK_CHROME_ONBOARDING_ACTION_STEP_VIEWED,
        sidebar_clicked:
          z.CHATGPT_WORK_CHROME_ONBOARDING_ACTION_SIDEBAR_CLICKED,
        checklist_step_selected:
          z.CHATGPT_WORK_CHROME_ONBOARDING_ACTION_CHECKLIST_STEP_SELECTED,
        sample_selected:
          z.CHATGPT_WORK_CHROME_ONBOARDING_ACTION_SAMPLE_SELECTED,
      }),
      (se = {
        page: V.CHATGPT_WORK_CHROME_ONBOARDING_STEP_PAGE,
        open_sidebar: V.CHATGPT_WORK_CHROME_ONBOARDING_STEP_OPEN_SIDEBAR,
        pin_extension: V.CHATGPT_WORK_CHROME_ONBOARDING_STEP_PIN_EXTENSION,
        sample_gallery: V.CHATGPT_WORK_CHROME_ONBOARDING_STEP_SAMPLE_GALLERY,
        sample_email: V.CHATGPT_WORK_CHROME_ONBOARDING_STEP_SAMPLE_EMAIL,
        sample_report: V.CHATGPT_WORK_CHROME_ONBOARDING_STEP_SAMPLE_REPORT,
        sample_inventory:
          V.CHATGPT_WORK_CHROME_ONBOARDING_STEP_SAMPLE_INVENTORY,
      }));
  }))();
}
var le, ue;
function de() {
  return (de = e(() => {
    (D(),
      te(),
      l(),
      (le = { isSidePanelOpen: !1, isExtensionPinned: !1 }),
      (ue = s(a, le, ({ scope: e, set: t }) => {}, {
        isEqual: (e, t) =>
          e.isSidePanelOpen === t.isSidePanelOpen &&
          e.isExtensionPinned === t.isExtensionPinned,
      })));
  }))();
}
var fe;
function pe() {
  return (pe = e(() => {
    fe =
      `` +
      new URL(`onboarding-sample-email-dark-3ffc25722c12.png`, import.meta.url)
        .href;
  }))();
}
var me;
function he() {
  return (he = e(() => {
    me =
      `` +
      new URL(`onboarding-sample-email-light-34b4ae2a132e.png`, import.meta.url)
        .href;
  }))();
}
var ge;
function _e() {
  return (_e = e(() => {
    ge =
      `` +
      new URL(
        `onboarding-sample-inventory-dark-a20a09b04d12.png`,
        import.meta.url,
      ).href;
  }))();
}
var ve;
function ye() {
  return (ye = e(() => {
    ve =
      `` +
      new URL(
        `onboarding-sample-inventory-light-d1fdb4ae5d28.png`,
        import.meta.url,
      ).href;
  }))();
}
var be;
function xe() {
  return (xe = e(() => {
    be =
      `` +
      new URL(`onboarding-sample-report-dark-75463abb0ef4.png`, import.meta.url)
        .href;
  }))();
}
var Se;
function Ce() {
  return (Ce = e(() => {
    Se =
      `` +
      new URL(
        `onboarding-sample-report-light-ec14dd6e7820.png`,
        import.meta.url,
      ).href;
  }))();
}
function we(e) {
  let t = (0, Ee.c)(25),
    { onTry: n } = e,
    r = v(),
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, K.jsx)(f, {
        id: `chatgpt.work.chrome.installed.sample_work.email.description`,
        defaultMessage: `Write a reply, follow-up, or new message in the tone you choose`,
        description: `Description of the fictional email task on the ChatGPT browser extension setup page. Explains what the user can try with the sample message.`,
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === r
    ? (a = t[2])
    : ((a = r.formatMessage(
        {
          id: `chatgpt.work.chrome.installed.sample_work.email.prompt.sender_name`,
          defaultMessage: `Reply to {senderName}'s message on this page`,
          description: `Prompt prefilled in Side Chat after selecting the email sample in browser extension setup. The senderName placeholder is the sample sender's display name, Samuel, and must not be translated. This page means the sample email shown in the current tab. The user must send the prompt to start the demo.`,
        },
        { senderName: `Samuel` },
      )),
      (t[1] = r),
      (t[2] = a));
  let o;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, K.jsx)(f, {
        id: `chatgpt.work.chrome.installed.sample_work.email.title`,
        defaultMessage: `Draft an email`,
        description: `Short heading of the fictional email task on the ChatGPT browser extension setup page.`,
      })),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] !== n || t[5] !== a
    ? ((s = (0, K.jsx)(Te, {
        description: i,
        kind: `email`,
        onTry: n,
        prompt: a,
        title: o,
      })),
      (t[4] = n),
      (t[5] = a),
      (t[6] = s))
    : (s = t[6]);
  let c;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, K.jsx)(f, {
        id: `chatgpt.work.chrome.installed.sample_work.report.description`,
        defaultMessage: `Pull out the key findings, supporting evidence, and recommendations`,
        description: `Description of the fictional report-summary task on the ChatGPT browser extension setup page.`,
      })),
      (t[7] = c))
    : (c = t[7]);
  let l;
  t[8] === r
    ? (l = t[9])
    : ((l = r.formatMessage({
        id: `chatgpt.work.extension.installed.sample_work.report.prompt`,
        defaultMessage: `Summarize this report`,
        description: `Prompt prefilled in Side Chat after choosing the report sample on the ChatGPT browser extension setup page. This report refers to the fictional customer research report displayed in the current browser tab. The user must send the prompt to start the demo.`,
      })),
      (t[8] = r),
      (t[9] = l));
  let u;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, K.jsx)(f, {
        id: `chatgpt.work.chrome.installed.sample_work.report.title`,
        defaultMessage: `Summarize a report`,
        description: `Short heading of the fictional report-summary task on the ChatGPT browser extension setup page.`,
      })),
      (t[10] = u))
    : (u = t[10]);
  let d;
  t[11] !== n || t[12] !== l
    ? ((d = (0, K.jsx)(Te, {
        description: c,
        kind: `report`,
        onTry: n,
        prompt: l,
        title: u,
      })),
      (t[11] = n),
      (t[12] = l),
      (t[13] = d))
    : (d = t[13]);
  let p;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, K.jsx)(f, {
        id: `chatgpt.work.chrome.installed.sample_work.inventory.description`,
        defaultMessage: `Mark sold-out products and add a new item to the inventory`,
        description: `Description of the fictional inventory-editing task on the ChatGPT browser extension setup page.`,
      })),
      (t[14] = p))
    : (p = t[14]);
  let m;
  t[15] === r
    ? (m = t[16])
    : ((m = r.formatMessage({
        id: `chatgpt.work.extension.installed.sample_work.inventory.prompt`,
        defaultMessage: `I sold out of these 3 products today but ordered 5 new desk mousepads. Update the stock and save the inventory.`,
        description: `Prompt prefilled in Side Chat after choosing the inventory sample on the ChatGPT browser extension setup page. Asks ChatGPT to mark the three existing fictional products as sold out, add five desk mousepads, and save the sample inventory. Preserve the quantities. The user must send the prompt to start the demo.`,
      })),
      (t[15] = r),
      (t[16] = m));
  let h;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, K.jsx)(f, {
        id: `chatgpt.work.chrome.installed.sample_work.inventory.title`,
        defaultMessage: `Update an inventory system`,
        description: `Short heading of the fictional inventory-editing task on the ChatGPT browser extension setup page.`,
      })),
      (t[17] = h))
    : (h = t[17]);
  let g;
  t[18] !== n || t[19] !== m
    ? ((g = (0, K.jsx)(Te, {
        description: p,
        kind: `inventory`,
        onTry: n,
        prompt: m,
        title: h,
      })),
      (t[18] = n),
      (t[19] = m),
      (t[20] = g))
    : (g = t[20]);
  let _;
  return (
    t[21] !== g || t[22] !== s || t[23] !== d
      ? ((_ = (0, K.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col gap-3 overflow-y-auto select-none`,
          children: [s, d, g],
        })),
        (t[21] = g),
        (t[22] = s),
        (t[23] = d),
        (t[24] = _))
      : (_ = t[24]),
    _
  );
}
function Te(e) {
  let t = (0, Ee.c)(52),
    { description: n, kind: r, onTry: a, prompt: o, title: s } = e,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { email: M, report: i, inventory: I }), (t[0] = l))
    : (l = t[0]);
  let u = l,
    p,
    m,
    h,
    g,
    _,
    v,
    y,
    b;
  if (t[1] !== r) {
    let e = {
        email: `bg-yellow/10 text-yellow`,
        report: `bg-blue/10 text-blue`,
        inventory: `bg-green/10 text-green`,
      },
      n;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = {
          email: { light: me, dark: fe },
          report: { light: Se, dark: be },
          inventory: { light: ve, dark: ge },
        }),
        (t[10] = n))
      : (n = t[10]);
    let i = n;
    ((p = u[r]),
      (v = `flex flex-1 flex-col gap-6 rounded-2xl border border-default bg-surface-secondary p-4 sm:flex-row sm:items-center [@media(max-height:880px)]:gap-4`),
      (y = `extension-onboarding-sample-${r}`));
    let a = i[r],
      o;
    t[11] === a.light
      ? (o = t[12])
      : ((o = (0, K.jsx)(`img`, {
          className: `absolute inset-0 h-full w-full object-contain dark:hidden`,
          alt: ``,
          src: a.light,
        })),
        (t[11] = a.light),
        (t[12] = o));
    let s = i[r],
      l;
    (t[13] === s.dark
      ? (l = t[14])
      : ((l = (0, K.jsx)(`img`, {
          className: `absolute inset-0 hidden h-full w-full object-contain dark:block`,
          alt: ``,
          src: s.dark,
        })),
        (t[13] = s.dark),
        (t[14] = l)),
      t[15] !== o || t[16] !== l
        ? ((b = (0, K.jsxs)(`div`, {
            className: `relative h-40 min-h-0 w-full shrink-0 sm:w-2/5 sm:max-w-72 lg:h-full`,
            "aria-hidden": `true`,
            children: [o, l],
          })),
          (t[15] = o),
          (t[16] = l),
          (t[17] = b))
        : (b = t[17]),
      (_ = `flex min-w-0 flex-1 flex-col gap-6 [@media(max-height:880px)]:gap-4`),
      (g = `flex flex-col gap-2`),
      (h = `flex items-center gap-2`),
      (m = c(
        `flex size-8 shrink-0 items-center justify-center rounded-lg`,
        e[r],
      )),
      (t[1] = r),
      (t[2] = p),
      (t[3] = m),
      (t[4] = h),
      (t[5] = g),
      (t[6] = _),
      (t[7] = v),
      (t[8] = y),
      (t[9] = b));
  } else
    ((p = t[2]),
      (m = t[3]),
      (h = t[4]),
      (g = t[5]),
      (_ = t[6]),
      (v = t[7]),
      (y = t[8]),
      (b = t[9]));
  let x;
  t[18] === p
    ? (x = t[19])
    : ((x = (0, K.jsx)(p, {})), (t[18] = p), (t[19] = x));
  let S;
  t[20] !== m || t[21] !== x
    ? ((S = (0, K.jsx)(`span`, { className: m, children: x })),
      (t[20] = m),
      (t[21] = x),
      (t[22] = S))
    : (S = t[22]);
  let C = `extension-onboarding-sample-${r}`,
    w;
  t[23] !== C || t[24] !== s
    ? ((w = (0, K.jsx)(`h3`, {
        id: C,
        className: `text-heading-lg leading-7 font-semibold [@media(max-height:880px)]:text-xl [@media(max-height:880px)]:leading-6`,
        children: s,
      })),
      (t[23] = C),
      (t[24] = s),
      (t[25] = w))
    : (w = t[25]);
  let T;
  t[26] !== S || t[27] !== w || t[28] !== h
    ? ((T = (0, K.jsxs)(`div`, { className: h, children: [S, w] })),
      (t[26] = S),
      (t[27] = w),
      (t[28] = h),
      (t[29] = T))
    : (T = t[29]);
  let E;
  t[30] === n
    ? (E = t[31])
    : ((E = (0, K.jsx)(`p`, {
        className: `text-base leading-6 text-secondary sm:px-10 [@media(max-height:880px)]:px-0 [@media(max-height:880px)]:text-sm [@media(max-height:880px)]:leading-5`,
        children: n,
      })),
      (t[30] = n),
      (t[31] = E));
  let D;
  t[32] !== T || t[33] !== E || t[34] !== g
    ? ((D = (0, K.jsxs)(`div`, { className: g, children: [T, E] })),
      (t[32] = T),
      (t[33] = E),
      (t[34] = g),
      (t[35] = D))
    : (D = t[35]);
  let O;
  t[36] !== r || t[37] !== a
    ? ((O = () => a(r)), (t[36] = r), (t[37] = a), (t[38] = O))
    : (O = t[38]);
  let k;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, K.jsx)(f, {
        id: `chatgpt.work.chrome.installed.sample_work.button.try`,
        defaultMessage: `Try it`,
        description: `Button on each fictional sample task card on the ChatGPT browser extension setup page. Opens the sample in this tab and prefills its prompt in Side Chat without submitting it.`,
      })),
      (t[39] = k))
    : (k = t[39]);
  let A;
  t[40] !== o || t[41] !== O
    ? ((A = (0, K.jsx)(d, {
        className: `w-full justify-center`,
        color: `secondary`,
        "data-chatgpt-extension-action": `open-side-panel`,
        "data-chatgpt-extension-prompt": o,
        onClick: O,
        radius: `full`,
        size: `dialogAction`,
        type: `button`,
        children: k,
      })),
      (t[40] = o),
      (t[41] = O),
      (t[42] = A))
    : (A = t[42]);
  let j;
  t[43] !== D || t[44] !== A || t[45] !== _
    ? ((j = (0, K.jsxs)(`div`, { className: _, children: [D, A] })),
      (t[43] = D),
      (t[44] = A),
      (t[45] = _),
      (t[46] = j))
    : (j = t[46]);
  let N;
  return (
    t[47] !== j || t[48] !== v || t[49] !== y || t[50] !== b
      ? ((N = (0, K.jsxs)(`article`, {
          className: v,
          "aria-labelledby": y,
          children: [b, j],
        })),
        (t[47] = j),
        (t[48] = v),
        (t[49] = y),
        (t[50] = b),
        (t[51] = N))
      : (N = t[51]),
    N
  );
}
var Ee, K;
function De() {
  return (De = e(() => {
    ((Ee = N()),
      b(),
      m(),
      pe(),
      he(),
      _e(),
      ye(),
      xe(),
      Ce(),
      h(),
      F(),
      (K = E()));
  }))();
}
function Oe(e) {
  let t = (0, ke.c)(16),
    { children: n, onClose: r, onSubmit: i, title: a } = e,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { "aria-describedby": void 0 }), (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] === r
    ? (c = t[2])
    : ((c = (e) => {
        e || r();
      }),
      (t[1] = r),
      (t[2] = c));
  let l;
  t[3] === i
    ? (l = t[4])
    : ((l = (e) => {
        (e.preventDefault(), i?.());
      }),
      (t[3] = i),
      (t[4] = l));
  let u;
  t[5] === a
    ? (u = t[6])
    : ((u = (0, Ae.jsx)(o, {
        title: (0, Ae.jsx)(T, { className: `pe-8 select-none`, children: a }),
      })),
      (t[5] = a),
      (t[6] = u));
  let d;
  t[7] !== n || t[8] !== u
    ? ((d = (0, Ae.jsxs)(`div`, {
        className: `flex flex-col gap-5`,
        children: [u, n],
      })),
      (t[7] = n),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] !== l || t[11] !== d
    ? ((f = (0, Ae.jsx)(y, {
        as: `form`,
        onSubmit: l,
        size: `viewport`,
        children: d,
      })),
      (t[10] = l),
      (t[11] = d),
      (t[12] = f))
    : (f = t[12]);
  let p;
  return (
    t[13] !== c || t[14] !== f
      ? ((p = (0, Ae.jsx)(C, {
          open: !0,
          contentProps: s,
          onOpenChange: c,
          size: `xwide`,
          variant: `chatgpt`,
          children: f,
        })),
        (t[13] = c),
        (t[14] = f),
        (t[15] = p))
      : (p = t[15]),
    p
  );
}
var ke, Ae;
function je() {
  return (je = e(() => {
    ((ke = N()), P(), x(), (Ae = E()));
  }))();
}
function Me(e) {
  let t = (0, Ne.c)(21),
    { onClose: n } = e,
    r = v(),
    [i, a] = (0, Pe.useState)(!1),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = () => a(!0)), (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, q.jsx)(f, {
        id: `chatgpt.work.chrome.installed.sample_work.email.modal.title.sender_name`,
        defaultMessage: `Reply to {senderName}'s message`,
        values: { senderName: `Samuel` },
        description: `Title of the editable fictional email task in browser extension onboarding. The senderName placeholder is the sender’s display name, Samuel, and must not be translated.`,
      })),
      (t[1] = s))
    : (s = t[1]);
  let c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, q.jsx)(`header`, {
        className: `border-b border-default bg-surface-secondary px-5 py-4 text-base font-medium text-secondary select-none`,
        children: (0, q.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.email.modal.inbox.label`,
          defaultMessage: `Inbox`,
          description: `Decorative header of the fictional email application in extension onboarding; does not open a real inbox`,
        }),
      })),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, q.jsx)(`h3`, {
        id: `work-chrome-sample-email-subject`,
        className: `text-xl font-semibold text-default`,
        children: (0, q.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.email.modal.subject`,
          defaultMessage: `What should I pack for San Francisco?`,
          description: `Subject of Samuel's fictional email asking what to pack for a San Francisco visit`,
        }),
      })),
      (t[3] = l))
    : (l = t[3]);
  let u, p;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, q.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [
          l,
          (0, q.jsx)(`p`, {
            className: `text-sm leading-6 text-secondary`,
            children: (0, q.jsx)(f, {
              id: `chatgpt.work.chrome.installed.sample_work.email.modal.recipient`,
              defaultMessage: `To: {recipientName} · {recipientEmail}`,
              description: `Fictional email recipient metadata; recipientName is Samuel and recipientEmail is samuel@northstar.co`,
              values: {
                recipientEmail: `samuel@northstar.co`,
                recipientName: `Samuel`,
              },
            }),
          }),
        ],
      })),
      (p = (0, q.jsx)(`hr`, { className: `border-default` })),
      (t[4] = u),
      (t[5] = p))
    : ((u = t[4]), (p = t[5]));
  let m;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, q.jsx)(`p`, {
        className: `text-sm leading-6 whitespace-pre-line text-secondary`,
        children: (0, q.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.email.modal.body`,
          defaultMessage: `Hi {recipientName},{lineBreak}{lineBreak}I’m visiting San Francisco next month and trying to pack light. Is it usually warm during the day, or should I bring a jacket?{lineBreak}{lineBreak}Thanks,{lineBreak}{lineBreak}{senderName}`,
          description: `Complete fictional incoming email from Samuel to Rissa asking what to pack; lineBreak is a newline separating email paragraphs`,
          values: {
            lineBreak: `
`,
            recipientName: `Rissa`,
            senderName: `Samuel`,
          },
        }),
      })),
      (t[6] = m))
    : (m = t[6]);
  let h;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, q.jsx)(`label`, {
        className: `sr-only`,
        htmlFor: `work-chrome-sample-email-draft`,
        children: (0, q.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.email.modal.draft.label`,
          defaultMessage: `Draft reply`,
          description: `Accessible label for the editable fictional email reply; this field never sends an email`,
        }),
      })),
      (t[7] = h))
    : (h = t[7]);
  let g;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () => a(!1)), (t[8] = g))
    : (g = t[8]);
  let _;
  t[9] === r
    ? (_ = t[10])
    : ((_ = r.formatMessage({
        id: `chatgpt.work.chrome.installed.sample_work.email.modal.reply.placeholder`,
        defaultMessage: `Reply`,
        description: `Placeholder for the fictional email reply composer`,
      })),
      (t[9] = r),
      (t[10] = _));
  let y;
  t[11] === _
    ? (y = t[12])
    : ((y = (0, q.jsx)(B, {
        id: `work-chrome-sample-email-draft`,
        autoResize: !0,
        name: `work-chrome-sample-email-draft`,
        onChange: g,
        placeholder: _,
        rows: 10,
        variant: `feedback`,
      })),
      (t[11] = _),
      (t[12] = y));
  let b;
  t[13] === i
    ? (b = t[14])
    : ((b = (0, q.jsx)(`div`, {
        className: `flex justify-end select-none`,
        children: i
          ? (0, q.jsx)(`span`, {
              role: `status`,
              children: (0, q.jsxs)(U, {
                className: `gap-1`,
                variant: `success`,
                children: [
                  (0, q.jsx)(A, {}),
                  (0, q.jsx)(f, {
                    id: `chatgpt.work.chrome.installed.sample_work.email.modal.status.done`,
                    defaultMessage: `Done`,
                    description: `Confirmation that the fictional reply is complete; no email was sent`,
                  }),
                ],
              }),
            })
          : (0, q.jsx)(d, {
              color: `primary`,
              size: `medium`,
              type: `submit`,
              children: (0, q.jsx)(f, {
                id: `chatgpt.work.chrome.installed.sample_work.email.modal.button.done`,
                defaultMessage: `Done`,
                description: `Marks the sample reply complete without sending an email or closing the dialog`,
              }),
            }),
      })),
      (t[13] = i),
      (t[14] = b));
  let x;
  t[15] !== y || t[16] !== b
    ? ((x = (0, q.jsxs)(`section`, {
        "aria-labelledby": `work-chrome-sample-email-subject`,
        className: `flex flex-col overflow-hidden rounded-xl border border-default`,
        children: [
          c,
          (0, q.jsxs)(`div`, {
            className: `flex flex-col gap-5 p-5 select-text`,
            children: [
              u,
              p,
              m,
              (0, q.jsxs)(`div`, {
                className: `flex flex-col gap-3`,
                children: [h, y, b],
              }),
            ],
          }),
        ],
      })),
      (t[15] = y),
      (t[16] = b),
      (t[17] = x))
    : (x = t[17]);
  let S;
  return (
    t[18] !== n || t[19] !== x
      ? ((S = (0, q.jsx)(Oe, {
          onClose: n,
          onSubmit: o,
          title: s,
          children: x,
        })),
        (t[18] = n),
        (t[19] = x),
        (t[20] = S))
      : (S = t[20]),
    S
  );
}
var Ne, Pe, q;
function Fe() {
  return (Fe = e(() => {
    ((Ne = N()), (Pe = w()), m(), H(), h(), F(), W(), je(), (q = E()));
  }))();
}
function Ie(e) {
  let t = (0, Ue.c)(43),
    { onClose: n } = e,
    r = v(),
    [i, a] = (0, We.useState)(Ge),
    [o, s] = (0, We.useState)(!1),
    c,
    l;
  if (t[0] !== i) {
    let e = i.find(Ve);
    ((c = e !== void 0),
      (l = e != null && e.name.trim().length > 0),
      (t[0] = i),
      (t[1] = c),
      (t[2] = l));
  } else ((c = t[1]), (l = t[2]));
  let u = l,
    p;
  t[3] === u
    ? (p = t[4])
    : ((p = () => {
        u && (a(ze), s(!0));
      }),
      (t[3] = u),
      (t[4] = p));
  let m;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, J.jsx)(f, {
        id: `chatgpt.work.chrome.installed.sample_work.inventory.modal.title`,
        defaultMessage: `Update an inventory system`,
        description: `Title of the interactive sample ecommerce inventory modal opened from the Update an inventory system sample-work card on the ChatGPT Chrome extension onboarding screen. It introduces a task where three sold-out products are updated and one desk mousepad is added.`,
      })),
      (t[5] = m))
    : (m = t[5]);
  let h;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, J.jsx)(`h3`, {
        id: `work-chrome-sample-inventory-heading`,
        className: `text-xl leading-7 font-semibold text-default`,
        children: (0, J.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.inventory.form.heading`,
          defaultMessage: `Inventory`,
          description: `Heading above the sample ecommerce inventory form inside the ChatGPT Chrome extension onboarding inventory modal. It identifies the editable product and stock information shown below.`,
        }),
      })),
      (t[6] = h))
    : (h = t[6]);
  let g;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, J.jsxs)(`div`, {
        className: `min-w-0`,
        children: [
          h,
          (0, J.jsx)(`p`, {
            className: `text-sm leading-6 text-secondary`,
            children: (0, J.jsx)(f, {
              id: `chatgpt.work.chrome.installed.sample_work.inventory.form.metadata`,
              defaultMessage: `Ecommerce store · Today`,
              description: `Short metadata line below the Inventory heading in the sample ecommerce inventory modal on the ChatGPT Chrome extension onboarding screen. It identifies the fictional ecommerce store and indicates that the displayed inventory is for today. Preserve an appropriate localized separator.`,
            }),
          }),
        ],
      })),
      (t[7] = g))
    : (g = t[7]);
  let _;
  t[8] === o
    ? (_ = t[9])
    : ((_ = o
        ? (0, J.jsx)(`span`, {
            role: `status`,
            children: (0, J.jsxs)(U, {
              className: `gap-1`,
              variant: `success`,
              children: [
                (0, J.jsx)(A, {}),
                (0, J.jsx)(f, {
                  id: `chatgpt.work.chrome.installed.sample_work.inventory.status.saved`,
                  defaultMessage: `Saved`,
                  description: `Short green confirmation badge in the header of the sample ecommerce inventory modal on the ChatGPT Chrome extension onboarding screen. It appears only after the sold-out product updates and newly added desk mousepad have been saved. Keep the label short.`,
                }),
              ],
            }),
          })
        : null),
      (t[8] = o),
      (t[9] = _));
  let y;
  t[10] === _
    ? (y = t[11])
    : ((y = (0, J.jsxs)(`header`, {
        className: `flex min-w-0 items-start justify-between gap-3`,
        children: [g, _],
      })),
      (t[10] = _),
      (t[11] = y));
  let b;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, J.jsx)(`hr`, { className: `border-default` })), (t[12] = b))
    : (b = t[12]);
  let x;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, J.jsx)(`h3`, {
        className: `text-sm leading-6 font-semibold text-default`,
        children: (0, J.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.inventory.products.heading`,
          defaultMessage: `Products`,
          description: `Heading directly above the editable sample product inventory table inside the ChatGPT Chrome extension onboarding inventory modal. It introduces the list of products, stock quantities, and product statuses.`,
        }),
      })),
      (t[13] = x))
    : (x = t[13]);
  let S;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, J.jsx)(`caption`, {
        className: `sr-only`,
        children: (0, J.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.inventory.table.caption`,
          defaultMessage: `Sample ecommerce products, stock quantities, and statuses`,
          description: `Screen-reader-only caption for the editable sample ecommerce inventory table inside the ChatGPT Chrome extension onboarding inventory modal. It explains that the table contains product names, numeric stock quantities, and product statuses.`,
        }),
      })),
      (t[14] = S))
    : (S = t[14]);
  let C;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, J.jsx)(`th`, {
        className: `px-3 py-2.5 text-start font-medium`,
        scope: `col`,
        children: (0, J.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.inventory.table.column.product`,
          defaultMessage: `Product`,
          description: `Short column header for product names and stock-keeping unit identifiers in the sample ecommerce inventory table inside the ChatGPT Chrome extension onboarding inventory modal.`,
        }),
      })),
      (t[15] = C))
    : (C = t[15]);
  let w;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, J.jsx)(`th`, {
        id: `work-chrome-sample-inventory-stock-heading`,
        className: `w-20 px-2 py-2.5 text-start font-medium sm:w-24`,
        scope: `col`,
        children: (0, J.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.inventory.table.column.stock`,
          defaultMessage: `Stock`,
          description: `Short column header for editable numeric product quantities in the sample ecommerce inventory table inside the ChatGPT Chrome extension onboarding inventory modal.`,
        }),
      })),
      (t[16] = w))
    : (w = t[16]);
  let T;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, J.jsx)(`thead`, {
        className: `bg-surface-secondary text-xs leading-5 font-medium text-secondary select-none`,
        children: (0, J.jsxs)(`tr`, {
          children: [
            C,
            w,
            (0, J.jsx)(`th`, {
              className: `w-24 px-2 py-2.5 text-start font-medium sm:w-28`,
              scope: `col`,
              children: (0, J.jsx)(f, {
                id: `chatgpt.work.chrome.installed.sample_work.inventory.table.column.status`,
                defaultMessage: `Status`,
                description: `Short column header for the Sold out, New, and In stock product-status badges in the sample ecommerce inventory table inside the ChatGPT Chrome extension onboarding inventory modal.`,
              }),
            }),
          ],
        }),
      })),
      (t[17] = T))
    : (T = t[17]);
  let E;
  if (t[18] !== r || t[19] !== i) {
    let e;
    (t[21] === r
      ? (e = t[22])
      : ((e = (e) => {
          let t = `work-chrome-sample-inventory-product-${e.kind}`;
          return (0, J.jsxs)(
            `tr`,
            {
              className: `border-t border-default ${e.isDraft ? `bg-info-soft` : `bg-surface`}`,
              children: [
                (0, J.jsxs)(`th`, {
                  className: `min-w-0 px-3 py-2 text-start font-normal`,
                  scope: `row`,
                  children: [
                    e.isDraft
                      ? (0, J.jsxs)(J.Fragment, {
                          children: [
                            (0, J.jsx)(`label`, {
                              className: `sr-only`,
                              htmlFor: t,
                              children: (0, J.jsx)(f, {
                                id: `chatgpt.work.chrome.installed.sample_work.inventory.product.new.name.label`,
                                defaultMessage: `Product name`,
                                description: `Screen-reader label for the editable name of a newly added product in the sample ecommerce inventory table inside the ChatGPT Chrome extension onboarding inventory modal. The user or ChatGPT enters the name before saving the inventory.`,
                              }),
                            }),
                            (0, J.jsx)(G, {
                              id: t,
                              name: `new-product-name`,
                              onChange: (e) => {
                                let t = e.currentTarget.value;
                                (a((e) =>
                                  e.map((e) =>
                                    e.kind === `new_product`
                                      ? { ...e, name: t }
                                      : e,
                                  ),
                                ),
                                  s(!1));
                              },
                              onFocus: Re,
                              placeholder: r.formatMessage({
                                id: `chatgpt.work.chrome.installed.sample_work.inventory.product.new.name.placeholder`,
                                defaultMessage: `Product name`,
                                description: `Short placeholder inside the empty editable product-name field that appears after selecting Add in the sample ecommerce inventory modal on the ChatGPT Chrome extension onboarding screen. It prompts the user or ChatGPT to enter the name of the new product before saving.`,
                              }),
                              autoFocus: !0,
                              type: `text`,
                              value: e.name,
                            }),
                          ],
                        })
                      : (0, J.jsx)(`span`, {
                          id: t,
                          className: `block text-sm leading-5 font-semibold text-default`,
                          children: e.name,
                        }),
                    (0, J.jsx)(`span`, {
                      className: `block text-xs leading-5 text-secondary`,
                      children:
                        e.sku == null
                          ? (0, J.jsx)(f, {
                              id: `chatgpt.work.chrome.installed.sample_work.inventory.product.new.description`,
                              defaultMessage: `New product`,
                              description: `Short secondary text beneath a newly added product in the sample ecommerce inventory table on the ChatGPT Chrome extension onboarding inventory modal. It indicates that the product has just been created and does not yet have a stock-keeping unit.`,
                            })
                          : (0, J.jsx)(f, {
                              id: `chatgpt.work.chrome.installed.sample_work.inventory.product.sku`,
                              defaultMessage: `SKU {sku}`,
                              description: `Secondary product identifier shown beneath an existing product name in the sample ecommerce inventory table on the ChatGPT Chrome extension onboarding inventory modal. The placeholder {sku} is the product's alphanumeric stock-keeping unit, such as KEY-2048, and must remain unchanged.`,
                              values: { sku: e.sku },
                            }),
                    }),
                  ],
                }),
                (0, J.jsx)(`td`, {
                  className: `px-2 py-2`,
                  children: (0, J.jsx)(G, {
                    "aria-labelledby": `${t} work-chrome-sample-inventory-stock-heading`,
                    inputMode: `numeric`,
                    min: 0,
                    name: `stock-${e.kind}`,
                    onChange: (t) => {
                      let n = Math.max(
                        0,
                        Math.trunc(t.currentTarget.valueAsNumber || 0),
                      );
                      (a((t) =>
                        t.map((t) =>
                          t.kind === e.kind ? { ...t, stock: n } : t,
                        ),
                      ),
                        s(!1));
                    },
                    step: 1,
                    type: `number`,
                    value: e.stock,
                  }),
                }),
                (0, J.jsx)(`td`, {
                  className: `px-2 py-2`,
                  children: (0, J.jsx)(He, { product: e }),
                }),
              ],
            },
            e.kind,
          );
        }),
        (t[21] = r),
        (t[22] = e)),
      (E = i.map(e)),
      (t[18] = r),
      (t[19] = i),
      (t[20] = E));
  } else E = t[20];
  let D;
  t[23] === E
    ? (D = t[24])
    : ((D = (0, J.jsx)(`div`, {
        className: `overflow-x-auto rounded-xl border border-default`,
        children: (0, J.jsxs)(`table`, {
          className: `w-full border-collapse text-start`,
          children: [S, T, (0, J.jsx)(`tbody`, { children: E })],
        }),
      })),
      (t[23] = E),
      (t[24] = D));
  let O;
  t[25] === c
    ? (O = t[26])
    : ((O = c
        ? null
        : (0, J.jsxs)(d, {
            className: `self-start`,
            color: `secondary`,
            onClick: () => {
              (a(Le), s(!1));
            },
            size: `compact`,
            type: `button`,
            children: [
              (0, J.jsx)(j, {}),
              (0, J.jsx)(f, {
                id: `chatgpt.work.chrome.installed.sample_work.inventory.button.add`,
                defaultMessage: `Add`,
                description: `Short button label below the sample ecommerce inventory table in the ChatGPT Chrome extension onboarding inventory modal. Clicking the button adds one empty, editable product with a starting stock quantity of zero and focuses its product-name field. Keep the label concise.`,
              }),
            ],
          })),
      (t[25] = c),
      (t[26] = O));
  let k;
  t[27] !== D || t[28] !== O
    ? ((k = (0, J.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-3`,
        children: [x, D, O],
      })),
      (t[27] = D),
      (t[28] = O),
      (t[29] = k))
    : (k = t[29]);
  let M;
  t[30] !== k || t[31] !== y
    ? ((M = (0, J.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-4`,
        children: [y, b, k],
      })),
      (t[30] = k),
      (t[31] = y),
      (t[32] = M))
    : (M = t[32]);
  let N;
  t[33] !== u || t[34] !== o
    ? ((N = o
        ? null
        : (0, J.jsxs)(`footer`, {
            className: `flex shrink-0 items-center justify-end gap-2 select-none`,
            children: [
              (0, J.jsx)(d, {
                color: `ghost`,
                onClick: () => {
                  (a(Ge), s(!1));
                },
                size: `medium`,
                type: `button`,
                children: (0, J.jsx)(f, {
                  id: `chatgpt.work.chrome.installed.sample_work.inventory.button.undo`,
                  defaultMessage: `Undo`,
                  description: `Short secondary button label in the sample ecommerce inventory modal on the ChatGPT Chrome extension onboarding screen. Clicking the button removes the newly added product, restores the original positive stock quantities for the three existing products, and clears the saved confirmation.`,
                }),
              }),
              (0, J.jsx)(d, {
                disabled: !u,
                color: `primary`,
                size: `medium`,
                type: `submit`,
                children: (0, J.jsx)(f, {
                  id: `chatgpt.work.chrome.installed.sample_work.inventory.button.done`,
                  defaultMessage: `Done`,
                  description: `Short primary button label in the sample ecommerce inventory modal on the ChatGPT Chrome extension onboarding screen. After a new product has been named, clicking the button saves the updated product quantities and new product. Keep the label short.`,
                }),
              }),
            ],
          })),
      (t[33] = u),
      (t[34] = o),
      (t[35] = N))
    : (N = t[35]);
  let P;
  t[36] !== M || t[37] !== N
    ? ((P = (0, J.jsxs)(`section`, {
        "aria-labelledby": `work-chrome-sample-inventory-heading`,
        className: `flex min-w-0 flex-1 flex-col gap-5 rounded-xl border border-default p-5 select-text`,
        children: [M, N],
      })),
      (t[36] = M),
      (t[37] = N),
      (t[38] = P))
    : (P = t[38]);
  let F;
  return (
    t[39] !== n || t[40] !== p || t[41] !== P
      ? ((F = (0, J.jsx)(Oe, {
          onClose: n,
          onSubmit: p,
          title: m,
          children: P,
        })),
        (t[39] = n),
        (t[40] = p),
        (t[41] = P),
        (t[42] = F))
      : (F = t[42]),
    F
  );
}
function Le(e) {
  return [...e, { isDraft: !0, kind: `new_product`, name: ``, stock: 0 }];
}
function Re(e) {
  e.currentTarget.select();
}
function ze(e) {
  return e.map(Be);
}
function Be(e) {
  return e.kind === `new_product` ? { ...e, isDraft: !1 } : e;
}
function Ve(e) {
  return e.kind === `new_product`;
}
function He(e) {
  let t = (0, Ue.c)(3),
    { product: n } = e;
  if (n.kind === `new_product`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsxs)(U, {
            className: `gap-1`,
            variant: `tip`,
            children: [
              (0, J.jsx)(j, {}),
              (0, J.jsx)(f, {
                id: `chatgpt.work.chrome.installed.sample_work.inventory.status.new`,
                defaultMessage: `New`,
                description: `Short status badge for a newly added product in the sample ecommerce inventory table on the ChatGPT Chrome extension onboarding inventory modal. It indicates that the product has just been created, not that its stock is replenished. Keep the label short.`,
              }),
            ],
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n.stock === 0) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsxs)(U, {
            className: `gap-1`,
            variant: `success`,
            children: [
              (0, J.jsx)(A, {}),
              (0, J.jsx)(f, {
                id: `chatgpt.work.chrome.installed.sample_work.inventory.status.sold_out`,
                defaultMessage: `Sold out`,
                description: `Short green success badge in the sample ecommerce inventory table on the ChatGPT Chrome extension onboarding inventory modal. It confirms that an existing product has been marked as having zero remaining stock. Keep the label short so it fits in the status column.`,
              }),
            ],
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let r;
  return (
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, J.jsx)(U, {
          variant: `outline`,
          children: (0, J.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sample_work.inventory.status.in_stock`,
            defaultMessage: `In stock`,
            description: `Short status badge in the editable sample ecommerce inventory table on the ChatGPT Chrome extension onboarding inventory modal. It indicates that an existing product has a stock quantity greater than zero. Keep the label short so it fits in the status column.`,
          }),
        })),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
var Ue, We, J, Ge;
function Ke() {
  return (Ke = e(() => {
    ((Ue = N()),
      (We = w()),
      m(),
      H(),
      h(),
      F(),
      W(),
      je(),
      (J = E()),
      (Ge = [
        {
          kind: `wireless_keyboard`,
          name: (0, J.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sample_work.inventory.product.wireless_keyboard.label`,
            defaultMessage: `Wireless keyboard`,
            description: `Product name in the sample ecommerce inventory table inside the ChatGPT Chrome extension onboarding inventory modal. This is one of the three existing products that the sample task marks as sold out. Keep the label concise so it fits in a table row.`,
          }),
          sku: `KEY-2048`,
          stock: 12,
        },
        {
          kind: `usb_c_hub`,
          name: (0, J.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sample_work.inventory.product.usb_c_hub.label`,
            defaultMessage: `USB-C hub`,
            description: `Product name in the sample ecommerce inventory table inside the ChatGPT Chrome extension onboarding inventory modal. This is one of the three existing products that the sample task marks as sold out. Preserve the standard USB-C product terminology and keep the label concise.`,
          }),
          sku: `HUB-1180`,
          stock: 21,
        },
        {
          kind: `laptop_stand`,
          name: (0, J.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sample_work.inventory.product.laptop_stand.label`,
            defaultMessage: `Laptop stand`,
            description: `Product name in the sample ecommerce inventory table inside the ChatGPT Chrome extension onboarding inventory modal. This is one of the three existing products that the sample task marks as sold out. Keep the label concise so it fits in a table row.`,
          }),
          sku: `STD-4412`,
          stock: 5,
        },
      ]));
  }))();
}
function qe() {
  let e = (0, Je.c)(3),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, Y.jsx)(p, { className: `text-green` })), (e[0] = t))
    : (t = e[0]);
  let n;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, Y.jsx)(`span`, {
        className: `text-sm leading-5 font-semibold`,
        children: (0, Y.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.prompt.added_to_side_chat`,
          defaultMessage: `Added to Side Chat`,
          description: `Confirmation toast after a user chooses a fictional sample task on the ChatGPT browser extension setup page. Confirms that the sample prompt was added to the extension's Side Chat composer.`,
        }),
      })),
      (e[1] = n))
    : (n = e[1]);
  let i;
  return (
    e[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, Ye.createPortal)(
          (0, Y.jsx)(`div`, {
            className: `pointer-events-none fixed inset-x-4 bottom-5 z-60 ms-auto flex max-w-80 justify-end select-none sm:inset-x-6 sm:bottom-6`,
            role: `status`,
            "aria-live": `polite`,
            "aria-atomic": `true`,
            children: (0, Y.jsx)(u, {
              className: `pointer-events-none`,
              announce: !1,
              children: (0, Y.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [
                  t,
                  (0, Y.jsxs)(`div`, {
                    className: `flex min-w-0 flex-1 flex-col gap-0.5`,
                    children: [
                      n,
                      (0, Y.jsx)(`span`, {
                        className: `text-xs leading-4 text-secondary`,
                        children: (0, Y.jsx)(f, {
                          id: `chatgpt.work.chrome.installed.sample_work.prompt.confirmation.subtitle`,
                          defaultMessage: `Press send to try out the demo`,
                          description: `Instruction beneath the sample-prompt confirmation toast on the ChatGPT browser extension setup page. The user must send the prefilled prompt from Side Chat to start the fictional demo; choosing a sample does not submit the prompt.`,
                        }),
                      }),
                    ],
                  }),
                  (0, Y.jsx)(r, { className: `text-secondary` }),
                ],
              }),
            }),
          }),
          document.body,
        )),
        (e[2] = i))
      : (i = e[2]),
    i
  );
}
var Je, Ye, Y;
function Xe() {
  return (Xe = e(() => {
    ((Je = N()), (Ye = g()), m(), F(), _(), (Y = E()));
  }))();
}
function Ze(e) {
  let t = (0, $e.c)(10),
    { onClose: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, X.jsx)(f, {
        id: `chatgpt.work.chrome.installed.sample_work.report.modal.title`,
        defaultMessage: `Summarize a report`,
        description: `Title of the sample report modal on the ChatGPT Chrome extension onboarding page. Appears when an end user selects the Summarize a report sample task and introduces a fictional customer research report for ChatGPT to summarize. Keep this short enough for a modal header.`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, X.jsx)(`h3`, {
        id: `work-chrome-sample-report-title`,
        className: `text-xl leading-7 font-semibold text-default`,
        children: (0, X.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.report.modal.document.title`,
          defaultMessage: `Q2 customer research synthesis`,
          description: `Document title of the fictional second-quarter customer research report displayed inside the ChatGPT Chrome extension onboarding sample report modal. Q2 means the second quarter of the year. Preserve its concise report-title style.`,
        }),
      })),
      (t[1] = i))
    : (i = t[1]);
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, X.jsxs)(`header`, {
        className: `flex flex-col gap-1 border-b border-default pb-5`,
        children: [
          i,
          (0, X.jsx)(`p`, {
            className: `text-sm leading-5 text-secondary`,
            children: (0, X.jsx)(f, {
              id: `chatgpt.work.chrome.installed.sample_work.report.modal.document.metadata`,
              defaultMessage: `Updated today · {pageCount, plural, one {# page} other {# pages}}`,
              description: `Document metadata shown under the fictional customer research report title in the ChatGPT Chrome extension onboarding sample report modal. Indicates that the document was updated today and contains {pageCount} pages; {pageCount} is the numeric page count. Keep the concise separator between the date and page count.`,
              values: { pageCount: 12 },
            }),
          }),
        ],
      })),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, X.jsx)(`h4`, {
        id: `work-chrome-sample-report-summary`,
        className: `text-base leading-6 font-semibold text-default`,
        children: (0, X.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.report.modal.summary.title`,
          defaultMessage: `Executive Summary`,
          description: `Heading introducing the two-paragraph executive summary in the fictional customer research report displayed in the ChatGPT Chrome extension onboarding sample report modal. Keep it concise and recognizable as a report section heading.`,
        }),
      })),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, X.jsx)(`p`, {
        className: `text-sm leading-6 text-secondary`,
        children: (0, X.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.report.modal.summary.activation`,
          defaultMessage: `Across interviews, teams reached value faster when setup focused on a few guided actions instead of a broad list of features. Participants who connected an existing workflow could start with familiar context and complete a meaningful task sooner.`,
          description: `First complete paragraph of the executive summary in the fictional customer research report shown in the ChatGPT Chrome extension onboarding report sample. Explains that focused onboarding and connecting familiar workflows helped research participants complete a useful first task more quickly. Translate as one cohesive report paragraph.`,
        }),
      })),
      (t[4] = s))
    : (s = t[4]);
  let c;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, X.jsxs)(`section`, {
        "aria-labelledby": `work-chrome-sample-report-summary`,
        className: `flex flex-col gap-3`,
        children: [
          o,
          s,
          (0, X.jsx)(`p`, {
            className: `text-sm leading-6 text-secondary`,
            children: (0, X.jsx)(f, {
              id: `chatgpt.work.chrome.installed.sample_work.report.modal.summary.import_friction`,
              defaultMessage: `The main point of friction was uncertainty around imports. People wanted to know what would be brought over, what would remain unchanged, and whether they could review the result before continuing.`,
              description: `Second complete paragraph of the executive summary in the fictional customer research report shown in the ChatGPT Chrome extension onboarding report sample. Explains that research participants wanted clarity and a chance to review data imports before continuing setup. Translate as one cohesive report paragraph.`,
            }),
          }),
        ],
      })),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, X.jsx)(`h4`, {
        id: `work-chrome-sample-report-key-points`,
        className: `text-base leading-6 font-semibold text-default`,
        children: (0, X.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sample_work.report.modal.key_points.title`,
          defaultMessage: `Key points`,
          description: `Heading introducing the three numbered Activation, Retention, and Decision findings in the fictional customer research report displayed in the ChatGPT Chrome extension onboarding sample report modal. Keep it short and recognizable as a report section heading.`,
        }),
      })),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, X.jsx)(`article`, {
        "aria-labelledby": `work-chrome-sample-report-title`,
        className: `flex w-full overflow-hidden rounded-xl border border-default select-text`,
        children: (0, X.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col gap-6 p-5`,
          children: [
            a,
            c,
            (0, X.jsxs)(`section`, {
              "aria-labelledby": `work-chrome-sample-report-key-points`,
              className: `flex flex-col gap-3`,
              children: [
                l,
                (0, X.jsx)(`ol`, {
                  className: `flex flex-col gap-3`,
                  children: et.map(Qe),
                }),
              ],
            }),
          ],
        }),
      })),
      (t[7] = u))
    : (u = t[7]);
  let d;
  return (
    t[8] === n
      ? (d = t[9])
      : ((d = (0, X.jsx)(Oe, { onClose: n, title: r, children: u })),
        (t[8] = n),
        (t[9] = d)),
    d
  );
}
function Qe(e) {
  return (0, X.jsxs)(
    `li`,
    {
      className: `flex flex-wrap items-start gap-3 rounded-xl border p-3 ${e.isRecommendation ? `border-default bg-success-soft` : `border-default bg-surface-secondary`}`,
      children: [
        (0, X.jsx)(`span`, {
          className: `shrink-0 text-sm leading-5 font-medium ${e.isRecommendation ? `text-success` : `text-tertiary`}`,
          children: e.number,
        }),
        (0, X.jsx)(`span`, {
          className: `text-sm leading-5 font-semibold text-default`,
          children: e.title,
        }),
        (0, X.jsx)(`span`, {
          className: `min-w-0 basis-full text-sm leading-5 text-secondary sm:flex-1`,
          children: e.detail,
        }),
      ],
    },
    e.number,
  );
}
var $e, X, et;
function tt() {
  return (tt = e(() => {
    (($e = N()),
      m(),
      je(),
      (X = E()),
      (et = [
        {
          number: `01`,
          title: (0, X.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sample_work.report.modal.key_point.activation.title`,
            defaultMessage: `Activation`,
            description: `Short heading for the first finding in the fictional customer research report shown in the ChatGPT Chrome extension onboarding report sample. Activation means new users completing their first meaningful task. Keep the heading short enough for a compact report finding.`,
          }),
          detail: (0, X.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sample_work.report.modal.key_point.activation.description`,
            defaultMessage: `Faster setup lifted first-week completion by 18%`,
            description: `Evidence supporting the activation finding in the fictional customer research report shown in the ChatGPT Chrome extension onboarding report sample. It states that a faster setup increased the percentage of people who completed a meaningful task in their first week by 18 percent. Preserve the 18 percent figure.`,
          }),
          isRecommendation: !1,
        },
        {
          number: `02`,
          title: (0, X.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sample_work.report.modal.key_point.retention.title`,
            defaultMessage: `Retention`,
            description: `Short heading for the second finding in the fictional customer research report shown in the ChatGPT Chrome extension onboarding report sample. Retention means users returning to use the product. Keep the heading short enough for a compact report finding.`,
          }),
          detail: (0, X.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sample_work.report.modal.key_point.retention.description`,
            defaultMessage: `Connected workflows correlate with higher return use`,
            description: `Evidence supporting the retention finding in the fictional customer research report shown in the ChatGPT Chrome extension onboarding report sample. It explains that users who connect an existing workflow tend to return to the product more frequently.`,
          }),
          isRecommendation: !1,
        },
        {
          number: `03`,
          title: (0, X.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sample_work.report.modal.key_point.decision.title`,
            defaultMessage: `Decision`,
            description: `Short heading for the final, visually highlighted recommendation in the fictional customer research report shown in the ChatGPT Chrome extension onboarding report sample. Decision means the action recommended by the research. Keep the heading short enough for a compact report finding.`,
          }),
          detail: (0, X.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sample_work.report.modal.key_point.decision.description`,
            defaultMessage: `Prioritize guided imports in the next release`,
            description: `Final recommended action in the fictional customer research report shown in the ChatGPT Chrome extension onboarding report sample. It recommends prioritizing an import experience that guides users through reviewing existing data before the next product release.`,
          }),
          isRecommendation: !0,
        },
      ]));
  }))();
}
var nt;
function rt() {
  return (rt = e(() => {
    nt =
      `` +
      new URL(`onboarding-open-sidebar-dark-6718f8952091.png`, import.meta.url)
        .href;
  }))();
}
var it;
function at() {
  return (at = e(() => {
    it =
      `` +
      new URL(`onboarding-open-sidebar-light-95c9ebcc33dc.png`, import.meta.url)
        .href;
  }))();
}
var ot;
function st() {
  return (st = e(() => {
    ot =
      `` +
      new URL(`onboarding-pin-menu-dark-12be521aed05.png`, import.meta.url)
        .href;
  }))();
}
var ct;
function lt() {
  return (lt = e(() => {
    ct =
      `` +
      new URL(`onboarding-pin-menu-light-9b96e22ea120.png`, import.meta.url)
        .href;
  }))();
}
var ut;
function dt() {
  return (dt = e(() => {
    ut =
      `` +
      new URL(`onboarding-pin-sidebar-dark-7a32288c0a48.png`, import.meta.url)
        .href;
  }))();
}
var ft;
function pt() {
  return (pt = e(() => {
    ft =
      `` +
      new URL(`onboarding-pin-sidebar-light-8ccb53754187.png`, import.meta.url)
        .href;
  }))();
}
function mt(e) {
  let t = (0, ht.c)(32),
    { children: n, description: r, image: i, imageAlt: a, title: o } = e,
    s = (0, gt.useId)(),
    l = i === `pin-sidebar`,
    u = i === `open-sidebar` || i === `pin-menu`,
    d;
  t[0] !== l || t[1] !== u
    ? ((d = c(
        `flex h-72 min-h-0 w-full items-center justify-center [container-type:size] lg:h-auto lg:min-h-40 lg:flex-1`,
        `[--artwork-frame-width:649] [--artwork-frame-height:469] [--artwork-unit:min(calc(100cqw/649),calc(100cqh/469))]`,
        {
          "[--artwork-width:681.5] [--artwork-height:525.5] [--artwork-offset:0] [--artwork-top:0]":
            l,
          "[--artwork-width:1005] [--artwork-height:517.5] [--artwork-offset:-99.5] [--artwork-top:-12]":
            u,
        },
      )),
      (t[0] = l),
      (t[1] = u),
      (t[2] = d))
    : (d = t[2]);
  let f;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = c(
        `absolute end-[calc(var(--artwork-unit)*var(--artwork-offset))] top-[calc(var(--artwork-unit)*var(--artwork-top))] h-[calc(var(--artwork-unit)*var(--artwork-height))] max-h-none! w-[calc(var(--artwork-unit)*var(--artwork-width))] max-w-none!`,
        `dark:hidden`,
      )),
      (t[3] = f))
    : (f = t[3]);
  let p = _t[i],
    m;
  t[4] !== a || t[5] !== p.light
    ? ((m = (0, Z.jsx)(`img`, { className: f, alt: a, src: p.light })),
      (t[4] = a),
      (t[5] = p.light),
      (t[6] = m))
    : (m = t[6]);
  let h;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = c(
        `absolute end-[calc(var(--artwork-unit)*var(--artwork-offset))] top-[calc(var(--artwork-unit)*var(--artwork-top))] h-[calc(var(--artwork-unit)*var(--artwork-height))] max-h-none! w-[calc(var(--artwork-unit)*var(--artwork-width))] max-w-none!`,
        `hidden dark:block`,
      )),
      (t[7] = h))
    : (h = t[7]);
  let g = _t[i],
    _;
  t[8] !== a || t[9] !== g.dark
    ? ((_ = (0, Z.jsx)(`img`, { className: h, alt: a, src: g.dark })),
      (t[8] = a),
      (t[9] = g.dark),
      (t[10] = _))
    : (_ = t[10]);
  let v;
  t[11] !== m || t[12] !== _
    ? ((v = (0, Z.jsxs)(`div`, {
        className: `relative h-[calc(var(--artwork-unit)*var(--artwork-frame-height))] w-[min(100%,calc(var(--artwork-unit)*var(--artwork-frame-width)))] overflow-hidden`,
        children: [m, _],
      })),
      (t[11] = m),
      (t[12] = _),
      (t[13] = v))
    : (v = t[13]);
  let y;
  t[14] !== v || t[15] !== d
    ? ((y = (0, Z.jsx)(`div`, { className: d, dir: `ltr`, children: v })),
      (t[14] = v),
      (t[15] = d),
      (t[16] = y))
    : (y = t[16]);
  let b;
  t[17] !== s || t[18] !== o
    ? ((b = (0, Z.jsx)(`h2`, {
        id: s,
        className: `text-heading-lg font-medium`,
        "aria-live": `polite`,
        children: o,
      })),
      (t[17] = s),
      (t[18] = o),
      (t[19] = b))
    : (b = t[19]);
  let x;
  t[20] === r
    ? (x = t[21])
    : ((x = (0, Z.jsx)(`p`, {
        className: `text-base leading-6 text-secondary`,
        children: r,
      })),
      (t[20] = r),
      (t[21] = x));
  let S;
  t[22] === n
    ? (S = t[23])
    : ((S =
        n == null
          ? null
          : (0, Z.jsx)(`div`, {
              className: `mt-3 flex max-w-full flex-col items-center gap-3`,
              children: n,
            })),
      (t[22] = n),
      (t[23] = S));
  let C;
  t[24] !== b || t[25] !== x || t[26] !== S
    ? ((C = (0, Z.jsxs)(`div`, {
        className: `flex w-full max-w-2xl shrink-0 flex-col items-center gap-3 lg:min-h-52 lg:[@media(max-height:760px)]:min-h-44`,
        children: [b, x, S],
      })),
      (t[24] = b),
      (t[25] = x),
      (t[26] = S),
      (t[27] = C))
    : (C = t[27]);
  let w;
  return (
    t[28] !== s || t[29] !== y || t[30] !== C
      ? ((w = (0, Z.jsxs)(`section`, {
          className: `flex min-h-0 flex-col items-center gap-6 overflow-y-auto rounded-2xl border border-default bg-surface-secondary p-6 text-center select-none lg:h-full`,
          "aria-labelledby": s,
          children: [y, C],
        })),
        (t[28] = s),
        (t[29] = y),
        (t[30] = C),
        (t[31] = w))
      : (w = t[31]),
    w
  );
}
var ht, gt, Z, _t;
function vt() {
  return (vt = e(() => {
    ((ht = N()),
      b(),
      (gt = w()),
      rt(),
      at(),
      st(),
      lt(),
      dt(),
      pt(),
      (Z = E()),
      (_t = {
        "open-sidebar": { light: it, dark: nt },
        "pin-menu": { light: ct, dark: ot },
        "pin-sidebar": { light: ft, dark: ut },
      }));
  }))();
}
function yt() {
  let e = (0, Tt.c)(76),
    t = k(a),
    r = v(),
    { isExtensionPinned: i, isSidePanelOpen: o } = R(ue),
    s = xt(n()),
    c = s !== `Chrome`,
    l;
  e[0] !== i || e[1] !== o || e[2] !== c
    ? ((l = `sidebar`),
      o && i ? (l = `try`) : o && !c && (l = `pin`),
      (e[0] = i),
      (e[1] = o),
      (e[2] = c),
      (e[3] = l))
    : (l = e[3]);
  let [u, d] = (0, Q.useState)(null),
    [p, m] = (0, Q.useState)(!1),
    [h, g] = (0, Q.useState)(null),
    [_, y] = (0, Q.useState)(null),
    b = (0, Q.useRef)(null),
    x = u?.automaticStep === l ? u.selectedStep : l,
    S = o && i && x === `try`,
    C = h == null ? Et[x] : Dt[h],
    w;
  e[4] === t
    ? (w = e[5])
    : ((w = (e) => {
        ae(t, { action: `step_viewed`, step: e });
      }),
      (e[4] = t),
      (e[5] = w));
  let T = (0, Q.useEffectEvent)(w),
    E;
  e[6] !== T || e[7] !== C
    ? ((E = () => {
        ((b.current ??= (T(`page`), `page`)),
          b.current !== C && (T(C), (b.current = C)));
      }),
      (e[6] = T),
      (e[7] = C),
      (e[8] = E))
    : (E = e[8]);
  let D;
  (e[9] === C ? (D = e[10]) : ((D = [C]), (e[9] = C), (e[10] = D)),
    (0, Q.useEffect)(E, D));
  let O;
  e[11] !== _ || e[12] !== y
    ? ((O = () => {
        if (_ == null) return;
        let e = window.setTimeout(() => y(null), 1e4);
        return () => window.clearTimeout(e);
      }),
      (e[11] = _),
      (e[12] = y),
      (e[13] = O))
    : (O = e[13]);
  let A;
  (e[14] === _ ? (A = e[15]) : ((A = [_]), (e[14] = _), (e[15] = A)),
    (0, Q.useEffect)(O, A));
  let j = ie,
    M = r.formatMessage(
      {
        id: `chatgpt.work.chrome.installed.page.title.browser`,
        defaultMessage: `ChatGPT for {browser}`,
        description: `Browser-tab title for the extension setup page shown immediately after installation. The browser placeholder is a brand such as Chrome, Edge, Opera, or Vivaldi and should not be translated.`,
      },
      { browser: s },
    ),
    N;
  e[16] !== j || e[17] !== M
    ? ((N = (0, $.jsx)(j, { title: M })), (e[16] = j), (e[17] = M), (e[18] = N))
    : (N = e[18]);
  let P;
  e[19] === s
    ? (P = e[20])
    : ((P = (0, $.jsx)(`h1`, {
        className: `font-openai-sans text-[clamp(32px,5.6vw,64px)] leading-none font-medium tracking-[-0.02em] select-none lg:[@media(max-height:760px)]:text-[44px]`,
        "aria-live": `polite`,
        children: (0, $.jsx)(f, {
          id: `chatgpt.work.chrome.installed.page.heading.browser`,
          defaultMessage: `Welcome to ChatGPT for {browser}`,
          description: `Welcome heading on the ChatGPT browser extension setup page immediately after installation. The browser placeholder is the current browser's brand name, such as Chrome or Edge, and must not be translated.`,
          values: { browser: s },
        }),
      })),
      (e[19] = s),
      (e[20] = P));
  let F;
  e[21] === S
    ? (F = e[22])
    : ((F = S
        ? (0, $.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sample_work.ready_announcement`,
            defaultMessage: `Try ChatGPT on sample work`,
            description: `Screen-reader announcement when browser extension setup completes or the user revisits the sample email, report, and inventory tasks. The visible welcome heading remains unchanged.`,
          })
        : null),
      (e[21] = S),
      (e[22] = F));
  let I;
  e[23] === F
    ? (I = e[24])
    : ((I = (0, $.jsx)(`span`, {
        "aria-live": `polite`,
        className: `sr-only`,
        children: F,
      })),
      (e[23] = F),
      (e[24] = I));
  let L;
  e[25] !== l || e[26] !== t || e[27] !== d
    ? ((L = (e) => {
        (ae(t, { action: `checklist_step_selected`, step: Et[e] }),
          d({ automaticStep: l, selectedStep: e }));
      }),
      (e[25] = l),
      (e[26] = t),
      (e[27] = d),
      (e[28] = L))
    : (L = e[28]);
  let z;
  e[29] !== s ||
  e[30] !== i ||
  e[31] !== p ||
  e[32] !== o ||
  e[33] !== x ||
  e[34] !== L ||
  e[35] !== c
    ? ((z = (0, $.jsx)(St, {
        browserName: s,
        isExtensionPinned: i,
        isSampleWorkCompleted: p,
        isSidePanelOpen: o,
        onSelectStep: L,
        selectedStep: x,
        usesMenuPinning: c,
      })),
      (e[29] = s),
      (e[30] = i),
      (e[31] = p),
      (e[32] = o),
      (e[33] = x),
      (e[34] = L),
      (e[35] = c),
      (e[36] = z))
    : (z = e[36]);
  let B;
  e[37] !== S || e[38] !== t || e[39] !== g || e[40] !== m || e[41] !== y
    ? ((B = S
        ? (0, $.jsx)(we, {
            onTry: (e) => {
              (ae(t, { action: `sample_selected`, step: Dt[e] }),
                m(!0),
                g(e),
                y(bt));
            },
          })
        : null),
      (e[37] = S),
      (e[38] = t),
      (e[39] = g),
      (e[40] = m),
      (e[41] = y),
      (e[42] = B))
    : (B = e[42]);
  let V;
  e[43] !== s || e[44] !== t || e[45] !== x || e[46] !== c
    ? ((V =
        x === `try`
          ? null
          : (0, $.jsx)(wt, {
              browserName: s,
              isPinStep: x === `pin` || c,
              onOpenSidebar: () =>
                ae(t, { action: `sidebar_clicked`, step: `open_sidebar` }),
            })),
      (e[43] = s),
      (e[44] = t),
      (e[45] = x),
      (e[46] = c),
      (e[47] = V))
    : (V = e[47]);
  let H;
  e[48] !== B || e[49] !== V
    ? ((H = (0, $.jsxs)(`div`, {
        className: `min-h-0 min-w-0 flex-1 self-stretch`,
        children: [B, V],
      })),
      (e[48] = B),
      (e[49] = V),
      (e[50] = H))
    : (H = e[50]);
  let ee;
  e[51] !== z || e[52] !== H
    ? ((ee = (0, $.jsxs)(`div`, {
        className: `flex min-h-0 min-w-0 flex-1 flex-col items-start gap-6 lg:flex-row`,
        children: [z, H],
      })),
      (e[51] = z),
      (e[52] = H),
      (e[53] = ee))
    : (ee = e[53]);
  let U;
  e[54] !== I || e[55] !== ee || e[56] !== P
    ? ((U = (0, $.jsxs)(`div`, {
        className: `flex min-h-0 w-full flex-1 flex-col gap-6`,
        children: [P, I, ee],
      })),
      (e[54] = I),
      (e[55] = ee),
      (e[56] = P),
      (e[57] = U))
    : (U = e[57]);
  let W;
  e[58] !== h || e[59] !== g
    ? ((W = h === `email` ? (0, $.jsx)(Me, { onClose: () => g(null) }) : null),
      (e[58] = h),
      (e[59] = g),
      (e[60] = W))
    : (W = e[60]);
  let te;
  e[61] !== h || e[62] !== g
    ? ((te =
        h === `report` ? (0, $.jsx)(Ze, { onClose: () => g(null) }) : null),
      (e[61] = h),
      (e[62] = g),
      (e[63] = te))
    : (te = e[63]);
  let ne;
  e[64] !== h || e[65] !== g
    ? ((ne =
        h === `inventory` ? (0, $.jsx)(Ie, { onClose: () => g(null) }) : null),
      (e[64] = h),
      (e[65] = g),
      (e[66] = ne))
    : (ne = e[66]);
  let G;
  e[67] === _
    ? (G = e[68])
    : ((G = _ == null ? null : (0, $.jsx)(qe, {})), (e[67] = _), (e[68] = G));
  let re;
  return (
    e[69] !== U ||
    e[70] !== W ||
    e[71] !== te ||
    e[72] !== ne ||
    e[73] !== G ||
    e[74] !== N
      ? ((re = (0, $.jsxs)(`main`, {
          className: `flex min-h-dvh w-full flex-col overflow-y-auto bg-surface p-5 text-default sm:p-6 lg:h-dvh`,
          children: [N, U, W, te, ne, G],
        })),
        (e[69] = U),
        (e[70] = W),
        (e[71] = te),
        (e[72] = ne),
        (e[73] = G),
        (e[74] = N),
        (e[75] = re))
      : (re = e[75]),
    re
  );
}
function bt(e) {
  return (e ?? 0) + 1;
}
function xt(e) {
  return (typeof navigator < `u` && `brave` in navigator) ||
    e.includes(`Brave/`)
    ? `Brave`
    : e.includes(`Edg/`)
      ? `Edge`
      : e.includes(`OPR/`) || e.includes(`Opera/`)
        ? `Opera`
        : e.includes(`Vivaldi/`)
          ? `Vivaldi`
          : `Chrome`;
}
function St(e) {
  let t = (0, Tt.c)(53),
    {
      browserName: n,
      isExtensionPinned: r,
      isSampleWorkCompleted: i,
      isSidePanelOpen: a,
      onSelectStep: o,
      selectedStep: s,
      usesMenuPinning: l,
    } = e,
    u = a && (!l || r),
    p;
  t[0] === l
    ? (p = t[1])
    : ((p = l
        ? (0, $.jsx)(f, {
            id: `chatgpt.work.chrome.installed.checklist.step.sidebar.open_and_pin`,
            defaultMessage: `Open and pin the extension`,
            description: `Selectable checklist step in ChatGPT browser extension setup for browsers such as Edge that pin from the Extensions menu. Opens the combined opening and pinning instructions.`,
          })
        : (0, $.jsx)(f, {
            id: `chatgpt.work.chrome.installed.checklist.step.sidebar.open_extension`,
            defaultMessage: `Open the extension in the sidebar`,
            description: `First selectable step in the ChatGPT browser extension setup checklist. Clicking it shows instructions for opening the installed extension in the browser sidebar. Keep this as a short action label.`,
          })),
      (t[0] = l),
      (t[1] = p));
  let m;
  t[2] !== u || t[3] !== p
    ? ((m = { step: `sidebar`, isCompleted: u, isEnabled: !0, label: p }),
      (t[2] = u),
      (t[3] = p),
      (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, $.jsx)(f, {
        id: `chatgpt.work.chrome.installed.checklist.step.pin`,
        defaultMessage: `Pin the extension`,
        description: `Second selectable step in the ChatGPT browser extension setup checklist. Opens toolbar-pinning instructions after the sidebar has opened. The user can revisit this step after completing it.`,
      })),
      (t[5] = h))
    : (h = t[5]);
  let g;
  t[6] !== r || t[7] !== a
    ? ((g = { step: `pin`, isCompleted: r, isEnabled: a, label: h }),
      (t[6] = r),
      (t[7] = a),
      (t[8] = g))
    : (g = t[8]);
  let _ = a && r,
    v;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, $.jsx)(f, {
        id: `chatgpt.work.chrome.installed.checklist.step.sample_work`,
        defaultMessage: `Try ChatGPT on sample work`,
        description: `Final selectable step in the ChatGPT browser extension setup checklist. Opens fictional email, report, and inventory tasks after the sidebar has opened and the extension is pinned.`,
      })),
      (t[9] = v))
    : (v = t[9]);
  let y;
  t[10] !== i || t[11] !== _
    ? ((y = { step: `try`, isCompleted: i, isEnabled: _, label: v }),
      (t[10] = i),
      (t[11] = _),
      (t[12] = y))
    : (y = t[12]);
  let b;
  t[13] !== m || t[14] !== g || t[15] !== y
    ? ((b = [m, g, y]), (t[13] = m), (t[14] = g), (t[15] = y), (t[16] = b))
    : (b = t[16]);
  let x = b,
    S;
  t[17] !== x || t[18] !== l
    ? ((S = x.filter((e) => {
        let { step: t } = e;
        return !l || t !== `pin`;
      })),
      (t[17] = x),
      (t[18] = l),
      (t[19] = S))
    : (S = t[19]);
  let C = S,
    w;
  t[20] === C ? (w = t[21]) : ((w = C.filter(Ct)), (t[20] = C), (t[21] = w));
  let T = w.length,
    E,
    D,
    k,
    A,
    j,
    M,
    N;
  if (t[22] !== n || t[23] !== T || t[24] !== l) {
    let e = l
      ? [`w-0`, `w-1/2`, `w-full`]
      : [`w-0`, `w-1/3`, `w-2/3`, `w-full`];
    ((j = `w-full shrink-0 rounded-2xl border border-default p-3 select-none lg:w-80`),
      (M = `extension-onboarding-checklist-heading`),
      t[32] === n
        ? (N = t[33])
        : ((N = (0, $.jsx)(`h2`, {
            id: `extension-onboarding-checklist-heading`,
            className: `px-2 py-2 text-sm font-medium`,
            children: (0, $.jsx)(f, {
              id: `chatgpt.work.chrome.installed.checklist.heading.browser_name`,
              defaultMessage: `Set up your ChatGPT {browser} Extension`,
              description: `Heading above the ChatGPT browser extension setup checklist. Users open the sidebar, pin the extension, and try sample work. The browser placeholder is a brand name such as Chrome or Edge and must not be translated.`,
              values: { browser: n },
            }),
          })),
          (t[32] = n),
          (t[33] = N)),
      (A = `px-2 py-3`),
      (D = `h-1.5 overflow-hidden rounded-full bg-text/10`),
      (k = `true`),
      (E = c(`h-full rounded-full bg-text`, e[T])),
      (t[22] = n),
      (t[23] = T),
      (t[24] = l),
      (t[25] = E),
      (t[26] = D),
      (t[27] = k),
      (t[28] = A),
      (t[29] = j),
      (t[30] = M),
      (t[31] = N));
  } else
    ((E = t[25]),
      (D = t[26]),
      (k = t[27]),
      (A = t[28]),
      (j = t[29]),
      (M = t[30]),
      (N = t[31]));
  let P;
  t[34] === E
    ? (P = t[35])
    : ((P = (0, $.jsx)(`div`, { className: E })), (t[34] = E), (t[35] = P));
  let F;
  t[36] !== D || t[37] !== k || t[38] !== P
    ? ((F = (0, $.jsx)(`div`, { className: D, "aria-hidden": k, children: P })),
      (t[36] = D),
      (t[37] = k),
      (t[38] = P),
      (t[39] = F))
    : (F = t[39]);
  let I;
  t[40] !== A || t[41] !== F
    ? ((I = (0, $.jsx)(`div`, { className: A, children: F })),
      (t[40] = A),
      (t[41] = F),
      (t[42] = I))
    : (I = t[42]);
  let R;
  t[43] !== o || t[44] !== s || t[45] !== C
    ? ((R = (0, $.jsx)(`ol`, {
        className: `flex list-none flex-col gap-1`,
        children: C.map((e) => {
          let { step: t, isCompleted: n, isEnabled: r, label: i } = e;
          return (0, $.jsx)(
            `li`,
            {
              children: (0, $.jsxs)(d, {
                className: `w-full text-start`,
                "aria-current": s === t ? `step` : void 0,
                "aria-disabled": !r || void 0,
                color: s === t ? `secondary` : `ghostActive`,
                onClick: (e) => {
                  if (!r) {
                    e.preventDefault();
                    return;
                  }
                  o(t);
                },
                size: `dialogGhost`,
                type: `button`,
                children: [
                  n
                    ? (0, $.jsx)(O, { className: `text-success` })
                    : (0, $.jsx)(L, { className: `text-tertiary` }),
                  (0, $.jsx)(`span`, {
                    className: `min-w-0 whitespace-normal`,
                    children: i,
                  }),
                  n
                    ? (0, $.jsx)(`span`, {
                        className: `sr-only`,
                        children: (0, $.jsx)(f, {
                          id: `chatgpt.work.chrome.installed.checklist.step.completed`,
                          defaultMessage: `Completed`,
                          description: `Screen-reader completion status after a completed step's label in the ChatGPT browser extension setup checklist. The completed step remains selectable.`,
                        }),
                      })
                    : null,
                ],
              }),
            },
            t,
          );
        }),
      })),
      (t[43] = o),
      (t[44] = s),
      (t[45] = C),
      (t[46] = R))
    : (R = t[46]);
  let z;
  return (
    t[47] !== j || t[48] !== M || t[49] !== N || t[50] !== I || t[51] !== R
      ? ((z = (0, $.jsxs)(`aside`, {
          className: j,
          "aria-labelledby": M,
          children: [N, I, R],
        })),
        (t[47] = j),
        (t[48] = M),
        (t[49] = N),
        (t[50] = I),
        (t[51] = R),
        (t[52] = z))
      : (z = t[52]),
    z
  );
}
function Ct(e) {
  return e.isCompleted;
}
function wt(e) {
  let t = (0, Tt.c)(25),
    { browserName: n, isPinStep: r, onOpenSidebar: i } = e,
    a = v(),
    o = n !== `Chrome`,
    s,
    c;
  if (!r) {
    s = `open-sidebar`;
    let e;
    (t[0] !== n || t[1] !== a
      ? ((e = a.formatMessage(
          {
            id: `chatgpt.work.chrome.installed.sidebar.image.alt.browser_name`,
            defaultMessage: `The {browser} Extensions menu with ChatGPT selected`,
            description: `Accessible description of the opening illustration on the ChatGPT browser extension setup page. The browser placeholder is a brand name and must not be translated.`,
          },
          { browser: n },
        )),
        (t[0] = n),
        (t[1] = a),
        (t[2] = e))
      : (e = t[2]),
      (c = e));
  } else if (o) {
    s = `pin-menu`;
    let e;
    (t[3] !== n || t[4] !== a
      ? ((e = a.formatMessage(
          {
            id: `chatgpt.work.chrome.installed.pin.image.alt.browser_name`,
            defaultMessage: `The {browser} Extensions menu showing how to pin ChatGPT to the toolbar`,
            description: `Accessible description of the toolbar-pinning illustration on the ChatGPT browser extension setup page. The browser placeholder is a brand name and must not be translated.`,
          },
          { browser: n },
        )),
        (t[3] = n),
        (t[4] = a),
        (t[5] = e))
      : (e = t[5]),
      (c = e));
  } else {
    s = `pin-sidebar`;
    let e;
    (t[6] === a
      ? (e = t[7])
      : ((e = a.formatMessage({
          id: `chatgpt.work.chrome.installed.pin.image.alt.sidebar`,
          defaultMessage: `The pin button at the top of the ChatGPT sidebar adds the extension to the Chrome toolbar`,
          description: `Accessible description of the pinning illustration shown after the ChatGPT sidebar opens in Chrome. Helps the user locate the pin button in the sidebar header.`,
        })),
        (t[6] = a),
        (t[7] = e)),
      (c = e));
  }
  let l;
  if (o) {
    let e;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(f, {
          id: `chatgpt.work.chrome.installed.pin.description.open_and_pin`,
          defaultMessage: `Pin ChatGPT in the Extensions menu, then click ChatGPT in your toolbar to open the sidebar`,
          description: `Instructions for the combined opening and pinning step in browsers such as Edge. Users pin ChatGPT from Extensions and then open the sidebar from the newly pinned toolbar icon.`,
        })),
        (t[8] = e))
      : (e = t[8]),
      (l = e));
  } else if (r) {
    let e;
    (t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(f, {
          id: `chatgpt.work.chrome.installed.pin.description`,
          defaultMessage: `Pin the extension so you can open ChatGPT quickly from any tab`,
          description: `Body beneath the toolbar-pinning illustration on the ChatGPT browser extension setup page. Explains that pinning makes the extension easy to access from any browser tab.`,
        })),
        (t[9] = e))
      : (e = t[9]),
      (l = e));
  } else {
    let e;
    (t[10] === n
      ? (e = t[11])
      : ((e = (0, $.jsx)(f, {
          id: `chatgpt.work.chrome.installed.sidebar.description.browser_name`,
          defaultMessage: `Click the Extensions icon in your {browser} toolbar, then select ChatGPT. Or click the sidebar button below.`,
          description: `Instructions for opening ChatGPT through the Extensions menu or the button below on the browser extension setup page. The browser placeholder is a brand name and must not be translated.`,
          values: { browser: n },
        })),
        (t[10] = n),
        (t[11] = e)),
      (l = e));
  }
  let u;
  t[12] !== n || t[13] !== r
    ? ((u = r
        ? (0, $.jsx)(f, {
            id: `chatgpt.work.chrome.installed.pin.heading.browser_name`,
            defaultMessage: `Add ChatGPT to your {browser} toolbar`,
            description: `Heading on the pinning step of the ChatGPT browser extension setup page. The browser placeholder is the browser brand name, such as Chrome or Edge, and must not be translated.`,
            values: { browser: n },
          })
        : (0, $.jsx)(f, {
            id: `chatgpt.work.chrome.installed.sidebar.heading`,
            defaultMessage: `Open the ChatGPT extension`,
            description: `Heading on the first step of the ChatGPT browser extension setup page. Invites the user to open the extension in their browser sidebar.`,
          })),
      (t[12] = n),
      (t[13] = r),
      (t[14] = u))
    : (u = t[14]);
  let m;
  t[15] !== r || t[16] !== i || t[17] !== o
    ? ((m =
        !r && !o
          ? (0, $.jsxs)(d, {
              color: `secondary`,
              "data-chatgpt-extension-action": `open-side-panel`,
              onClick: i,
              radius: `full`,
              size: `auth`,
              type: `button`,
              children: [
                (0, $.jsx)(p, {}),
                (0, $.jsx)(f, {
                  id: `chatgpt.work.chrome.installed.sidebar.button.open`,
                  defaultMessage: `Open sidebar`,
                  description: `Button on the first ChatGPT browser extension setup step that opens Side Chat in the current browser window.`,
                }),
              ],
            })
          : null),
      (t[15] = r),
      (t[16] = i),
      (t[17] = o),
      (t[18] = m))
    : (m = t[18]);
  let h;
  return (
    t[19] !== l || t[20] !== s || t[21] !== c || t[22] !== u || t[23] !== m
      ? ((h = (0, $.jsx)(mt, {
          image: s,
          imageAlt: c,
          title: u,
          description: l,
          children: m,
        })),
        (t[19] = l),
        (t[20] = s),
        (t[21] = c),
        (t[22] = u),
        (t[23] = m),
        (t[24] = h))
      : (h = t[24]),
    h
  );
}
var Tt, Q, $, Et, Dt;
function Ot() {
  return (Ot = e(() => {
    ((Tt = N()),
      b(),
      D(),
      (Q = w()),
      m(),
      h(),
      F(),
      re(),
      l(),
      ce(),
      de(),
      De(),
      Fe(),
      Ke(),
      Xe(),
      tt(),
      vt(),
      ($ = E()),
      (Et = {
        sidebar: `open_sidebar`,
        pin: `pin_extension`,
        try: `sample_gallery`,
      }),
      (Dt = {
        email: `sample_email`,
        report: `sample_report`,
        inventory: `sample_inventory`,
      }));
  }))();
}
Ot();
export { yt as ExtensionOnboarding };
//# sourceMappingURL=onboarding-8a592b1c56ce.js.map
