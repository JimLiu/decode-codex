import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ai as t,
  Din as n,
  Fs as r,
  Is as i,
  LE as a,
  Mi as o,
  Ni as s,
  Nin as c,
  Oin as l,
  Pi as u,
  RE as d,
  eln as f,
  ji as p,
  ki as m,
  m_ as h,
  p_ as g,
  sfn as _,
} from "./app-shared-122c56612a72.js";
import {
  Az as v,
  Mqt as y,
  gB as b,
  hB as x,
  jqt as S,
  jz as C,
} from "./app-initial-69cd8dbddec5.js";
function w(e) {
  let n = (0, T.c)(17),
    { view: r, description: o } = e,
    l;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = {
        all: { icon: s, title: D.allTitle, description: D.allDescription },
        pages: {
          icon: h,
          title: D.pagesTitle,
          description: D.pagesDescription,
        },
        images: {
          icon: i,
          title: D.imagesTitle,
          description: D.imagesDescription,
        },
        folder: {
          icon: p,
          title: D.folderTitle,
          description: D.folderDescription,
        },
        trash: {
          icon: t,
          title: D.trashTitle,
          description: D.trashDescription,
        },
        "trash-files": {
          icon: t,
          title: D.trashFilesTitle,
          description: D.trashFilesDescription,
        },
        "trash-pages": {
          icon: t,
          title: D.trashPagesTitle,
          description: D.trashPagesDescription,
        },
      }),
      (n[0] = l))
    : (l = n[0]);
  let u = l[r],
    d;
  bb0: switch (r) {
    case `all`: {
      let e;
      (n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, E.jsx)(v, {})), (n[1] = e))
        : (e = n[1]),
        (d = e));
      break bb0;
    }
    case `pages`:
    case `images`: {
      let e;
      (n[2] === r
        ? (e = n[3])
        : ((e = (0, E.jsx)(v, { action: r })), (n[2] = r), (n[3] = e)),
        (d = e));
      break bb0;
    }
    case `folder`: {
      let e;
      (n[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, E.jsx)(x, {})), (n[4] = e))
        : (e = n[4]),
        (d = e));
      break bb0;
    }
  }
  let f;
  n[5] === u.icon
    ? (f = n[6])
    : ((f = (0, E.jsx)(a, { asset: u.icon })), (n[5] = u.icon), (n[6] = f));
  let m;
  n[7] === u.title
    ? (m = n[8])
    : ((m = (0, E.jsx)(`h2`, { children: (0, E.jsx)(c, { ...u.title }) })),
      (n[7] = u.title),
      (n[8] = m));
  let g;
  n[9] !== u.description || n[10] !== o
    ? ((g = o === void 0 ? (0, E.jsx)(c, { ...u.description }) : o),
      (n[9] = u.description),
      (n[10] = o),
      (n[11] = g))
    : (g = n[11]);
  let _;
  return (
    n[12] !== d || n[13] !== f || n[14] !== m || n[15] !== g
      ? ((_ = (0, E.jsx)(S, {
          className: `select-none`,
          layout: `page`,
          spacing: `default`,
          illustrationSize: `tile`,
          illustration: f,
          title: m,
          description: g,
          actions: d,
        })),
        (n[12] = d),
        (n[13] = f),
        (n[14] = m),
        (n[15] = g),
        (n[16] = _))
      : (_ = n[16]),
    _
  );
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = _()),
      u(),
      o(),
      r(),
      g(),
      m(),
      l(),
      d(),
      y(),
      b(),
      C(),
      (E = f()),
      (D = n({
        allTitle: {
          id: `space.empty.all.title`,
          defaultMessage: `Nothing here yet`,
          description: `Empty state heading for the All collection in Space`,
        },
        allDescription: {
          id: `space.empty.all.description`,
          defaultMessage: `Build a page, presentation, website, and more with ChatGPT`,
          description: `First-use guidance for the All collection in Space`,
        },
        pagesTitle: {
          id: `space.empty.pages.title`,
          defaultMessage: `No pages yet`,
          description: `Empty state heading for the Pages collection in Space`,
        },
        pagesDescription: {
          id: `space.empty.pages.description`,
          defaultMessage: `Write, plan, and bring your ideas together with ChatGPT`,
          description: `First-use guidance for the Pages collection in Space`,
        },
        imagesTitle: {
          id: `space.empty.images.title`,
          defaultMessage: `No images yet`,
          description: `Empty state heading for the Images collection in Space`,
        },
        imagesDescription: {
          id: `space.empty.images.description`,
          defaultMessage: `Create an image with ChatGPT`,
          description: `First-use guidance for the Images collection in Space`,
        },
        folderTitle: {
          id: `space.empty.folder.title`,
          defaultMessage: `This folder is empty`,
          description: `Empty state heading for an empty folder in Space`,
        },
        folderDescription: {
          id: `space.empty.folder.description`,
          defaultMessage: `Upload files to get started`,
          description: `Guidance for adding content to an empty folder in Space`,
        },
        trashTitle: {
          id: `space.empty.trash.title`,
          defaultMessage: `Trash is empty`,
          description: `Empty state heading for Trash in Space`,
        },
        trashDescription: {
          id: `space.empty.trash.description`,
          defaultMessage: `Items moved to Trash will be deleted forever after 30 days`,
          description: `Retention policy for deleted files and Pages in Space Trash`,
        },
        trashFilesTitle: {
          id: `space.empty.trashFiles.title`,
          defaultMessage: `No files in Trash`,
          description: `Empty state heading for the Files filter in Trash when other types may still contain deleted items`,
        },
        trashFilesDescription: {
          id: `space.empty.trashFiles.description`,
          defaultMessage: `Files moved to Trash will be deleted forever after 30 days`,
          description: `Retention guidance below the empty Files filter in Trash`,
        },
        trashPagesTitle: {
          id: `space.empty.trashPages.title`,
          defaultMessage: `No pages in Trash`,
          description: `Empty state heading for the Pages filter in Trash when other types may still contain deleted items`,
        },
        trashPagesDescription: {
          id: `space.empty.trashPages.description`,
          defaultMessage: `Pages moved to Trash will be deleted forever after 30 days`,
          description: `Retention guidance below the empty Pages filter in Trash`,
        },
      })));
  }))();
}
export { O as n, w as t };
//# sourceMappingURL=space-empty-state-72c16b262f78.js.map
