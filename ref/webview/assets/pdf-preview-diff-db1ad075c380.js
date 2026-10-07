import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Gx as r,
  Hcn as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  QT as l,
  RC as u,
  Rin as d,
  Ucn as f,
  Ux as p,
  XT as m,
  cfn as h,
  eln as g,
  sfn as _,
  zC as v,
} from "./app-shared-122c56612a72.js";
import {
  $d as y,
  Fqt as b,
  Nqt as x,
  ef as S,
} from "./app-initial-69cd8dbddec5.js";
import {
  O as C,
  R as w,
  W as T,
  X as E,
  o as D,
  p as ee,
  s as te,
} from "./pdf-7c8c1d6ef3dd.js";
import { n as O, t as k } from "./tiny-invariant-b34bc475860a.js";
import {
  a as A,
  i as j,
  n as M,
  o as N,
  r as ne,
  s as re,
  t as ie,
} from "./use-binary-preview-source-2470e488a4ae.js";
function ae(e, t, n) {
  for (n of e.keys()) if (P(n, t)) return n;
}
function P(e, t) {
  var n, r, i;
  if (e === t) return !0;
  if (e && t && (n = e.constructor) === t.constructor) {
    if (n === Date) return e.getTime() === t.getTime();
    if (n === RegExp) return e.toString() === t.toString();
    if (n === Array) {
      if ((r = e.length) === t.length) for (; r-- && P(e[r], t[r]); );
      return r === -1;
    }
    if (n === Set) {
      if (e.size !== t.size) return !1;
      for (r of e)
        if (
          ((i = r),
          (i && typeof i == `object` && ((i = ae(t, i)), !i)) || !t.has(i))
        )
          return !1;
      return !0;
    }
    if (n === Map) {
      if (e.size !== t.size) return !1;
      for (r of e)
        if (
          ((i = r[0]),
          (i && typeof i == `object` && ((i = ae(t, i)), !i)) ||
            !P(r[1], t.get(i)))
        )
          return !1;
      return !0;
    }
    if (n === ArrayBuffer) ((e = new Uint8Array(e)), (t = new Uint8Array(t)));
    else if (n === DataView) {
      if ((r = e.byteLength) === t.byteLength)
        for (; r-- && e.getInt8(r) === t.getInt8(r); );
      return r === -1;
    }
    if (ArrayBuffer.isView(e)) {
      if ((r = e.byteLength) === t.byteLength) for (; r-- && e[r] === t[r]; );
      return r === -1;
    }
    if (!n || typeof e == `object`) {
      for (n in ((r = 0), e))
        if (
          (oe.call(e, n) && ++r && !oe.call(t, n)) ||
          !(n in t) ||
          !P(e[n], t[n])
        )
          return !1;
      return Object.keys(t).length === r;
    }
  }
  return e !== e && t !== t;
}
var oe;
function se() {
  return (se = e(() => {
    oe = Object.prototype.hasOwnProperty;
  }))();
}
function ce(e) {
  let t = !1;
  return {
    promise: new Promise((n, r) => {
      e.then((e) => !t && n(e)).catch((e) => !t && r(e));
    }),
    cancel() {
      t = !0;
    },
  };
}
function le(e, t) {
  let n = {};
  for (let r of be) {
    let i = e[r];
    i && (n[r] = t ? (e) => i(e, t(r)) : i);
  }
  return n;
}
var F, I, ue, de, L, R, fe, pe, z, B, V, H, me, he, ge, _e, ve, ye, be;
function xe() {
  return (xe = e(() => {
    ((F = [`onCopy`, `onCut`, `onPaste`]),
      (I = [`onCompositionEnd`, `onCompositionStart`, `onCompositionUpdate`]),
      (ue = [`onFocus`, `onBlur`]),
      (de = [`onInput`, `onInvalid`, `onReset`, `onSubmit`]),
      (L = [`onLoad`, `onError`]),
      (R = [`onKeyDown`, `onKeyPress`, `onKeyUp`]),
      (fe = [
        `onAbort`,
        `onCanPlay`,
        `onCanPlayThrough`,
        `onDurationChange`,
        `onEmptied`,
        `onEncrypted`,
        `onEnded`,
        `onError`,
        `onLoadedData`,
        `onLoadedMetadata`,
        `onLoadStart`,
        `onPause`,
        `onPlay`,
        `onPlaying`,
        `onProgress`,
        `onRateChange`,
        `onSeeked`,
        `onSeeking`,
        `onStalled`,
        `onSuspend`,
        `onTimeUpdate`,
        `onVolumeChange`,
        `onWaiting`,
      ]),
      (pe = [
        `onClick`,
        `onContextMenu`,
        `onDoubleClick`,
        `onMouseDown`,
        `onMouseEnter`,
        `onMouseLeave`,
        `onMouseMove`,
        `onMouseOut`,
        `onMouseOver`,
        `onMouseUp`,
      ]),
      (z = [
        `onDrag`,
        `onDragEnd`,
        `onDragEnter`,
        `onDragExit`,
        `onDragLeave`,
        `onDragOver`,
        `onDragStart`,
        `onDrop`,
      ]),
      (B = [`onSelect`]),
      (V = [`onTouchCancel`, `onTouchEnd`, `onTouchMove`, `onTouchStart`]),
      (H = [
        `onPointerDown`,
        `onPointerMove`,
        `onPointerUp`,
        `onPointerCancel`,
        `onGotPointerCapture`,
        `onLostPointerCapture`,
        `onPointerEnter`,
        `onPointerLeave`,
        `onPointerOver`,
        `onPointerOut`,
      ]),
      (me = [`onScroll`]),
      (he = [`onWheel`]),
      (ge = [`onAnimationStart`, `onAnimationEnd`, `onAnimationIteration`]),
      (_e = [`onTransitionEnd`]),
      (ve = [`onToggle`]),
      (ye = [`onChange`]),
      (be = [
        ...F,
        ...I,
        ...ue,
        ...de,
        ...L,
        ...R,
        ...fe,
        ...pe,
        ...z,
        ...B,
        ...V,
        ...H,
        ...me,
        ...he,
        ...ge,
        ..._e,
        ...ye,
        ...ve,
      ]));
  }))();
}
var U = n((e, t) => {
    t.exports = function () {};
  }),
  Se,
  Ce;
function we() {
  return (we = e(() => {
    ((Se = h()), (Ce = (0, Se.createContext)(null)));
  }))();
}
var Te, Ee;
function De() {
  return (De = e(() => {
    (k(),
      (Te = `noopener noreferrer nofollow`),
      (Ee = class {
        constructor() {
          ((this.externalLinkEnabled = !0),
            (this.externalLinkRel = void 0),
            (this.externalLinkTarget = void 0),
            (this.isInPresentationMode = !1),
            (this.pdfDocument = void 0),
            (this.pdfViewer = void 0));
        }
        setDocument(e) {
          this.pdfDocument = e;
        }
        setViewer(e) {
          this.pdfViewer = e;
        }
        setExternalLinkRel(e) {
          this.externalLinkRel = e;
        }
        setExternalLinkTarget(e) {
          this.externalLinkTarget = e;
        }
        setHash() {}
        setHistory() {}
        get pagesCount() {
          return this.pdfDocument ? this.pdfDocument.numPages : 0;
        }
        get page() {
          return (
            O(this.pdfViewer, `PDF viewer is not initialized.`),
            this.pdfViewer.currentPageNumber || 0
          );
        }
        set page(e) {
          (O(this.pdfViewer, `PDF viewer is not initialized.`),
            (this.pdfViewer.currentPageNumber = e));
        }
        get rotation() {
          return 0;
        }
        set rotation(e) {}
        addLinkAttributes(e, t, n) {
          ((e.href = t),
            (e.rel = this.externalLinkRel || Te),
            (e.target = n ? `_blank` : this.externalLinkTarget || ``));
        }
        goToDestination(e) {
          return new Promise((t) => {
            (O(this.pdfDocument, `PDF document not loaded.`),
              O(e, `Destination is not specified.`),
              typeof e == `string`
                ? this.pdfDocument.getDestination(e).then(t)
                : Array.isArray(e)
                  ? t(e)
                  : e.then(t));
          }).then((e) => {
            O(Array.isArray(e), `"${e}" is not a valid destination array.`);
            let t = e[0];
            new Promise((e) => {
              (O(this.pdfDocument, `PDF document not loaded.`),
                t instanceof Object
                  ? this.pdfDocument
                      .getPageIndex(t)
                      .then((t) => {
                        e(t);
                      })
                      .catch(() => {
                        O(!1, `"${t}" is not a valid page reference.`);
                      })
                  : typeof t == `number`
                    ? e(t)
                    : O(!1, `"${t}" is not a valid destination reference.`));
            }).then((t) => {
              let n = t + 1;
              (O(this.pdfViewer, `PDF viewer is not initialized.`),
                O(
                  n >= 1 && n <= this.pagesCount,
                  `"${n}" is not a valid page number.`,
                ),
                this.pdfViewer.scrollPageIntoView({
                  dest: e,
                  pageIndex: t,
                  pageNumber: n,
                }));
            });
          });
        }
        goToPage(e) {
          let t = e - 1;
          (O(this.pdfViewer, `PDF viewer is not initialized.`),
            O(
              e >= 1 && e <= this.pagesCount,
              `"${e}" is not a valid page number.`,
            ),
            this.pdfViewer.scrollPageIntoView({ pageIndex: t, pageNumber: e }));
        }
        goToXY() {}
        cachePageRef() {}
        getDestinationHash() {
          return `#`;
        }
        getAnchorUrl() {
          return `#`;
        }
        executeNamedAction() {}
        executeSetOCGState() {}
        isPageVisible() {
          return !0;
        }
        isPageCached() {
          return !0;
        }
        navigateTo(e) {
          this.goToDestination(e);
        }
      }));
  }))();
}
function Oe({ children: e, type: t }) {
  return (0, ke.jsx)(`div`, {
    className: `react-pdf__message react-pdf__message--${t}`,
    children: e,
  });
}
var ke;
function Ae() {
  return (Ae = e(() => {
    ke = g();
  }))();
}
var je;
function Me() {
  return (Me = e(() => {
    je = { NEED_PASSWORD: 1, INCORRECT_PASSWORD: 2 };
  }))();
}
function Ne(e, t) {
  switch (t.type) {
    case `RESOLVE`:
      return { value: t.value, error: void 0 };
    case `REJECT`:
      return { value: !1, error: t.error };
    case `RESET`:
      return { value: void 0, error: void 0 };
    default:
      return e;
  }
}
function Pe() {
  return (0, Fe.useReducer)(Ne, { value: void 0, error: void 0 });
}
var Fe;
function Ie() {
  return (Ie = e(() => {
    Fe = h();
  }))();
}
function Le(e) {
  return e !== void 0;
}
function W(e) {
  return Le(e) && e !== null;
}
function Re(e) {
  return typeof e == `string`;
}
function ze(e) {
  return e instanceof ArrayBuffer;
}
function Be(e) {
  return (
    O(Ye, `isBlob can only be used in a browser environment`),
    e instanceof Blob
  );
}
function Ve(e) {
  return Re(e) && /^data:/.test(e);
}
function He(e) {
  O(Ve(e), `Invalid data URI.`);
  let [t = ``, n = ``] = e.split(`,`);
  return t.split(`;`).indexOf(`base64`) === -1 ? unescape(n) : atob(n);
}
function Ue() {
  return (Ye && window.devicePixelRatio) || 1;
}
function We() {
  (0, Je.default)(
    !Xe,
    `Loading PDF as base64 strings/URLs may not work on protocols other than HTTP/HTTPS. ${Ze}`,
  );
}
function G(e) {
  e?.cancel && e.cancel();
}
function Ge(e, t) {
  return (
    Object.defineProperty(e, "width", {
      get() {
        return this.getViewport({ scale: t }).width;
      },
      configurable: !0,
    }),
    Object.defineProperty(e, "height", {
      get() {
        return this.getViewport({ scale: t }).height;
      },
      configurable: !0,
    }),
    Object.defineProperty(e, "originalWidth", {
      get() {
        return this.getViewport({ scale: 1 }).width;
      },
      configurable: !0,
    }),
    Object.defineProperty(e, "originalHeight", {
      get() {
        return this.getViewport({ scale: 1 }).height;
      },
      configurable: !0,
    }),
    e
  );
}
function Ke(e) {
  return (
    e.name === `AbortException` || e.name === `RenderingCancelledException`
  );
}
function qe(e) {
  return new Promise((t, n) => {
    let r = new FileReader();
    ((r.onload = () => {
      if (!r.result) return n(Error(`Error while reading a file.`));
      t(r.result);
    }),
      (r.onerror = (e) => {
        if (!e.target) return n(Error(`Error while reading a file.`));
        let { error: t } = e.target;
        if (!t) return n(Error(`Error while reading a file.`));
        switch (t.code) {
          case t.NOT_FOUND_ERR:
            return n(Error(`Error while reading a file: File not found.`));
          case t.SECURITY_ERR:
            return n(Error(`Error while reading a file: Security error.`));
          case t.ABORT_ERR:
            return n(Error(`Error while reading a file: Aborted.`));
          default:
            return n(Error(`Error while reading a file.`));
        }
      }),
      r.readAsArrayBuffer(e));
  });
}
var Je, Ye, Xe, Ze;
function K() {
  return (K = e(() => {
    (k(),
      (Je = t(U(), 1)),
      (Ye = typeof window < `u`),
      (Xe = Ye && window.location.protocol === `file:`),
      (Ze = `On Chromium based browsers, you can use --allow-file-access-from-files flag for debugging purposes.`));
  }))();
}
function Qe(e) {
  return (
    typeof e == `object` && !!e && (`data` in e || `range` in e || `url` in e)
  );
}
var $e, q, et, tt, nt, rt;
function it() {
  return (it = e(() => {
    (($e = g()),
      (q = h()),
      f(),
      se(),
      xe(),
      T(),
      k(),
      (et = t(U(), 1)),
      we(),
      De(),
      Ae(),
      Me(),
      Ie(),
      K(),
      ({ PDFDataRangeTransport: tt } = E),
      (nt = (e, t) => {
        switch (t) {
          case je.NEED_PASSWORD:
            e(prompt(`Enter the password to open this PDF file.`));
            break;
          case je.INCORRECT_PASSWORD:
            e(prompt(`Invalid password. Please try again.`));
        }
      }),
      (rt = (0, q.forwardRef)(function (
        {
          children: e,
          className: t,
          error: n = `Failed to load PDF file.`,
          externalLinkRel: r,
          externalLinkTarget: a,
          file: o,
          inputRef: s,
          imageResourcesPath: c,
          loading: l = `Loading PDF…`,
          noData: u = `No PDF file specified.`,
          onItemClick: d,
          onLoadError: f,
          onLoadProgress: p,
          onLoadSuccess: m,
          onPassword: h = nt,
          onSourceError: g,
          onSourceSuccess: _,
          options: v,
          renderMode: y,
          rotate: b,
          scale: x,
          ...S
        },
        C,
      ) {
        let [T, E] = Pe(),
          { value: D, error: ee } = T,
          [te, k] = Pe(),
          { value: A, error: j } = te,
          M = (0, q.useRef)(new Ee()),
          N = (0, q.useRef)([]),
          ne = (0, q.useRef)(void 0),
          re = (0, q.useRef)(void 0);
        (o &&
          o !== ne.current &&
          Qe(o) &&
          ((0, et.default)(
            !P(o, ne.current),
            `File prop passed to <Document /> changed, but it's equal to previous one. This might result in unnecessary reloads. Consider memoizing the value passed to "file" prop.`,
          ),
          (ne.current = o)),
          v &&
            v !== re.current &&
            ((0, et.default)(
              !P(v, re.current),
              `Options prop passed to <Document /> changed, but it's equal to previous one. This might result in unnecessary reloads. Consider memoizing the value passed to "options" prop.`,
            ),
            (re.current = v)));
        let ie = (0, q.useRef)({
          scrollPageIntoView: (e) => {
            let { dest: t, pageNumber: n, pageIndex: r = n - 1 } = e;
            if (d) {
              d({ dest: t, pageIndex: r, pageNumber: n });
              return;
            }
            let i = N.current[r];
            if (i) {
              i.scrollIntoView();
              return;
            }
            (0, et.default)(
              !1,
              `An internal link leading to page ${n} was clicked, but neither <Document> was provided with onItemClick nor it was able to find the page within itself. Either provide onItemClick to <Document> and handle navigating by yourself or ensure that all pages are rendered within <Document>.`,
            );
          },
        });
        (0, q.useImperativeHandle)(
          C,
          () => ({ linkService: M, pages: N, viewer: ie }),
          [],
        );
        function ae() {
          _ && _();
        }
        function oe() {
          ee && ((0, et.default)(!1, ee.toString()), g && g(ee));
        }
        function se() {
          E({ type: `RESET` });
        }
        (0, q.useEffect)(se, [o, E]);
        let F = (0, q.useCallback)(async () => {
          if (!o) return null;
          if (typeof o == `string`)
            return Ve(o) ? { data: He(o) } : (We(), { url: o });
          if (o instanceof tt) return { range: o };
          if (ze(o)) return { data: o };
          if (Ye && Be(o)) return { data: await qe(o) };
          if (
            (O(
              typeof o == `object`,
              `Invalid parameter in file, need either Uint8Array, string or a parameter object`,
            ),
            O(
              Qe(o),
              `Invalid parameter object: need either .data, .range or .url`,
            ),
            `url` in o && typeof o.url == `string`)
          ) {
            if (Ve(o.url)) {
              let { url: e, ...t } = o;
              return { data: He(e), ...t };
            }
            We();
          }
          return o;
        }, [o]);
        ((0, q.useEffect)(() => {
          let e = ce(F());
          return (
            e.promise
              .then((e) => {
                E({ type: `RESOLVE`, value: e });
              })
              .catch((e) => {
                E({ type: `REJECT`, error: e });
              }),
            () => {
              G(e);
            }
          );
        }, [F, E]),
          (0, q.useEffect)(() => {
            if (D !== void 0) {
              if (D === !1) {
                oe();
                return;
              }
              ae();
            }
          }, [D]));
        function I() {
          A &&
            (m && m(A),
            (N.current = Array(A.numPages)),
            M.current.setDocument(A));
        }
        function ue() {
          j && ((0, et.default)(!1, j.toString()), f && f(j));
        }
        ((0, q.useEffect)(
          function () {
            k({ type: `RESET` });
          },
          [k, D],
        ),
          (0, q.useEffect)(
            function () {
              if (!D) return;
              let e = v ? { ...D, ...v } : D,
                t = w(e);
              (p && (t.onProgress = p), h && (t.onPassword = h));
              let n = t;
              return (
                n.promise
                  .then((e) => {
                    n.destroyed || k({ type: `RESOLVE`, value: e });
                  })
                  .catch((e) => {
                    n.destroyed || k({ type: `REJECT`, error: e });
                  }),
                () => {
                  n.destroy();
                }
              );
            },
            [v, k, D],
          ),
          (0, q.useEffect)(() => {
            if (A !== void 0) {
              if (A === !1) {
                ue();
                return;
              }
              I();
            }
          }, [A]),
          (0, q.useEffect)(
            function () {
              (M.current.setViewer(ie.current),
                M.current.setExternalLinkRel(r),
                M.current.setExternalLinkTarget(a));
            },
            [r, a],
          ));
        let de = (0, q.useCallback)((e, t) => {
            N.current[e] = t;
          }, []),
          L = (0, q.useCallback)((e) => {
            delete N.current[e];
          }, []),
          R = (0, q.useMemo)(
            () => ({
              imageResourcesPath: c,
              linkService: M.current,
              onItemClick: d,
              pdf: A,
              registerPage: de,
              renderMode: y,
              rotate: b,
              scale: x,
              unregisterPage: L,
            }),
            [c, d, A, de, y, b, x, L],
          ),
          fe = (0, q.useMemo)(() => le(S, () => A), [S, A]);
        function pe() {
          function t(e) {
            return !!e?.pdf;
          }
          if (!t(R)) throw Error(`pdf is undefined`);
          let n = typeof e == `function` ? e(R) : e;
          return (0, $e.jsx)(Ce.Provider, { value: R, children: n });
        }
        function z() {
          return o
            ? A == null
              ? (0, $e.jsx)(Oe, {
                  type: `loading`,
                  children: typeof l == `function` ? l() : l,
                })
              : A === !1
                ? (0, $e.jsx)(Oe, {
                    type: `error`,
                    children: typeof n == `function` ? n() : n,
                  })
                : pe()
            : (0, $e.jsx)(Oe, {
                type: `no-data`,
                children: typeof u == `function` ? u() : u,
              });
        }
        return (0, $e.jsx)(`div`, {
          className: i(`react-pdf__Document`, t),
          ref: s,
          ...fe,
          children: z(),
        });
      })));
  }))();
}
function at() {
  return (0, ot.useContext)(Ce);
}
var ot;
function st() {
  return (st = e(() => {
    ((ot = h()), we());
  }))();
}
function ct() {
  var e = [...arguments].filter(Boolean);
  return e.length <= 1
    ? e[0] || null
    : function (t) {
        for (var n = 0, r = e; n < r.length; n++) {
          var i = r[n];
          typeof i == `function` ? i(t) : i && (i.current = t);
        }
      };
}
var lt, ut;
function dt() {
  return (dt = e(() => {
    ((lt = h()), (ut = (0, lt.createContext)(null)));
  }))();
}
function ft() {
  return (0, pt.useContext)(ut);
}
var pt;
function mt() {
  return (mt = e(() => {
    ((pt = h()), dt());
  }))();
}
function ht() {
  let e = at(),
    t = ft();
  O(t, `Unable to find Page context.`);
  let {
    filterAnnotations: n,
    imageResourcesPath: r,
    linkService: a,
    onGetAnnotationsError: o,
    onGetAnnotationsSuccess: s,
    onRenderAnnotationLayerError: c,
    onRenderAnnotationLayerSuccess: l,
    page: u,
    pdf: d,
    renderForms: f,
    rotate: p,
    scale: m = 1,
  } = { ...e, ...t };
  (O(
    d,
    "Attempted to load page annotations, but no document was specified. Wrap <Page /> in a <Document /> or pass explicit `pdf` prop.",
  ),
    O(u, `Attempted to load page annotations, but no page was specified.`),
    O(
      a,
      `Attempted to load page annotations, but no linkService was specified.`,
    ));
  let [h, g] = Pe(),
    { value: _, error: v } = h,
    y = (0, J.useRef)(null);
  (0, _t.default)(
    Number.parseInt(
      window
        .getComputedStyle(document.body)
        .getPropertyValue(`--react-pdf-annotation-layer`),
      10,
    ) === 1,
    `AnnotationLayer styles not found. Read more: https://github.com/wojtekmaj/react-pdf#support-for-annotations`,
  );
  function b() {
    _ && s && s(_);
  }
  function x() {
    v && ((0, _t.default)(!1, v.toString()), o && o(v));
  }
  ((0, J.useEffect)(
    function () {
      g({ type: `RESET` });
    },
    [g, u],
  ),
    (0, J.useEffect)(
      function () {
        if (!u) return;
        let e = ce(u.getAnnotations()),
          t = e;
        return (
          e.promise
            .then((e) => {
              g({ type: `RESOLVE`, value: e });
            })
            .catch((e) => {
              g({ type: `REJECT`, error: e });
            }),
          () => {
            G(t);
          }
        );
      },
      [g, u],
    ),
    (0, J.useEffect)(() => {
      if (_ !== void 0) {
        if (_ === !1) {
          x();
          return;
        }
        b();
      }
    }, [_]));
  function S() {
    l && l();
  }
  function C(e) {
    ((0, _t.default)(!1, `${e}`), c && c(e));
  }
  let w = (0, J.useMemo)(
    () => u.getViewport({ scale: m, rotation: p }),
    [u, p, m],
  );
  return (
    (0, J.useEffect)(
      function () {
        if (!d || !u || !a || !_) return;
        let { current: e } = y;
        if (!e) return;
        let t = w.clone({ dontFlip: !0 }),
          i = {
            accessibilityManager: null,
            annotationCanvasMap: null,
            annotationEditorUIManager: null,
            annotationStorage: d.annotationStorage,
            commentManager: null,
            div: e,
            l10n: null,
            linkService: a,
            page: u,
            structTreeLayer: null,
            viewport: t,
          },
          o = {
            annotations: n ? n({ annotations: _ }) : _,
            annotationStorage: d.annotationStorage,
            div: e,
            imageResourcesPath: r,
            linkService: a,
            page: u,
            renderForms: f,
            viewport: t,
          };
        e.innerHTML = ``;
        try {
          (new D(i).render(o), S());
        } catch (e) {
          C(e);
        }
        return () => {};
      },
      [_, n, r, a, u, d, f, w],
    ),
    (0, gt.jsx)(`div`, {
      className: i(`react-pdf__Page__annotations`, `annotationLayer`),
      ref: y,
    })
  );
}
var gt, J, _t;
function vt() {
  return (vt = e(() => {
    ((gt = g()),
      (J = h()),
      f(),
      T(),
      k(),
      (_t = t(U(), 1)),
      st(),
      mt(),
      Ie(),
      K());
  }))();
}
var yt, bt;
function xt() {
  return (xt = e(() => {
    ((yt = {
      Document: null,
      DocumentFragment: null,
      Part: `group`,
      Sect: `group`,
      Div: `group`,
      Aside: `note`,
      NonStruct: `none`,
      P: null,
      H: `heading`,
      Title: null,
      FENote: `note`,
      Sub: `group`,
      Lbl: null,
      Span: null,
      Em: null,
      Strong: null,
      Link: `link`,
      Annot: `note`,
      Form: `form`,
      Ruby: null,
      RB: null,
      RT: null,
      RP: null,
      Warichu: null,
      WT: null,
      WP: null,
      L: `list`,
      LI: `listitem`,
      LBody: null,
      Table: `table`,
      TR: `row`,
      TH: `columnheader`,
      TD: `cell`,
      THead: `columnheader`,
      TBody: null,
      TFoot: null,
      Caption: null,
      Figure: `figure`,
      Formula: null,
      Artifact: null,
    }),
      (bt = /^H(\d+)$/));
  }))();
}
function St(e) {
  return e in yt;
}
function Ct(e) {
  return `children` in e;
}
function wt(e) {
  return Ct(e)
    ? e.children.length === 1 && 0 in e.children && `id` in e.children[0]
    : !1;
}
function Tt(e) {
  let t = {};
  if (Ct(e)) {
    let { role: n } = e,
      r = n.match(bt);
    if (r) ((t.role = `heading`), (t[`aria-level`] = Number(r[1])));
    else if (St(n)) {
      let e = yt[n];
      e && (t.role = e);
    }
  }
  return t;
}
function Et(e) {
  let t = {};
  if (Ct(e)) {
    if (
      (e.alt !== void 0 && (t[`aria-label`] = e.alt),
      e.lang !== void 0 && (t.lang = e.lang),
      wt(e))
    ) {
      let [n] = e.children;
      if (n) {
        let e = Et(n);
        return { ...t, ...e };
      }
    }
  } else `id` in e && (t[`aria-owns`] = e.id);
  return t;
}
function Dt(e) {
  return e ? { ...Tt(e), ...Et(e) } : null;
}
function Ot() {
  return (Ot = e(() => {
    xt();
  }))();
}
function kt({ className: e, node: t }) {
  let n = (0, jt.useMemo)(() => Dt(t), [t]),
    r = (0, jt.useMemo)(
      () =>
        !Ct(t) || wt(t)
          ? null
          : t.children.map((e, t) => (0, At.jsx)(kt, { node: e }, t)),
      [t],
    );
  return (0, At.jsx)(`span`, { className: e, ...n, children: r });
}
var At, jt;
function Mt() {
  return (Mt = e(() => {
    ((At = g()), (jt = h()), Ot());
  }))();
}
function Nt() {
  let e = ft();
  O(e, `Unable to find Page context.`);
  let { onGetStructTreeError: t, onGetStructTreeSuccess: n } = e,
    [r, i] = Pe(),
    { value: a, error: o } = r,
    { customTextRenderer: s, page: c } = e;
  function l() {
    a && n && n(a);
  }
  function u() {
    o && ((0, It.default)(!1, o.toString()), t && t(o));
  }
  return (
    (0, Ft.useEffect)(
      function () {
        i({ type: `RESET` });
      },
      [i, c],
    ),
    (0, Ft.useEffect)(
      function () {
        if (s || !c) return;
        let e = ce(c.getStructTree()),
          t = e;
        return (
          e.promise
            .then((e) => {
              i({ type: `RESOLVE`, value: e });
            })
            .catch((e) => {
              i({ type: `REJECT`, error: e });
            }),
          () => G(t)
        );
      },
      [s, c, i],
    ),
    (0, Ft.useEffect)(() => {
      if (a !== void 0) {
        if (a === !1) {
          u();
          return;
        }
        l();
      }
    }, [a]),
    a
      ? (0, Pt.jsx)(kt, {
          className: `react-pdf__Page__structTree structTree`,
          node: a,
        })
      : null
  );
}
var Pt, Ft, It;
function Lt() {
  return (Lt = e(() => {
    ((Pt = g()), (Ft = h()), k(), (It = t(U(), 1)), Mt(), mt(), Ie(), K());
  }))();
}
function Rt(e) {
  let t = ft();
  O(t, `Unable to find Page context.`);
  let {
      _className: n,
      canvasBackground: r,
      devicePixelRatio: i = Ue(),
      onRenderError: a,
      onRenderSuccess: o,
      page: s,
      renderForms: c,
      renderTextLayer: l,
      pageColors: u,
      rotate: d,
      scale: f,
    } = { ...t, ...e },
    { canvasRef: p } = e;
  O(s, `Attempted to render page canvas, but no page was specified.`);
  let m = (0, Bt.useRef)(null);
  function h() {
    s && o && o(Ge(s, f));
  }
  function g(e) {
    Ke(e) || ((0, Vt.default)(!1, e.toString()), a && a(e));
  }
  let _ = (0, Bt.useMemo)(
      () => s.getViewport({ scale: f * i, rotation: d }),
      [i, s, d, f],
    ),
    v = (0, Bt.useMemo)(
      () => s.getViewport({ scale: f, rotation: d }),
      [s, d, f],
    );
  (0, Bt.useEffect)(
    function () {
      if (!s) return;
      s.cleanup();
      let { current: e } = m;
      if (!e) return;
      ((e.width = _.width),
        (e.height = _.height),
        (e.style.width = `${Math.floor(v.width)}px`),
        (e.style.height = `${Math.floor(v.height)}px`),
        (e.style.visibility = `hidden`));
      let t = {
        annotationMode: c ? Ht.ENABLE_FORMS : Ht.ENABLE,
        canvas: e,
        canvasContext: e.getContext(`2d`, { alpha: !1 }),
        pageColors: u,
        viewport: _,
      };
      r && (t.background = r);
      let n = s.render(t),
        i = n;
      return (
        n.promise
          .then(() => {
            ((e.style.visibility = ``), h());
          })
          .catch(g),
        () => G(i)
      );
    },
    [r, s, u, c, _, v],
  );
  let y = (0, Bt.useCallback)(() => {
    let { current: e } = m;
    e && ((e.width = 0), (e.height = 0));
  }, []);
  return (
    (0, Bt.useEffect)(() => y, [y]),
    (0, zt.jsx)(`canvas`, {
      className: `${n}__canvas`,
      dir: `ltr`,
      ref: ct(p, m),
      style: { display: `block`, userSelect: `none` },
      children: l ? (0, zt.jsx)(Nt, {}) : null,
    })
  );
}
var zt, Bt, Vt, Ht;
function Ut() {
  return (Ut = e(() => {
    ((zt = g()),
      (Bt = h()),
      T(),
      k(),
      (Vt = t(U(), 1)),
      Lt(),
      mt(),
      K(),
      (Ht = te));
  }))();
}
function Wt(e) {
  return `str` in e;
}
function Gt(e) {
  let t = ``;
  for (let n of e) {
    let e = n.charCodeAt(0);
    e <= 32 || e === 127 || (t += n.toLowerCase());
  }
  return t.startsWith(`javascript:`) || t.startsWith(`vbscript:`);
}
function Kt(e) {
  return e.nodeType === Node.ELEMENT_NODE;
}
function qt(e) {
  return Kt(e) && e instanceof HTMLElement;
}
function Jt(e) {
  return qt(e) && tn.has(e.tagName.toLowerCase());
}
function Yt(e) {
  let t = document.createElement(e.tagName.toLowerCase());
  return (
    Array.from(e.attributes).forEach((e) => {
      let n = e.name.toLowerCase();
      n.startsWith(`on`) ||
        n === `srcdoc` ||
        (nn.has(n) && Gt(e.value)) ||
        t.setAttribute(e.name, e.value);
    }),
    Array.from(e.childNodes).forEach((e) => {
      t.append(Xt(e));
    }),
    t
  );
}
function Xt(e) {
  return qt(e) && !Jt(e) ? Yt(e) : document.createTextNode(e.textContent ?? ``);
}
function Zt(e, t) {
  let n = document.createElement(`template`);
  n.innerHTML = t;
  let r = document.createDocumentFragment();
  (Array.from(n.content.childNodes).forEach((e) => {
    r.append(Xt(e));
  }),
    e.replaceChildren(r));
}
function Qt() {
  let e = ft();
  O(e, `Unable to find Page context.`);
  let {
    customTextRenderer: t,
    onGetTextError: n,
    onGetTextSuccess: r,
    onRenderTextLayerError: a,
    onRenderTextLayerSuccess: o,
    page: s,
    pageIndex: c,
    pageNumber: l,
    rotate: u,
    scale: d,
  } = e;
  O(s, `Attempted to load page text content, but no page was specified.`);
  let [f, p] = Pe(),
    { value: m, error: h } = f,
    g = (0, Y.useRef)(null);
  (0, en.default)(
    Number.parseInt(
      window
        .getComputedStyle(document.body)
        .getPropertyValue(`--react-pdf-text-layer`),
      10,
    ) === 1,
    `TextLayer styles not found. Read more: https://github.com/wojtekmaj/react-pdf#support-for-text-layer`,
  );
  function _() {
    m && r && r(m);
  }
  function v() {
    h && ((0, en.default)(!1, h.toString()), n && n(h));
  }
  ((0, Y.useEffect)(
    function () {
      p({ type: `RESET` });
    },
    [s, p],
  ),
    (0, Y.useEffect)(
      function () {
        if (!s) return;
        let e = ce(s.getTextContent()),
          t = e;
        return (
          e.promise
            .then((e) => {
              p({ type: `RESOLVE`, value: e });
            })
            .catch((e) => {
              p({ type: `REJECT`, error: e });
            }),
          () => G(t)
        );
      },
      [s, p],
    ),
    (0, Y.useEffect)(() => {
      if (m !== void 0) {
        if (m === !1) {
          v();
          return;
        }
        _();
      }
    }, [m]));
  let y = (0, Y.useCallback)(() => {
      o && o();
    }, [o]),
    b = (0, Y.useCallback)(
      (e) => {
        Ke(e) || ((0, en.default)(!1, e.toString()), a && a(e));
      },
      [a],
    );
  function x() {
    let e = g.current;
    e && e.classList.add(`selecting`);
  }
  function S() {
    let e = g.current;
    e && e.classList.remove(`selecting`);
  }
  let w = (0, Y.useMemo)(
    () => s.getViewport({ scale: d, rotation: u }),
    [s, u, d],
  );
  return (
    (0, Y.useLayoutEffect)(
      function () {
        if (!s || !m) return;
        let { current: e } = g;
        if (!e) return;
        e.innerHTML = ``;
        let n = {
            container: e,
            textContentSource: s.streamTextContent({
              includeMarkedContent: !0,
            }),
            viewport: w,
          },
          r = new C(n),
          i = r;
        return (
          r
            .render()
            .then(() => {
              let n = document.createElement(`div`);
              ((n.className = `endOfContent`), e.append(n));
              let r = e.querySelectorAll(`[role="presentation"]`);
              if (t) {
                let e = 0;
                m.items.forEach((n, i) => {
                  if (!Wt(n)) return;
                  let a = r[e];
                  a &&
                    (Zt(
                      a,
                      t({ pageIndex: c, pageNumber: l, itemIndex: i, ...n }),
                    ),
                    (e += n.str && n.hasEOL ? 2 : 1));
                });
              }
              y();
            })
            .catch(b),
          () => G(i)
        );
      },
      [t, b, y, s, c, l, m, w],
    ),
    (0, $t.jsx)(`div`, {
      className: i(`react-pdf__Page__textContent`, `textLayer`),
      onMouseUp: S,
      onMouseDown: x,
      ref: g,
    })
  );
}
var $t, Y, en, tn, nn;
function rn() {
  return (rn = e(() => {
    (($t = g()),
      (Y = h()),
      f(),
      T(),
      k(),
      (en = t(U(), 1)),
      mt(),
      Ie(),
      K(),
      (tn = new Set([
        `base`,
        `embed`,
        `iframe`,
        `link`,
        `meta`,
        `object`,
        `script`,
        `style`,
        `template`,
      ])),
      (nn = new Set([
        `action`,
        `formaction`,
        `href`,
        `poster`,
        `src`,
        `xlink:href`,
      ])));
  }))();
}
function an(e) {
  let {
      _className: t = `react-pdf__Page`,
      _enableRegisterUnregisterPage: n = !0,
      canvasBackground: r,
      canvasRef: a,
      children: o,
      className: s,
      customRenderer: c,
      customTextRenderer: l,
      devicePixelRatio: u,
      error: d = `Failed to load the page.`,
      filterAnnotations: f,
      height: p,
      inputRef: m,
      loading: h = `Loading page…`,
      noData: g = `No page specified.`,
      onGetAnnotationsError: _,
      onGetAnnotationsSuccess: v,
      onGetStructTreeError: y,
      onGetStructTreeSuccess: b,
      onGetTextError: x,
      onGetTextSuccess: S,
      onLoadError: C,
      onLoadSuccess: w,
      onRenderAnnotationLayerError: T,
      onRenderAnnotationLayerSuccess: E,
      onRenderError: D,
      onRenderSuccess: ee,
      onRenderTextLayerError: te,
      onRenderTextLayerSuccess: k,
      pageColors: A,
      pageIndex: j,
      pageNumber: M,
      pdf: N,
      registerPage: ne,
      renderAnnotationLayer: re = !0,
      renderForms: ie = !1,
      renderMode: ae = `canvas`,
      renderTextLayer: P = !0,
      rotate: oe,
      scale: se = sn,
      unregisterPage: F,
      width: I,
      ...ue
    } = { ...at(), ...e },
    [de, L] = Pe(),
    { value: R, error: fe } = de,
    pe = (0, Z.useRef)(null);
  O(
    N,
    "Attempted to load a page, but no document was specified. Wrap <Page /> in a <Document /> or pass explicit `pdf` prop.",
  );
  let z = W(M) ? M - 1 : (j ?? null),
    B = M ?? (W(j) ? j + 1 : null),
    V = oe ?? (R ? R.rotate : null),
    H = (0, Z.useMemo)(() => {
      if (!R) return null;
      let e = 1,
        t = se ?? sn;
      if (I || p) {
        let t = R.getViewport({ scale: 1, rotation: V });
        I ? (e = I / t.width) : p && (e = p / t.height);
      }
      return t * e;
    }, [p, R, V, se, I]);
  (0, Z.useEffect)(
    function () {
      return () => {
        W(z) && n && F && F(z);
      };
    },
    [n, N, z, F],
  );
  function me() {
    if (w) {
      if (!R || !H) return;
      w(Ge(R, H));
    }
    if (n && ne) {
      if (!W(z) || !pe.current) return;
      ne(z, pe.current);
    }
  }
  function he() {
    fe && ((0, on.default)(!1, fe.toString()), C && C(fe));
  }
  ((0, Z.useEffect)(
    function () {
      L({ type: `RESET` });
    },
    [L, N, z],
  ),
    (0, Z.useEffect)(
      function () {
        if (!N || !B) return;
        let e = ce(N.getPage(B)),
          t = e;
        return (
          e.promise
            .then((e) => {
              L({ type: `RESOLVE`, value: e });
            })
            .catch((e) => {
              L({ type: `REJECT`, error: e });
            }),
          () => G(t)
        );
      },
      [L, N, B],
    ),
    (0, Z.useEffect)(() => {
      if (R !== void 0) {
        if (R === !1) {
          he();
          return;
        }
        me();
      }
    }, [R, H]));
  let ge = (0, Z.useMemo)(
      () =>
        W(z) && B && W(V) && W(H)
          ? {
              _className: t,
              canvasBackground: r,
              customTextRenderer: l,
              devicePixelRatio: u,
              filterAnnotations: f,
              onGetAnnotationsError: _,
              onGetAnnotationsSuccess: v,
              onGetStructTreeError: y,
              onGetStructTreeSuccess: b,
              onGetTextError: x,
              onGetTextSuccess: S,
              onRenderAnnotationLayerError: T,
              onRenderAnnotationLayerSuccess: E,
              onRenderError: D,
              onRenderSuccess: ee,
              onRenderTextLayerError: te,
              onRenderTextLayerSuccess: k,
              page: R,
              pageColors: A,
              pageIndex: z,
              pageNumber: B,
              renderForms: ie,
              renderTextLayer: P,
              rotate: V,
              scale: H,
            }
          : null,
      [
        t,
        r,
        l,
        u,
        f,
        _,
        v,
        y,
        b,
        x,
        S,
        T,
        E,
        D,
        ee,
        te,
        k,
        R,
        A,
        z,
        B,
        ie,
        P,
        V,
        H,
      ],
    ),
    _e = (0, Z.useMemo)(
      () => le(ue, () => R && (H ? Ge(R, H) : void 0)),
      [ue, R, H],
    ),
    ve = `${z}@${H}/${V}`;
  function ye() {
    switch (ae) {
      case `custom`:
        return (
          O(
            c,
            `renderMode was set to "custom", but no customRenderer was passed.`,
          ),
          (0, X.jsx)(c, {}, `${ve}_custom`)
        );
      case `none`:
        return null;
      default:
        return (0, X.jsx)(Rt, { canvasRef: a }, `${ve}_canvas`);
    }
  }
  function be() {
    return P ? (0, X.jsx)(Qt, {}, `${ve}_text`) : null;
  }
  function xe() {
    return re ? (0, X.jsx)(ht, {}, `${ve}_annotations`) : null;
  }
  function U() {
    function e(e) {
      return !!e?.page;
    }
    if (!e(ge)) throw Error(`page is undefined`);
    let t = typeof o == `function` ? o(ge) : o;
    return (0, X.jsxs)(ut.Provider, {
      value: ge,
      children: [ye(), be(), xe(), t],
    });
  }
  function Se() {
    return B
      ? N === null || R == null
        ? (0, X.jsx)(Oe, {
            type: `loading`,
            children: typeof h == `function` ? h() : h,
          })
        : N === !1 || R === !1
          ? (0, X.jsx)(Oe, {
              type: `error`,
              children: typeof d == `function` ? d() : d,
            })
          : U()
      : (0, X.jsx)(Oe, {
          type: `no-data`,
          children: typeof g == `function` ? g() : g,
        });
  }
  return (0, X.jsx)(`div`, {
    className: i(t, s),
    "data-page-number": B,
    ref: ct(m, pe),
    style: {
      "--scale-round-x": `1px`,
      "--scale-round-y": `1px`,
      "--scale-factor": `1`,
      "--user-unit": `${H}`,
      "--total-scale-factor": `calc(var(--scale-factor) * var(--user-unit))`,
      backgroundColor: r || `white`,
      position: `relative`,
      minWidth: `min-content`,
      minHeight: `min-content`,
    },
    ..._e,
    children: Se(),
  });
}
var X, Z, on, sn;
function cn() {
  return (cn = e(() => {
    ((X = g()),
      (Z = h()),
      f(),
      xe(),
      k(),
      (on = t(U(), 1)),
      Ae(),
      vt(),
      Ut(),
      rn(),
      dt(),
      st(),
      Ie(),
      K(),
      (sn = 1));
  }))();
}
function ln(e) {
  let t = (0, un.c)(27),
    {
      canGoToNextPage: n,
      canGoToPreviousPage: r,
      currentPage: i,
      onNextPage: s,
      onPreviousPage: c,
      totalPages: l,
    } = e,
    f = d(),
    p;
  t[0] === f
    ? (p = t[1])
    : ((p = f.formatMessage({
        id: `codex.diffView.pdfPreview.previousPage`,
        defaultMessage: `Previous page`,
        description: `Tooltip for navigating to the previous page in PDF preview`,
      })),
      (t[0] = f),
      (t[1] = p));
  let h = p,
    g;
  t[2] === f
    ? (g = t[3])
    : ((g = f.formatMessage({
        id: `codex.diffView.pdfPreview.nextPage`,
        defaultMessage: `Next page`,
        description: `Tooltip for navigating to the next page in PDF preview`,
      })),
      (t[2] = f),
      (t[3] = g));
  let _ = g,
    v = !r,
    y;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, Q.jsx)(u, { className: `icon-2xs rotate-180` })), (t[4] = y))
    : (y = t[4]);
  let b;
  t[5] !== c || t[6] !== h || t[7] !== v
    ? ((b = (0, Q.jsx)(a, {
        color: `ghost`,
        size: `composerSm`,
        uniform: !0,
        "aria-label": h,
        disabled: v,
        onClick: c,
        children: y,
      })),
      (t[5] = c),
      (t[6] = h),
      (t[7] = v),
      (t[8] = b))
    : (b = t[8]);
  let x;
  t[9] !== h || t[10] !== b
    ? ((x = (0, Q.jsx)(m, { tooltipContent: h, children: b })),
      (t[9] = h),
      (t[10] = b),
      (t[11] = x))
    : (x = t[11]);
  let S;
  t[12] !== i || t[13] !== l
    ? ((S = (0, Q.jsx)(`span`, {
        className: `px-0.5 text-center text-sm text-secondary tabular-nums`,
        children: (0, Q.jsx)(o, {
          id: `codex.diffView.pdfPreview.pageIndicator`,
          defaultMessage: `{current}/{total}`,
          description: `Current page indicator for PDF preview`,
          values: { current: i, total: l },
        }),
      })),
      (t[12] = i),
      (t[13] = l),
      (t[14] = S))
    : (S = t[14]);
  let C = !n,
    w;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, Q.jsx)(u, { className: `icon-2xs` })), (t[15] = w))
    : (w = t[15]);
  let T;
  t[16] !== _ || t[17] !== s || t[18] !== C
    ? ((T = (0, Q.jsx)(a, {
        color: `ghost`,
        size: `composerSm`,
        uniform: !0,
        "aria-label": _,
        disabled: C,
        onClick: s,
        children: w,
      })),
      (t[16] = _),
      (t[17] = s),
      (t[18] = C),
      (t[19] = T))
    : (T = t[19]);
  let E;
  t[20] !== _ || t[21] !== T
    ? ((E = (0, Q.jsx)(m, { tooltipContent: _, children: T })),
      (t[20] = _),
      (t[21] = T),
      (t[22] = E))
    : (E = t[22]);
  let D;
  return (
    t[23] !== E || t[24] !== x || t[25] !== S
      ? ((D = (0, Q.jsxs)(`div`, { className: dn, children: [x, S, E] })),
        (t[23] = E),
        (t[24] = x),
        (t[25] = S),
        (t[26] = D))
      : (D = t[26]),
    D
  );
}
var un, Q, dn;
function fn() {
  return (fn = e(() => {
    ((un = _()),
      s(),
      c(),
      l(),
      v(),
      (Q = g()),
      (dn = `pointer-events-none absolute right-0.5 top-0.5 z-20 flex items-center gap-0.5 rounded-full bg-surface-secondary/90 px-0.5 py-0.5 shadow-sm ring-1 ring-border/60 opacity-0 transition-opacity group-hover/pdf-preview:pointer-events-auto group-hover/pdf-preview:opacity-100 group-focus-within/pdf-preview:pointer-events-auto group-focus-within/pdf-preview:opacity-100`));
  }))();
}
function pn() {
  let e = (0, hn.c)(11),
    [t, n] = (0, gn.useState)(1),
    [r, i] = (0, gn.useState)(null),
    a;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (e) => {
        let { numPages: t } = e;
        (i(t), n((e) => (e > t ? t : e)));
      }),
      (e[0] = a))
    : (a = e[0]);
  let o = a,
    s;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = () => {
        n(mn);
      }),
      (e[1] = s))
    : (s = e[1]);
  let c = s,
    l;
  e[2] === r
    ? (l = e[3])
    : ((l = () => {
        n((e) => (r != null && e < r ? e + 1 : e));
      }),
      (e[2] = r),
      (e[3] = l));
  let u = l,
    d = t > 1,
    f = r != null && t < r,
    p = r != null && r > 1,
    m;
  return (
    e[4] !== f ||
    e[5] !== d ||
    e[6] !== u ||
    e[7] !== r ||
    e[8] !== t ||
    e[9] !== p
      ? ((m = {
          canGoToNextPage: f,
          canGoToPreviousPage: d,
          goToNextPage: u,
          goToPreviousPage: c,
          handlePdfLoadSuccess: o,
          numPages: r,
          pageNumber: t,
          showPager: p,
        }),
        (e[4] = f),
        (e[5] = d),
        (e[6] = u),
        (e[7] = r),
        (e[8] = t),
        (e[9] = p),
        (e[10] = m))
      : (m = e[10]),
    m
  );
}
function mn(e) {
  return e > 1 ? e - 1 : e;
}
var hn, gn;
function _n() {
  return (_n = e(() => {
    ((hn = _()), (gn = h()));
  }))();
}
function vn(e) {
  let t = (0, Sn.c)(15),
    { imagePreview: n, className: r, fallback: i, showMissingPreview: a } = e,
    o = M(n?.before ?? null),
    s = M(n?.after ?? null),
    c = o.dataUrl != null || s.dataUrl != null || o.isLoading || s.isLoading;
  if (!n || (!a && !c)) return i;
  let l = n.before == null && n.after != null,
    u;
  t[0] === n.before
    ? (u = t[1])
    : ((u = xn(n.before)), (t[0] = n.before), (t[1] = u));
  let d = u,
    f;
  t[2] === n.after
    ? (f = t[3])
    : ((f = xn(n.after)), (t[2] = n.after), (t[3] = f));
  let p = f,
    m = `pdf-before-${d}`,
    h;
  t[4] !== o || t[5] !== m
    ? ((h = (0, $.jsx)(yn, { preview: o }, m)),
      (t[4] = o),
      (t[5] = m),
      (t[6] = h))
    : (h = t[6]);
  let g = `pdf-after-${p}`,
    _;
  t[7] !== s || t[8] !== g
    ? ((_ = (0, $.jsx)(yn, { preview: s }, g)),
      (t[7] = s),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  return (
    t[10] !== r || t[11] !== l || t[12] !== h || t[13] !== _
      ? ((v = (0, $.jsx)(N, {
          className: r,
          showAfterOnly: l,
          before: h,
          after: _,
        })),
        (t[10] = r),
        (t[11] = l),
        (t[12] = h),
        (t[13] = _),
        (t[14] = v))
      : (v = t[14]),
    v
  );
}
function yn(e) {
  let t = (0, Sn.c)(20),
    { preview: n } = e,
    [a, s] = (0, Cn.useState)(null),
    {
      canGoToNextPage: c,
      canGoToPreviousPage: l,
      goToNextPage: u,
      goToPreviousPage: d,
      handlePdfLoadSuccess: f,
      numPages: p,
      pageNumber: m,
      showPager: h,
    } = pn(),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (e) => {
        let t = Math.floor(e.contentRect.width);
        s((e) => (e === t ? e : t));
      }),
      (t[0] = g))
    : (g = t[0]);
  let _ = r(g),
    v;
  t[1] !== f ||
  t[2] !== _ ||
  t[3] !== m ||
  t[4] !== a ||
  t[5] !== n.dataUrl ||
  t[6] !== n.isError ||
  t[7] !== n.isLoading
    ? ((v = (0, $.jsx)(j, {
        children: n.isLoading
          ? (0, $.jsx)(ne, { className: `text-xs` })
          : n.dataUrl != null && !n.isError
            ? (0, $.jsx)(`div`, {
                ref: _,
                className: `w-full max-w-full`,
                children: (0, $.jsx)(x, {
                  name: `PdfPreviewPanel`,
                  fallback: (0, $.jsx)(bn, {}),
                  children: (0, $.jsx)(rt, {
                    file: n.dataUrl,
                    loading: null,
                    onLoadSuccess: f,
                    error: (0, $.jsx)(bn, {}),
                    noData: (0, $.jsx)(y, {
                      children: (0, $.jsx)(o, {
                        id: `codex.diffView.pdfPreviewEmpty`,
                        defaultMessage: `No PDF preview`,
                        description: `Placeholder text when PDF preview data is unavailable`,
                      }),
                    }),
                    children: (0, $.jsx)(an, {
                      className: i(`overflow-hidden rounded-sm shadow-sm`),
                      pageNumber: m,
                      width: a != null && a > 0 ? a : void 0,
                      renderAnnotationLayer: !1,
                      renderTextLayer: !1,
                    }),
                  }),
                }),
              })
            : (0, $.jsx)(y, {
                children: (0, $.jsx)(o, {
                  id: `codex.diffView.pdfPreviewEmpty`,
                  defaultMessage: `No PDF preview`,
                  description: `Placeholder text when PDF preview data is unavailable`,
                }),
              }),
      })),
      (t[1] = f),
      (t[2] = _),
      (t[3] = m),
      (t[4] = a),
      (t[5] = n.dataUrl),
      (t[6] = n.isError),
      (t[7] = n.isLoading),
      (t[8] = v))
    : (v = t[8]);
  let b;
  t[9] !== c ||
  t[10] !== l ||
  t[11] !== u ||
  t[12] !== d ||
  t[13] !== p ||
  t[14] !== m ||
  t[15] !== h
    ? ((b = h
        ? (0, $.jsx)(ln, {
            canGoToNextPage: c,
            canGoToPreviousPage: l,
            currentPage: m,
            totalPages: p ?? 1,
            onNextPage: u,
            onPreviousPage: d,
          })
        : null),
      (t[9] = c),
      (t[10] = l),
      (t[11] = u),
      (t[12] = d),
      (t[13] = p),
      (t[14] = m),
      (t[15] = h),
      (t[16] = b))
    : (b = t[16]);
  let S;
  return (
    t[17] !== v || t[18] !== b
      ? ((S = (0, $.jsxs)(`div`, {
          className: `group/pdf-preview relative`,
          children: [v, b],
        })),
        (t[17] = v),
        (t[18] = b),
        (t[19] = S))
      : (S = t[19]),
    S
  );
}
function bn() {
  let e = (0, Sn.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(y, {
          children: (0, $.jsx)(o, {
            id: `codex.diffView.pdfPreviewError`,
            defaultMessage: `Unable to render PDF preview`,
            description: `Placeholder text when PDF content cannot be rendered`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function xn(e) {
  return e
    ? e.kind === `git`
      ? `${e.kind}:${e.hostId}:${e.cwd}:${e.ref}:${e.path}`
      : `${e.kind}:${e.hostId}:${e.path}`
    : `none`;
}
var Sn, Cn, $, wn;
function Tn() {
  return (Tn = e(() => {
    ((Sn = _()),
      f(),
      (Cn = h()),
      s(),
      it(),
      cn(),
      T(),
      b(),
      S(),
      p(),
      fn(),
      re(),
      A(),
      ie(),
      _n(),
      ($ = g()),
      (wn = new URL(
        `` + new URL(`pdf.worker.min-46513d3652c6.mjs`, import.meta.url).href,
        `` + import.meta.url,
      ).toString()),
      ee.workerSrc !== wn && (ee.workerSrc = wn));
  }))();
}
Tn();
export { vn as PdfPreviewDiff };
//# sourceMappingURL=pdf-preview-diff-db1ad075c380.js.map
