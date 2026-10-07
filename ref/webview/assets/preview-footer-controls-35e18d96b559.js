import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  _4 as r,
  eln as i,
  gsn as a,
  qin as o,
  sfn as s,
  vtt as c,
} from "./app-shared-122c56612a72.js";
import { DF as l, OF as u } from "./app-initial-69cd8dbddec5.js";
function d(e) {
  let n = (0, f.c)(31),
    {
      restored: i,
      restoring: o,
      deleting: s,
      onDelete: c,
      onUnarchive: u,
      onDone: d,
    } = e,
    m = s !== void 0 && s,
    h;
  n[0] === o
    ? (h = n[1])
    : ((h = o
        ? (0, p.jsx)(t, {
            id: `localConversation.archived.restoringDescription`,
            defaultMessage: `Restoring this chat and its workspace…`,
            description: `Progress message while an archived task is being restored`,
          })
        : null),
      (n[0] = o),
      (n[1] = h));
  let g;
  n[2] !== i || n[3] !== o
    ? ((g =
        !o && i
          ? (0, p.jsx)(t, {
              id: `localConversation.archived.restoredDescription`,
              defaultMessage: `This chat has been restored`,
              description: `Confirmation shown before leaving an archived task preview`,
            })
          : null),
      (n[2] = i),
      (n[3] = o),
      (n[4] = g))
    : (g = n[4]);
  let _;
  n[5] !== i || n[6] !== o
    ? ((_ =
        !o && !i
          ? (0, p.jsx)(t, {
              id: `localConversation.archived.previewDescription`,
              defaultMessage: `This chat is archived. To continue, unarchive it first`,
              description: `Explanation displayed beneath a read-only archived task preview`,
            })
          : null),
      (n[5] = i),
      (n[6] = o),
      (n[7] = _))
    : (_ = n[7]);
  let v;
  n[8] !== h || n[9] !== g || n[10] !== _
    ? ((v = (0, p.jsxs)(`span`, {
        className: `text-sm text-secondary select-none`,
        children: [h, g, _],
      })),
      (n[8] = h),
      (n[9] = g),
      (n[10] = _),
      (n[11] = v))
    : (v = n[11]);
  let y;
  n[12] !== m || n[13] !== c || n[14] !== i || n[15] !== o
    ? ((y =
        !i && c != null
          ? (0, p.jsx)(a, {
              color: `danger`,
              variant: `solid`,
              disabled: o,
              loading: m,
              size: `lg`,
              onClick: c,
              children: (0, p.jsx)(t, { ...l.delete }),
            })
          : null),
      (n[12] = m),
      (n[13] = c),
      (n[14] = i),
      (n[15] = o),
      (n[16] = y))
    : (y = n[16]);
  let b = i ? d : u,
    x;
  n[17] !== i || n[18] !== o
    ? ((x =
        i && !o
          ? (0, p.jsx)(t, {
              id: `localConversation.archived.previewDone`,
              defaultMessage: `Done`,
              description: `Leaves Archive with the restored task selected`,
            })
          : (0, p.jsxs)(p.Fragment, {
              children: [(0, p.jsx)(r, {}), (0, p.jsx)(t, { ...l.unarchive })],
            })),
      (n[17] = i),
      (n[18] = o),
      (n[19] = x))
    : (x = n[19]);
  let S;
  n[20] !== m || n[21] !== o || n[22] !== b || n[23] !== x
    ? ((S = (0, p.jsx)(a, {
        color: `primary`,
        variant: `solid`,
        disabled: m,
        loading: o,
        size: `lg`,
        onClick: b,
        children: x,
      })),
      (n[20] = m),
      (n[21] = o),
      (n[22] = b),
      (n[23] = x),
      (n[24] = S))
    : (S = n[24]);
  let C;
  n[25] !== y || n[26] !== S
    ? ((C = (0, p.jsxs)(`div`, {
        className: `pointer-events-auto flex items-center gap-2`,
        children: [y, S],
      })),
      (n[25] = y),
      (n[26] = S),
      (n[27] = C))
    : (C = n[27]);
  let w;
  return (
    n[28] !== C || n[29] !== v
      ? ((w = (0, p.jsxs)(`div`, {
          className: `flex flex-col items-center gap-4 py-4`,
          children: [v, C],
        })),
        (n[28] = C),
        (n[29] = v),
        (n[30] = w))
      : (w = n[30]),
    w
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = s()), o(), n(), c(), u(), (p = i()));
  }))();
}
export { m as n, d as t };
//# sourceMappingURL=preview-footer-controls-35e18d96b559.js.map
