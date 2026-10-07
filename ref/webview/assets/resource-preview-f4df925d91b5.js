import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  NE as t,
  Nin as n,
  Oin as r,
  PE as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  let r = (0, c.c)(7),
    { resource: i, result: a } = e,
    o;
  if (r[0] !== i || r[1] !== a.contents) {
    let e;
    (r[3] === i
      ? (e = r[4])
      : ((e = (e, r) =>
          (0, l.jsx)(
            `div`,
            {
              children:
                `text` in e
                  ? (0, l.jsx)(`pre`, {
                      className: `text-sm break-words whitespace-pre-wrap select-text`,
                      children: e.text,
                    })
                  : (0, l.jsxs)(l.Fragment, {
                      children: [
                        e.mimeType?.startsWith(`image/`)
                          ? (0, l.jsx)(`img`, {
                              alt: i.title ?? i.name,
                              src: `data:${e.mimeType};base64,${e.blob}`,
                            })
                          : null,
                        (0, l.jsx)(t, {
                          color: `secondary`,
                          download: i.name,
                          href: `data:application/octet-stream;base64,${e.blob}`,
                          children: (0, l.jsx)(n, {
                            id: `mcpResourcePreview.download`,
                            defaultMessage: `Download`,
                            description: `Download the contents of an MCP resource`,
                          }),
                        }),
                      ],
                    }),
            },
            r,
          )),
        (r[3] = i),
        (r[4] = e)),
      (o = a.contents.map(e)),
      (r[0] = i),
      (r[1] = a.contents),
      (r[2] = o));
  } else o = r[2];
  let s;
  return (
    r[5] === o
      ? (s = r[6])
      : ((s = (0, l.jsx)(`div`, {
          className: `flex h-full flex-col gap-4 overflow-auto p-4`,
          children: o,
        })),
        (r[5] = o),
        (r[6] = s)),
    s
  );
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = o()), r(), i(), (l = a()));
  }))();
}
export { u as n, s as t };
//# sourceMappingURL=resource-preview-f4df925d91b5.js.map
