import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  EJt as t,
  FG as n,
  Gjt as r,
  H9 as i,
  HMt as a,
  Nin as o,
  Oin as ee,
  PG as s,
  Q4 as c,
  Rin as l,
  T3 as te,
  UJt as ne,
  UPt as u,
  V9 as re,
  WJt as ie,
  WMt as d,
  Wjt as f,
  YPt as p,
  _7t as m,
  _E as h,
  cC as g,
  cfn as _,
  dYt as v,
  dw as y,
  eln as b,
  f7t as x,
  hE as ae,
  m7t as S,
  pC as oe,
  sfn as C,
  uYt as w,
  uw as T,
  vYt as E,
  vtt as D,
  w3 as se,
  wJt as ce,
  y7t as le,
} from "./app-shared-122c56612a72.js";
import {
  $In as O,
  $Qt as ue,
  Akn as k,
  Cun as de,
  GFn as A,
  HIn as fe,
  SMn as j,
  Ucn as M,
  Vat as pe,
  Vn as me,
  Vun as he,
  Wcn as ge,
  Wn as N,
  Wxn as P,
  ZZt as _e,
  a2t as F,
  bst as I,
  dxt as ve,
  e0t as ye,
  fdn as be,
  hxt as L,
  mln as R,
  mxt as z,
  o0t as B,
  o2t as xe,
  pTn as Se,
  qFn as V,
  s0t as Ce,
  uTn as we,
  vcn as Te,
  vln as Ee,
  wMn as H,
  yst as De,
  zQt as Oe,
  zat as U,
} from "./app-initial-69cd8dbddec5.js";
import {
  Bl as ke,
  Dr as W,
  Er as G,
  Fo as Ae,
  Mo as K,
  No as je,
  Po as q,
  Sr as J,
  Tr as Me,
  Vl as Ne,
  wr as Y,
  xr as X,
} from "./app-primary-1a9a7a89414a.js";
import { a as Pe, n as Fe } from "./library-file-download-16ba4737cabb.js";
import { n as Z, t as Ie } from "./library-file-thumbnail-821fa6e44ca1.js";
function Le(e) {
  let t = (0, He.c)(60),
    {
      isLocalWorkComposer: r,
      open: a,
      pendingFileIds: ee,
      selectedFileIds: s,
      onBrowseAll: ne,
      onOpenChange: u,
      onSelectFile: ie,
    } = e,
    p = Ee(),
    m = l(),
    { accountId: h, userId: _ } = n(),
    [y, b] = (0, Ue.useState)(``),
    x;
  t[0] === y ? (x = t[1]) : ((x = y.trim()), (t[0] = y), (t[1] = x));
  let S = x,
    oe = xe(S, 300),
    C = S === `` ? `` : oe,
    w = d(`3941040396`),
    E = d(`3001618585`),
    D = d(`3224986812`),
    ce = d(`2060455659`),
    O = d(`523386142`),
    ue = d(`3583034603`),
    k = le(De),
    de = a && w && h != null && _ != null,
    A;
  t[2] !== h || t[3] !== _
    ? ((A = j({ accountId: h, userId: _ })), (t[2] = h), (t[3] = _), (t[4] = A))
    : (A = t[4]);
  let fe;
  t[5] !== de || t[6] !== A
    ? ((fe = {
        ...A,
        enabled: de,
        refetchOnMount: `always`,
        staleTime: f.FIVE_MINUTES,
      }),
      (t[5] = de),
      (t[6] = A),
      (t[7] = fe))
    : (fe = t[7]);
  let { data: M, error: pe, isFetching: me } = v(fe),
    he = de && !me && pe == null ? M : void 0,
    ge;
  t[8] !== k || t[9] !== O
    ? ((ge = O && !k.has(`sharepoint`)), (t[8] = k), (t[9] = O), (t[10] = ge))
    : (ge = t[10]);
  let N;
  t[11] !== k || t[12] !== ue
    ? ((N = ue && !k.has(`onedrive`)), (t[11] = k), (t[12] = ue), (t[13] = N))
    : (N = t[13]);
  let P = ve({
      connectorLinks: he,
      googleDriveEnabled: E,
      boxEnabled: D,
      dropboxEnabled: ce,
      sharePointEnabled: ge,
      oneDriveEnabled: N,
    }),
    _e = JSON.stringify([h, _, P, M?.map(Be)]),
    {
      data: F,
      isError: I,
      isPending: ye,
      isPlaceholderData: be,
    } = v({
      queryKey: [`work-home-composer-library-files`, _e, C],
      queryFn: () =>
        Se({
          entrypoint: `composer`,
          cursor: null,
          limit: We,
          query: C,
          providers: w ? P : void 0,
        }),
      enabled: a && h != null && _ != null && !(de && me),
      placeholderData: (e, t) => (t?.queryKey[1] === _e ? e : void 0),
      staleTime: f.FIVE_SECONDS,
    }),
    R = ye || be || S !== C,
    z = F?.items.filter((e) => L(e, P)),
    B = (R && S !== `` && z != null ? Ve(z, S) : z)?.slice(0, We),
    V = R && (B == null || B.length === 0),
    Ce;
  t[14] === m
    ? (Ce = t[15])
    : ((Ce = m.formatMessage({
        id: `composer.workMode.files.label`,
        defaultMessage: `Files`,
        description: `Short label for the Library file picker in the Work home composer footer`,
      })),
      (t[14] = m),
      (t[15] = Ce));
  let we = Ce,
    Te = ke,
    H;
  t[16] === p
    ? (H = t[17])
    : ((H = p ? { 16: re, 20: i } : { 16: se, 20: te }),
      (t[16] = p),
      (t[17] = H));
  let Oe = ze,
    U;
  t[18] === u
    ? (U = t[19])
    : ((U = (e) => {
        (u(e), e || b(``));
      }),
      (t[18] = u),
      (t[19] = U));
  let W;
  t[20] !== m || t[21] !== p
    ? ((W = p
        ? m.formatMessage({
            id: `composer.workMode.files.searchLabel.space`,
            defaultMessage: `Search Space files`,
            description: `Accessible label for the search input in the Work home Space file picker. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
        : m.formatMessage({
            id: `composer.workMode.files.searchLabel`,
            defaultMessage: `Search Library files`,
            description: `Accessible label for the search input in the Work home Library file picker`,
          })),
      (t[20] = m),
      (t[21] = p),
      (t[22] = W))
    : (W = t[22]);
  let G;
  t[23] !== m || t[24] !== p
    ? ((G = p
        ? m.formatMessage({
            id: `composer.workMode.files.searchPlaceholder.space`,
            defaultMessage: `Search Space files…`,
            description: `Search input placeholder in the Work home Space file picker. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
        : m.formatMessage({
            id: `composer.workMode.files.searchPlaceholder`,
            defaultMessage: `Search Library files…`,
            description: `Search input placeholder in the Work home Library file picker`,
          })),
      (t[23] = m),
      (t[24] = p),
      (t[25] = G))
    : (G = t[25]);
  let Ae;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = (e) => b(e.currentTarget.value)), (t[26] = Ae))
    : (Ae = t[26]);
  let K;
  t[27] !== y || t[28] !== W || t[29] !== G
    ? ((K = (0, Q.jsx)(g.SearchInput, {
        "aria-label": W,
        name: `library-file-search`,
        placeholder: G,
        value: y,
        onChange: Ae,
      })),
      (t[27] = y),
      (t[28] = W),
      (t[29] = G),
      (t[30] = K))
    : (K = t[30]);
  let je = g,
    q;
  t[31] === V
    ? (q = t[32])
    : ((q = V
        ? (0, Q.jsxs)(Q.Fragment, {
            children: [
              (0, Q.jsx)(`span`, {
                className: `sr-only`,
                role: `status`,
                children: (0, Q.jsx)(o, {
                  id: `composer.workMode.files.loading`,
                  defaultMessage: `Loading files…`,
                  description: `Short loading status shown to an end user in the Work home composer Library menu while recent or searched files are being fetched.`,
                }),
              }),
              Array.from({ length: Ge }, Re),
            ],
          })
        : null),
      (t[31] = V),
      (t[32] = q));
  let J;
  t[33] !== I || t[34] !== V || t[35] !== p
    ? ((J =
        !V && I
          ? (0, Q.jsx)(g.Message, {
              tone: `error`,
              role: `status`,
              children: p
                ? (0, Q.jsx)(o, {
                    id: `composer.workMode.files.loadError.space`,
                    defaultMessage: `Couldn't load files`,
                    description: `Concise error message shown to an end user when the Space menu in the Work home composer cannot load files.`,
                  })
                : (0, Q.jsx)(o, {
                    id: `composer.workMode.files.loadError`,
                    defaultMessage: `Couldn't load Library files`,
                    description: `Concise error message shown to an end user when the Library menu in the Work home composer cannot load files.`,
                  }),
            })
          : null),
      (t[33] = I),
      (t[34] = V),
      (t[35] = p),
      (t[36] = J))
    : (J = t[36]);
  let Me =
      !V && !I && B?.length === 0
        ? (0, Q.jsx)(g.Message, {
            role: `status`,
            children:
              S.length === 0
                ? (0, Q.jsx)(o, {
                    id: `composer.workMode.files.empty`,
                    defaultMessage: `No recent files`,
                    description: `Concise empty-state message shown to an end user when the Work home composer Library menu has no recent files.`,
                  })
                : (0, Q.jsx)(o, {
                    id: `composer.workMode.files.searchEmpty`,
                    defaultMessage: `No matching files`,
                    description: `Concise empty-state message shown to an end user when a search in the Work home composer Library menu returns no matching files.`,
                  }),
          })
        : null,
    Ne =
      !V && !I
        ? B?.map((e) =>
            (0, Q.jsx)(
              g.CheckboxItem,
              {
                checked: s.has(e.id),
                disabled:
                  ee.includes(e.id) ||
                  (r &&
                    (e.file_size_bytes == null ||
                      e.file_size_bytes > 47185920)),
                leftIcon: (0, Q.jsx)(Ie, {
                  className: `icon-leading shrink-0 rounded-sm object-cover`,
                  file: e,
                  fallback: (0, Q.jsx)(T, {
                    className: `icon-leading`,
                    fileExtension: e.file_extension,
                    fileName: e.file_name,
                    libraryArtifactType: e.library_artifact_type,
                    mimeType: e.mime_type ?? void 0,
                    mountedLibraryFileId: e.id,
                    sourceUrl: e.cloud_doc_url ?? void 0,
                    size: 20,
                  }),
                }),
                onCheckedChange: (t) => ie(e, t === !0),
                children: e.file_name,
              },
              e.id,
            ),
          )
        : null,
    Y;
  t[37] !== je.Section ||
  t[38] !== q ||
  t[39] !== J ||
  t[40] !== Me ||
  t[41] !== Ne
    ? ((Y = (0, Q.jsxs)(je.Section, {
        className: `vertical-scroll-fade-mask flex max-h-[calc(max(var(--app-menu-item-height,0px),1lh+var(--padding-row-y)*2)*7)] min-h-0 flex-col overflow-y-auto text-sm`,
        children: [q, J, Me, Ne],
      })),
      (t[37] = je.Section),
      (t[38] = q),
      (t[39] = J),
      (t[40] = Me),
      (t[41] = Ne),
      (t[42] = Y))
    : (Y = t[42]);
  let X;
  t[43] === p
    ? (X = t[44])
    : ((X = (0, Q.jsx)(ae, {
        icon: p ? { 16: re, 20: i } : { 16: se, 20: te },
      })),
      (t[43] = p),
      (t[44] = X));
  let Pe;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (0, Q.jsx)(c, { className: `text-secondary` })), (t[45] = Pe))
    : (Pe = t[45]);
  let Fe;
  t[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Fe = (0, Q.jsx)(o, {
        id: `composer.workMode.files.browseAll`,
        defaultMessage: `Browse all`,
        description: `Short menu action in the Work home composer footer. Activating it opens the full Add from library dialog so the end user can browse more files.`,
      })),
      (t[46] = Fe))
    : (Fe = t[46]);
  let Z;
  t[47] !== ne || t[48] !== X
    ? ((Z = (0, Q.jsx)(g.Item, {
        leftIcon: X,
        rightIcon: Pe,
        onSelect: ne,
        children: Fe,
      })),
      (t[47] = ne),
      (t[48] = X),
      (t[49] = Z))
    : (Z = t[49]);
  let Le;
  return (
    t[50] !== Te ||
    t[51] !== we ||
    t[52] !== a ||
    t[53] !== H ||
    t[54] !== Oe ||
    t[55] !== U ||
    t[56] !== K ||
    t[57] !== Y ||
    t[58] !== Z
      ? ((Le = (0, Q.jsxs)(Te, {
          "aria-label": we,
          contentMaxHeight: `tall`,
          contentSurface: `opaque`,
          contentWidth: `panel`,
          foreground: `primary`,
          iconSource: H,
          menuOpen: a,
          tooltipContent: we,
          value: we,
          onCloseAutoFocus: Oe,
          onOpenChange: U,
          children: [K, Y, Z],
        })),
        (t[50] = Te),
        (t[51] = we),
        (t[52] = a),
        (t[53] = H),
        (t[54] = Oe),
        (t[55] = U),
        (t[56] = K),
        (t[57] = Y),
        (t[58] = Z),
        (t[59] = Le))
      : (Le = t[59]),
    Le
  );
}
function Re(e, t) {
  return (0, Q.jsx)(
    g.Item,
    {
      "aria-hidden": !0,
      disabled: !0,
      children: (0, Q.jsx)(A, {
        size: `sm`,
        variant: `chatgpt`,
        widthPercent: t % 2 == 0 ? 60 : 80,
      }),
    },
    t,
  );
}
function ze(e) {
  let t = e.currentTarget;
  if (!(t instanceof HTMLElement)) return;
  let n = t.ownerDocument.activeElement;
  n != null &&
    n !== t.ownerDocument.body &&
    !t.contains(n) &&
    e.preventDefault();
}
function Be(e) {
  return [e.id, e.owner_profile?.id, e.auth_status_updated_at];
}
function Ve(e, t) {
  let n = (t) => {
      let n = t
        .toLowerCase()
        .split(/[\s_-]+/)
        .filter((e) => e.length > 0);
      return n.length === 0
        ? []
        : e.filter((e) => {
            let t = e.file_name.toLowerCase().replace(/[\s_-]+/g, ``);
            return n.every((e) => t.includes(e));
          });
    },
    r = n(t);
  return r.length > 0 ? r : n(t.slice(0, -1));
}
var He, Ue, Q, We, Ge;
function Ke() {
  return (Ke = e(() => {
    ((He = C()),
      w(),
      x(),
      E(),
      (Ue = _()),
      ee(),
      H(),
      s(),
      Ne(),
      oe(),
      D(),
      V(),
      h(),
      y(),
      R(),
      I(),
      z(),
      Z(),
      we(),
      a(),
      r(),
      F(),
      (Q = b()),
      (We = 10),
      (Ge = 7));
  }))();
}
function qe(e) {
  let t = (0, Qe.c)(75),
    {
      composerController: n,
      conversationId: r,
      hostId: i,
      isLocalWorkComposer: a,
    } = e,
    o = S(fe),
    ee = Ee(),
    s = l(),
    [c, te] = (0, $.useState)(!1),
    [u, re] = (0, $.useState)(!1),
    [ie, d] = (0, $.useState)(),
    f = (0, $.useRef)(void 0),
    h;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = []), (t[0] = h))
    : (h = t[0]);
  let [g, _] = (0, $.useState)(h),
    [v] = (0, $.useState)(Ze),
    y = m(Te, r),
    b = le(_e),
    x,
    ae;
  (t[1] === v
    ? ((x = t[2]), (ae = t[3]))
    : ((x = () => () => {
        f.current?.dismissed();
        for (let e of v.values()) e.abort();
      }),
      (ae = [v]),
      (t[1] = v),
      (t[2] = x),
      (t[3] = ae)),
    (0, $.useEffect)(x, ae));
  let oe;
  t[4] !== y || t[5] !== a || t[6] !== b
    ? ((oe = new Set(a ? b.flatMap(Xe) : y.flatMap(Ye))),
      (t[4] = y),
      (t[5] = a),
      (t[6] = b),
      (t[7] = oe))
    : (oe = t[7]);
  let C = oe,
    w;
  t[8] !== r || t[9] !== a || t[10] !== o
    ? ((w = (e) =>
        G(o, {
          libraryOrigin: he.CHATGPT_FILE_LIBRARY_ORIGIN_COMPOSER_MENU,
          entryPoint: de.CHATGPT_FILE_LIBRARY_ENTRY_POINT_COMPOSER,
          conversationId: a ? void 0 : (o.get(k, r) ?? e),
        })),
      (t[8] = r),
      (t[9] = a),
      (t[10] = o),
      (t[11] = w))
    : (w = t[11]);
  let T = w,
    E;
  t[12] !== r || t[13] !== T
    ? ((E = (e) => {
        (e
          ? (f.current ??
            ((f.current = T(r)), f.current.shown(`list`, void 0, !1)))
          : (f.current?.dismissed(), (f.current = void 0)),
          te(e));
      }),
      (t[12] = r),
      (t[13] = T),
      (t[14] = E))
    : (E = t[14]);
  let D = E,
    se;
  t[15] !== v ||
  t[16] !== y ||
  t[17] !== n ||
  t[18] !== r ||
  t[19] !== i ||
  t[20] !== s ||
  t[21] !== a ||
  t[22] !== ee ||
  t[23] !== b ||
  t[24] !== o ||
  t[25] !== C
    ? ((se = (e, t, c) => {
        if (!a) {
          if (t) {
            C.has(e.id)
              ? c?.excluded([e.id])
              : K(o, r, n, [e], {
                  allowMountedLibraryLiveReferences: !0,
                  attachmentAttempt: c,
                });
            return;
          }
          let i = y.find(
            (t) =>
              t.status !== `error` &&
              (t.libraryFileId === e.id ||
                (t.status === `ready` && t.mountedLibraryFileId === e.id)),
          );
          i != null && (Ae(n, e.id), ge(o, r, i.uploadId, `work`));
          return;
        }
        if (!t) {
          let t = b.find((t) => t.libraryFile?.libraryFileId === e.id);
          t != null &&
            (ue(o, `fileAttachments`, (t) =>
              t.filter((t) => t.libraryFile?.libraryFileId !== e.id),
            ),
            me(o, i, t.path));
          return;
        }
        if (C.has(e.id) || v.has(e.id)) {
          c?.excluded([e.id]);
          return;
        }
        if (e.file_size_bytes == null || e.file_size_bytes > 47185920) {
          (c?.excluded([e.id]),
            o.get(p).danger(
              s.formatMessage({
                id: `composer.workMode.files.localFileTooLarge`,
                defaultMessage: `This file is too large to attach to a local task`,
                description: `Error toast shown when a user selects a Library file that cannot be transferred to a local Work task`,
              }),
              {
                errorAnalytics: {
                  toastId: `composer.workMode.files.localFileTooLarge`,
                },
              },
            ));
          return;
        }
        let l = new AbortController(),
          te = crypto.randomUUID(),
          u = ye(o, { hostId: i, id: te, onCancel: () => l.abort() });
        (o.set(Ce, (t) => [...t, { id: te, label: ce(e.file_name) }]),
          v.set(e.id, l),
          _((t) => [...t, e.id]),
          (async () => {
            try {
              let t = await Fe(e, l.signal);
              l.signal.throwIfAborted();
              let n = await ne(o, i).createFileAttachment({
                contents: t,
                label: ce(e.file_name),
              });
              if (l.signal.aborted) {
                (me(o, i, n.path), c?.canceled([e.id]));
                return;
              }
              (ue(o, `fileAttachments`, (t) => [
                ...t,
                {
                  ...n,
                  libraryFile: {
                    currentVersion: e.current_version_number ?? void 0,
                    fileId: e.file_id,
                    libraryFileId: e.id,
                  },
                },
              ]),
                c?.attached([e.id]),
                u.succeed());
            } catch (t) {
              let n = t;
              l.signal.aborted
                ? c?.canceled([e.id])
                : (c?.failed([e.id], U(n)),
                  o.get(p).danger(
                    ee
                      ? s.formatMessage({
                          id: `composer.workMode.files.attachError.space`,
                          defaultMessage: `Unable to attach this file`,
                          description: `Error toast shown when downloading or attaching a Space file to a local Work task fails`,
                        })
                      : s.formatMessage({
                          id: `composer.workMode.files.attachError`,
                          defaultMessage: `Couldn't attach this Library file`,
                          description: `Error toast shown when downloading or attaching a Library file to a local Work task fails`,
                        }),
                    {
                      errorAnalytics: {
                        toastId: `composer.workMode.files.attachError`,
                      },
                    },
                  ));
            }
          })().finally(() => {
            (v.delete(e.id),
              _((t) => t.filter((t) => t !== e.id)),
              u.fail(),
              o.set(Ce, (e) =>
                e.filter((e) => {
                  let { id: t } = e;
                  return t !== te;
                }),
              ));
          }));
      }),
      (t[15] = v),
      (t[16] = y),
      (t[17] = n),
      (t[18] = r),
      (t[19] = i),
      (t[20] = s),
      (t[21] = a),
      (t[22] = ee),
      (t[23] = b),
      (t[24] = o),
      (t[25] = C),
      (t[26] = se))
    : (se = t[26]);
  let O = se,
    A;
  t[27] !== T || t[28] !== D
    ? ((A = () => {
        (D(!1), d(T()), re(!0));
      }),
      (t[27] = T),
      (t[28] = D),
      (t[29] = A))
    : (A = t[29]);
  let j;
  t[30] !== v || t[31] !== O || t[32] !== C
    ? ((j = (e, t) => {
        O(
          e,
          t,
          t && !C.has(e.id) && !v.has(e.id)
            ? f.current?.startAttachment([e.id])
            : void 0,
        );
      }),
      (t[30] = v),
      (t[31] = O),
      (t[32] = C),
      (t[33] = j))
    : (j = t[33]);
  let M;
  t[34] !== D ||
  t[35] !== a ||
  t[36] !== c ||
  t[37] !== g ||
  t[38] !== C ||
  t[39] !== A ||
  t[40] !== j
    ? ((M = (0, $e.jsx)(Le, {
        isLocalWorkComposer: a,
        open: c,
        pendingFileIds: g,
        selectedFileIds: C,
        onBrowseAll: A,
        onOpenChange: D,
        onSelectFile: j,
      })),
      (t[34] = D),
      (t[35] = a),
      (t[36] = c),
      (t[37] = g),
      (t[38] = C),
      (t[39] = A),
      (t[40] = j),
      (t[41] = M))
    : (M = t[41]);
  let pe = !a,
    N = a ? void 0 : y,
    P = a ? void 0 : r,
    F;
  t[42] !== g || t[43] !== C
    ? ((F = new Set([...C, ...g])), (t[42] = g), (t[43] = C), (t[44] = F))
    : (F = t[44]);
  let I;
  t[45] !== g || t[46] !== C
    ? ((I = new Set([...C, ...g])), (t[45] = g), (t[46] = C), (t[47] = I))
    : (I = t[47]);
  let ve;
  t[48] !== y || t[49] !== a || t[50] !== b
    ? ((ve = a ? b.length : y.filter(Je).length),
      (t[48] = y),
      (t[49] = a),
      (t[50] = b),
      (t[51] = ve))
    : (ve = t[51]);
  let be = ve + g.length,
    L;
  t[52] === n ? (L = t[53]) : ((L = X(n)), (t[52] = n), (t[53] = L));
  let R;
  t[54] !== n || t[55] !== r || t[56] !== O || t[57] !== a || t[58] !== o
    ? ((R = (e, t) => {
        if (!a) {
          K(o, r, n, e, {
            allowMountedLibraryLiveReferences: !0,
            attachmentAttempt: t,
          });
          return;
        }
        for (let n of e) O(n, !0, t);
      }),
      (t[54] = n),
      (t[55] = r),
      (t[56] = O),
      (t[57] = a),
      (t[58] = o),
      (t[59] = R))
    : (R = t[59]);
  let z;
  t[60] !== u ||
  t[61] !== a ||
  t[62] !== ie ||
  t[63] !== pe ||
  t[64] !== N ||
  t[65] !== P ||
  t[66] !== F ||
  t[67] !== I ||
  t[68] !== be ||
  t[69] !== L ||
  t[70] !== R
    ? ((z = (0, $e.jsx)(Y, {
        allowMountedLibraryLiveReferences: pe,
        skipChatAttachmentLimits: a,
        analytics: ie,
        attachments: N,
        conversationId: P,
        attachedFileIds: F,
        attachedLibraryFileIds: I,
        attachedFileCount: be,
        sharedAttachmentState: L,
        open: u,
        onOpenChange: re,
        onAttachFiles: R,
      })),
      (t[60] = u),
      (t[61] = a),
      (t[62] = ie),
      (t[63] = pe),
      (t[64] = N),
      (t[65] = P),
      (t[66] = F),
      (t[67] = I),
      (t[68] = be),
      (t[69] = L),
      (t[70] = R),
      (t[71] = z))
    : (z = t[71]);
  let B;
  return (
    t[72] !== M || t[73] !== z
      ? ((B = (0, $e.jsxs)($e.Fragment, { children: [M, z] })),
        (t[72] = M),
        (t[73] = z),
        (t[74] = B))
      : (B = t[74]),
    B
  );
}
function Je(e) {
  return e.status !== `error`;
}
function Ye(e) {
  if (e.status === `error`) return [];
  let t =
    e.libraryFileId ?? (e.status === `ready` ? e.mountedLibraryFileId : void 0);
  return t == null ? [] : [t];
}
function Xe(e) {
  return e.libraryFile == null ? [] : [e.libraryFile.libraryFileId];
}
function Ze() {
  return new Map();
}
var Qe, $, $e;
function et() {
  return (et = e(() => {
    ((Qe = C()),
      be(),
      x(),
      E(),
      ($ = _()),
      ee(),
      ie(),
      M(),
      P(),
      Oe(),
      N(),
      B(),
      u(),
      R(),
      pe(),
      q(),
      je(),
      Pe(),
      W(),
      Me(),
      J(),
      Ke(),
      O(),
      t(),
      ($e = b()));
  }))();
}
et();
export { qe as ComposerWorkHomeFilesControl };
//# sourceMappingURL=work-home-files-control-fc39b1cacc9c.js.map
