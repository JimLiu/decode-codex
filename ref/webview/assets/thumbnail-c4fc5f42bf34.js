import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  cfn as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import { Fj as o, Ij as s } from "./app-initial-69cd8dbddec5.js";
function c(e) {
  let n = (0, l.c)(23),
    { icon: r, kind: i, readState: a, title: s } = e,
    c;
  n[0] === a
    ? (c = n[1])
    : ((c = () => a()?.readPreview() ?? null), (n[0] = a), (n[1] = c));
  let [f] = (0, u.useState)(c),
    p = f?.outline,
    m;
  if (n[2] !== i || n[3] !== p || n[4] !== f) {
    if (((m = []), f?.problem != null)) {
      let e;
      (n[6] === f.problem
        ? (e = n[7])
        : ((e = {
            kind: `text`,
            lines: 2,
            variant: `caption`,
            content:
              f.problem === `persistence`
                ? (0, d.jsx)(t, {
                    id: `artifactSession.thumbnail.syncProblem`,
                    defaultMessage: `Changes may not be synced yet`,
                    description: `Warning in an Artifact Session tab preview when saving changes has failed`,
                  })
                : (0, d.jsx)(t, {
                    id: `artifactSession.thumbnail.unavailable`,
                    defaultMessage: `This artifact is unavailable`,
                    description: `Shown in an Artifact Session tab preview when its session is invalid`,
                  }),
          }),
          (n[6] = f.problem),
          (n[7] = e)),
        m.push(e));
    }
    if (p != null) {
      let e = Math.max(0, Math.min(p.activeIndex - 1, p.labels.length - 4)),
        r;
      n[8] === e
        ? (r = n[9])
        : ((r = (t, n) => ({ label: t, index: e + n })),
          (n[8] = e),
          (n[9] = r));
      let a = p.labels.slice(e, e + 4).map(r),
        o;
      (n[10] === p.activeIndex
        ? (o = n[11])
        : ((o = (e, t) =>
            Number(t.index === p.activeIndex) -
            Number(e.index === p.activeIndex)),
          (n[10] = p.activeIndex),
          (n[11] = o)),
        a.sort(o));
      for (let { label: e, index: n } of a) {
        let r = n === p.activeIndex,
          a = e;
        (i === `presentation`
          ? (a = (0, d.jsx)(t, {
              id: `artifactSession.thumbnail.slideLabel`,
              defaultMessage: `{number}. {label}`,
              description: `A slide number and its text excerpt in a presentation tab preview`,
              values: { number: n + 1, label: e },
            }))
          : r &&
            (a = (0, d.jsx)(t, {
              id: `artifactSession.thumbnail.currentSheet`,
              defaultMessage: `Current sheet: {name}`,
              description: `The name of the currently selected sheet in a spreadsheet tab preview`,
              values: { name: e },
            })),
          m.push({
            kind: `text`,
            lines: r ? 2 : 1,
            content: r ? (0, d.jsx)(`strong`, { children: a }) : a,
          }));
      }
    }
    ((n[2] = i), (n[3] = p), (n[4] = f), (n[5] = m));
  } else m = n[5];
  let h;
  n[12] === i
    ? (h = n[13])
    : ((h = (0, d.jsx)(t, {
        id: `artifactSession.thumbnail.kind`,
        defaultMessage: `{kind, select, presentation {Slide} other {Sheet}}`,
        description: `The document type in an Artifact Session tab preview before its viewer has loaded`,
        values: { kind: i },
      })),
      (n[12] = i),
      (n[13] = h));
  let g = h;
  if (p != null) {
    let e;
    (n[14] !== i || n[15] !== p.activeIndex || n[16] !== p.count
      ? ((e =
          i === `spreadsheet`
            ? (0, d.jsx)(t, {
                id: `artifactSession.thumbnail.sheets`,
                defaultMessage: `Sheet · {count, plural, one {# sheet} other {# sheets}}`,
                description: `Document type and known sheet count in a spreadsheet tab preview`,
                values: { count: p.count },
              })
            : (0, d.jsx)(t, {
                id: `artifactSession.thumbnail.slides`,
                defaultMessage: `{hasSelection, select, true {Slide {number} of {count}} other {Slide · {count, plural, one {# slide} other {# slides}}}}`,
                description: `Current slide position, or document type and slide count when there is no selected slide, in a presentation tab preview`,
                values: {
                  hasSelection: p.activeIndex >= 0 && p.activeIndex < p.count,
                  number: p.activeIndex + 1,
                  count: p.count,
                },
              })),
        (n[14] = i),
        (n[15] = p.activeIndex),
        (n[16] = p.count),
        (n[17] = e))
      : (e = n[17]),
      (g = e));
  }
  let _;
  return (
    n[18] !== r || n[19] !== m || n[20] !== g || n[21] !== s
      ? ((_ = (0, d.jsx)(o, { icon: r, title: s, subtitle: g, sections: m })),
        (n[18] = r),
        (n[19] = m),
        (n[20] = g),
        (n[21] = s),
        (n[22] = _))
      : (_ = n[22]),
    _
  );
}
var l, u, d;
function f() {
  return (f = e(() => {
    ((l = a()), (u = r()), n(), s(), (d = i()));
  }))();
}
f();
export { c as ArtifactSessionThumbnail };
//# sourceMappingURL=thumbnail-c4fc5f42bf34.js.map
