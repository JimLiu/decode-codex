import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  US as c,
  WS as l,
  YS as u,
  ZS as d,
  eC as f,
  eln as p,
  sfn as m,
  tC as h,
} from "./app-shared-122c56612a72.js";
function g(e) {
  let o = (0, _.c)(23),
    { resolution: s, disabled: u, onCancel: p, onConfirm: m } = e,
    h;
  o[0] === m
    ? (h = o[1])
    : ((h = (e) => {
        (e.preventDefault(), e.stopPropagation(), m());
      }),
      (o[0] = m),
      (o[1] = h));
  let g;
  o[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, v.jsx)(f, {
        children: (0, v.jsx)(a, {
          id: `browserSkills.duplicateTitle`,
          defaultMessage: `Skill already exists`,
          description: `Title of the shared confirmation dialog for a duplicate name when creating or uploading a skill`,
        }),
      })),
      (o[2] = g))
    : (g = o[2]);
  let y;
  o[3] === s
    ? (y = o[4])
    : ((y = (0, v.jsx)(r, {
        children: (0, v.jsx)(n, {
          title: g,
          subtitle: (0, v.jsx)(t, {
            children:
              s === `UPDATE_EXISTING`
                ? (0, v.jsx)(a, {
                    id: `browserSkills.uploadReplacePrompt`,
                    defaultMessage: `A skill with this name already exists. Replace the first skill you own with this name?`,
                    description: `Confirmation in the skill-upload dialog after a duplicate-name response. Accepting replaces the first existing skill owned by this user with the uploaded file; make that consequence clear. No placeholders.`,
                  })
                : (0, v.jsx)(a, {
                    id: `browserSkills.uploadCreateAnywayPrompt`,
                    defaultMessage: `A skill with this name already exists. Create this skill anyway?`,
                    description: `Confirmation in the skill-upload dialog after the server permits creating a new skill despite a duplicate name. This creates another skill rather than replacing one. No placeholders.`,
                  }),
          }),
        }),
      })),
      (o[3] = s),
      (o[4] = y));
  let b;
  o[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, v.jsx)(a, {
        id: `browserSkills.uploadCancel`,
        defaultMessage: `Cancel`,
        description: `Button dismissing a duplicate-name upload in the skill-upload dialog. Leaves the existing skill unchanged. Short action label; no placeholders.`,
      })),
      (o[5] = b))
    : (b = o[5]);
  let x;
  o[6] === p
    ? (x = o[7])
    : ((x = (0, v.jsx)(i, {
        type: `button`,
        color: `outline`,
        onClick: p,
        children: b,
      })),
      (o[6] = p),
      (o[7] = x));
  let S;
  o[8] === s
    ? (S = o[9])
    : ((S =
        s === `UPDATE_EXISTING`
          ? (0, v.jsx)(a, {
              id: `browserSkills.uploadReplace`,
              defaultMessage: `Replace existing`,
              description: `Confirmation button in the skill-upload dialog that replaces the first skill the user owns with the duplicate name. Short action label; no placeholders.`,
            })
          : (0, v.jsx)(a, {
              id: `browserSkills.uploadCreateAnyway`,
              defaultMessage: `Create anyway`,
              description: `Confirmation button in the skill-upload dialog that creates a skill despite a duplicate name. Short action label; no placeholders.`,
            })),
      (o[8] = s),
      (o[9] = S));
  let C;
  o[10] !== u || o[11] !== S
    ? ((C = (0, v.jsx)(i, {
        type: `submit`,
        color: `primary`,
        disabled: u,
        children: S,
      })),
      (o[10] = u),
      (o[11] = S),
      (o[12] = C))
    : (C = o[12]);
  let w;
  o[13] !== x || o[14] !== C
    ? ((w = (0, v.jsx)(r, { children: (0, v.jsxs)(l, { children: [x, C] }) })),
      (o[13] = x),
      (o[14] = C),
      (o[15] = w))
    : (w = o[15]);
  let T;
  o[16] !== h || o[17] !== y || o[18] !== w
    ? ((T = (0, v.jsxs)(c, {
        as: `form`,
        size: `viewport`,
        onSubmit: h,
        children: [y, w],
      })),
      (o[16] = h),
      (o[17] = y),
      (o[18] = w),
      (o[19] = T))
    : (T = o[19]);
  let E;
  return (
    o[20] !== p || o[21] !== T
      ? ((E = (0, v.jsx)(d, {
          open: !0,
          variant: `chatgpt`,
          onOpenChange: p,
          children: T,
        })),
        (o[20] = p),
        (o[21] = T),
        (o[22] = E))
      : (E = o[22]),
    E
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = m()), o(), s(), h(), u(), (v = p()));
  }))();
}
export { y as n, g as t };
//# sourceMappingURL=duplicate-confirmation-6eb1e19b44e8.js.map
