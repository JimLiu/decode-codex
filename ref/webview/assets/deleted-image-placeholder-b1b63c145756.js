import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D7 as t,
  GJt as n,
  KJt as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Rin as c,
  UPt as l,
  YPt as u,
  _Yt as d,
  cfn as f,
  eln as p,
  f7t as m,
  gYt as h,
  m7t as g,
  sfn as _,
  vtt as v,
} from "./app-shared-122c56612a72.js";
function y(e) {
  let r = (0, b.c)(10),
    { deleted: o, imageAssetResolver: s, compact: l } = e,
    f = l !== void 0 && l,
    p = g(n),
    m = c(),
    h = d(),
    [_, v] = (0, x.useState)(!1),
    y;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, S.jsx)(a, {
        id: `imagegen.deletedImage.card.title.unavailable`,
        defaultMessage: `Image unavailable`,
        description: `Title in a generated-image placeholder after the image was deleted from Library`,
      })),
      (r[0] = y))
    : (y = r[0]);
  let C = y,
    w;
  r[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, S.jsx)(t, { className: `text-tertiary` })), (r[1] = w))
    : (w = r[1]);
  let T;
  return (
    r[2] !== f ||
    r[3] !== o ||
    r[4] !== s ||
    r[5] !== m ||
    r[6] !== _ ||
    r[7] !== h ||
    r[8] !== p
      ? ((T = (0, S.jsxs)(`div`, {
          className: `flex size-full flex-col items-center justify-center gap-4 rounded-2xl bg-callout-surface text-center select-none`,
          role: `status`,
          children: [
            w,
            f
              ? (0, S.jsx)(`span`, { className: `sr-only`, children: C })
              : (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsxs)(`div`, {
                      className: `flex flex-col gap-2 px-4`,
                      children: [
                        (0, S.jsx)(`h3`, {
                          className: `text-base font-semibold`,
                          children: C,
                        }),
                        (0, S.jsx)(`p`, {
                          className: `text-sm text-secondary`,
                          children: (0, S.jsx)(a, {
                            id: `imagegen.deletedImage.card.body.deleted`,
                            defaultMessage: `This image was deleted`,
                            description: `Text in a generated-image placeholder explaining that the image was deleted from Library`,
                          }),
                        }),
                      ],
                    }),
                    o.status === `trashed` && s?.restore != null
                      ? (0, S.jsx)(i, {
                          color: `secondary`,
                          loading: _,
                          disabled: _,
                          onClick: () => {
                            _ ||
                              (v(!0),
                              s
                                .restore?.(o.libraryFileId)
                                .then(() =>
                                  Promise.all([
                                    h.invalidateQueries({
                                      queryKey: [`file`, `image-src`],
                                      predicate: (e) => {
                                        let { queryKey: t } = e;
                                        return s.cacheKey.every(
                                          (e, n) => t[n + 3] === e,
                                        );
                                      },
                                    }),
                                    h.invalidateQueries({
                                      queryKey: [`library-api`],
                                    }),
                                  ]),
                                )
                                .catch(() => {
                                  p.get(u).danger(
                                    m.formatMessage({
                                      id: `imagegen.deletedImage.toast.restoreFailed`,
                                      defaultMessage: `Unable to restore image`,
                                      description: `Error toast after restoring a generated image from Library trash fails`,
                                    }),
                                    {
                                      errorAnalytics: {
                                        toastId: `imagegen.deletedImage.toast.restoreFailed`,
                                      },
                                    },
                                  );
                                })
                                .finally(() => {
                                  v(!1);
                                }));
                          },
                          children: (0, S.jsx)(a, {
                            id: `imagegen.deletedImage.card.button.restore`,
                            defaultMessage: `Restore from Trash`,
                            description: `Button in a generated-image placeholder that restores the image from Library trash`,
                          }),
                        })
                      : null,
                  ],
                }),
          ],
        })),
        (r[2] = f),
        (r[3] = o),
        (r[4] = s),
        (r[5] = m),
        (r[6] = _),
        (r[7] = h),
        (r[8] = p),
        (r[9] = T))
      : (T = r[9]),
    T
  );
}
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = _()), h(), m(), (x = f()), o(), s(), v(), l(), r(), (S = p()));
  }))();
}
export { C as n, y as t };
//# sourceMappingURL=deleted-image-placeholder-b1b63c145756.js.map
