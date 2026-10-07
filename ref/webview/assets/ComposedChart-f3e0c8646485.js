import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FQt as n,
  Hcn as r,
  Qcn as i,
  Ucn as a,
  Xun as o,
  Yun as s,
  cfn as c,
  cun as l,
  kAt as u,
  lW as d,
  uun as f,
} from "./app-shared-122c56612a72.js";
import {
  a as p,
  i as m,
  n as h,
  o as g,
  r as _,
  t as v,
} from "./eventemitter3-986a2a9a95e1.js";
import { n as y, t as b } from "./path-3b8129ebc7ff.js";
import { t as x } from "./constant-363a14bf6d8f.js";
import {
  a as S,
  c as C,
  d as w,
  f as T,
  m as ee,
  p as E,
} from "./math-de3a0e0db4e2.js";
import { n as te, t as ne } from "./linear-51abf1a86c3b.js";
import { n as re, t as ie } from "./line-5171f1d885cc.js";
import { n as ae, t as oe } from "./area-76377dfd01aa.js";
import {
  a as se,
  b as ce,
  c as le,
  d as ue,
  f as de,
  h as fe,
  i as pe,
  l as me,
  m as he,
  n as ge,
  o as _e,
  r as ve,
  s as ye,
  t as be,
  u as xe,
  v as Se,
  y as Ce,
} from "./step-cc59eba019a7.js";
import { n as we, r as Te, t as Ee } from "./monotone-68fb4f84bd88.js";
import {
  c as De,
  i as Oe,
  n as ke,
  o as Ae,
  r as je,
  t as Me,
} from "./expand-f3906952405c.js";
import {
  a as Ne,
  d as Pe,
  g as Fe,
  h as Ie,
  i as Le,
  l as Re,
  m as ze,
  n as Be,
  o as Ve,
  p as He,
  r as Ue,
} from "./redux-toolkit.modern-ba209a7ecb4a.js";
import { ejt as We } from "./app-initial-69cd8dbddec5.js";
import { t as Ge } from "./with-selector-f51d80b6561f.js";
import { n as Ke } from "./noop-4d1a48b9db0c.js";
import { i as qe, n as Je, t as Ye } from "./react-redux-8835673e9568.js";
import { n as Xe, t as Ze } from "./tiny-invariant-b34bc475860a.js";
var Qe;
function $e() {
  return ($e = e(() => {
    (C(),
      (Qe = {
        draw(e, t) {
          let n = E(t / w);
          (e.moveTo(n, 0), e.arc(0, 0, n, 0, ee));
        },
      }));
  }))();
}
var et;
function tt() {
  return (tt = e(() => {
    (C(),
      (et = {
        draw(e, t) {
          let n = E(t / 5) / 2;
          (e.moveTo(-3 * n, -n),
            e.lineTo(-n, -n),
            e.lineTo(-n, -3 * n),
            e.lineTo(n, -3 * n),
            e.lineTo(n, -n),
            e.lineTo(3 * n, -n),
            e.lineTo(3 * n, n),
            e.lineTo(n, n),
            e.lineTo(n, 3 * n),
            e.lineTo(-n, 3 * n),
            e.lineTo(-n, n),
            e.lineTo(-3 * n, n),
            e.closePath());
        },
      }));
  }))();
}
var nt, rt, it;
function at() {
  return (at = e(() => {
    (C(),
      (nt = E(1 / 3)),
      (rt = nt * 2),
      (it = {
        draw(e, t) {
          let n = E(t / rt),
            r = n * nt;
          (e.moveTo(0, -n),
            e.lineTo(r, 0),
            e.lineTo(0, n),
            e.lineTo(-r, 0),
            e.closePath());
        },
      }));
  }))();
}
var ot;
function st() {
  return (st = e(() => {
    (C(),
      (ot = {
        draw(e, t) {
          let n = E(t),
            r = -n / 2;
          e.rect(r, r, n, n);
        },
      }));
  }))();
}
var ct, lt, ut, dt, ft;
function pt() {
  return (pt = e(() => {
    (C(),
      (ct = 0.8908130915292852),
      (lt = T(w / 10) / T((7 * w) / 10)),
      (ut = T(ee / 10) * lt),
      (dt = -S(ee / 10) * lt),
      (ft = {
        draw(e, t) {
          let n = E(t * ct),
            r = ut * n,
            i = dt * n;
          (e.moveTo(0, -n), e.lineTo(r, i));
          for (let t = 1; t < 5; ++t) {
            let a = (ee * t) / 5,
              o = S(a),
              s = T(a);
            (e.lineTo(s * n, -o * n), e.lineTo(o * r - s * i, s * r + o * i));
          }
          e.closePath();
        },
      }));
  }))();
}
var mt, ht;
function gt() {
  return (gt = e(() => {
    (C(),
      (mt = E(3)),
      (ht = {
        draw(e, t) {
          let n = -E(t / (mt * 3));
          (e.moveTo(0, n * 2),
            e.lineTo(-mt * n, -n),
            e.lineTo(mt * n, -n),
            e.closePath());
        },
      }));
  }))();
}
var _t, vt, yt, bt, xt;
function St() {
  return (St = e(() => {
    (C(),
      (_t = -0.5),
      (vt = E(3) / 2),
      (yt = 1 / E(12)),
      (bt = (yt / 2 + 1) * 3),
      (xt = {
        draw(e, t) {
          let n = E(t / bt),
            r = n / 2,
            i = n * yt,
            a = r,
            o = n * yt + n,
            s = -a,
            c = o;
          (e.moveTo(r, i),
            e.lineTo(a, o),
            e.lineTo(s, c),
            e.lineTo(_t * r - vt * i, vt * r + _t * i),
            e.lineTo(_t * a - vt * o, vt * a + _t * o),
            e.lineTo(_t * s - vt * c, vt * s + _t * c),
            e.lineTo(_t * r + vt * i, _t * i - vt * r),
            e.lineTo(_t * a + vt * o, _t * o - vt * a),
            e.lineTo(_t * s + vt * c, _t * c - vt * s),
            e.closePath());
        },
      }));
  }))();
}
function Ct(e, t) {
  let n = null,
    r = y(i);
  ((e = typeof e == `function` ? e : x(e || Qe)),
    (t = typeof t == `function` ? t : x(t === void 0 ? 64 : +t)));
  function i() {
    let i;
    if (
      ((n ||= i = r()),
      e.apply(this, arguments).draw(n, +t.apply(this, arguments)),
      i)
    )
      return ((n = null), i + `` || null);
  }
  return (
    (i.type = function (t) {
      return arguments.length
        ? ((e = typeof t == `function` ? t : x(t)), i)
        : e;
    }),
    (i.size = function (e) {
      return arguments.length
        ? ((t = typeof e == `function` ? e : x(+e)), i)
        : t;
    }),
    (i.context = function (e) {
      return arguments.length ? ((n = e ?? null), i) : n;
    }),
    i
  );
}
function wt() {
  return (wt = e(() => {
    (b(), $e());
  }))();
}
function D(e, t, n) {
  return O(e) && O(t) ? e + n * (t - e) : t;
}
function Tt(e, t, n) {
  if (e && e.length)
    return e.find(
      (e) => e && (typeof t == `function` ? t(e) : (0, Et.default)(e, t)) === n,
    );
}
var Et, Dt, Ot, kt, O, At, jt, Mt, Nt, Pt, Ft, It, k, Lt;
function A() {
  return (A = e(() => {
    ((Et = t(n())),
      (Dt = (e) => (e === 0 ? 0 : e > 0 ? 1 : -1)),
      (Ot = (e) => typeof e == `number` && e != +e),
      (kt = (e) => typeof e == `string` && e.indexOf(`%`) === e.length - 1),
      (O = (e) => (typeof e == `number` || e instanceof Number) && !Ot(e)),
      (At = (e) => O(e) || typeof e == `string`),
      (jt = 0),
      (Mt = (e) => {
        var t = ++jt;
        return `${e || ``}${t}`;
      }),
      (Nt = function (e, t) {
        var n =
            arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0,
          r = arguments.length > 3 && arguments[3] !== void 0 && arguments[3];
        if (!O(e) && typeof e != `string`) return n;
        var i;
        if (kt(e)) {
          if (t == null) return n;
          var a = e.indexOf(`%`);
          i = (t * parseFloat(e.slice(0, a))) / 100;
        } else i = +e;
        return (Ot(i) && (i = n), r && t != null && i > t && (i = t), i);
      }),
      (Pt = (e) => {
        if (!Array.isArray(e)) return !1;
        for (var t = e.length, n = {}, r = 0; r < t; r++)
          if (!n[e[r]]) n[e[r]] = !0;
          else return !0;
        return !1;
      }),
      (Ft = (e, t) => (O(e) && O(t) ? (n) => e + n * (t - e) : () => t)),
      (It = (e) => {
        if (!e || !e.length) return null;
        for (
          var t = e.length,
            n = 0,
            r = 0,
            i = 0,
            a = 0,
            o = 1 / 0,
            s = -1 / 0,
            c = 0,
            l = 0,
            u = 0;
          u < t;
          u++
        )
          ((c = e[u].cx || 0),
            (l = e[u].cy || 0),
            (n += c),
            (r += l),
            (i += c * l),
            (a += c * c),
            (o = Math.min(o, c)),
            (s = Math.max(s, c)));
        var d = t * a === n * n ? 0 : (t * i - n * r) / (t * a - n * n);
        return { xmin: o, xmax: s, a: d, b: (r - d * n) / t };
      }),
      (k = (e) => e == null),
      (Lt = (e) => (k(e) ? e : `${e.charAt(0).toUpperCase()}${e.slice(1)}`)));
  }))();
}
function Rt(e) {
  return typeof e == `string` && zt.includes(e);
}
var zt;
function Bt() {
  return (Bt = e(() => {
    zt =
      `dangerouslySetInnerHTML.onCopy.onCopyCapture.onCut.onCutCapture.onPaste.onPasteCapture.onCompositionEnd.onCompositionEndCapture.onCompositionStart.onCompositionStartCapture.onCompositionUpdate.onCompositionUpdateCapture.onFocus.onFocusCapture.onBlur.onBlurCapture.onChange.onChangeCapture.onBeforeInput.onBeforeInputCapture.onInput.onInputCapture.onReset.onResetCapture.onSubmit.onSubmitCapture.onInvalid.onInvalidCapture.onLoad.onLoadCapture.onError.onErrorCapture.onKeyDown.onKeyDownCapture.onKeyPress.onKeyPressCapture.onKeyUp.onKeyUpCapture.onAbort.onAbortCapture.onCanPlay.onCanPlayCapture.onCanPlayThrough.onCanPlayThroughCapture.onDurationChange.onDurationChangeCapture.onEmptied.onEmptiedCapture.onEncrypted.onEncryptedCapture.onEnded.onEndedCapture.onLoadedData.onLoadedDataCapture.onLoadedMetadata.onLoadedMetadataCapture.onLoadStart.onLoadStartCapture.onPause.onPauseCapture.onPlay.onPlayCapture.onPlaying.onPlayingCapture.onProgress.onProgressCapture.onRateChange.onRateChangeCapture.onSeeked.onSeekedCapture.onSeeking.onSeekingCapture.onStalled.onStalledCapture.onSuspend.onSuspendCapture.onTimeUpdate.onTimeUpdateCapture.onVolumeChange.onVolumeChangeCapture.onWaiting.onWaitingCapture.onAuxClick.onAuxClickCapture.onClick.onClickCapture.onContextMenu.onContextMenuCapture.onDoubleClick.onDoubleClickCapture.onDrag.onDragCapture.onDragEnd.onDragEndCapture.onDragEnter.onDragEnterCapture.onDragExit.onDragExitCapture.onDragLeave.onDragLeaveCapture.onDragOver.onDragOverCapture.onDragStart.onDragStartCapture.onDrop.onDropCapture.onMouseDown.onMouseDownCapture.onMouseEnter.onMouseLeave.onMouseMove.onMouseMoveCapture.onMouseOut.onMouseOutCapture.onMouseOver.onMouseOverCapture.onMouseUp.onMouseUpCapture.onSelect.onSelectCapture.onTouchCancel.onTouchCancelCapture.onTouchEnd.onTouchEndCapture.onTouchMove.onTouchMoveCapture.onTouchStart.onTouchStartCapture.onPointerDown.onPointerDownCapture.onPointerMove.onPointerMoveCapture.onPointerUp.onPointerUpCapture.onPointerCancel.onPointerCancelCapture.onPointerEnter.onPointerEnterCapture.onPointerLeave.onPointerLeaveCapture.onPointerOver.onPointerOverCapture.onPointerOut.onPointerOutCapture.onGotPointerCapture.onGotPointerCaptureCapture.onLostPointerCapture.onLostPointerCaptureCapture.onScroll.onScrollCapture.onWheel.onWheelCapture.onAnimationStart.onAnimationStartCapture.onAnimationEnd.onAnimationEndCapture.onAnimationIteration.onAnimationIterationCapture.onTransitionEnd.onTransitionEndCapture`.split(
        `.`,
      );
  }))();
}
var Vt, Ht, Ut, Wt, Gt, Kt, qt;
function Jt() {
  return (Jt = e(() => {
    ((Vt = c()),
      Bt(),
      (Ht = [`viewBox`, `children`]),
      (Ut = [`points`, `pathLength`]),
      (Wt = { svg: Ht, polygon: Ut, polyline: Ut }),
      (Gt = (e, t) => {
        if (!e || typeof e == `function` || typeof e == `boolean`) return null;
        var n = e;
        if (
          ((0, Vt.isValidElement)(e) && (n = e.props),
          typeof n != `object` && typeof n != `function`)
        )
          return null;
        var r = {};
        return (
          Object.keys(n).forEach((e) => {
            Rt(e) && (r[e] = t || ((t) => n[e](n, t)));
          }),
          r
        );
      }),
      (Kt = (e, t, n) => (r) => (e(t, n, r), null)),
      (qt = (e, t, n) => {
        if (e === null || (typeof e != `object` && typeof e != `function`))
          return null;
        var r = null;
        return (
          Object.keys(e).forEach((i) => {
            var a = e[i];
            Rt(i) &&
              typeof a == `function` &&
              ((r ||= {}), (r[i] = Kt(a, t, n)));
          }),
          r
        );
      }));
  }))();
}
function Yt(e) {
  return typeof e == `string` && Zt.includes(e);
}
function Xt(e) {
  var t = Object.entries(e).filter((e) => {
    var [t] = e;
    return Yt(t);
  });
  return Object.fromEntries(t);
}
var Zt;
function Qt() {
  return (Qt = e(() => {
    Zt =
      `aria-activedescendant.aria-atomic.aria-autocomplete.aria-busy.aria-checked.aria-colcount.aria-colindex.aria-colspan.aria-controls.aria-current.aria-describedby.aria-details.aria-disabled.aria-errormessage.aria-expanded.aria-flowto.aria-haspopup.aria-hidden.aria-invalid.aria-keyshortcuts.aria-label.aria-labelledby.aria-level.aria-live.aria-modal.aria-multiline.aria-multiselectable.aria-orientation.aria-owns.aria-placeholder.aria-posinset.aria-pressed.aria-readonly.aria-relevant.aria-required.aria-roledescription.aria-rowcount.aria-rowindex.aria-rowspan.aria-selected.aria-setsize.aria-sort.aria-valuemax.aria-valuemin.aria-valuenow.aria-valuetext.className.color.height.id.lang.max.media.method.min.name.style.target.width.role.tabIndex.accentHeight.accumulate.additive.alignmentBaseline.allowReorder.alphabetic.amplitude.arabicForm.ascent.attributeName.attributeType.autoReverse.azimuth.baseFrequency.baselineShift.baseProfile.bbox.begin.bias.by.calcMode.capHeight.clip.clipPath.clipPathUnits.clipRule.colorInterpolation.colorInterpolationFilters.colorProfile.colorRendering.contentScriptType.contentStyleType.cursor.cx.cy.d.decelerate.descent.diffuseConstant.direction.display.divisor.dominantBaseline.dur.dx.dy.edgeMode.elevation.enableBackground.end.exponent.externalResourcesRequired.fill.fillOpacity.fillRule.filter.filterRes.filterUnits.floodColor.floodOpacity.focusable.fontFamily.fontSize.fontSizeAdjust.fontStretch.fontStyle.fontVariant.fontWeight.format.from.fx.fy.g1.g2.glyphName.glyphOrientationHorizontal.glyphOrientationVertical.glyphRef.gradientTransform.gradientUnits.hanging.horizAdvX.horizOriginX.href.ideographic.imageRendering.in2.in.intercept.k1.k2.k3.k4.k.kernelMatrix.kernelUnitLength.kerning.keyPoints.keySplines.keyTimes.lengthAdjust.letterSpacing.lightingColor.limitingConeAngle.local.markerEnd.markerHeight.markerMid.markerStart.markerUnits.markerWidth.mask.maskContentUnits.maskUnits.mathematical.mode.numOctaves.offset.opacity.operator.order.orient.orientation.origin.overflow.overlinePosition.overlineThickness.paintOrder.panose1.pathLength.patternContentUnits.patternTransform.patternUnits.pointerEvents.pointsAtX.pointsAtY.pointsAtZ.preserveAlpha.preserveAspectRatio.primitiveUnits.r.radius.refX.refY.renderingIntent.repeatCount.repeatDur.requiredExtensions.requiredFeatures.restart.result.rotate.rx.ry.seed.shapeRendering.slope.spacing.specularConstant.specularExponent.speed.spreadMethod.startOffset.stdDeviation.stemh.stemv.stitchTiles.stopColor.stopOpacity.strikethroughPosition.strikethroughThickness.string.stroke.strokeDasharray.strokeDashoffset.strokeLinecap.strokeLinejoin.strokeMiterlimit.strokeOpacity.strokeWidth.surfaceScale.systemLanguage.tableValues.targetX.targetY.textAnchor.textDecoration.textLength.textRendering.to.transform.u1.u2.underlinePosition.underlineThickness.unicode.unicodeBidi.unicodeRange.unitsPerEm.vAlphabetic.values.vectorEffect.version.vertAdvY.vertOriginX.vertOriginY.vHanging.vIdeographic.viewTarget.visibility.vMathematical.widths.wordSpacing.writingMode.x1.x2.x.xChannelSelector.xHeight.xlinkActuate.xlinkArcrole.xlinkHref.xlinkRole.xlinkShow.xlinkTitle.xlinkType.xmlBase.xmlLang.xmlns.xmlnsXlink.xmlSpace.y1.y2.y.yChannelSelector.z.zoomAndPan.ref.key.angle`.split(
        `.`,
      );
  }))();
}
function $t(e, t) {
  var n = [],
    r = [];
  return (
    (r = Array.isArray(t) ? t.map((e) => rn(e)) : [rn(t)]),
    sn(e).forEach((e) => {
      var t =
        (0, en.default)(e, `type.displayName`) ||
        (0, en.default)(e, `type.name`);
      r.indexOf(t) !== -1 && n.push(e);
    }),
    n
  );
}
var en, tn, nn, rn, an, on, sn, cn, ln, j;
function M() {
  return (M = e(() => {
    ((en = t(n())),
      (tn = c()),
      (nn = qe()),
      A(),
      Jt(),
      Bt(),
      Qt(),
      (rn = (e) =>
        typeof e == `string`
          ? e
          : e
            ? e.displayName || e.name || `Component`
            : ``),
      (an = null),
      (on = null),
      (sn = (e) => {
        if (e === an && Array.isArray(on)) return on;
        var t = [];
        return (
          tn.Children.forEach(e, (e) => {
            k(e) ||
              ((0, nn.isFragment)(e)
                ? (t = t.concat(sn(e.props.children)))
                : t.push(e));
          }),
          (on = t),
          (an = e),
          t
        );
      }),
      (cn = (e) =>
        e && typeof e == `object` && `clipDot` in e ? !!e.clipDot : !0),
      (ln = (e, t, n, r) => {
        if (typeof t == `symbol` || typeof t == `number`) return !0;
        var i = (r && Wt?.[r]) ?? [],
          a = t.startsWith(`data-`),
          o = typeof e != `function` && ((!!r && i.includes(t)) || Yt(t)),
          s = !!n && Rt(t);
        return a || o || s;
      }),
      (j = (e, t, n) => {
        if (!e || typeof e == `function` || typeof e == `boolean`) return null;
        var r = e;
        if (
          ((0, tn.isValidElement)(e) && (r = e.props),
          typeof r != `object` && typeof r != `function`)
        )
          return null;
        var i = {};
        return (
          Object.keys(r).forEach((e) => {
            ln(r?.[e], e, t, n) && (i[e] = r[e]);
          }),
          i
        );
      }));
  }))();
}
function un() {
  return (
    (un = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    un.apply(null, arguments)
  );
}
function dn(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = fn(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function fn(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var pn, mn, hn, gn;
function _n() {
  return (_n = e(() => {
    ((pn = t(c())),
      (mn = c()),
      a(),
      M(),
      (hn = [
        `children`,
        `width`,
        `height`,
        `viewBox`,
        `className`,
        `style`,
        `title`,
        `desc`,
      ]),
      (gn = (0, mn.forwardRef)((e, t) => {
        var {
            children: n,
            width: i,
            height: a,
            viewBox: o,
            className: s,
            style: c,
            title: l,
            desc: u,
          } = e,
          d = dn(e, hn),
          f = o || { width: i, height: a, x: 0, y: 0 },
          p = r(`recharts-surface`, s);
        return pn.createElement(
          `svg`,
          un({}, j(d, !0, `svg`), {
            className: p,
            width: i,
            height: a,
            style: c,
            viewBox: `${f.x} ${f.y} ${f.width} ${f.height}`,
            ref: t,
          }),
          pn.createElement(`title`, null, l),
          pn.createElement(`desc`, null, u),
          n,
        );
      })));
  }))();
}
function vn() {
  return (
    (vn = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    vn.apply(null, arguments)
  );
}
function yn(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = bn(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function bn(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var xn, Sn, N;
function Cn() {
  return (Cn = e(() => {
    ((xn = t(c())),
      a(),
      M(),
      (Sn = [`children`, `className`]),
      (N = xn.forwardRef((e, t) => {
        var { children: n, className: i } = e,
          a = yn(e, Sn),
          o = r(`recharts-layer`, i);
        return xn.createElement(
          `g`,
          vn({ className: o }, j(a, !0), { ref: t }),
          n,
        );
      })));
  }))();
}
var wn, Tn, En;
function Dn() {
  return (Dn = e(() => {
    ((wn = c()),
      (Tn = (0, wn.createContext)(null)),
      (En = () => (0, wn.useContext)(Tn)));
  }))();
}
function On() {
  return (
    (On = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    On.apply(null, arguments)
  );
}
function kn(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function An(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? kn(Object(n), !0).forEach(function (t) {
          jn(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : kn(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function jn(e, t, n) {
  return (
    (t = Mn(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Mn(e) {
  var t = Nn(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Nn(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Pn(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Fn(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Fn(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var In, Ln, Rn, zn, Bn, Vn, Hn, Un;
function Wn() {
  return (Wn = e(() => {
    ((In = t(c())),
      wt(),
      $e(),
      tt(),
      at(),
      st(),
      pt(),
      gt(),
      St(),
      a(),
      M(),
      A(),
      (Ln = [`type`, `size`, `sizeType`]),
      (Rn = {
        symbolCircle: Qe,
        symbolCross: et,
        symbolDiamond: it,
        symbolSquare: ot,
        symbolStar: ft,
        symbolTriangle: ht,
        symbolWye: xt,
      }),
      (zn = Math.PI / 180),
      (Bn = (e) => Rn[`symbol${Lt(e)}`] || Qe),
      (Vn = (e, t, n) => {
        if (t === `area`) return e;
        switch (n) {
          case `cross`:
            return (5 * e * e) / 9;
          case `diamond`:
            return (0.5 * e * e) / Math.sqrt(3);
          case `square`:
            return e * e;
          case `star`:
            var r = 18 * zn;
            return (
              1.25 * e * e * (Math.tan(r) - Math.tan(r * 2) * Math.tan(r) ** 2)
            );
          case `triangle`:
            return (Math.sqrt(3) * e * e) / 4;
          case `wye`:
            return ((21 - 10 * Math.sqrt(3)) * e * e) / 8;
          default:
            return (Math.PI * e * e) / 4;
        }
      }),
      (Hn = (e, t) => {
        Rn[`symbol${Lt(e)}`] = t;
      }),
      (Un = (e) => {
        var { type: t = `circle`, size: n = 64, sizeType: i = `area` } = e,
          a = An(An({}, Pn(e, Ln)), {}, { type: t, size: n, sizeType: i }),
          o = `circle`;
        typeof t == `string` && (o = t);
        var s = () => {
            var e = Bn(o);
            return Ct()
              .type(e)
              .size(Vn(n, i, o))();
          },
          { className: c, cx: l, cy: u } = a,
          d = j(a, !0);
        return l === +l && u === +u && n === +n
          ? In.createElement(
              `path`,
              On({}, d, {
                className: r(`recharts-symbols`, c),
                transform: `translate(${l}, ${u})`,
                d: s(),
              }),
            )
          : null;
      }),
      (Un.registerSymbol = Hn));
  }))();
}
function Gn() {
  return (
    (Gn = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Gn.apply(null, arguments)
  );
}
function Kn(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function qn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Kn(Object(n), !0).forEach(function (t) {
          Jn(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Kn(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Jn(e, t, n) {
  return (
    (t = Yn(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Yn(e) {
  var t = Xn(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Xn(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Zn, Qn, $n, er;
function tr() {
  return (tr = e(() => {
    ((Zn = t(c())),
      (Qn = c()),
      a(),
      _n(),
      Wn(),
      Jt(),
      ($n = 32),
      (er = class extends Qn.PureComponent {
        renderIcon(e, t) {
          var { inactiveColor: n } = this.props,
            r = $n / 2,
            i = $n / 6,
            a = $n / 3,
            o = e.inactive ? n : e.color,
            s = t ?? e.type;
          if (s === `none`) return null;
          if (s === `plainline`)
            return Zn.createElement(`line`, {
              strokeWidth: 4,
              fill: `none`,
              stroke: o,
              strokeDasharray: e.payload.strokeDasharray,
              x1: 0,
              y1: r,
              x2: $n,
              y2: r,
              className: `recharts-legend-icon`,
            });
          if (s === `line`)
            return Zn.createElement(`path`, {
              strokeWidth: 4,
              fill: `none`,
              stroke: o,
              d: `M0,${r}h${a}
            A${i},${i},0,1,1,${2 * a},${r}
            H${$n}M${2 * a},${r}
            A${i},${i},0,1,1,${a},${r}`,
              className: `recharts-legend-icon`,
            });
          if (s === `rect`)
            return Zn.createElement(`path`, {
              stroke: `none`,
              fill: o,
              d: `M0,${$n / 8}h${$n}v${($n * 3) / 4}h${-$n}z`,
              className: `recharts-legend-icon`,
            });
          if (Zn.isValidElement(e.legendIcon)) {
            var c = qn({}, e);
            return (delete c.legendIcon, Zn.cloneElement(e.legendIcon, c));
          }
          return Zn.createElement(Un, {
            fill: o,
            cx: r,
            cy: r,
            size: $n,
            sizeType: `diameter`,
            type: s,
          });
        }
        renderItems() {
          var {
              payload: e,
              iconSize: t,
              layout: n,
              formatter: i,
              inactiveColor: a,
              iconType: o,
            } = this.props,
            s = { x: 0, y: 0, width: $n, height: $n },
            c = {
              display: n === `horizontal` ? `inline-block` : `block`,
              marginRight: 10,
            },
            l = {
              display: `inline-block`,
              verticalAlign: `middle`,
              marginRight: 4,
            };
          return e.map((e, n) => {
            var u = e.formatter || i,
              d = r({
                "recharts-legend-item": !0,
                [`legend-item-${n}`]: !0,
                inactive: e.inactive,
              });
            if (e.type === `none`) return null;
            var f = e.inactive ? a : e.color,
              p = u ? u(e.value, e, n) : e.value;
            return Zn.createElement(
              `li`,
              Gn(
                { className: d, style: c, key: `legend-item-${n}` },
                qt(this.props, e, n),
              ),
              Zn.createElement(
                gn,
                {
                  width: t,
                  height: t,
                  viewBox: s,
                  style: l,
                  "aria-label": `${p} legend icon`,
                },
                this.renderIcon(e, o),
              ),
              Zn.createElement(
                `span`,
                { className: `recharts-legend-item-text`, style: { color: f } },
                p,
              ),
            );
          });
        }
        render() {
          var { payload: e, layout: t, align: n } = this.props;
          if (!e || !e.length) return null;
          var r = {
            padding: 0,
            margin: 0,
            textAlign: t === `horizontal` ? n : `left`,
          };
          return Zn.createElement(
            `ul`,
            { className: `recharts-default-legend`, style: r },
            this.renderItems(),
          );
        }
      }),
      Jn(er, `displayName`, `Legend`),
      Jn(er, `defaultProps`, {
        align: `center`,
        iconSize: 14,
        inactiveColor: `#ccc`,
        layout: `horizontal`,
        verticalAlign: `middle`,
      }));
  }))();
}
function nr(e, t, n) {
  return t === !0
    ? (0, rr.default)(e, n)
    : typeof t == `function`
      ? (0, rr.default)(e, t)
      : e;
}
var rr;
function ir() {
  return (ir = e(() => {
    rr = t(u());
  }))();
}
var ar, or;
function sr() {
  return (sr = e(() => {
    ((ar = c()), (or = (0, ar.createContext)(null)));
  }))();
}
function P(e) {
  var t = (0, lr.useContext)(or);
  return (0, cr.useSyncExternalStoreWithSelector)(
    t ? t.subscription.addNestedSub : fr,
    t ? t.store.getState : dr,
    t ? t.store.getState : dr,
    t ? e : dr,
    pr,
  );
}
var cr, lr, ur, F, dr, fr, pr;
function I() {
  return (I = e(() => {
    ((cr = Ge()),
      (lr = c()),
      sr(),
      (ur = (e) => e),
      (F = () => {
        var e = (0, lr.useContext)(or);
        return e ? e.store.dispatch : ur;
      }),
      (dr = () => {}),
      (fr = () => dr),
      (pr = (e, t) => e === t));
  }))();
}
function mr(e, t = `expected a function, instead received ${typeof e}`) {
  if (typeof e != `function`) throw TypeError(t);
}
function hr(e, t = `expected an object, instead received ${typeof e}`) {
  if (typeof e != `object`) throw TypeError(t);
}
function gr(
  e,
  t = `expected all items to be functions, instead received the following types: `,
) {
  if (!e.every((e) => typeof e == `function`)) {
    let n = e
      .map((e) =>
        typeof e == `function` ? `function ${e.name || `unnamed`}()` : typeof e,
      )
      .join(`, `);
    throw TypeError(`${t}[${n}]`);
  }
}
function _r(e) {
  let t = Array.isArray(e[0]) ? e[0] : e;
  return (
    gr(
      t,
      `createSelector expects all input-selectors to be functions, but received the following types: `,
    ),
    t
  );
}
function vr(e, t) {
  let n = [],
    { length: r } = e;
  for (let i = 0; i < r; i++) n.push(e[i].apply(null, t));
  return n;
}
function yr() {
  return { s: Tr, v: void 0, o: null, p: null };
}
function br(e, t = {}) {
  let n = yr(),
    { resultEqualityCheck: r } = t,
    i,
    a = 0;
  function o() {
    let t = n,
      { length: o } = arguments;
    for (let e = 0, n = o; e < n; e++) {
      let n = arguments[e];
      if (typeof n == `function` || (typeof n == `object` && n)) {
        let e = t.o;
        e === null && (t.o = e = new WeakMap());
        let r = e.get(n);
        r === void 0 ? ((t = yr()), e.set(n, t)) : (t = r);
      } else {
        let e = t.p;
        e === null && (t.p = e = new Map());
        let r = e.get(n);
        r === void 0 ? ((t = yr()), e.set(n, t)) : (t = r);
      }
    }
    let s = t,
      c;
    if (t.s === Er) c = t.v;
    else if (((c = e.apply(null, arguments)), a++, r)) {
      let e = i?.deref?.() ?? i;
      (e != null && r(e, c) && ((c = e), a !== 0 && a--),
        (i =
          (typeof c == `object` && c) || typeof c == `function`
            ? new wr(c)
            : c));
    }
    return ((s.s = Er), (s.v = c), c);
  }
  return (
    (o.clearCache = () => {
      ((n = yr()), o.resetResultsCount());
    }),
    (o.resultsCount = () => a),
    (o.resetResultsCount = () => {
      a = 0;
    }),
    o
  );
}
function xr(e, ...t) {
  let n = typeof e == `function` ? { memoize: e, memoizeOptions: t } : e,
    r = (...e) => {
      let t = 0,
        r = 0,
        i,
        a = {},
        o = e.pop();
      (typeof o == `object` && ((a = o), (o = e.pop())),
        mr(
          o,
          `createSelector expects an output function after the inputs, but received: [${typeof o}]`,
        ));
      let {
          memoize: s,
          memoizeOptions: c = [],
          argsMemoize: l = br,
          argsMemoizeOptions: u = [],
          devModeChecks: d = {},
        } = { ...n, ...a },
        f = Sr(c),
        p = Sr(u),
        m = _r(e),
        h = s(
          function () {
            return (t++, o.apply(null, arguments));
          },
          ...f,
        ),
        g = l(
          function () {
            r++;
            let e = vr(m, arguments);
            return ((i = h.apply(null, e)), i);
          },
          ...p,
        );
      return Object.assign(g, {
        resultFunc: o,
        memoizedResultFunc: h,
        dependencies: m,
        dependencyRecomputations: () => r,
        resetDependencyRecomputations: () => {
          r = 0;
        },
        lastResult: () => i,
        recomputations: () => t,
        resetRecomputations: () => {
          t = 0;
        },
        memoize: s,
        argsMemoize: l,
      });
    };
  return (Object.assign(r, { withTypes: () => r }), r);
}
var Sr, Cr, wr, Tr, Er, L, Dr;
function R() {
  return (R = e(() => {
    ((Sr = (e) => (Array.isArray(e) ? e : [e])),
      (Cr = class {
        constructor(e) {
          this.value = e;
        }
        deref() {
          return this.value;
        }
      }),
      (wr = typeof WeakRef < `u` ? WeakRef : Cr),
      (Tr = 0),
      (Er = 1),
      (L = xr(br)),
      (Dr = Object.assign(
        (e, t = L) => {
          hr(
            e,
            `createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`,
          );
          let n = Object.keys(e);
          return t(
            n.map((t) => e[t]),
            (...e) => e.reduce((e, t, r) => ((e[n[r]] = t), e), {}),
          );
        },
        { withTypes: () => Dr },
      )));
  }))();
}
var Or, kr, Ar, jr, Mr;
function Nr() {
  return (Nr = e(() => {
    (R(),
      (Or = t(d())),
      (kr = (e) => e.legend.settings),
      (Ar = (e) => e.legend.size),
      (jr = (e) => e.legend.payload),
      (Mr = L([jr, kr], (e, t) => {
        var { itemSorter: n } = t,
          r = e.flat(1);
        return n ? (0, Or.default)(r, n) : r;
      })));
  }))();
}
function Pr() {
  return P(Mr);
}
function Fr() {
  return (Fr = e(() => {
    (I(), Nr());
  }))();
}
function Ir() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
    [t, n] = (0, Lr.useState)({ height: 0, left: 0, top: 0, width: 0 });
  return [
    t,
    (0, Lr.useCallback)(
      (e) => {
        if (e != null) {
          var r = e.getBoundingClientRect(),
            i = { height: r.height, left: r.left, top: r.top, width: r.width };
          (Math.abs(i.height - t.height) > Rr ||
            Math.abs(i.left - t.left) > Rr ||
            Math.abs(i.top - t.top) > Rr ||
            Math.abs(i.width - t.width) > Rr) &&
            n({ height: i.height, left: i.left, top: i.top, width: i.width });
        }
      },
      [t.width, t.height, t.top, t.left, ...e],
    ),
  ];
}
var Lr, Rr;
function zr() {
  return (zr = e(() => {
    ((Lr = c()), (Rr = 1));
  }))();
}
var Br, Vr, Hr, Ur, Wr, Gr;
function Kr() {
  return (Kr = e(() => {
    (Ve(),
      (Br = Ne({
        name: `chartLayout`,
        initialState: {
          layoutType: `horizontal`,
          width: 0,
          height: 0,
          margin: { top: 5, right: 5, bottom: 5, left: 5 },
          scale: 1,
        },
        reducers: {
          setLayout(e, t) {
            e.layoutType = t.payload;
          },
          setChartSize(e, t) {
            ((e.width = t.payload.width), (e.height = t.payload.height));
          },
          setMargin(e, t) {
            ((e.margin.top = t.payload.top ?? 0),
              (e.margin.right = t.payload.right ?? 0),
              (e.margin.bottom = t.payload.bottom ?? 0),
              (e.margin.left = t.payload.left ?? 0));
          },
          setScale(e, t) {
            e.scale = t.payload;
          },
        },
      })),
      ({
        setMargin: Vr,
        setLayout: Hr,
        setChartSize: Ur,
        setScale: Wr,
      } = Br.actions),
      (Gr = Br.reducer));
  }))();
}
function qr(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Jr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? qr(Object(n), !0).forEach(function (t) {
          Yr(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : qr(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Yr(e, t, n) {
  return (
    (t = Xr(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Xr(e) {
  var t = Zr(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Zr(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Qr, $r, z, ei, ti, ni, ri, ii, ai;
function oi() {
  return (oi = e(() => {
    (c(),
      (Qr = Math.PI / 180),
      ($r = (e) => (e * 180) / Math.PI),
      (z = (e, t, n, r) => ({
        x: e + Math.cos(-Qr * r) * n,
        y: t + Math.sin(-Qr * r) * n,
      })),
      (ei = function (e, t) {
        var n =
          arguments.length > 2 && arguments[2] !== void 0
            ? arguments[2]
            : {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
                width: 0,
                height: 0,
                brushBottom: 0,
              };
        return (
          Math.min(
            Math.abs(e - (n.left || 0) - (n.right || 0)),
            Math.abs(t - (n.top || 0) - (n.bottom || 0)),
          ) / 2
        );
      }),
      (ti = (e, t) => {
        var { x: n, y: r } = e,
          { x: i, y: a } = t;
        return Math.sqrt((n - i) ** 2 + (r - a) ** 2);
      }),
      (ni = (e, t) => {
        var { x: n, y: r } = e,
          { cx: i, cy: a } = t,
          o = ti({ x: n, y: r }, { x: i, y: a });
        if (o <= 0) return { radius: o, angle: 0 };
        var s = (n - i) / o,
          c = Math.acos(s);
        return (
          r > a && (c = 2 * Math.PI - c),
          { radius: o, angle: $r(c), angleInRadian: c }
        );
      }),
      (ri = (e) => {
        var { startAngle: t, endAngle: n } = e,
          r = Math.floor(t / 360),
          i = Math.floor(n / 360),
          a = Math.min(r, i);
        return { startAngle: t - a * 360, endAngle: n - a * 360 };
      }),
      (ii = (e, t) => {
        var { startAngle: n, endAngle: r } = t,
          i = Math.floor(n / 360),
          a = Math.floor(r / 360);
        return e + Math.min(i, a) * 360;
      }),
      (ai = (e, t) => {
        var { x: n, y: r } = e,
          { radius: i, angle: a } = ni({ x: n, y: r }, t),
          { innerRadius: o, outerRadius: s } = t;
        if (i < o || i > s || i === 0) return null;
        var { startAngle: c, endAngle: l } = ri(t),
          u = a,
          d;
        if (c <= l) {
          for (; u > l; ) u -= 360;
          for (; u < c; ) u += 360;
          d = u >= c && u <= l;
        } else {
          for (; u > c; ) u -= 360;
          for (; u < l; ) u += 360;
          d = u >= l && u <= c;
        }
        return d ? Jr(Jr({}, t), {}, { radius: i, angle: ii(u, t) }) : null;
      }));
  }))();
}
function si(e, t, n) {
  return Array.isArray(e) && e && t + n !== 0 ? e.slice(t, n + 1) : e;
}
function ci(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function li(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ci(Object(n), !0).forEach(function (t) {
          ui(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ci(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ui(e, t, n) {
  return (
    (t = di(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function di(e) {
  var t = fi(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function fi(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function B(e, t, n) {
  return k(e) || k(t)
    ? n
    : At(t)
      ? (0, yi.default)(e, t, n)
      : typeof t == `function`
        ? t(e)
        : n;
}
function pi(e) {
  return e == null ? void 0 : String(e);
}
function mi(e) {
  var { axis: t, ticks: n, bandSize: r, entry: i, index: a, dataKey: o } = e;
  if (t.type === `category`) {
    if (!t.allowDuplicatedCategory && t.dataKey && !k(i[t.dataKey])) {
      var s = Tt(n, `value`, i[t.dataKey]);
      if (s) return s.coordinate + r / 2;
    }
    return n[a] ? n[a].coordinate + r / 2 : null;
  }
  var c = B(i, k(o) ? t.dataKey : o);
  return k(c) ? null : t.scale(c);
}
function hi(e) {
  var {
    tooltipEntrySettings: t,
    dataKey: n,
    payload: r,
    value: i,
    name: a,
  } = e;
  return li(li({}, t), {}, { dataKey: n, payload: r, value: i, name: a });
}
function gi(e, t) {
  if (e) return String(e);
  if (typeof t == `string`) return t;
}
function _i(e, t, n, r, i) {
  return n === `horizontal` || n === `vertical`
    ? e >= i.left &&
      e <= i.left + i.width &&
      t >= i.top &&
      t <= i.top + i.height
      ? { x: e, y: t }
      : null
    : r
      ? ai({ x: e, y: t }, r)
      : null;
}
var vi,
  yi,
  bi,
  xi,
  Si,
  Ci,
  wi,
  Ti,
  Ei,
  Di,
  Oi,
  ki,
  Ai,
  ji,
  Mi,
  Ni,
  Pi,
  Fi,
  Ii,
  Li,
  Ri,
  zi,
  Bi,
  Vi;
function V() {
  return (V = e(() => {
    ((vi = t(d())),
      (yi = t(n())),
      je(),
      ke(),
      Ie(),
      He(),
      A(),
      oi(),
      (bi = (e, t, n, r, i) => {
        var a = -1,
          o = t?.length ?? 0;
        if (o <= 1 || e == null) return 0;
        if (
          r === `angleAxis` &&
          i != null &&
          Math.abs(Math.abs(i[1] - i[0]) - 360) <= 1e-6
        )
          for (var s = 0; s < o; s++) {
            var c = s > 0 ? n[s - 1].coordinate : n[o - 1].coordinate,
              l = n[s].coordinate,
              u = s >= o - 1 ? n[0].coordinate : n[s + 1].coordinate,
              d = void 0;
            if (Dt(l - c) !== Dt(u - l)) {
              var f = [];
              if (Dt(u - l) === Dt(i[1] - i[0])) {
                d = u;
                var p = l + i[1] - i[0];
                ((f[0] = Math.min(p, (p + c) / 2)),
                  (f[1] = Math.max(p, (p + c) / 2)));
              } else {
                d = c;
                var m = u + i[1] - i[0];
                ((f[0] = Math.min(l, (m + l) / 2)),
                  (f[1] = Math.max(l, (m + l) / 2)));
              }
              var h = [Math.min(l, (d + l) / 2), Math.max(l, (d + l) / 2)];
              if ((e > h[0] && e <= h[1]) || (e >= f[0] && e <= f[1])) {
                ({ index: a } = n[s]);
                break;
              }
            } else {
              var g = Math.min(c, u),
                _ = Math.max(c, u);
              if (e > (g + l) / 2 && e <= (_ + l) / 2) {
                ({ index: a } = n[s]);
                break;
              }
            }
          }
        else if (t) {
          for (var v = 0; v < o; v++)
            if (
              (v === 0 && e <= (t[v].coordinate + t[v + 1].coordinate) / 2) ||
              (v > 0 &&
                v < o - 1 &&
                e > (t[v].coordinate + t[v - 1].coordinate) / 2 &&
                e <= (t[v].coordinate + t[v + 1].coordinate) / 2) ||
              (v === o - 1 && e > (t[v].coordinate + t[v - 1].coordinate) / 2)
            ) {
              ({ index: a } = t[v]);
              break;
            }
        }
        return a;
      }),
      (xi = (e, t, n) => {
        if (t && n) {
          var { width: r, height: i } = n,
            { align: a, verticalAlign: o, layout: s } = t;
          if (
            (s === `vertical` || (s === `horizontal` && o === `middle`)) &&
            a !== `center` &&
            O(e[a])
          )
            return li(li({}, e), {}, { [a]: e[a] + (r || 0) });
          if (
            (s === `horizontal` || (s === `vertical` && a === `center`)) &&
            o !== `middle` &&
            O(e[o])
          )
            return li(li({}, e), {}, { [o]: e[o] + (i || 0) });
        }
        return e;
      }),
      (Si = (e, t) =>
        (e === `horizontal` && t === `xAxis`) ||
        (e === `vertical` && t === `yAxis`) ||
        (e === `centric` && t === `angleAxis`) ||
        (e === `radial` && t === `radiusAxis`)),
      (Ci = (e, t, n, r) => {
        if (r) return e.map((e) => e.coordinate);
        var i,
          a,
          o = e.map(
            (e) => (
              e.coordinate === t && (i = !0),
              e.coordinate === n && (a = !0),
              e.coordinate
            ),
          );
        return (i || o.push(t), a || o.push(n), o);
      }),
      (wi = (e, t, n) => {
        if (!e) return null;
        var {
          duplicateDomain: r,
          type: i,
          range: a,
          scale: o,
          realScaleType: s,
          isCategorical: c,
          categoricalDomain: l,
          tickCount: u,
          ticks: d,
          niceTicks: f,
          axisType: p,
        } = e;
        if (!o) return null;
        var m = s === `scaleBand` && o.bandwidth ? o.bandwidth() / 2 : 2,
          h =
            (t || n) && i === `category` && o.bandwidth ? o.bandwidth() / m : 0;
        return (
          (h =
            p === `angleAxis` && a && a.length >= 2
              ? Dt(a[0] - a[1]) * 2 * h
              : h),
          t && (d || f)
            ? (d || f || [])
                .map((e, t) => ({
                  coordinate: o(r ? r.indexOf(e) : e) + h,
                  value: e,
                  offset: h,
                  index: t,
                }))
                .filter((e) => !Ot(e.coordinate))
            : c && l
              ? l.map((e, t) => ({
                  coordinate: o(e) + h,
                  value: e,
                  index: t,
                  offset: h,
                }))
              : o.ticks && !n && u != null
                ? o.ticks(u).map((e, t) => ({
                    coordinate: o(e) + h,
                    value: e,
                    offset: h,
                    index: t,
                  }))
                : o.domain().map((e, t) => ({
                    coordinate: o(e) + h,
                    value: r ? r[e] : e,
                    index: t,
                    offset: h,
                  }))
        );
      }),
      (Ti = 1e-4),
      (Ei = (e) => {
        var t = e.domain();
        if (!(!t || t.length <= 2)) {
          var n = t.length,
            r = e.range(),
            i = Math.min(r[0], r[1]) - Ti,
            a = Math.max(r[0], r[1]) + Ti,
            o = e(t[0]),
            s = e(t[n - 1]);
          (o < i || o > a || s < i || s > a) && e.domain([t[0], t[n - 1]]);
        }
      }),
      (Di = (e, t) => {
        if (!t || t.length !== 2 || !O(t[0]) || !O(t[1])) return e;
        var n = Math.min(t[0], t[1]),
          r = Math.max(t[0], t[1]),
          i = [e[0], e[1]];
        return (
          (!O(e[0]) || e[0] < n) && (i[0] = n),
          (!O(e[1]) || e[1] > r) && (i[1] = r),
          i[0] > r && (i[0] = r),
          i[1] < n && (i[1] = n),
          i
        );
      }),
      (Oi = (e) => {
        var t = e.length;
        if (!(t <= 0))
          for (var n = 0, r = e[0].length; n < r; ++n)
            for (var i = 0, a = 0, o = 0; o < t; ++o) {
              var s = Ot(e[o][n][1]) ? e[o][n][0] : e[o][n][1];
              s >= 0
                ? ((e[o][n][0] = i), (e[o][n][1] = i + s), (i = e[o][n][1]))
                : ((e[o][n][0] = a), (e[o][n][1] = a + s), (a = e[o][n][1]));
            }
      }),
      (ki = (e) => {
        var t = e.length;
        if (!(t <= 0))
          for (var n = 0, r = e[0].length; n < r; ++n)
            for (var i = 0, a = 0; a < t; ++a) {
              var o = Ot(e[a][n][1]) ? e[a][n][0] : e[a][n][1];
              o >= 0
                ? ((e[a][n][0] = i), (e[a][n][1] = i + o), (i = e[a][n][1]))
                : ((e[a][n][0] = 0), (e[a][n][1] = 0));
            }
      }),
      (Ai = {
        sign: Oi,
        expand: Me,
        none: De,
        silhouette: Fe,
        wiggle: ze,
        positive: ki,
      }),
      (ji = (e, t, n) => {
        var r = Ai[n];
        return Oe()
          .keys(t)
          .value((e, t) => +B(e, t, 0))
          .order(Ae)
          .offset(r)(e);
      }),
      (Mi = (e) => {
        var {
          axis: t,
          ticks: n,
          offset: r,
          bandSize: i,
          entry: a,
          index: o,
        } = e;
        if (t.type === `category`) return n[o] ? n[o].coordinate + r : null;
        var s = B(a, t.dataKey, t.scale.domain()[o]);
        return k(s) ? null : t.scale(s) - i / 2 + r;
      }),
      (Ni = (e) => {
        var { numericAxis: t } = e,
          n = t.scale.domain();
        if (t.type === `number`) {
          var r = Math.min(n[0], n[1]),
            i = Math.max(n[0], n[1]);
          return r <= 0 && i >= 0 ? 0 : i < 0 ? i : r;
        }
        return n[0];
      }),
      (Pi = (e) => {
        var t = e.flat(2).filter(O);
        return [Math.min(...t), Math.max(...t)];
      }),
      (Fi = (e) => [e[0] === 1 / 0 ? 0 : e[0], e[1] === -1 / 0 ? 0 : e[1]]),
      (Ii = (e, t, n) => {
        if (e != null)
          return Fi(
            Object.keys(e).reduce(
              (r, i) => {
                var { stackedData: a } = e[i],
                  o = a.reduce(
                    (e, r) => {
                      var i = Pi(si(r, t, n));
                      return [Math.min(e[0], i[0]), Math.max(e[1], i[1])];
                    },
                    [1 / 0, -1 / 0],
                  );
                return [Math.min(o[0], r[0]), Math.max(o[1], r[1])];
              },
              [1 / 0, -1 / 0],
            ),
          );
      }),
      (Li = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/),
      (Ri = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/),
      (zi = (e, t, n) => {
        if (e && e.scale && e.scale.bandwidth) {
          var r = e.scale.bandwidth();
          if (!n || r > 0) return r;
        }
        if (e && t && t.length >= 2) {
          for (
            var i = (0, vi.default)(t, (e) => e.coordinate),
              a = 1 / 0,
              o = 1,
              s = i.length;
            o < s;
            o++
          ) {
            var c = i[o],
              l = i[o - 1];
            a = Math.min((c.coordinate || 0) - (l.coordinate || 0), a);
          }
          return a === 1 / 0 ? 0 : a;
        }
        return n ? void 0 : 0;
      }),
      (Bi = (e, t, n, r) => {
        var i = t.find((e) => e && e.index === n);
        if (i) {
          if (e === `horizontal`) return { x: i.coordinate, y: r.y };
          if (e === `vertical`) return { x: r.x, y: i.coordinate };
          if (e === `centric`) {
            var a = i.coordinate,
              { radius: o } = r;
            return li(
              li(li({}, r), z(r.cx, r.cy, o, a)),
              {},
              { angle: a, radius: o },
            );
          }
          var s = i.coordinate,
            { angle: c } = r;
          return li(
            li(li({}, r), z(r.cx, r.cy, s, c)),
            {},
            { angle: c, radius: s },
          );
        }
        return { x: 0, y: 0 };
      }),
      (Vi = (e, t) =>
        t === `horizontal`
          ? e.x
          : t === `vertical`
            ? e.y
            : t === `centric`
              ? e.angle
              : e.radius));
  }))();
}
var Hi, Ui, Wi, Gi;
function Ki() {
  return (Ki = e(() => {
    ((Hi = (e) => e.layout.width),
      (Ui = (e) => e.layout.height),
      (Wi = (e) => e.layout.scale),
      (Gi = (e) => e.layout.margin));
  }))();
}
var qi, Ji;
function Yi() {
  return (Yi = e(() => {
    (R(),
      (qi = L(
        (e) => e.cartesianAxis.xAxis,
        (e) => Object.values(e),
      )),
      (Ji = L(
        (e) => e.cartesianAxis.yAxis,
        (e) => Object.values(e),
      )));
  }))();
}
var Xi, Zi;
function Qi() {
  return (Qi = e(() => {
    ((Xi = `data-recharts-item-index`), (Zi = `data-recharts-item-data-key`));
  }))();
}
function $i(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ea(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? $i(Object(n), !0).forEach(function (t) {
          ta(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : $i(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ta(e, t, n) {
  return (
    (t = na(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function na(e) {
  var t = ra(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function ra(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ia(e) {
  return Ji(e).reduce(
    (e, t) =>
      t.orientation === `left` && !t.mirror && !t.hide
        ? e + (typeof t.width == `number` ? t.width : 60)
        : e,
    0,
  );
}
function aa(e) {
  return Ji(e).reduce(
    (e, t) =>
      t.orientation === `right` && !t.mirror && !t.hide
        ? e + (typeof t.width == `number` ? t.width : 60)
        : e,
    0,
  );
}
function oa(e) {
  return qi(e).reduce(
    (e, t) =>
      t.orientation === `top` && !t.mirror && !t.hide ? e + t.height : e,
    0,
  );
}
function sa(e) {
  return qi(e).reduce(
    (e, t) =>
      t.orientation === `bottom` && !t.mirror && !t.hide ? e + t.height : e,
    0,
  );
}
var ca, H, la, ua;
function da() {
  return (da = e(() => {
    (R(),
      Nr(),
      V(),
      Ki(),
      Yi(),
      Qi(),
      (ca = (e) => e.brush.height),
      (H = L(
        [Hi, Ui, Gi, ca, ia, aa, oa, sa, kr, Ar],
        (e, t, n, r, i, a, o, s, c, l) => {
          var u = { left: (n.left || 0) + i, right: (n.right || 0) + a },
            d = ea(
              ea({}, { top: (n.top || 0) + o, bottom: (n.bottom || 0) + s }),
              u,
            ),
            f = d.bottom;
          ((d.bottom += r), (d = xi(d, c, l)));
          var p = e - d.left - d.right,
            m = t - d.top - d.bottom;
          return ea(
            ea({ brushBottom: f }, d),
            {},
            { width: Math.max(p, 0), height: Math.max(m, 0) },
          );
        },
      )),
      (la = L(H, (e) => ({
        x: e.left,
        y: e.top,
        width: e.width,
        height: e.height,
      }))),
      (ua = L(Hi, Ui, (e, t) => ({ x: 0, y: 0, width: e, height: t }))));
  }))();
}
var fa, pa, ma;
function ha() {
  return (ha = e(() => {
    (c(),
      (fa = c()),
      (pa = (0, fa.createContext)(null)),
      (ma = () => (0, fa.useContext)(pa) != null));
  }))();
}
var ga, _a;
function va() {
  return (va = e(() => {
    (R(),
      da(),
      Ki(),
      A(),
      (ga = (e) => e.brush),
      (_a = L([ga, H, Gi], (e, t, n) => ({
        height: e.height,
        x: O(e.x) ? e.x : t.left,
        y: O(e.y) ? e.y : t.top + t.height + t.brushBottom - (n?.bottom || 0),
        width: O(e.width) ? e.width : t.width,
      }))));
  }))();
}
var ya, ba, xa, Sa, Ca, wa, U, Ta;
function W() {
  return (W = e(() => {
    (c(),
      I(),
      da(),
      Ki(),
      ha(),
      va(),
      (ya = () => {
        var e = ma(),
          t = P(la),
          n = P(_a),
          r = P(ga)?.padding;
        return !e || !n || !r
          ? t
          : {
              width: n.width - r.left - r.right,
              height: n.height - r.top - r.bottom,
              x: r.left,
              y: r.top,
            };
      }),
      (ba = {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        width: 0,
        height: 0,
        brushBottom: 0,
      }),
      (xa = () => P(H) ?? ba),
      (Sa = () => P(Hi)),
      (Ca = () => P(Ui)),
      (wa = () => P((e) => e.layout.margin)),
      (U = (e) => e.layout.layoutType),
      (Ta = () => P(U)));
  }))();
}
var Ea, Da, Oa, ka, Aa, ja;
function Ma() {
  return (Ma = e(() => {
    (Ve(),
      o(),
      (Ea = Ne({
        name: `legend`,
        initialState: {
          settings: {
            layout: `horizontal`,
            align: `center`,
            verticalAlign: `middle`,
            itemSorter: `value`,
          },
          size: { width: 0, height: 0 },
          payload: [],
        },
        reducers: {
          setLegendSize(e, t) {
            ((e.size.width = t.payload.width),
              (e.size.height = t.payload.height));
          },
          setLegendSettings(e, t) {
            ((e.settings.align = t.payload.align),
              (e.settings.layout = t.payload.layout),
              (e.settings.verticalAlign = t.payload.verticalAlign),
              (e.settings.itemSorter = t.payload.itemSorter));
          },
          addLegendPayload(e, t) {
            e.payload.push(s(t.payload));
          },
          removeLegendPayload(e, t) {
            var n = Re(e).payload.indexOf(s(t.payload));
            n > -1 && e.payload.splice(n, 1);
          },
        },
      })),
      ({
        setLegendSize: Da,
        setLegendSettings: Oa,
        addLegendPayload: ka,
        removeLegendPayload: Aa,
      } = Ea.actions),
      (ja = Ea.reducer));
  }))();
}
function Na() {
  return (
    (Na = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Na.apply(null, arguments)
  );
}
function Pa(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Fa(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Pa(Object(n), !0).forEach(function (t) {
          Ia(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Pa(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ia(e, t, n) {
  return (
    (t = La(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function La(e) {
  var t = Ra(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ra(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function za(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Ba(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Ba(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Va(e) {
  return e.value;
}
function Ha(e) {
  var { contextPayload: t } = e,
    n = za(e, Xa),
    r = nr(t, e.payloadUniqBy, Va),
    i = Fa(Fa({}, n), {}, { payload: r });
  return qa.isValidElement(e.content)
    ? qa.cloneElement(e.content, i)
    : typeof e.content == `function`
      ? qa.createElement(e.content, i)
      : qa.createElement(er, i);
}
function Ua(e, t, n, r, i, a) {
  var { layout: o, align: s, verticalAlign: c } = t,
    l,
    u;
  return (
    (!e ||
      ((e.left === void 0 || e.left === null) &&
        (e.right === void 0 || e.right === null))) &&
      (l =
        s === `center` && o === `vertical`
          ? { left: ((r || 0) - a.width) / 2 }
          : s === `right`
            ? { right: (n && n.right) || 0 }
            : { left: (n && n.left) || 0 }),
    (!e ||
      ((e.top === void 0 || e.top === null) &&
        (e.bottom === void 0 || e.bottom === null))) &&
      (u =
        c === `middle`
          ? { top: ((i || 0) - a.height) / 2 }
          : c === `bottom`
            ? { bottom: (n && n.bottom) || 0 }
            : { top: (n && n.top) || 0 }),
    Fa(Fa({}, l), u)
  );
}
function Wa(e) {
  var t = F();
  return (
    (0, Ja.useEffect)(() => {
      t(Oa(e));
    }, [t, e]),
    null
  );
}
function Ga(e) {
  var t = F();
  return (
    (0, Ja.useEffect)(
      () => (
        t(Da(e)),
        () => {
          t(Da({ width: 0, height: 0 }));
        }
      ),
      [t, e],
    ),
    null
  );
}
function Ka(e) {
  var t = Pr(),
    n = En(),
    r = wa(),
    { width: i, height: a, wrapperStyle: o, portal: s } = e,
    [c, l] = Ir([t]),
    u = Sa(),
    d = Ca();
  if (u == null || d == null) return null;
  var f = u - (r.left || 0) - (r.right || 0),
    p = Za.getWidthOrHeight(e.layout, a, i, f),
    m = s
      ? o
      : Fa(
          Fa(
            {
              position: `absolute`,
              width: p?.width || i || `auto`,
              height: p?.height || a || `auto`,
            },
            Ua(o, e, r, u, d, c),
          ),
          o,
        ),
    h = s ?? n;
  if (h == null) return null;
  var g = qa.createElement(
    `div`,
    { className: `recharts-legend-wrapper`, style: m, ref: l },
    qa.createElement(Wa, {
      layout: e.layout,
      align: e.align,
      verticalAlign: e.verticalAlign,
      itemSorter: e.itemSorter,
    }),
    qa.createElement(Ga, { width: c.width, height: c.height }),
    qa.createElement(
      Ha,
      Na({}, e, p, {
        margin: r,
        chartWidth: u,
        chartHeight: d,
        contextPayload: t,
      }),
    ),
  );
  return (0, Ya.createPortal)(g, h);
}
var qa, Ja, Ya, Xa, Za;
function Qa() {
  return (Qa = e(() => {
    ((qa = t(c())),
      (Ja = c()),
      (Ya = i()),
      Dn(),
      tr(),
      A(),
      ir(),
      Fr(),
      zr(),
      W(),
      Ma(),
      I(),
      (Xa = [`contextPayload`]),
      (Za = class extends Ja.PureComponent {
        static getWidthOrHeight(e, t, n, r) {
          return e === `vertical` && O(t)
            ? { height: t }
            : e === `horizontal`
              ? { width: n || r }
              : null;
        }
        render() {
          return qa.createElement(Ka, this.props);
        }
      }),
      Ia(Za, `displayName`, `Legend`),
      Ia(Za, `defaultProps`, {
        align: `center`,
        iconSize: 14,
        itemSorter: `value`,
        layout: `horizontal`,
        verticalAlign: `bottom`,
      }));
  }))();
}
function $a() {
  return (
    ($a = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    $a.apply(null, arguments)
  );
}
function eo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function to(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? eo(Object(n), !0).forEach(function (t) {
          no(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : eo(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function no(e, t, n) {
  return (
    (t = ro(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function ro(e) {
  var t = io(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function io(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ao(e) {
  return Array.isArray(e) && At(e[0]) && At(e[1]) ? e.join(` ~ `) : e;
}
var oo, so, co;
function lo() {
  return (lo = e(() => {
    ((oo = t(c())),
      (so = t(d())),
      a(),
      A(),
      (co = (e) => {
        var {
            separator: t = ` : `,
            contentStyle: n = {},
            itemStyle: i = {},
            labelStyle: a = {},
            payload: o,
            formatter: s,
            itemSorter: c,
            wrapperClassName: l,
            labelClassName: u,
            label: d,
            labelFormatter: f,
            accessibilityLayer: p = !1,
          } = e,
          m = () => {
            if (o && o.length) {
              var e = { padding: 0, margin: 0 },
                n = (c ? (0, so.default)(o, c) : o).map((e, n) => {
                  if (e.type === `none`) return null;
                  var r = e.formatter || s || ao,
                    { value: a, name: c } = e,
                    l = a,
                    u = c;
                  if (r) {
                    var d = r(a, c, e, n, o);
                    if (Array.isArray(d)) [l, u] = d;
                    else if (d != null) l = d;
                    else return null;
                  }
                  var f = to(
                    {
                      display: `block`,
                      paddingTop: 4,
                      paddingBottom: 4,
                      color: e.color || `#000`,
                    },
                    i,
                  );
                  return oo.createElement(
                    `li`,
                    {
                      className: `recharts-tooltip-item`,
                      key: `tooltip-item-${n}`,
                      style: f,
                    },
                    At(u)
                      ? oo.createElement(
                          `span`,
                          { className: `recharts-tooltip-item-name` },
                          u,
                        )
                      : null,
                    At(u)
                      ? oo.createElement(
                          `span`,
                          { className: `recharts-tooltip-item-separator` },
                          t,
                        )
                      : null,
                    oo.createElement(
                      `span`,
                      { className: `recharts-tooltip-item-value` },
                      l,
                    ),
                    oo.createElement(
                      `span`,
                      { className: `recharts-tooltip-item-unit` },
                      e.unit || ``,
                    ),
                  );
                });
              return oo.createElement(
                `ul`,
                { className: `recharts-tooltip-item-list`, style: e },
                n,
              );
            }
            return null;
          },
          h = to(
            {
              margin: 0,
              padding: 10,
              backgroundColor: `#fff`,
              border: `1px solid #ccc`,
              whiteSpace: `nowrap`,
            },
            n,
          ),
          g = to({ margin: 0 }, a),
          _ = !k(d),
          v = _ ? d : ``,
          y = r(`recharts-default-tooltip`, l),
          b = r(`recharts-tooltip-label`, u);
        _ && f && o != null && (v = f(d, o));
        var x = p ? { role: `status`, "aria-live": `assertive` } : {};
        return oo.createElement(
          `div`,
          $a({ className: y, style: h }, x),
          oo.createElement(
            `p`,
            { className: b, style: g },
            oo.isValidElement(v) ? v : `${v}`,
          ),
          m(),
        );
      }));
  }))();
}
function uo(e) {
  var { coordinate: t, translateX: n, translateY: i } = e;
  return r(ho, {
    [`${ho}-right`]: O(n) && t && O(t.x) && n >= t.x,
    [`${ho}-left`]: O(n) && t && O(t.x) && n < t.x,
    [`${ho}-bottom`]: O(i) && t && O(t.y) && i >= t.y,
    [`${ho}-top`]: O(i) && t && O(t.y) && i < t.y,
  });
}
function fo(e) {
  var {
    allowEscapeViewBox: t,
    coordinate: n,
    key: r,
    offsetTopLeft: i,
    position: a,
    reverseDirection: o,
    tooltipDimension: s,
    viewBox: c,
    viewBoxDimension: l,
  } = e;
  if (a && O(a[r])) return a[r];
  var u = n[r] - s - (i > 0 ? i : 0),
    d = n[r] + i;
  if (t[r]) return o[r] ? u : d;
  var f = c[r];
  return f == null
    ? 0
    : o[r]
      ? Math.max(u < f ? d : u, f)
      : l == null
        ? 0
        : d + s > f + l
          ? Math.max(u, f)
          : Math.max(d, f);
}
function po(e) {
  var { translateX: t, translateY: n, useTranslate3d: r } = e;
  return {
    transform: r
      ? `translate3d(${t}px, ${n}px, 0)`
      : `translate(${t}px, ${n}px)`,
  };
}
function mo(e) {
  var {
      allowEscapeViewBox: t,
      coordinate: n,
      offsetTopLeft: r,
      position: i,
      reverseDirection: a,
      tooltipBox: o,
      useTranslate3d: s,
      viewBox: c,
    } = e,
    l,
    u,
    d;
  return (
    o.height > 0 && o.width > 0 && n
      ? ((u = fo({
          allowEscapeViewBox: t,
          coordinate: n,
          key: `x`,
          offsetTopLeft: r,
          position: i,
          reverseDirection: a,
          tooltipDimension: o.width,
          viewBox: c,
          viewBoxDimension: c.width,
        })),
        (d = fo({
          allowEscapeViewBox: t,
          coordinate: n,
          key: `y`,
          offsetTopLeft: r,
          position: i,
          reverseDirection: a,
          tooltipDimension: o.height,
          viewBox: c,
          viewBoxDimension: c.height,
        })),
        (l = po({ translateX: u, translateY: d, useTranslate3d: s })))
      : (l = go),
    {
      cssProperties: l,
      cssClasses: uo({ translateX: u, translateY: d, coordinate: n }),
    }
  );
}
var ho, go;
function _o() {
  return (_o = e(() => {
    (a(),
      A(),
      (ho = `recharts-tooltip-wrapper`),
      (go = { visibility: `hidden` }));
  }))();
}
function vo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function yo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? vo(Object(n), !0).forEach(function (t) {
          bo(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : vo(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function bo(e, t, n) {
  return (
    (t = xo(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function xo(e) {
  var t = So(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function So(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Co, wo, To;
function Eo() {
  return (Eo = e(() => {
    ((Co = t(c())),
      (wo = c()),
      _o(),
      (To = class extends wo.PureComponent {
        constructor() {
          (super(...arguments),
            bo(this, `state`, {
              dismissed: !1,
              dismissedAtCoordinate: { x: 0, y: 0 },
            }),
            bo(this, `handleKeyDown`, (e) => {
              e.key === `Escape` &&
                this.setState({
                  dismissed: !0,
                  dismissedAtCoordinate: {
                    x: this.props.coordinate?.x ?? 0,
                    y: this.props.coordinate?.y ?? 0,
                  },
                });
            }));
        }
        componentDidMount() {
          document.addEventListener(`keydown`, this.handleKeyDown);
        }
        componentWillUnmount() {
          document.removeEventListener(`keydown`, this.handleKeyDown);
        }
        componentDidUpdate() {
          this.state.dismissed &&
            (this.props.coordinate?.x !== this.state.dismissedAtCoordinate.x ||
              this.props.coordinate?.y !==
                this.state.dismissedAtCoordinate.y) &&
            (this.state.dismissed = !1);
        }
        render() {
          var {
              active: e,
              allowEscapeViewBox: t,
              animationDuration: n,
              animationEasing: r,
              children: i,
              coordinate: a,
              hasPayload: o,
              isAnimationActive: s,
              offset: c,
              position: l,
              reverseDirection: u,
              useTranslate3d: d,
              viewBox: f,
              wrapperStyle: p,
              lastBoundingBox: m,
              innerRef: h,
              hasPortalFromProps: g,
            } = this.props,
            { cssClasses: _, cssProperties: v } = mo({
              allowEscapeViewBox: t,
              coordinate: a,
              offsetTopLeft: c,
              position: l,
              reverseDirection: u,
              tooltipBox: { height: m.height, width: m.width },
              useTranslate3d: d,
              viewBox: f,
            }),
            y = yo(
              yo(
                {},
                g
                  ? {}
                  : yo(
                      yo(
                        {
                          transition: s && e ? `transform ${n}ms ${r}` : void 0,
                        },
                        v,
                      ),
                      {},
                      {
                        pointerEvents: `none`,
                        visibility:
                          !this.state.dismissed && e && o
                            ? `visible`
                            : `hidden`,
                        position: `absolute`,
                        top: 0,
                        left: 0,
                      },
                    ),
              ),
              {},
              {
                visibility:
                  !this.state.dismissed && e && o ? `visible` : `hidden`,
              },
              p,
            );
          return Co.createElement(
            `div`,
            {
              xmlns: `http://www.w3.org/1999/xhtml`,
              tabIndex: -1,
              className: _,
              style: y,
              ref: h,
            },
            i,
          );
        }
      }));
  }))();
}
var Do, Oo;
function ko() {
  return (ko = e(() => {
    ((Do = () =>
      !(
        typeof window < `u` &&
        window.document &&
        window.document.createElement &&
        window.setTimeout
      )),
      (Oo = { devToolsEnabled: !1, isSsr: Do() }));
  }))();
}
var Ao;
function jo() {
  return (jo = e(() => {
    (I(), (Ao = () => P((e) => e.rootProps.accessibilityLayer)));
  }))();
}
function Mo(e) {
  return Number.isFinite(e);
}
function No(e) {
  return typeof e == `number` && e > 0 && Number.isFinite(e);
}
function Po() {
  return (Po = e(() => {}))();
}
function Fo() {
  return (
    (Fo = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Fo.apply(null, arguments)
  );
}
function Io(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Lo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Io(Object(n), !0).forEach(function (t) {
          Ro(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Io(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ro(e, t, n) {
  return (
    (t = zo(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function zo(e) {
  var t = Bo(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Bo(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Vo, Ho, Uo, Wo, Go, Ko, qo, Jo;
function Yo() {
  return (Yo = e(() => {
    ((Vo = t(c())),
      ie(),
      ae(),
      de(),
      xe(),
      fe(),
      ce(),
      ye(),
      ne(),
      Ee(),
      se(),
      be(),
      a(),
      Jt(),
      A(),
      Qt(),
      (Ho = {
        curveBasisClosed: ue,
        curveBasisOpen: me,
        curveBasis: he,
        curveBumpX: Se,
        curveBumpY: Ce,
        curveLinearClosed: le,
        curveLinear: te,
        curveMonotoneX: we,
        curveMonotoneY: Te,
        curveNatural: _e,
        curveStep: pe,
        curveStepAfter: ge,
        curveStepBefore: ve,
      }),
      (Uo = (e) => Mo(e.x) && Mo(e.y)),
      (Wo = (e) => e.x),
      (Go = (e) => e.y),
      (Ko = (e, t) => {
        if (typeof e == `function`) return e;
        var n = `curve${Lt(e)}`;
        return (n === `curveMonotone` || n === `curveBump`) && t
          ? Ho[`${n}${t === `vertical` ? `Y` : `X`}`]
          : Ho[n] || te;
      }),
      (qo = (e) => {
        var {
            type: t = `linear`,
            points: n = [],
            baseLine: r,
            layout: i,
            connectNulls: a = !1,
          } = e,
          o = Ko(t, i),
          s = a ? n.filter(Uo) : n,
          c;
        if (Array.isArray(r)) {
          var l = a ? r.filter((e) => Uo(e)) : r,
            u = s.map((e, t) => Lo(Lo({}, e), {}, { base: l[t] }));
          return (
            (c =
              i === `vertical`
                ? oe()
                    .y(Go)
                    .x1(Wo)
                    .x0((e) => e.base.x)
                : oe()
                    .x(Wo)
                    .y1(Go)
                    .y0((e) => e.base.y)),
            c.defined(Uo).curve(o),
            c(u)
          );
        }
        return (
          (c =
            i === `vertical` && O(r)
              ? oe().y(Go).x1(Wo).x0(r)
              : O(r)
                ? oe().x(Wo).y1(Go).y0(r)
                : re().x(Wo).y(Go)),
          c.defined(Uo).curve(o),
          c(s)
        );
      }),
      (Jo = (e) => {
        var { className: t, points: n, path: i, pathRef: a } = e;
        if ((!n || !n.length) && !i) return null;
        var o = n && n.length ? qo(e) : i;
        return Vo.createElement(
          `path`,
          Fo({}, Xt(e), Gt(e), {
            className: r(`recharts-curve`, t),
            d: o === null ? void 0 : o,
            ref: a,
          }),
        );
      }));
  }))();
}
function Xo() {
  return (
    (Xo = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Xo.apply(null, arguments)
  );
}
function Zo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Qo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Zo(Object(n), !0).forEach(function (t) {
          $o(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Zo(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function $o(e, t, n) {
  return (
    (t = es(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function es(e) {
  var t = ts(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function ts(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ns(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = rs(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function rs(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var is, as, os, ss;
function cs() {
  return (cs = e(() => {
    ((is = t(c())),
      a(),
      A(),
      M(),
      (as = [`x`, `y`, `top`, `left`, `width`, `height`, `className`]),
      (os = (e, t, n, r, i, a) => `M${e},${i}v${r}M${a},${t}h${n}`),
      (ss = (e) => {
        var {
            x: t = 0,
            y: n = 0,
            top: i = 0,
            left: a = 0,
            width: o = 0,
            height: s = 0,
            className: c,
          } = e,
          l = ns(e, as),
          u = Qo({ x: t, y: n, top: i, left: a, width: o, height: s }, l);
        return !O(t) || !O(n) || !O(o) || !O(s) || !O(i) || !O(a)
          ? null
          : is.createElement(
              `path`,
              Xo({}, j(u, !0), {
                className: r(`recharts-cross`, c),
                d: os(t, n, o, s, i, a),
              }),
            );
      }));
  }))();
}
function ls(e, t, n, r) {
  var i = r / 2;
  return {
    stroke: `none`,
    fill: `#ccc`,
    x: e === `horizontal` ? t.x - i : n.left + 0.5,
    y: e === `horizontal` ? n.top + 0.5 : t.y - i,
    width: e === `horizontal` ? r : n.width - 1,
    height: e === `horizontal` ? n.height - 1 : r,
  };
}
function us(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ds(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? us(Object(n), !0).forEach(function (t) {
          fs(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : us(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function fs(e, t, n) {
  return (
    (t = ps(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function ps(e) {
  var t = ms(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function ms(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function hs(e, t) {
  var n = ds({}, e),
    r = t;
  return Object.keys(t).reduce(
    (e, t) => (e[t] === void 0 && r[t] !== void 0 && (e[t] = r[t]), e),
    n,
  );
}
function gs() {
  return (gs = e(() => {}))();
}
function _s(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function vs(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? _s(Object(n), !0).forEach(function (t) {
          ys(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : _s(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ys(e, t, n) {
  return (
    (t = bs(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function bs(e) {
  var t = xs(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function xs(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Ss, Cs, ws, Ts;
function Es() {
  return (Es = e(() => {
    ((Ss = (e) => e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`)),
      (Cs = (e, t, n) => e.map((e) => `${Ss(e)} ${t}ms ${n}`).join(`,`)),
      (ws = (e, t) =>
        [Object.keys(e), Object.keys(t)].reduce((e, t) =>
          e.filter((e) => t.includes(e)),
        )),
      (Ts = (e, t) =>
        Object.keys(t).reduce(
          (n, r) => vs(vs({}, n), {}, { [r]: e(r, t[r]) }),
          {},
        )));
  }))();
}
function Ds(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Os(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Ds(Object(n), !0).forEach(function (t) {
          ks(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Ds(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ks(e, t, n) {
  return (
    (t = As(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function As(e) {
  var t = js(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function js(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ms(e, t, n, r, i, a) {
  var o,
    s = r.reduce(
      (n, r) =>
        Os(Os({}, n), {}, { [r]: { from: e[r], velocity: 0, to: t[r] } }),
      {},
    ),
    c = () => Ts((e, t) => t.from, s),
    l = () => !Object.values(s).filter(Fs).length,
    u = null,
    d = (r) => {
      o ||= r;
      var f = (r - o) / n.dt;
      ((s = Is(n, s, f)),
        i(Os(Os(Os({}, e), t), c())),
        (o = r),
        l() || (u = a.setTimeout(d)));
    };
  return () => (
    (u = a.setTimeout(d)),
    () => {
      u();
    }
  );
}
function Ns(e, t, n, r, i, a, o) {
  var s = null,
    c = i.reduce((n, r) => Os(Os({}, n), {}, { [r]: [e[r], t[r]] }), {}),
    l,
    u = (i) => {
      l ||= i;
      var d = (i - l) / r,
        f = Ts((e, t) => Ps(...t, n(d)), c);
      if ((a(Os(Os(Os({}, e), t), f)), d < 1)) s = o.setTimeout(u);
      else {
        var p = Ts((e, t) => Ps(...t, n(1)), c);
        a(Os(Os(Os({}, e), t), p));
      }
    };
  return () => (
    (s = o.setTimeout(u)),
    () => {
      s();
    }
  );
}
var Ps, Fs, Is, Ls;
function Rs() {
  return (Rs = e(() => {
    (Es(),
      (Ps = (e, t, n) => e + (t - e) * n),
      (Fs = (e) => {
        var { from: t, to: n } = e;
        return t !== n;
      }),
      (Is = (e, t, n) => {
        var r = Ts((t, n) => {
          if (Fs(n)) {
            var [r, i] = e(n.from, n.to, n.velocity);
            return Os(Os({}, n), {}, { from: r, velocity: i });
          }
          return n;
        }, t);
        return n < 1
          ? Ts(
              (e, t) =>
                Fs(t)
                  ? Os(
                      Os({}, t),
                      {},
                      {
                        velocity: Ps(t.velocity, r[e].velocity, n),
                        from: Ps(t.from, r[e].from, n),
                      },
                    )
                  : t,
              t,
            )
          : Is(e, r, n - 1);
      }),
      (Ls = (e, t, n, r, i, a) => {
        var o = ws(e, t);
        return n.isStepper === !0
          ? Ms(e, t, n, o, i, a)
          : Ns(e, t, n, r, o, i, a);
      }));
  }))();
}
var zs, Bs, Vs, Hs, Us, Ws, Gs;
function Ks() {
  return (Ks = e(() => {
    ((zs = (e, t) => [0, 3 * e, 3 * t - 6 * e, 3 * e - 3 * t + 1]),
      (Bs = (e, t) => e.map((e, n) => e * t ** n).reduce((e, t) => e + t)),
      (Vs = (e, t) => (n) => Bs(zs(e, t), n)),
      (Hs = (e, t) => (n) =>
        Bs(
          [
            ...zs(e, t)
              .map((e, t) => e * t)
              .slice(1),
            0,
          ],
          n,
        )),
      (Us = function () {
        var e,
          t,
          n,
          r,
          i = [...arguments];
        if (i.length === 1)
          switch (i[0]) {
            case `linear`:
              [e, n, t, r] = [0, 0, 1, 1];
              break;
            case `ease`:
              [e, n, t, r] = [0.25, 0.1, 0.25, 1];
              break;
            case `ease-in`:
              [e, n, t, r] = [0.42, 0, 1, 1];
              break;
            case `ease-out`:
              [e, n, t, r] = [0.42, 0, 0.58, 1];
              break;
            case `ease-in-out`:
              [e, n, t, r] = [0, 0, 0.58, 1];
              break;
            default:
              var a = i[0].split(`(`);
              a[0] === `cubic-bezier` &&
                a[1].split(`)`)[0].split(`,`).length === 4 &&
                ([e, n, t, r] = a[1]
                  .split(`)`)[0]
                  .split(`,`)
                  .map((e) => parseFloat(e)));
          }
        else i.length === 4 && ([e, n, t, r] = i);
        var o = Vs(e, t),
          s = Vs(n, r),
          c = Hs(e, t),
          l = (e) => (e > 1 ? 1 : e < 0 ? 0 : e),
          u = (e) => {
            for (var t = e > 1 ? 1 : e, n = t, r = 0; r < 8; ++r) {
              var i = o(n) - t,
                a = c(n);
              if (Math.abs(i - t) < 1e-4 || a < 1e-4) return s(n);
              n = l(n - i / a);
            }
            return s(n);
          };
        return ((u.isStepper = !1), u);
      }),
      (Ws = function () {
        var {
            stiff: e = 100,
            damping: t = 8,
            dt: n = 17,
          } = arguments.length > 0 && arguments[0] !== void 0
            ? arguments[0]
            : {},
          r = (r, i, a) => {
            var o = a + ((-(r - i) * e - a * t) * n) / 1e3,
              s = (a * n) / 1e3 + r;
            return Math.abs(s - i) < 1e-4 && Math.abs(o) < 1e-4
              ? [i, 0]
              : [s, o];
          };
        return ((r.isStepper = !0), (r.dt = n), r);
      }),
      (Gs = (e) => {
        if (typeof e == `string`)
          switch (e) {
            case `ease`:
            case `ease-in-out`:
            case `ease-out`:
            case `ease-in`:
            case `linear`:
              return Us(e);
            case `spring`:
              return Ws();
            default:
              if (e.split(`(`)[0] === `cubic-bezier`) return Us(e);
          }
        return typeof e == `function` ? e : null;
      }));
  }))();
}
function qs(e) {
  var t,
    n = () => null,
    r = !1,
    i = null,
    a = (o) => {
      if (!r) {
        if (Array.isArray(o)) {
          if (!o.length) return;
          var [s, ...c] = o;
          if (typeof s == `number`) {
            i = e.setTimeout(a.bind(null, c), s);
            return;
          }
          (a(s), (i = e.setTimeout(a.bind(null, c))));
          return;
        }
        (typeof o == `string` && ((t = o), n(t)),
          typeof o == `object` && ((t = o), n(t)),
          typeof o == `function` && o());
      }
    };
  return {
    stop: () => {
      r = !0;
    },
    start: (e) => {
      ((r = !1), (i &&= (i(), null)), a(e));
    },
    subscribe: (e) => (
      (n = e),
      () => {
        n = () => null;
      }
    ),
    getTimeoutController: () => e,
  };
}
var Js;
function Ys() {
  return (Ys = e(() => {
    Js = class {
      setTimeout(e) {
        var t =
            arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
          n = performance.now(),
          r = null,
          i = (a) => {
            a - n >= t
              ? e(a)
              : typeof requestAnimationFrame == `function` &&
                (r = requestAnimationFrame(i));
          };
        return (
          (r = requestAnimationFrame(i)),
          () => {
            cancelAnimationFrame(r);
          }
        );
      }
    };
  }))();
}
function Xs() {
  return qs(new Js());
}
function Zs() {
  return (Zs = e(() => {
    Ys();
  }))();
}
function Qs(e, t) {
  var n = (0, $s.useContext)(ec);
  return (0, $s.useMemo)(() => t ?? n(e), [e, t, n]);
}
var $s, ec;
function tc() {
  return (tc = e(() => {
    (($s = c()), Zs(), (ec = (0, $s.createContext)(Xs)));
  }))();
}
function nc(e) {
  var t = hs(e, ic),
    {
      isActive: n,
      canBegin: r,
      duration: i,
      easing: a,
      begin: o,
      onAnimationEnd: s,
      onAnimationStart: c,
      children: l,
    } = t,
    u = Qs(t.animationId, t.animationManager),
    [d, f] = (0, rc.useState)(n ? ac : oc),
    p = (0, rc.useRef)(null);
  return (
    (0, rc.useEffect)(() => {
      n || f(oc);
    }, [n]),
    (0, rc.useEffect)(() => {
      if (!n || !r) return Ke;
      var e = Ls(ac, oc, Gs(a), i, f, u.getTimeoutController());
      return (
        u.start([
          c,
          o,
          () => {
            p.current = e();
          },
          i,
          s,
        ]),
        () => {
          (u.stop(), p.current && p.current(), s());
        }
      );
    }, [n, r, i, a, o, c, s, u]),
    l(d.t)
  );
}
var rc, ic, ac, oc;
function sc() {
  return (sc = e(() => {
    ((rc = c()),
      Rs(),
      Ks(),
      tc(),
      (ic = {
        begin: 0,
        duration: 1e3,
        easing: `ease`,
        isActive: !0,
        canBegin: !0,
        onAnimationEnd: () => {},
        onAnimationStart: () => {},
      }),
      (ac = { t: 0 }),
      (oc = { t: 1 }));
  }))();
}
function cc(e) {
  var t =
      arguments.length > 1 && arguments[1] !== void 0
        ? arguments[1]
        : `animation-`,
    n = (0, lc.useRef)(Mt(t)),
    r = (0, lc.useRef)(e);
  return (r.current !== e && ((n.current = Mt(t)), (r.current = e)), n.current);
}
var lc;
function uc() {
  return (uc = e(() => {
    ((lc = c()), A());
  }))();
}
function dc(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function fc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? dc(Object(n), !0).forEach(function (t) {
          pc(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : dc(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function pc(e, t, n) {
  return (
    (t = mc(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function mc(e) {
  var t = hc(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function hc(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function gc() {
  return (
    (gc = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    gc.apply(null, arguments)
  );
}
var _c, vc, yc, bc, xc;
function Sc() {
  return (Sc = e(() => {
    ((_c = t(c())),
      (vc = c()),
      a(),
      M(),
      sc(),
      A(),
      uc(),
      Es(),
      (yc = (e, t, n, r, i) => {
        var a = Math.min(Math.abs(n) / 2, Math.abs(r) / 2),
          o = r >= 0 ? 1 : -1,
          s = n >= 0 ? 1 : -1,
          c = +((r >= 0 && n >= 0) || (r < 0 && n < 0)),
          l;
        if (a > 0 && i instanceof Array) {
          for (var u = [0, 0, 0, 0], d = 0, f = 4; d < f; d++)
            u[d] = i[d] > a ? a : i[d];
          ((l = `M${e},${t + o * u[0]}`),
            u[0] > 0 &&
              (l += `A ${u[0]},${u[0]},0,0,${c},${e + s * u[0]},${t}`),
            (l += `L ${e + n - s * u[1]},${t}`),
            u[1] > 0 &&
              (l += `A ${u[1]},${u[1]},0,0,${c},
        ${e + n},${t + o * u[1]}`),
            (l += `L ${e + n},${t + r - o * u[2]}`),
            u[2] > 0 &&
              (l += `A ${u[2]},${u[2]},0,0,${c},
        ${e + n - s * u[2]},${t + r}`),
            (l += `L ${e + s * u[3]},${t + r}`),
            u[3] > 0 &&
              (l += `A ${u[3]},${u[3]},0,0,${c},
        ${e},${t + r - o * u[3]}`),
            (l += `Z`));
        } else if (a > 0 && i === +i && i > 0) {
          var p = Math.min(a, i);
          l = `M ${e},${t + o * p}
            A ${p},${p},0,0,${c},${e + s * p},${t}
            L ${e + n - s * p},${t}
            A ${p},${p},0,0,${c},${e + n},${t + o * p}
            L ${e + n},${t + r - o * p}
            A ${p},${p},0,0,${c},${e + n - s * p},${t + r}
            L ${e + s * p},${t + r}
            A ${p},${p},0,0,${c},${e},${t + r - o * p} Z`;
        } else l = `M ${e},${t} h ${n} v ${r} h ${-n} Z`;
        return l;
      }),
      (bc = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        radius: 0,
        isAnimationActive: !1,
        isUpdateAnimationActive: !1,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: `ease`,
      }),
      (xc = (e) => {
        var t = hs(e, bc),
          n = (0, vc.useRef)(null),
          [i, a] = (0, vc.useState)(-1);
        (0, vc.useEffect)(() => {
          if (n.current && n.current.getTotalLength)
            try {
              var e = n.current.getTotalLength();
              e && a(e);
            } catch {}
        }, []);
        var { x: o, y: s, width: c, height: l, radius: u, className: d } = t,
          {
            animationEasing: f,
            animationDuration: p,
            animationBegin: m,
            isAnimationActive: h,
            isUpdateAnimationActive: g,
          } = t,
          _ = (0, vc.useRef)(c),
          v = (0, vc.useRef)(l),
          y = (0, vc.useRef)(o),
          b = (0, vc.useRef)(s),
          x = cc(
            (0, vc.useMemo)(
              () => ({ x: o, y: s, width: c, height: l, radius: u }),
              [o, s, c, l, u],
            ),
            `rectangle-`,
          );
        if (o !== +o || s !== +s || c !== +c || l !== +l || c === 0 || l === 0)
          return null;
        var S = r(`recharts-rectangle`, d);
        if (!g)
          return _c.createElement(
            `path`,
            gc({}, j(t, !0), { className: S, d: yc(o, s, c, l, u) }),
          );
        var C = _.current,
          w = v.current,
          T = y.current,
          ee = b.current,
          E = `0px ${i === -1 ? 1 : i}px`,
          te = `${i}px 0px`,
          ne = Cs([`strokeDasharray`], p, typeof f == `string` ? f : void 0);
        return _c.createElement(
          nc,
          {
            animationId: x,
            key: x,
            canBegin: i > 0,
            duration: p,
            easing: f,
            isActive: g,
            begin: m,
          },
          (e) => {
            var r = D(C, c, e),
              i = D(w, l, e),
              a = D(T, o, e),
              d = D(ee, s, e);
            n.current &&
              ((_.current = r),
              (v.current = i),
              (y.current = a),
              (b.current = d));
            var f = h
              ? e > 0
                ? { transition: ne, strokeDasharray: te }
                : { strokeDasharray: E }
              : { strokeDasharray: te };
            return _c.createElement(
              `path`,
              gc({}, j(t, !0), {
                className: S,
                d: yc(a, d, r, i, u),
                ref: n,
                style: fc(fc({}, f), t.style),
              }),
            );
          },
        );
      }));
  }))();
}
function Cc(e) {
  var { cx: t, cy: n, radius: r, startAngle: i, endAngle: a } = e;
  return {
    points: [z(t, n, r, i), z(t, n, r, a)],
    cx: t,
    cy: n,
    radius: r,
    startAngle: i,
    endAngle: a,
  };
}
function wc() {
  return (wc = e(() => {
    oi();
  }))();
}
function Tc() {
  return (
    (Tc = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Tc.apply(null, arguments)
  );
}
var Ec, Dc, Oc, kc, Ac, jc, Mc;
function Nc() {
  return (Nc = e(() => {
    ((Ec = t(c())),
      a(),
      M(),
      oi(),
      A(),
      (Dc = (e, t) => Dt(t - e) * Math.min(Math.abs(t - e), 359.999)),
      (Oc = (e) => {
        var {
            cx: t,
            cy: n,
            radius: r,
            angle: i,
            sign: a,
            isExternal: o,
            cornerRadius: s,
            cornerIsExternal: c,
          } = e,
          l = s * (o ? 1 : -1) + r,
          u = Math.asin(s / l) / Qr,
          d = c ? i : i + a * u,
          f = z(t, n, l, d),
          p = z(t, n, r, d),
          m = c ? i - a * u : i;
        return {
          center: f,
          circleTangency: p,
          lineTangency: z(t, n, l * Math.cos(u * Qr), m),
          theta: u,
        };
      }),
      (kc = (e) => {
        var {
            cx: t,
            cy: n,
            innerRadius: r,
            outerRadius: i,
            startAngle: a,
            endAngle: o,
          } = e,
          s = Dc(a, o),
          c = a + s,
          l = z(t, n, i, a),
          u = z(t, n, i, c),
          d = `M ${l.x},${l.y}
    A ${i},${i},0,
    ${+(Math.abs(s) > 180)},${+(a > c)},
    ${u.x},${u.y}
  `;
        if (r > 0) {
          var f = z(t, n, r, a),
            p = z(t, n, r, c);
          d += `L ${p.x},${p.y}
            A ${r},${r},0,
            ${+(Math.abs(s) > 180)},${+(a <= c)},
            ${f.x},${f.y} Z`;
        } else d += `L ${t},${n} Z`;
        return d;
      }),
      (Ac = (e) => {
        var {
            cx: t,
            cy: n,
            innerRadius: r,
            outerRadius: i,
            cornerRadius: a,
            forceCornerRadius: o,
            cornerIsExternal: s,
            startAngle: c,
            endAngle: l,
          } = e,
          u = Dt(l - c),
          {
            circleTangency: d,
            lineTangency: f,
            theta: p,
          } = Oc({
            cx: t,
            cy: n,
            radius: i,
            angle: c,
            sign: u,
            cornerRadius: a,
            cornerIsExternal: s,
          }),
          {
            circleTangency: m,
            lineTangency: h,
            theta: g,
          } = Oc({
            cx: t,
            cy: n,
            radius: i,
            angle: l,
            sign: -u,
            cornerRadius: a,
            cornerIsExternal: s,
          }),
          _ = s ? Math.abs(c - l) : Math.abs(c - l) - p - g;
        if (_ < 0)
          return o
            ? `M ${f.x},${f.y}
        a${a},${a},0,0,1,${a * 2},0
        a${a},${a},0,0,1,${-a * 2},0
      `
            : kc({
                cx: t,
                cy: n,
                innerRadius: r,
                outerRadius: i,
                startAngle: c,
                endAngle: l,
              });
        var v = `M ${f.x},${f.y}
    A${a},${a},0,0,${+(u < 0)},${d.x},${d.y}
    A${i},${i},0,${+(_ > 180)},${+(u < 0)},${m.x},${m.y}
    A${a},${a},0,0,${+(u < 0)},${h.x},${h.y}
  `;
        if (r > 0) {
          var {
              circleTangency: y,
              lineTangency: b,
              theta: x,
            } = Oc({
              cx: t,
              cy: n,
              radius: r,
              angle: c,
              sign: u,
              isExternal: !0,
              cornerRadius: a,
              cornerIsExternal: s,
            }),
            {
              circleTangency: S,
              lineTangency: C,
              theta: w,
            } = Oc({
              cx: t,
              cy: n,
              radius: r,
              angle: l,
              sign: -u,
              isExternal: !0,
              cornerRadius: a,
              cornerIsExternal: s,
            }),
            T = s ? Math.abs(c - l) : Math.abs(c - l) - x - w;
          if (T < 0 && a === 0) return `${v}L${t},${n}Z`;
          v += `L${C.x},${C.y}
      A${a},${a},0,0,${+(u < 0)},${S.x},${S.y}
      A${r},${r},0,${+(T > 180)},${+(u > 0)},${y.x},${y.y}
      A${a},${a},0,0,${+(u < 0)},${b.x},${b.y}Z`;
        } else v += `L${t},${n}Z`;
        return v;
      }),
      (jc = {
        cx: 0,
        cy: 0,
        innerRadius: 0,
        outerRadius: 0,
        startAngle: 0,
        endAngle: 0,
        cornerRadius: 0,
        forceCornerRadius: !1,
        cornerIsExternal: !1,
      }),
      (Mc = (e) => {
        var t = hs(e, jc),
          {
            cx: n,
            cy: i,
            innerRadius: a,
            outerRadius: o,
            cornerRadius: s,
            forceCornerRadius: c,
            cornerIsExternal: l,
            startAngle: u,
            endAngle: d,
            className: f,
          } = t;
        if (o < a || u === d) return null;
        var p = r(`recharts-sector`, f),
          m = o - a,
          h = Nt(s, m, 0, !0),
          g =
            h > 0 && Math.abs(u - d) < 360
              ? Ac({
                  cx: n,
                  cy: i,
                  innerRadius: a,
                  outerRadius: o,
                  cornerRadius: Math.min(h, m / 2),
                  forceCornerRadius: c,
                  cornerIsExternal: l,
                  startAngle: u,
                  endAngle: d,
                })
              : kc({
                  cx: n,
                  cy: i,
                  innerRadius: a,
                  outerRadius: o,
                  startAngle: u,
                  endAngle: d,
                });
        return Ec.createElement(
          `path`,
          Tc({}, j(t, !0), { className: p, d: g }),
        );
      }));
  }))();
}
function Pc(e, t, n) {
  var r, i, a, o;
  if (e === `horizontal`)
    ((r = t.x), (a = r), (i = n.top), (o = n.top + n.height));
  else if (e === `vertical`)
    ((i = t.y), (o = i), (r = n.left), (a = n.left + n.width));
  else if (t.cx != null && t.cy != null) {
    if (e === `centric`) {
      var { cx: s, cy: c, innerRadius: l, outerRadius: u, angle: d } = t,
        f = z(s, c, l, d),
        p = z(s, c, u, d);
      ((r = f.x), (i = f.y), (a = p.x), (o = p.y));
    } else return Cc(t);
  }
  return [
    { x: r, y: i },
    { x: a, y: o },
  ];
}
function Fc() {
  return (Fc = e(() => {
    (oi(), wc());
  }))();
}
var Ic, Lc, Rc;
function zc() {
  return (zc = e(() => {
    (R(),
      (Ic = (e) => e.chartData),
      (Lc = L([Ic], (e) => {
        var t = e.chartData == null ? 0 : e.chartData.length - 1;
        return {
          chartData: e.chartData,
          computedData: e.computedData,
          dataEndIndex: t,
          dataStartIndex: 0,
        };
      })),
      (Rc = (e, t, n, r) => (r ? Lc(e) : Ic(e))));
  }))();
}
function Bc(e) {
  if (Array.isArray(e) && e.length === 2) {
    var [t, n] = e;
    if (Mo(t) && Mo(n)) return !0;
  }
  return !1;
}
function Vc(e, t, n) {
  return n ? e : [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
}
function Hc(e, t) {
  if (t && typeof e != `function` && Array.isArray(e) && e.length === 2) {
    var [n, r] = e,
      i,
      a;
    if (Mo(n)) i = n;
    else if (typeof n == `function`) return;
    if (Mo(r)) a = r;
    else if (typeof r == `function`) return;
    var o = [i, a];
    if (Bc(o)) return o;
  }
}
function Uc(e, t, n) {
  if (n || t != null) {
    if (typeof e == `function` && t != null)
      try {
        var r = e(t, n);
        if (Bc(r)) return Vc(r, t, n);
      } catch {}
    if (Array.isArray(e) && e.length === 2) {
      var [i, a] = e,
        o,
        s;
      if (i === `auto`) t != null && (o = Math.min(...t));
      else if (O(i)) o = i;
      else if (typeof i == `function`)
        try {
          t != null && (o = i(t?.[0]));
        } catch {}
      else if (typeof i == `string` && Li.test(i)) {
        var c = Li.exec(i);
        if (c == null || t == null) o = void 0;
        else {
          var l = +c[1];
          o = t[0] - l;
        }
      } else o = t?.[0];
      if (a === `auto`) t != null && (s = Math.max(...t));
      else if (O(a)) s = a;
      else if (typeof a == `function`)
        try {
          t != null && (s = a(t?.[1]));
        } catch {}
      else if (typeof a == `string` && Ri.test(a)) {
        var u = Ri.exec(a);
        if (u == null || t == null) s = void 0;
        else {
          var d = +u[1];
          s = t[1] + d;
        }
      } else s = t?.[1];
      var f = [o, s];
      if (Bc(f)) return t == null ? f : Vc(f, t, n);
    }
  }
}
function Wc() {
  return (Wc = e(() => {
    (V(), A());
  }))();
}
var Gc, Kc, qc, Jc, Yc, Xc, Zc, Qc, $c, el, tl;
function nl() {
  return (nl = e(() => {
    ((Gc = (e) => e),
      (Kc = { "@@functional/placeholder": !0 }),
      (qc = (e) => e === Kc),
      (Jc = (e) =>
        function t() {
          return arguments.length === 0 ||
            (arguments.length === 1 &&
              qc(arguments.length <= 0 ? void 0 : arguments[0]))
            ? t
            : e(...arguments);
        }),
      (Yc = (e, t) =>
        e === 1
          ? t
          : Jc(function () {
              var n = [...arguments],
                r = n.filter((e) => e !== Kc).length;
              return r >= e
                ? t(...n)
                : Yc(
                    e - r,
                    Jc(function () {
                      var e = [...arguments];
                      return t(...n.map((t) => (qc(t) ? e.shift() : t)), ...e);
                    }),
                  );
            })),
      (Xc = (e) => Yc(e.length, e)),
      (Zc = (e, t) => {
        for (var n = [], r = e; r < t; ++r) n[r - e] = r;
        return n;
      }),
      (Qc = Xc((e, t) =>
        Array.isArray(t)
          ? t.map(e)
          : Object.keys(t)
              .map((e) => t[e])
              .map(e),
      )),
      ($c = function () {
        var e = [...arguments];
        if (!e.length) return Gc;
        var t = e.reverse(),
          n = t[0],
          r = t.slice(1);
        return function () {
          return r.reduce((e, t) => t(e), n(...arguments));
        };
      }),
      (el = (e) =>
        Array.isArray(e) ? e.reverse() : e.split(``).reverse().join(``)),
      (tl = (e) => {
        var t = null,
          n = null;
        return function () {
          var r = [...arguments];
          return t && r.every((e, n) => e === t?.[n])
            ? n
            : ((t = r), (n = e(...r)), n);
        };
      }));
  }))();
}
function rl(e) {
  return e === 0
    ? 1
    : Math.floor(new al.default(e).abs().log(10).toNumber()) + 1;
}
function il(e, t, n) {
  for (var r = new al.default(e), i = 0, a = []; r.lt(t) && i < 1e5; )
    (a.push(r.toNumber()), (r = r.add(n)), i++);
  return a;
}
var al;
function ol() {
  return (ol = e(() => {
    ((al = t(p())),
      nl(),
      Xc((e, t, n) => {
        var r = +e;
        return r + n * (+t - r);
      }),
      Xc((e, t, n) => {
        var r = t - +e;
        return ((r ||= 1 / 0), (n - e) / r);
      }),
      Xc((e, t, n) => {
        var r = t - +e;
        return ((r ||= 1 / 0), Math.max(0, Math.min(1, (n - e) / r)));
      }));
  }))();
}
function sl(e) {
  var [t, n] = e,
    r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6,
    i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
    a = Math.max(r, 2),
    [o, s] = ll([t, n]);
  if (o === -1 / 0 || s === 1 / 0) {
    var c =
      s === 1 / 0
        ? [o, ...Zc(0, r - 1).map(() => 1 / 0)]
        : [...Zc(0, r - 1).map(() => -1 / 0), s];
    return t > n ? el(c) : c;
  }
  if (o === s) return dl(o, r, i);
  var { step: l, tickMin: u, tickMax: d } = fl(o, s, a, i, 0),
    f = il(u, d.add(new G.default(0.1).mul(l)), l);
  return t > n ? el(f) : f;
}
function cl(e, t) {
  var [n, r] = e,
    i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
    [a, o] = ll([n, r]);
  if (a === -1 / 0 || o === 1 / 0) return [n, r];
  if (a === o) return [a];
  var s = Math.max(t, 2),
    c = ul(new G.default(o).sub(a).div(s - 1), i, 0),
    l = [...il(new G.default(a), new G.default(o), c), o];
  return (i === !1 && (l = l.map((e) => Math.round(e))), n > r ? el(l) : l);
}
var G, ll, ul, dl, fl, pl, ml;
function hl() {
  return (hl = e(() => {
    ((G = t(p())),
      nl(),
      ol(),
      (ll = (e) => {
        var [t, n] = e,
          [r, i] = [t, n];
        return (t > n && ([r, i] = [n, t]), [r, i]);
      }),
      (ul = (e, t, n) => {
        if (e.lte(0)) return new G.default(0);
        var r = rl(e.toNumber()),
          i = new G.default(10).pow(r),
          a = e.div(i),
          o = r === 1 ? 0.1 : 0.05,
          s = new G.default(Math.ceil(a.div(o).toNumber()))
            .add(n)
            .mul(o)
            .mul(i);
        return t
          ? new G.default(s.toNumber())
          : new G.default(Math.ceil(s.toNumber()));
      }),
      (dl = (e, t, n) => {
        var r = new G.default(1),
          i = new G.default(e);
        if (!i.isint() && n) {
          var a = Math.abs(e);
          a < 1
            ? ((r = new G.default(10).pow(rl(e) - 1)),
              (i = new G.default(Math.floor(i.div(r).toNumber())).mul(r)))
            : a > 1 && (i = new G.default(Math.floor(e)));
        } else
          e === 0
            ? (i = new G.default(Math.floor((t - 1) / 2)))
            : n || (i = new G.default(Math.floor(e)));
        var o = Math.floor((t - 1) / 2);
        return $c(
          Qc((e) => i.add(new G.default(e - o).mul(r)).toNumber()),
          Zc,
        )(0, t);
      }),
      (fl = function (e, t, n, r) {
        var i =
          arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0;
        if (!Number.isFinite((t - e) / (n - 1)))
          return {
            step: new G.default(0),
            tickMin: new G.default(0),
            tickMax: new G.default(0),
          };
        var a = ul(new G.default(t).sub(e).div(n - 1), r, i),
          o;
        e <= 0 && t >= 0
          ? (o = new G.default(0))
          : ((o = new G.default(e).add(t).div(2)),
            (o = o.sub(new G.default(o).mod(a))));
        var s = Math.ceil(o.sub(e).div(a).toNumber()),
          c = Math.ceil(new G.default(t).sub(o).div(a).toNumber()),
          l = s + c + 1;
        return l > n
          ? fl(e, t, n, r, i + 1)
          : (l < n &&
              ((c = t > 0 ? c + (n - l) : c), (s = t > 0 ? s : s + (n - l))),
            {
              step: a,
              tickMin: o.sub(new G.default(s).mul(a)),
              tickMax: o.add(new G.default(c).mul(a)),
            });
      }),
      (pl = tl(sl)),
      (ml = tl(cl)));
  }))();
}
var gl, _l, vl, yl, bl, xl, Sl, Cl, wl;
function Tl() {
  return (Tl = e(() => {
    ((gl = (e) => e.rootProps.maxBarSize),
      (_l = (e) => e.rootProps.barGap),
      (vl = (e) => e.rootProps.barCategoryGap),
      (yl = (e) => e.rootProps.barSize),
      (bl = (e) => e.rootProps.stackOffset),
      (xl = (e) => e.options.chartName),
      (Sl = (e) => e.rootProps.syncId),
      (Cl = (e) => e.rootProps.syncMethod),
      (wl = (e) => e.options.eventEmitter));
  }))();
}
var El;
function Dl() {
  return (Dl = e(() => {
    El = {
      allowDuplicatedCategory: !0,
      angleAxisId: 0,
      axisLine: !0,
      cx: 0,
      cy: 0,
      orientation: `outer`,
      reversed: !1,
      scale: `auto`,
      tick: !0,
      tickLine: !0,
      tickSize: 8,
      type: `category`,
    };
  }))();
}
var Ol;
function kl() {
  return (kl = e(() => {
    Ol = {
      allowDataOverflow: !1,
      allowDuplicatedCategory: !0,
      angle: 0,
      axisLine: !0,
      cx: 0,
      cy: 0,
      orientation: `right`,
      radiusAxisId: 0,
      scale: `auto`,
      stroke: `#ccc`,
      tick: !0,
      tickCount: 5,
      type: `number`,
    };
  }))();
}
var Al;
function jl() {
  return (jl = e(() => {
    Al = (e, t) => {
      if (e && t) return e != null && e.reversed ? [t[1], t[0]] : t;
    };
  }))();
}
var Ml, Nl, Pl, Fl, Il, Ll, Rl, zl, Bl, Vl, Hl, Ul, Wl, Gl;
function Kl() {
  return (Kl = e(() => {
    (R(),
      Ki(),
      da(),
      oi(),
      A(),
      Dl(),
      kl(),
      jl(),
      W(),
      (Ml = {
        allowDataOverflow: !1,
        allowDecimals: !1,
        allowDuplicatedCategory: !1,
        dataKey: void 0,
        domain: void 0,
        id: El.angleAxisId,
        includeHidden: !1,
        name: void 0,
        reversed: El.reversed,
        scale: El.scale,
        tick: El.tick,
        tickCount: void 0,
        ticks: void 0,
        type: El.type,
        unit: void 0,
      }),
      (Nl = {
        allowDataOverflow: Ol.allowDataOverflow,
        allowDecimals: !1,
        allowDuplicatedCategory: Ol.allowDuplicatedCategory,
        dataKey: void 0,
        domain: void 0,
        id: Ol.radiusAxisId,
        includeHidden: !1,
        name: void 0,
        reversed: !1,
        scale: Ol.scale,
        tick: Ol.tick,
        tickCount: Ol.tickCount,
        ticks: void 0,
        type: Ol.type,
        unit: void 0,
      }),
      (Pl = {
        allowDataOverflow: !1,
        allowDecimals: !1,
        allowDuplicatedCategory: El.allowDuplicatedCategory,
        dataKey: void 0,
        domain: void 0,
        id: El.angleAxisId,
        includeHidden: !1,
        name: void 0,
        reversed: !1,
        scale: El.scale,
        tick: El.tick,
        tickCount: void 0,
        ticks: void 0,
        type: `number`,
        unit: void 0,
      }),
      (Fl = {
        allowDataOverflow: Ol.allowDataOverflow,
        allowDecimals: !1,
        allowDuplicatedCategory: Ol.allowDuplicatedCategory,
        dataKey: void 0,
        domain: void 0,
        id: Ol.radiusAxisId,
        includeHidden: !1,
        name: void 0,
        reversed: !1,
        scale: Ol.scale,
        tick: Ol.tick,
        tickCount: Ol.tickCount,
        ticks: void 0,
        type: `category`,
        unit: void 0,
      }),
      (Il = (e, t) =>
        e.polarAxis.angleAxis[t] == null
          ? e.layout.layoutType === `radial`
            ? Pl
            : Ml
          : e.polarAxis.angleAxis[t]),
      (Ll = (e, t) =>
        e.polarAxis.radiusAxis[t] == null
          ? e.layout.layoutType === `radial`
            ? Fl
            : Nl
          : e.polarAxis.radiusAxis[t]),
      (Rl = (e) => e.polarOptions),
      (zl = L([Hi, Ui, H], ei)),
      (Bl = L([Rl, zl], (e, t) => {
        if (e != null) return Nt(e.innerRadius, t, 0);
      })),
      (Vl = L([Rl, zl], (e, t) => {
        if (e != null) return Nt(e.outerRadius, t, t * 0.8);
      })),
      (Hl = (e) => {
        if (e == null) return [0, 0];
        var { startAngle: t, endAngle: n } = e;
        return [t, n];
      }),
      (Ul = L([Rl], Hl)),
      L([Il, Ul], Al),
      (Wl = L([zl, Bl, Vl], (e, t, n) => {
        if (e != null && t != null && n != null) return [t, n];
      })),
      L([Ll, Wl], Al),
      (Gl = L([U, Rl, Bl, Vl, Hi, Ui], (e, t, n, r, i, a) => {
        if (
          !(
            (e !== `centric` && e !== `radial`) ||
            t == null ||
            n == null ||
            r == null
          )
        ) {
          var { cx: o, cy: s, startAngle: c, endAngle: l } = t;
          return {
            cx: Nt(o, i, i / 2),
            cy: Nt(s, a, a / 2),
            innerRadius: n,
            outerRadius: r,
            startAngle: c,
            endAngle: l,
            clockWise: !1,
          };
        }
      })));
  }))();
}
var K;
function ql() {
  return (ql = e(() => {
    K = (e, t) => t;
  }))();
}
var Jl;
function Yl() {
  return (Yl = e(() => {
    Jl = (e, t, n) => n;
  }))();
}
function Xl(e) {
  return e?.id;
}
var q;
function Zl() {
  return (Zl = e(() => {
    (W(),
      (q = (e) => {
        var t = U(e);
        return t === `horizontal`
          ? `xAxis`
          : t === `vertical`
            ? `yAxis`
            : t === `centric`
              ? `angleAxis`
              : `radiusAxis`;
      }));
  }))();
}
var Ql;
function $l() {
  return ($l = e(() => {
    Ql = (e) => e.tooltip.settings.axisId;
  }))();
}
var J, eu;
function tu() {
  return (tu = e(() => {
    (R(),
      vf(),
      Zl(),
      $l(),
      (J = (e) => {
        var t = q(e),
          n = Ql(e);
        return Au(e, t, n);
      }),
      (eu = L([J], (e) => e?.dataKey)));
  }))();
}
function nu(e, t, n) {
  var { chartData: r = [] } = t,
    { allowDuplicatedCategory: i, dataKey: a } = n,
    o = new Map();
  return (
    e.forEach((e) => {
      var t = e.data ?? r;
      if (t != null && t.length !== 0) {
        var n = Xl(e);
        t.forEach((t, r) => {
          var s = a == null || i ? r : String(B(t, a, null)),
            c = B(t, e.dataKey, 0),
            l = o.has(s) ? o.get(s) : {};
          (Object.assign(l, { [n]: c }), o.set(s, l));
        });
      }
    }),
    Array.from(o.values())
  );
}
function ru() {
  return (ru = e(() => {
    V();
  }))();
}
function iu(e) {
  return e.stackId != null && e.dataKey != null;
}
function au(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ou(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? au(Object(n), !0).forEach(function (t) {
          su(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : au(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function su(e, t, n) {
  return (
    (t = cu(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function cu(e) {
  var t = lu(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function lu(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function uu(e, t) {
  return (n) => {
    switch (e) {
      case `xAxis`:
        return `xAxisId` in n && n.xAxisId === t;
      case `yAxis`:
        return `yAxisId` in n && n.yAxisId === t;
      case `zAxis`:
        return `zAxisId` in n && n.zAxisId === t;
      case `angleAxis`:
        return `angleAxisId` in n && n.angleAxisId === t;
      case `radiusAxis`:
        return `radiusAxisId` in n && n.radiusAxisId === t;
      default:
        return !1;
    }
  };
}
function du(e, t) {
  switch (e) {
    case `xAxis`:
      return t.direction === `x`;
    case `yAxis`:
      return t.direction === `y`;
    default:
      return !1;
  }
}
function fu(e) {
  return e
    .filter((e) => At(e) || e instanceof Date)
    .map(Number)
    .filter((e) => Ot(e) === !1);
}
function pu(e, t, n) {
  return !n || typeof t != `number` || Ot(t) || !n.length
    ? []
    : fu(
        n.flatMap((n) => {
          var r = B(e, n.dataKey),
            i,
            a;
          if ((Array.isArray(r) ? ([i, a] = r) : (i = a = r), Mo(i) && Mo(a)))
            return [t - i, t + a];
        }),
      );
}
function mu(e) {
  var { value: t } = e;
  if (At(t) || t instanceof Date) return t;
}
function hu(e) {
  if (e != null) {
    if (e in _) return _[e]();
    var t = `scale${Lt(e)}`;
    if (t in _) return _[t]();
  }
}
function gu(e, t, n, r) {
  if (n != null && r != null) {
    if (typeof e.scale == `function`) return e.scale.copy().domain(n).range(r);
    var i = hu(t);
    if (i != null) {
      var a = i.domain(n).range(r);
      return (Ei(a), a);
    }
  }
}
function _u(e, t) {
  return e.id < t.id ? -1 : +(e.id > t.id);
}
var vu,
  yu,
  bu,
  xu,
  Su,
  Cu,
  wu,
  Tu,
  Eu,
  Du,
  Ou,
  ku,
  Au,
  ju,
  Mu,
  Nu,
  Pu,
  Fu,
  Iu,
  Lu,
  Ru,
  zu,
  Bu,
  Vu,
  Hu,
  Uu,
  Wu,
  Gu,
  Ku,
  qu,
  Ju,
  Yu,
  Xu,
  Zu,
  Qu,
  $u,
  ed,
  td,
  nd,
  rd,
  id,
  ad,
  od,
  sd,
  cd,
  ld,
  ud,
  dd,
  fd,
  pd,
  md,
  hd,
  gd,
  _d,
  vd,
  yd,
  bd,
  xd,
  Sd,
  Cd,
  wd,
  Td,
  Ed,
  Dd,
  Od,
  kd,
  Ad,
  jd,
  Md,
  Nd,
  Pd,
  Fd,
  Id,
  Ld,
  Rd,
  zd,
  Bd,
  Vd,
  Hd,
  Ud,
  Wd,
  Gd,
  Kd,
  qd,
  Jd,
  Yd,
  Xd,
  Zd,
  Qd,
  $d,
  ef,
  tf,
  nf,
  rf,
  af,
  of,
  sf,
  cf,
  lf,
  uf,
  df,
  ff,
  pf,
  mf,
  hf,
  gf,
  _f;
function vf() {
  return (vf = e(() => {
    (R(),
      (vu = t(g())),
      m(),
      W(),
      V(),
      zc(),
      Wc(),
      A(),
      hl(),
      Ki(),
      Yi(),
      da(),
      va(),
      Tl(),
      Kl(),
      ql(),
      Yl(),
      jl(),
      Qi(),
      tu(),
      ru(),
      (yu = [0, `auto`]),
      (bu = {
        allowDataOverflow: !1,
        allowDecimals: !0,
        allowDuplicatedCategory: !0,
        angle: 0,
        dataKey: void 0,
        domain: void 0,
        height: 30,
        hide: !0,
        id: 0,
        includeHidden: !1,
        interval: `preserveEnd`,
        minTickGap: 5,
        mirror: !1,
        name: void 0,
        orientation: `bottom`,
        padding: { left: 0, right: 0 },
        reversed: !1,
        scale: `auto`,
        tick: !0,
        tickCount: 5,
        tickFormatter: void 0,
        ticks: void 0,
        type: `category`,
        unit: void 0,
      }),
      (xu = (e, t) => e.cartesianAxis.xAxis[t]),
      (Su = (e, t) => xu(e, t) ?? bu),
      (Cu = {
        allowDataOverflow: !1,
        allowDecimals: !0,
        allowDuplicatedCategory: !0,
        angle: 0,
        dataKey: void 0,
        domain: yu,
        hide: !0,
        id: 0,
        includeHidden: !1,
        interval: `preserveEnd`,
        minTickGap: 5,
        mirror: !1,
        name: void 0,
        orientation: `left`,
        padding: { top: 0, bottom: 0 },
        reversed: !1,
        scale: `auto`,
        tick: !0,
        tickCount: 5,
        tickFormatter: void 0,
        ticks: void 0,
        type: `number`,
        unit: void 0,
        width: 60,
      }),
      (wu = (e, t) => e.cartesianAxis.yAxis[t]),
      (Tu = (e, t) => wu(e, t) ?? Cu),
      (Eu = {
        domain: [0, `auto`],
        includeHidden: !1,
        reversed: !1,
        allowDataOverflow: !1,
        allowDuplicatedCategory: !1,
        dataKey: void 0,
        id: 0,
        name: ``,
        range: [64, 64],
        scale: `auto`,
        type: `number`,
        unit: ``,
      }),
      (Du = (e, t) => e.cartesianAxis.zAxis[t] ?? Eu),
      (Ou = (e, t, n) => {
        switch (t) {
          case `xAxis`:
            return Su(e, n);
          case `yAxis`:
            return Tu(e, n);
          case `zAxis`:
            return Du(e, n);
          case `angleAxis`:
            return Il(e, n);
          case `radiusAxis`:
            return Ll(e, n);
          default:
            throw Error(`Unexpected axis type: ${t}`);
        }
      }),
      (ku = (e, t, n) => {
        switch (t) {
          case `xAxis`:
            return Su(e, n);
          case `yAxis`:
            return Tu(e, n);
          default:
            throw Error(`Unexpected axis type: ${t}`);
        }
      }),
      (Au = (e, t, n) => {
        switch (t) {
          case `xAxis`:
            return Su(e, n);
          case `yAxis`:
            return Tu(e, n);
          case `angleAxis`:
            return Il(e, n);
          case `radiusAxis`:
            return Ll(e, n);
          default:
            throw Error(`Unexpected axis type: ${t}`);
        }
      }),
      (ju = (e) =>
        e.graphicalItems.cartesianItems.some((e) => e.type === `bar`) ||
        e.graphicalItems.polarItems.some((e) => e.type === `radialBar`)),
      (Mu = (e) => e.graphicalItems.cartesianItems),
      (Nu = L([K, Jl], uu)),
      (Pu = (e, t, n) =>
        e.filter(n).filter((e) => t?.includeHidden === !0 || !e.hide)),
      (Fu = L([Mu, Ou, Nu], Pu)),
      (Iu = L([Fu], (e) =>
        e.filter((e) => e.type === `area` || e.type === `bar`).filter(iu),
      )),
      (Lu = (e) => e.filter((e) => !(`stackId` in e) || e.stackId === void 0)),
      (Ru = L([Fu], Lu)),
      (zu = (e) =>
        e
          .map((e) => e.data)
          .filter(Boolean)
          .flat(1)),
      (Bu = L([Fu], zu)),
      (Vu = (e, t) => {
        var { chartData: n = [], dataStartIndex: r, dataEndIndex: i } = t;
        return e.length > 0 ? e : n.slice(r, i + 1);
      }),
      (Hu = L([Bu, Rc], Vu)),
      (Uu = (e, t, n) =>
        t?.dataKey == null
          ? n.length > 0
            ? n
                .map((e) => e.dataKey)
                .flatMap((t) => e.map((e) => ({ value: B(e, t) })))
            : e.map((e) => ({ value: e }))
          : e.map((e) => ({ value: B(e, t.dataKey) }))),
      (Wu = L([Hu, Ou, Fu], Uu)),
      (Gu = L([Iu, Rc, J], nu)),
      (Ku = (e, t, n) => {
        var r = t.reduce(
          (e, t) =>
            t.stackId == null
              ? e
              : (e[t.stackId] ?? (e[t.stackId] = []), e[t.stackId].push(t), e),
          {},
        );
        return Object.fromEntries(
          Object.entries(r).map((t) => {
            var [r, i] = t,
              a = i.map(Xl);
            return [r, { stackedData: ji(e, a, n), graphicalItems: i }];
          }),
        );
      }),
      (qu = L([Gu, Iu, bl], Ku)),
      (Ju = (e, t, n) => {
        var { dataStartIndex: r, dataEndIndex: i } = t;
        if (n !== `zAxis`) {
          var a = Ii(e, r, i);
          if (a == null || a[0] !== 0 || a[1] !== 0) return a;
        }
      }),
      (Yu = L([qu, Ic, K], Ju)),
      (Xu = (e, t, n, r, i) =>
        n.length > 0
          ? e
              .flatMap((e) =>
                n.flatMap((n) => {
                  var a = r[n.id]?.filter((e) => du(i, e)),
                    o = B(e, t.dataKey ?? n.dataKey);
                  return { value: o, errorDomain: pu(e, o, a) };
                }),
              )
              .filter(Boolean)
          : t?.dataKey == null
            ? e.map((e) => ({ value: e, errorDomain: [] }))
            : e.map((e) => ({ value: B(e, t.dataKey), errorDomain: [] }))),
      (Zu = (e) => e.errorBars),
      (Qu = (e, t, n) =>
        e
          .flatMap((e) => t[e.id])
          .filter(Boolean)
          .filter((e) => du(n, e))),
      L([Ru, Zu, K], Qu),
      ($u = L([Hu, Ou, Ru, Zu, K], Xu)),
      (ed = (e) => {
        var t = fu(e.flatMap((e) => [e.value, e.errorDomain]).flat(1));
        if (t.length !== 0) return [Math.min(...t), Math.max(...t)];
      }),
      (td = (e, t, n) => {
        var r = e.map(mu).filter((e) => e != null);
        return n && (t.dataKey == null || (t.allowDuplicatedCategory && Pt(r)))
          ? (0, vu.default)(0, e.length)
          : t.allowDuplicatedCategory
            ? r
            : Array.from(new Set(r));
      }),
      (nd = (e) => {
        if (e == null || !(`domain` in e)) return yu;
        if (e.domain != null) return e.domain;
        if (e.ticks != null) {
          if (e.type === `number`) {
            var t = fu(e.ticks);
            return [Math.min(...t), Math.max(...t)];
          }
          if (e.type === `category`) return e.ticks.map(String);
        }
        return e?.domain ?? yu;
      }),
      (rd = function () {
        var e = [...arguments].filter(Boolean);
        if (e.length !== 0) {
          var t = e.flat();
          return [Math.min(...t), Math.max(...t)];
        }
      }),
      (id = (e) => e.referenceElements.dots),
      (ad = (e, t, n) =>
        e
          .filter((e) => e.ifOverflow === `extendDomain`)
          .filter((e) => (t === `xAxis` ? e.xAxisId === n : e.yAxisId === n))),
      (od = L([id, K, Jl], ad)),
      (sd = (e) => e.referenceElements.areas),
      (cd = L([sd, K, Jl], ad)),
      (ld = (e) => e.referenceElements.lines),
      (ud = L([ld, K, Jl], ad)),
      (dd = (e, t) => {
        var n = fu(e.map((e) => (t === `xAxis` ? e.x : e.y)));
        if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
      }),
      (fd = L(od, K, dd)),
      (pd = (e, t) => {
        var n = fu(
          e.flatMap((e) => [
            t === `xAxis` ? e.x1 : e.y1,
            t === `xAxis` ? e.x2 : e.y2,
          ]),
        );
        if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
      }),
      (md = L([cd, K], pd)),
      (hd = (e, t) => {
        var n = fu(e.map((e) => (t === `xAxis` ? e.x : e.y)));
        if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
      }),
      (gd = L(ud, K, hd)),
      (_d = L(fd, gd, md, (e, t, n) => rd(e, n, t))),
      (vd = L([Ou], nd)),
      (yd = (e, t, n, r, i, a, o) =>
        Hc(t, e.allowDataOverflow) ??
        Uc(
          t,
          (a === `vertical` && o === `xAxis`) ||
            (a === `horizontal` && o === `yAxis`)
            ? rd(n, i, ed(r))
            : rd(i, ed(r)),
          e.allowDataOverflow,
        )),
      (bd = L([Ou, vd, Yu, $u, _d, U, K], yd)),
      (xd = [0, 1]),
      (Sd = (e, t, n, r, i, a, o) => {
        if ((e != null && n != null && n.length !== 0) || o !== void 0) {
          var { dataKey: s, type: c } = e,
            l = Si(t, a);
          return l && s == null
            ? (0, vu.default)(0, n.length)
            : c === `category`
              ? td(r, e, l)
              : i === `expand`
                ? xd
                : o;
        }
      }),
      (Cd = L([Ou, U, Hu, Wu, bl, K, bd], Sd)),
      (wd = (e, t, n, r, i) => {
        if (e != null) {
          var { scale: a, type: o } = e;
          if (a === `auto`)
            return t === `radial` && i === `radiusAxis`
              ? `band`
              : t === `radial` && i === `angleAxis`
                ? `linear`
                : o === `category` &&
                    r &&
                    (r.indexOf(`LineChart`) >= 0 ||
                      r.indexOf(`AreaChart`) >= 0 ||
                      (r.indexOf(`ComposedChart`) >= 0 && !n))
                  ? `point`
                  : o === `category`
                    ? `band`
                    : `linear`;
          if (typeof a == `string`) {
            var s = `scale${Lt(a)}`;
            return s in _ ? s : `point`;
          }
        }
      }),
      (Td = L([Ou, U, ju, xl, K], wd)),
      (Ed = (e, t, n) => {
        var r = nd(t);
        if (n === `auto` || n === `linear`) {
          if (
            t != null &&
            t.tickCount &&
            Array.isArray(r) &&
            (r[0] === `auto` || r[1] === `auto`) &&
            Bc(e)
          )
            return pl(e, t.tickCount, t.allowDecimals);
          if (t != null && t.tickCount && t.type === `number` && Bc(e))
            return ml(e, t.tickCount, t.allowDecimals);
        }
      }),
      (Dd = L([Cd, Au, Td], Ed)),
      (Od = (e, t, n, r) => {
        if (
          r !== `angleAxis` &&
          e?.type === `number` &&
          Bc(t) &&
          Array.isArray(n) &&
          n.length > 0
        ) {
          var i = t[0],
            a = n[0],
            o = t[1],
            s = n[n.length - 1];
          return [Math.min(i, a), Math.max(o, s)];
        }
        return t;
      }),
      (kd = L([Ou, Cd, Dd, K], Od)),
      (Ad = L(Wu, Ou, (e, t) => {
        if (t && t.type === `number`) {
          var n = 1 / 0,
            r = Array.from(fu(e.map((e) => e.value))).sort((e, t) => e - t);
          if (r.length < 2) return 1 / 0;
          var i = r[r.length - 1] - r[0];
          if (i === 0) return 1 / 0;
          for (var a = 0; a < r.length - 1; a++) {
            var o = r[a + 1] - r[a];
            n = Math.min(n, o);
          }
          return n / i;
        }
      })),
      (jd = L(
        Ad,
        U,
        vl,
        H,
        (e, t, n, r) => r,
        (e, t, n, r, i) => {
          if (!Mo(e)) return 0;
          var a = t === `vertical` ? r.height : r.width;
          if (i === `gap`) return (e * a) / 2;
          if (i === `no-gap`) {
            var o = Nt(n, e * a),
              s = (e * a) / 2;
            return s - o - ((s - o) / a) * o;
          }
          return 0;
        },
      )),
      (Md = (e, t) => {
        var n = Su(e, t);
        return n == null || typeof n.padding != `string`
          ? 0
          : jd(e, `xAxis`, t, n.padding);
      }),
      (Nd = (e, t) => {
        var n = Tu(e, t);
        return n == null || typeof n.padding != `string`
          ? 0
          : jd(e, `yAxis`, t, n.padding);
      }),
      (Pd = L(Su, Md, (e, t) => {
        if (e == null) return { left: 0, right: 0 };
        var { padding: n } = e;
        return typeof n == `string`
          ? { left: t, right: t }
          : { left: (n.left ?? 0) + t, right: (n.right ?? 0) + t };
      })),
      (Fd = L(Tu, Nd, (e, t) => {
        if (e == null) return { top: 0, bottom: 0 };
        var { padding: n } = e;
        return typeof n == `string`
          ? { top: t, bottom: t }
          : { top: (n.top ?? 0) + t, bottom: (n.bottom ?? 0) + t };
      })),
      (Id = L([H, Pd, _a, ga, (e, t, n) => n], (e, t, n, r, i) => {
        var { padding: a } = r;
        return i
          ? [a.left, n.width - a.right]
          : [e.left + t.left, e.left + e.width - t.right];
      })),
      (Ld = L([H, U, Fd, _a, ga, (e, t, n) => n], (e, t, n, r, i, a) => {
        var { padding: o } = i;
        return a
          ? [r.height - o.bottom, o.top]
          : t === `horizontal`
            ? [e.top + e.height - n.bottom, e.top + n.top]
            : [e.top + n.top, e.top + e.height - n.bottom];
      })),
      (Rd = (e, t, n, r) => {
        switch (t) {
          case `xAxis`:
            return Id(e, n, r);
          case `yAxis`:
            return Ld(e, n, r);
          case `zAxis`:
            return Du(e, n)?.range;
          case `angleAxis`:
            return Ul(e);
          case `radiusAxis`:
            return Wl(e, n);
          default:
            return;
        }
      }),
      (zd = L([Ou, Rd], Al)),
      (Bd = L([Ou, Td, kd, zd], gu)),
      L([Fu, Zu, K], Qu),
      (Vd = (e, t) => t),
      (Hd = (e, t, n) => n),
      (Ud = L(qi, Vd, Hd, (e, t, n) =>
        e
          .filter((e) => e.orientation === t)
          .filter((e) => e.mirror === n)
          .sort(_u),
      )),
      (Wd = L(Ji, Vd, Hd, (e, t, n) =>
        e
          .filter((e) => e.orientation === t)
          .filter((e) => e.mirror === n)
          .sort(_u),
      )),
      (Gd = (e, t) => ({ width: e.width, height: t.height })),
      (Kd = (e, t) => ({
        width: typeof t.width == `number` ? t.width : 60,
        height: e.height,
      })),
      (qd = L(H, Su, Gd)),
      (Jd = (e, t, n) => {
        switch (t) {
          case `top`:
            return e.top;
          case `bottom`:
            return n - e.bottom;
          default:
            return 0;
        }
      }),
      (Yd = (e, t, n) => {
        switch (t) {
          case `left`:
            return e.left;
          case `right`:
            return n - e.right;
          default:
            return 0;
        }
      }),
      (Xd = L(Ui, H, Ud, Vd, Hd, (e, t, n, r, i) => {
        var a = {},
          o;
        return (
          n.forEach((n) => {
            var s = Gd(t, n);
            o ??= Jd(t, r, e);
            var c = (r === `top` && !i) || (r === `bottom` && i);
            ((a[n.id] = o - Number(c) * s.height),
              (o += (c ? -1 : 1) * s.height));
          }),
          a
        );
      })),
      (Zd = L(Hi, H, Wd, Vd, Hd, (e, t, n, r, i) => {
        var a = {},
          o;
        return (
          n.forEach((n) => {
            var s = Kd(t, n);
            o ??= Yd(t, r, e);
            var c = (r === `left` && !i) || (r === `right` && i);
            ((a[n.id] = o - Number(c) * s.width),
              (o += (c ? -1 : 1) * s.width));
          }),
          a
        );
      })),
      (Qd = (e, t) => {
        var n = Su(e, t);
        if (n != null) return Xd(e, n.orientation, n.mirror);
      }),
      ($d = L([H, Su, Qd, (e, t) => t], (e, t, n, r) => {
        if (t != null) {
          var i = n?.[r];
          return i == null ? { x: e.left, y: 0 } : { x: e.left, y: i };
        }
      })),
      (ef = (e, t) => {
        var n = Tu(e, t);
        if (n != null) return Zd(e, n.orientation, n.mirror);
      }),
      (tf = L([H, Tu, ef, (e, t) => t], (e, t, n, r) => {
        if (t != null) {
          var i = n?.[r];
          return i == null ? { x: 0, y: e.top } : { x: i, y: e.top };
        }
      })),
      (nf = L(H, Tu, (e, t) => ({
        width: typeof t.width == `number` ? t.width : 60,
        height: e.height,
      }))),
      (rf = (e, t, n) => {
        switch (t) {
          case `xAxis`:
            return qd(e, n).width;
          case `yAxis`:
            return nf(e, n).height;
          default:
            return;
        }
      }),
      (af = (e, t, n, r) => {
        if (n != null) {
          var { allowDuplicatedCategory: i, type: a, dataKey: o } = n,
            s = Si(e, r),
            c = t.map((e) => e.value);
          if (o && s && a === `category` && i && Pt(c)) return c;
        }
      }),
      (of = L([U, Wu, Ou, K], af)),
      (sf = (e, t, n, r) => {
        if (n != null && n.dataKey != null) {
          var { type: i, scale: a } = n;
          if (Si(e, r) && (i === `number` || a !== `auto`))
            return t.map((e) => e.value);
        }
      }),
      (cf = L([U, Wu, Au, K], sf)),
      (lf = L(
        [U, ku, Td, Bd, of, cf, Rd, Dd, K],
        (e, t, n, r, i, a, o, s, c) => {
          if (t == null) return null;
          var l = Si(e, c);
          return {
            angle: t.angle,
            interval: t.interval,
            minTickGap: t.minTickGap,
            orientation: t.orientation,
            tick: t.tick,
            tickCount: t.tickCount,
            tickFormatter: t.tickFormatter,
            ticks: t.ticks,
            type: t.type,
            unit: t.unit,
            axisType: c,
            categoricalDomain: a,
            duplicateDomain: i,
            isCategorical: l,
            niceTicks: s,
            range: o,
            realScaleType: n,
            scale: r,
          };
        },
      )),
      (uf = (e, t, n, r, i, a, o, s, c) => {
        if (t != null && r != null) {
          var l = Si(e, c),
            { type: u, ticks: d, tickCount: f } = t,
            p =
              n === `scaleBand` && typeof r.bandwidth == `function`
                ? r.bandwidth() / 2
                : 2,
            m = u === `category` && r.bandwidth ? r.bandwidth() / p : 0;
          m =
            c === `angleAxis` && a != null && a.length >= 2
              ? Dt(a[0] - a[1]) * 2 * m
              : m;
          var h = d || i;
          return h
            ? h
                .map((e, t) => ({
                  index: t,
                  coordinate: r(o ? o.indexOf(e) : e) + m,
                  value: e,
                  offset: m,
                }))
                .filter((e) => !Ot(e.coordinate))
            : l && s
              ? s.map((e, t) => ({
                  coordinate: r(e) + m,
                  value: e,
                  index: t,
                  offset: m,
                }))
              : r.ticks
                ? r
                    .ticks(f)
                    .map((e) => ({ coordinate: r(e) + m, value: e, offset: m }))
                : r.domain().map((e, t) => ({
                    coordinate: r(e) + m,
                    value: o ? o[e] : e,
                    index: t,
                    offset: m,
                  }));
        }
      }),
      (df = L([U, Au, Td, Bd, Dd, Rd, of, cf, K], uf)),
      (ff = (e, t, n, r, i, a, o) => {
        if (t != null && n != null && r != null && r[0] !== r[1]) {
          var s = Si(e, o),
            { tickCount: c } = t,
            l = 0;
          return (
            (l =
              o === `angleAxis` && r?.length >= 2
                ? Dt(r[0] - r[1]) * 2 * l
                : l),
            s && a
              ? a.map((e, t) => ({
                  coordinate: n(e) + l,
                  value: e,
                  index: t,
                  offset: l,
                }))
              : n.ticks
                ? n
                    .ticks(c)
                    .map((e) => ({ coordinate: n(e) + l, value: e, offset: l }))
                : n.domain().map((e, t) => ({
                    coordinate: n(e) + l,
                    value: i ? i[e] : e,
                    index: t,
                    offset: l,
                  }))
          );
        }
      }),
      (pf = L([U, Au, Bd, Rd, of, cf, K], ff)),
      (mf = L(Ou, Bd, (e, t) => {
        if (e != null && t != null) return ou(ou({}, e), {}, { scale: t });
      })),
      (hf = L([Ou, Td, Cd, zd], gu)),
      (gf = L(
        (e, t, n) => Du(e, n),
        hf,
        (e, t) => {
          if (e != null && t != null) return ou(ou({}, e), {}, { scale: t });
        },
      )),
      (_f = L([U, qi, Ji], (e, t, n) => {
        switch (e) {
          case `horizontal`:
            return t.some((e) => e.reversed)
              ? `right-to-left`
              : `left-to-right`;
          case `vertical`:
            return n.some((e) => e.reversed)
              ? `bottom-to-top`
              : `top-to-bottom`;
          case `centric`:
          case `radial`:
            return `left-to-right`;
          default:
            return;
        }
      })));
  }))();
}
function yf(e, t, n) {
  if (e == null) return t;
  var r = e ? `axis` : `item`;
  return n == null ? t : n.includes(r) ? r : t;
}
function bf(e, t) {
  return yf(t, Sf(e), Cf(e));
}
function xf(e) {
  return P((t) => bf(t, e));
}
var Sf, Cf;
function wf() {
  return (wf = e(() => {
    (I(),
      (Sf = (e) => e.options.defaultTooltipEventType),
      (Cf = (e) => e.options.validateTooltipEventTypes));
  }))();
}
var Tf;
function Ef() {
  return (Ef = e(() => {
    (A(),
      (Tf = (e, t) => {
        var n,
          r = Number(t);
        if (!(Ot(r) || t == null))
          return r >= 0
            ? e == null || (n = e[r]) == null
              ? void 0
              : n.value
            : void 0;
      }));
  }))();
}
var Df;
function Of() {
  return (Of = e(() => {
    Df = (e) => e.tooltip.settings;
  }))();
}
var kf, Af, jf, Mf, Nf, Pf, Ff, If, Lf, Rf, zf, Bf, Vf, Hf, Uf;
function Wf() {
  return (Wf = e(() => {
    (Ve(),
      o(),
      (kf = { active: !1, index: null, dataKey: void 0, coordinate: void 0 }),
      (Af = {
        itemInteraction: { click: kf, hover: kf },
        axisInteraction: { click: kf, hover: kf },
        keyboardInteraction: kf,
        syncInteraction: {
          active: !1,
          index: null,
          dataKey: void 0,
          label: void 0,
          coordinate: void 0,
        },
        tooltipItemPayloads: [],
        settings: {
          shared: void 0,
          trigger: `hover`,
          axisId: 0,
          active: !1,
          defaultIndex: void 0,
        },
      }),
      (jf = Ne({
        name: `tooltip`,
        initialState: Af,
        reducers: {
          addTooltipEntrySettings(e, t) {
            e.tooltipItemPayloads.push(s(t.payload));
          },
          removeTooltipEntrySettings(e, t) {
            var n = Re(e).tooltipItemPayloads.indexOf(s(t.payload));
            n > -1 && e.tooltipItemPayloads.splice(n, 1);
          },
          setTooltipSettingsState(e, t) {
            e.settings = t.payload;
          },
          setActiveMouseOverItemIndex(e, t) {
            ((e.syncInteraction.active = !1),
              (e.keyboardInteraction.active = !1),
              (e.itemInteraction.hover.active = !0),
              (e.itemInteraction.hover.index = t.payload.activeIndex),
              (e.itemInteraction.hover.dataKey = t.payload.activeDataKey),
              (e.itemInteraction.hover.coordinate =
                t.payload.activeCoordinate));
          },
          mouseLeaveChart(e) {
            ((e.itemInteraction.hover.active = !1),
              (e.axisInteraction.hover.active = !1));
          },
          mouseLeaveItem(e) {
            e.itemInteraction.hover.active = !1;
          },
          setActiveClickItemIndex(e, t) {
            ((e.syncInteraction.active = !1),
              (e.itemInteraction.click.active = !0),
              (e.keyboardInteraction.active = !1),
              (e.itemInteraction.click.index = t.payload.activeIndex),
              (e.itemInteraction.click.dataKey = t.payload.activeDataKey),
              (e.itemInteraction.click.coordinate =
                t.payload.activeCoordinate));
          },
          setMouseOverAxisIndex(e, t) {
            ((e.syncInteraction.active = !1),
              (e.axisInteraction.hover.active = !0),
              (e.keyboardInteraction.active = !1),
              (e.axisInteraction.hover.index = t.payload.activeIndex),
              (e.axisInteraction.hover.dataKey = t.payload.activeDataKey),
              (e.axisInteraction.hover.coordinate =
                t.payload.activeCoordinate));
          },
          setMouseClickAxisIndex(e, t) {
            ((e.syncInteraction.active = !1),
              (e.keyboardInteraction.active = !1),
              (e.axisInteraction.click.active = !0),
              (e.axisInteraction.click.index = t.payload.activeIndex),
              (e.axisInteraction.click.dataKey = t.payload.activeDataKey),
              (e.axisInteraction.click.coordinate =
                t.payload.activeCoordinate));
          },
          setSyncInteraction(e, t) {
            e.syncInteraction = t.payload;
          },
          setKeyboardInteraction(e, t) {
            ((e.keyboardInteraction.active = t.payload.active),
              (e.keyboardInteraction.index = t.payload.activeIndex),
              (e.keyboardInteraction.coordinate = t.payload.activeCoordinate),
              (e.keyboardInteraction.dataKey = t.payload.activeDataKey));
          },
        },
      })),
      ({
        addTooltipEntrySettings: Mf,
        removeTooltipEntrySettings: Nf,
        setTooltipSettingsState: Pf,
        setActiveMouseOverItemIndex: Ff,
        mouseLeaveItem: If,
        mouseLeaveChart: Lf,
        setActiveClickItemIndex: Rf,
        setMouseOverAxisIndex: zf,
        setMouseClickAxisIndex: Bf,
        setSyncInteraction: Vf,
        setKeyboardInteraction: Hf,
      } = jf.actions),
      (Uf = jf.reducer));
  }))();
}
function Gf(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Kf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Gf(Object(n), !0).forEach(function (t) {
          qf(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Gf(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function qf(e, t, n) {
  return (
    (t = Jf(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Jf(e) {
  var t = Yf(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Yf(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Xf(e, t, n) {
  return t === `axis`
    ? n === `click`
      ? e.axisInteraction.click
      : e.axisInteraction.hover
    : n === `click`
      ? e.itemInteraction.click
      : e.itemInteraction.hover;
}
function Zf(e) {
  return e.index != null;
}
var Qf;
function $f() {
  return ($f = e(() => {
    (Wf(),
      (Qf = (e, t, n, r) => {
        if (t == null) return kf;
        var i = Xf(e, t, n);
        if (i == null) return kf;
        if (i.active) return i;
        if (e.keyboardInteraction.active) return e.keyboardInteraction;
        if (e.syncInteraction.active && e.syncInteraction.index != null)
          return e.syncInteraction;
        var a = e.settings.active === !0;
        if (Zf(i)) {
          if (a) return Kf(Kf({}, i), {}, { active: !0 });
        } else if (r != null)
          return { active: !0, coordinate: void 0, dataKey: void 0, index: r };
        return Kf(Kf({}, kf), {}, { coordinate: i.coordinate });
      }));
  }))();
}
var ep;
function tp() {
  return (tp = e(() => {
    ep = (e, t) => {
      var n = e?.index;
      if (n == null) return null;
      var r = Number(n);
      if (!Mo(r)) return n;
      var i = 0,
        a = 1 / 0;
      return (
        t.length > 0 && (a = t.length - 1),
        String(Math.max(i, Math.min(r, a)))
      );
    };
  }))();
}
var np;
function rp() {
  return (rp = e(() => {
    np = (e, t, n, r, i, a, o, s) => {
      if (a != null && s != null) {
        var c = o[0],
          l = c == null ? void 0 : s(c.positions, a);
        if (l != null) return l;
        var u = i?.[Number(a)];
        if (u)
          switch (n) {
            case `horizontal`:
              return { x: u.coordinate, y: (r.top + t) / 2 };
            default:
              return { x: (r.left + e) / 2, y: u.coordinate };
          }
      }
    };
  }))();
}
var ip;
function ap() {
  return (ap = e(() => {
    ip = (e, t, n, r) => {
      if (t === `axis`) return e.tooltipItemPayloads;
      if (e.tooltipItemPayloads.length === 0) return [];
      var i =
        n === `hover`
          ? e.itemInteraction.hover.dataKey
          : e.itemInteraction.click.dataKey;
      return i == null && r != null
        ? [e.tooltipItemPayloads[0]]
        : e.tooltipItemPayloads.filter((e) => e.settings?.dataKey === i);
    };
  }))();
}
var op;
function sp() {
  return (sp = e(() => {
    op = (e) => e.options.tooltipPayloadSearcher;
  }))();
}
var cp;
function lp() {
  return (lp = e(() => {
    cp = (e) => e.tooltip;
  }))();
}
function up(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function dp(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? up(Object(n), !0).forEach(function (t) {
          fp(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : up(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function fp(e, t, n) {
  return (
    (t = pp(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function pp(e) {
  var t = mp(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function mp(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function hp(e, t) {
  return e ?? t;
}
var gp;
function _p() {
  return (_p = e(() => {
    (A(),
      V(),
      (gp = (e, t, n, r, i, a, o) => {
        if (t != null && a != null) {
          var {
            chartData: s,
            computedData: c,
            dataStartIndex: l,
            dataEndIndex: u,
          } = n;
          return e.reduce((e, n) => {
            var { dataDefinedOnItem: d, settings: f } = n,
              p = hp(d, s),
              m = Array.isArray(p) ? si(p, l, u) : p,
              h = f?.dataKey ?? r,
              g = f?.nameKey,
              _ =
                r && Array.isArray(m) && !Array.isArray(m[0]) && o === `axis`
                  ? Tt(m, r, i)
                  : a(m, t, c, g);
            return (
              Array.isArray(_)
                ? _.forEach((t) => {
                    var n = dp(
                      dp({}, f),
                      {},
                      {
                        name: t.name,
                        unit: t.unit,
                        color: void 0,
                        fill: void 0,
                      },
                    );
                    e.push(
                      hi({
                        tooltipEntrySettings: n,
                        dataKey: t.dataKey,
                        payload: t.payload,
                        value: B(t.payload, t.dataKey),
                        name: t.name,
                      }),
                    );
                  })
                : e.push(
                    hi({
                      tooltipEntrySettings: f,
                      dataKey: h,
                      payload: _,
                      value: B(_, h),
                      name: B(_, g) ?? f?.name,
                    }),
                  ),
              e
            );
          }, []);
        }
      }));
  }))();
}
var vp,
  yp,
  bp,
  xp,
  Sp,
  Cp,
  wp,
  Tp,
  Ep,
  Dp,
  Op,
  kp,
  Ap,
  jp,
  Mp,
  Np,
  Pp,
  Fp,
  Ip,
  Lp,
  Rp,
  zp,
  Bp,
  Vp,
  Hp,
  Up,
  Wp,
  Gp,
  Kp,
  qp,
  Jp,
  Yp,
  Xp,
  Zp,
  Qp,
  $p,
  em,
  tm,
  nm,
  rm,
  im,
  am,
  om,
  sm,
  cm,
  lm;
function um() {
  return (um = e(() => {
    (R(),
      vf(),
      W(),
      V(),
      zc(),
      Tl(),
      A(),
      jl(),
      wf(),
      Ef(),
      Of(),
      $f(),
      tp(),
      rp(),
      Ki(),
      da(),
      ap(),
      sp(),
      lp(),
      _p(),
      $l(),
      Zl(),
      tu(),
      ru(),
      (vp = L([J, U, ju, xl, q], wd)),
      (yp = L(
        [
          (e) => e.graphicalItems.cartesianItems,
          (e) => e.graphicalItems.polarItems,
        ],
        (e, t) => [...e, ...t],
      )),
      (bp = L([q, Ql], uu)),
      (xp = L([yp, J, bp], Pu)),
      (Sp = L([xp], (e) => e.filter(iu))),
      (Cp = L([xp], zu)),
      (wp = L([Cp, Ic], Vu)),
      (Tp = L([Sp, Ic, J], nu)),
      (Ep = L([wp, J, xp], Uu)),
      (Dp = L([J], nd)),
      (Op = L([xp], (e) => e.filter(iu))),
      (kp = L([Tp, Op, bl], Ku)),
      (Ap = L([kp, Ic, q], Ju)),
      (jp = L([xp], Lu)),
      (Mp = L([wp, J, jp, Zu, q], Xu)),
      (Np = L([id, q, Ql], ad)),
      (Pp = L([Np, q], dd)),
      (Fp = L([sd, q, Ql], ad)),
      (Ip = L([Fp, q], pd)),
      (Lp = L([ld, q, Ql], ad)),
      (Rp = L([Lp, q], hd)),
      (zp = L([Pp, Rp, Ip], rd)),
      (Bp = L([J, Dp, Ap, Mp, zp, U, q], yd)),
      (Vp = L([J, U, wp, Ep, bl, q, Bp], Sd)),
      (Hp = L([Vp, J, vp], Ed)),
      (Up = L([J, Vp, Hp, q], Od)),
      (Wp = (e) => {
        var t = q(e),
          n = Ql(e);
        return Rd(e, t, n, !1);
      }),
      (Gp = L([J, Wp], Al)),
      (Kp = L([J, vp, Up, Gp], gu)),
      (qp = L([U, Ep, J, q], af)),
      (Jp = L([U, Ep, J, q], sf)),
      (Yp = (e, t, n, r, i, a, o, s) => {
        if (t) {
          var { type: c } = t,
            l = Si(e, s);
          if (r) {
            var u = n === `scaleBand` && r.bandwidth ? r.bandwidth() / 2 : 2,
              d = c === `category` && r.bandwidth ? r.bandwidth() / u : 0;
            return (
              (d =
                s === `angleAxis` && i != null && i?.length >= 2
                  ? Dt(i[0] - i[1]) * 2 * d
                  : d),
              l && o
                ? o.map((e, t) => ({
                    coordinate: r(e) + d,
                    value: e,
                    index: t,
                    offset: d,
                  }))
                : r.domain().map((e, t) => ({
                    coordinate: r(e) + d,
                    value: a ? a[e] : e,
                    index: t,
                    offset: d,
                  }))
            );
          }
        }
      }),
      (Xp = L([U, J, vp, Kp, Wp, qp, Jp, q], Yp)),
      (Zp = L([Sf, Cf, Df], (e, t, n) => yf(n.shared, e, t))),
      (Qp = (e) => e.tooltip.settings.trigger),
      ($p = (e) => e.tooltip.settings.defaultIndex),
      (em = L([cp, Zp, Qp, $p], Qf)),
      (tm = L([em, wp], ep)),
      (nm = L([Xp, tm], Tf)),
      (rm = L([em], (e) => {
        if (e) return e.dataKey;
      })),
      (im = L([cp, Zp, Qp, $p], ip)),
      (am = L([Hi, Ui, U, H, Xp, $p, im, op], np)),
      (om = L([em, am], (e, t) =>
        e != null && e.coordinate ? e.coordinate : t,
      )),
      (sm = L([em], (e) => e.active)),
      (cm = L([im, tm, Ic, eu, nm, op, Zp], gp)),
      (lm = L([cm], (e) => {
        if (e != null) {
          var t = e.map((e) => e.payload).filter((e) => e != null);
          return Array.from(new Set(t));
        }
      })));
  }))();
}
function dm(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function fm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? dm(Object(n), !0).forEach(function (t) {
          pm(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : dm(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function pm(e, t, n) {
  return (
    (t = mm(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function mm(e) {
  var t = hm(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function hm(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var gm, _m;
function vm() {
  return (vm = e(() => {
    (I(),
      V(),
      um(),
      tu(),
      (gm = () => P(J)),
      (_m = () => {
        var e = gm(),
          t = P(Xp),
          n = P(Kp);
        return zi(fm(fm({}, e), {}, { scale: n }), t);
      }));
  }))();
}
var ym, bm, xm, Sm, Cm, wm, Tm, Em, Dm, Om, km, Am, jm, Mm, Nm, Pm;
function Fm() {
  return (Fm = e(() => {
    (R(),
      (ym = t(d())),
      I(),
      V(),
      zc(),
      um(),
      Tl(),
      W(),
      da(),
      Ki(),
      Ef(),
      $f(),
      tp(),
      rp(),
      ap(),
      sp(),
      lp(),
      _p(),
      tu(),
      (bm = () => P(xl)),
      (xm = (e, t) => t),
      (Sm = (e, t, n) => n),
      (Cm = (e, t, n, r) => r),
      (wm = L(Xp, (e) => (0, ym.default)(e, (e) => e.coordinate))),
      (Tm = L([cp, xm, Sm, Cm], Qf)),
      (Em = L([Tm, wp], ep)),
      (Dm = (e, t, n) => {
        if (t != null) {
          var r = cp(e);
          return t === `axis`
            ? n === `hover`
              ? r.axisInteraction.hover.dataKey
              : r.axisInteraction.click.dataKey
            : n === `hover`
              ? r.itemInteraction.hover.dataKey
              : r.itemInteraction.click.dataKey;
        }
      }),
      (Om = L([cp, xm, Sm, Cm], ip)),
      (km = L([Hi, Ui, U, H, Xp, Cm, Om, op], np)),
      (Am = L([Tm, km], (e, t) => e.coordinate ?? t)),
      (jm = L(Xp, Em, Tf)),
      (Mm = L([Om, Em, Ic, eu, jm, op, xm], gp)),
      (Nm = L([Tm], (e) => ({ isActive: e.active, activeIndex: e.index }))),
      (Pm = (e, t, n, r, i, a, o, s) => {
        if (e && t && r && i && a) {
          var c = _i(e.chartX, e.chartY, t, n, s);
          if (c) {
            var l = Vi(c, t),
              u = bi(l, o, a, r, i),
              d = Bi(t, a, u, c);
            return { activeIndex: String(u), activeCoordinate: d };
          }
        }
      }));
  }))();
}
function Im() {
  return (
    (Im = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Im.apply(null, arguments)
  );
}
function Lm(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Rm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Lm(Object(n), !0).forEach(function (t) {
          zm(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Lm(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function zm(e, t, n) {
  return (
    (t = Bm(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Bm(e) {
  var t = Vm(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Vm(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Hm(e) {
  var {
      coordinate: t,
      payload: n,
      index: i,
      offset: a,
      tooltipAxisBandSize: o,
      layout: s,
      cursor: c,
      tooltipEventType: l,
      chartName: u,
    } = e,
    d = t,
    f = n,
    p = i;
  if (!c || !d || (u !== `ScatterChart` && l !== `axis`)) return null;
  var m, h;
  if (u === `ScatterChart`) ((m = d), (h = ss));
  else if (u === `BarChart`) ((m = ls(s, d, a, o)), (h = xc));
  else if (s === `radial`) {
    var { cx: g, cy: _, radius: v, startAngle: y, endAngle: b } = Cc(d);
    ((m = {
      cx: g,
      cy: _,
      startAngle: y,
      endAngle: b,
      innerRadius: v,
      outerRadius: v,
    }),
      (h = Mc));
  } else ((m = { points: Pc(s, d, a) }), (h = Jo));
  var x = typeof c == `object` && `className` in c ? c.className : void 0,
    S = Rm(
      Rm(Rm(Rm({ stroke: `#ccc`, pointerEvents: `none` }, a), m), j(c, !1)),
      {},
      {
        payload: f,
        payloadIndex: p,
        className: r(`recharts-tooltip-cursor`, x),
      },
    );
  return (0, Gm.isValidElement)(c)
    ? (0, Gm.cloneElement)(c, S)
    : (0, Gm.createElement)(h, S);
}
function Um(e) {
  var t = _m(),
    n = xa(),
    r = Ta(),
    i = bm();
  return Wm.createElement(
    Hm,
    Im({}, e, {
      coordinate: e.coordinate,
      index: e.index,
      payload: e.payload,
      offset: n,
      layout: r,
      tooltipAxisBandSize: t,
      chartName: i,
    }),
  );
}
var Wm, Gm;
function Km() {
  return (Km = e(() => {
    ((Wm = t(c())),
      (Gm = c()),
      a(),
      Yo(),
      cs(),
      Sc(),
      wc(),
      Nc(),
      Fc(),
      M(),
      W(),
      vm(),
      Fm());
  }))();
}
var qm, Jm, Ym;
function Xm() {
  return (Xm = e(() => {
    ((qm = c()),
      (Jm = (0, qm.createContext)(null)),
      (Ym = () => (0, qm.useContext)(Jm)));
  }))();
}
var Zm, Qm, $m;
function eh() {
  return (eh = e(() => {
    (h(),
      (Zm = new v()),
      (Qm = `recharts.syncEvent.tooltip`),
      ($m = `recharts.syncEvent.brush`));
  }))();
}
function th(e, t) {
  if (t) {
    var n = Number.parseInt(t, 10);
    if (!Ot(n)) return e?.[n];
  }
}
var nh, rh, ih;
function ah() {
  return (ah = e(() => {
    (Ve(),
      A(),
      (nh = Ne({
        name: `options`,
        initialState: {
          chartName: ``,
          tooltipPayloadSearcher: void 0,
          eventEmitter: void 0,
          defaultTooltipEventType: `axis`,
        },
        reducers: {
          createEventEmitter: (e) => {
            e.eventEmitter ??= Symbol(`rechartsEventEmitter`);
          },
        },
      })),
      (rh = nh.reducer),
      ({ createEventEmitter: ih } = nh.actions));
  }))();
}
function oh(e) {
  return e.tooltip.syncInteraction;
}
var sh, ch, lh, uh, dh, fh;
function ph() {
  return (ph = e(() => {
    (Ve(),
      (sh = {
        chartData: void 0,
        computedData: void 0,
        dataStartIndex: 0,
        dataEndIndex: 0,
      }),
      (ch = Ne({
        name: `chartData`,
        initialState: sh,
        reducers: {
          setChartData(e, t) {
            if (((e.chartData = t.payload), t.payload == null)) {
              ((e.dataStartIndex = 0), (e.dataEndIndex = 0));
              return;
            }
            t.payload.length > 0 &&
              e.dataEndIndex !== t.payload.length - 1 &&
              (e.dataEndIndex = t.payload.length - 1);
          },
          setComputedData(e, t) {
            e.computedData = t.payload;
          },
          setDataStartEndIndexes(e, t) {
            var { startIndex: n, endIndex: r } = t.payload;
            (n != null && (e.dataStartIndex = n),
              r != null && (e.dataEndIndex = r));
          },
        },
      })),
      ({
        setChartData: lh,
        setDataStartEndIndexes: uh,
        setComputedData: dh,
      } = ch.actions),
      (fh = ch.reducer));
  }))();
}
function mh(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function hh(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? mh(Object(n), !0).forEach(function (t) {
          gh(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : mh(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function gh(e, t, n) {
  return (
    (t = _h(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function _h(e) {
  var t = vh(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function vh(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function yh(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = bh(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function bh(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function xh() {
  var e = P(Sl),
    t = P(wl),
    n = F(),
    r = P(Cl),
    i = P(Xp),
    a = Ta(),
    o = ya(),
    s = P((e) => e.rootProps.className);
  (0, Th.useEffect)(() => {
    if (e == null) return Dh;
    var s = (s, c, l) => {
      if (t !== l && e === s) {
        if (r === `index`) {
          var u;
          if (o && c != null && (u = c.payload) != null && u.coordinate) {
            var d = c.payload.coordinate,
              { x: f, y: p } = d,
              m = hh(
                hh(
                  hh({}, yh(d, Eh)),
                  typeof f == `number` && {
                    x: Math.max(o.x, Math.min(f, o.x + o.width)),
                  },
                ),
                typeof p == `number` && {
                  y: Math.max(o.y, Math.min(p, o.y + o.height)),
                },
              );
            n(
              hh(
                hh({}, c),
                {},
                { payload: hh(hh({}, c.payload), {}, { coordinate: m }) },
              ),
            );
          } else n(c);
          return;
        }
        if (i != null) {
          var h;
          typeof r == `function`
            ? (h =
                i[
                  r(i, {
                    activeTooltipIndex:
                      c.payload.index == null
                        ? void 0
                        : Number(c.payload.index),
                    isTooltipActive: c.payload.active,
                    activeIndex:
                      c.payload.index == null
                        ? void 0
                        : Number(c.payload.index),
                    activeLabel: c.payload.label,
                    activeDataKey: c.payload.dataKey,
                    activeCoordinate: c.payload.coordinate,
                  })
                ])
            : r === `value` &&
              (h = i.find((e) => String(e.value) === c.payload.label));
          var { coordinate: g } = c.payload;
          if (h == null || c.payload.active === !1 || g == null || o == null) {
            n(
              Vf({
                active: !1,
                coordinate: void 0,
                dataKey: void 0,
                index: null,
                label: void 0,
              }),
            );
            return;
          }
          var { x: _, y: v } = g,
            y = Math.min(_, o.x + o.width),
            b = Math.min(v, o.y + o.height),
            x = {
              x: a === `horizontal` ? h.coordinate : y,
              y: a === `horizontal` ? b : h.coordinate,
            };
          n(
            Vf({
              active: c.payload.active,
              coordinate: x,
              dataKey: c.payload.dataKey,
              index: String(h.index),
              label: c.payload.label,
            }),
          );
        }
      }
    };
    return (
      Zm.on(Qm, s),
      () => {
        Zm.off(Qm, s);
      }
    );
  }, [s, n, t, e, r, i, a, o]);
}
function Sh() {
  var e = P(Sl),
    t = P(wl),
    n = F();
  (0, Th.useEffect)(() => {
    if (e == null) return Dh;
    var r = (r, i, a) => {
      t !== a && e === r && n(uh(i));
    };
    return (
      Zm.on($m, r),
      () => {
        Zm.off($m, r);
      }
    );
  }, [n, t, e]);
}
function Ch() {
  var e = F();
  ((0, Th.useEffect)(() => {
    e(ih());
  }, [e]),
    xh(),
    Sh());
}
function wh(e, t, n, r, i, a) {
  var o = P((n) => Dm(n, e, t)),
    s = P(wl),
    c = P(Sl),
    l = P(Cl),
    u = P(oh)?.active;
  (0, Th.useEffect)(() => {
    if (!u && c != null && s != null) {
      var e = Vf({
        active: a,
        coordinate: n,
        dataKey: o,
        index: i,
        label: typeof r == `number` ? String(r) : r,
      });
      Zm.emit(Qm, c, e, s);
    }
  }, [u, n, o, i, r, s, c, l, a]);
}
var Th, Eh, Dh;
function Oh() {
  return (Oh = e(() => {
    ((Th = c()),
      I(),
      Tl(),
      eh(),
      ah(),
      Wf(),
      Fm(),
      um(),
      W(),
      ph(),
      (Eh = [`x`, `y`]),
      (Dh = () => {}));
  }))();
}
function kh(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Ah(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? kh(Object(n), !0).forEach(function (t) {
          jh(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : kh(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function jh(e, t, n) {
  return (
    (t = Mh(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Mh(e) {
  var t = Nh(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Nh(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ph(e) {
  return e.dataKey;
}
function Fh(e, t) {
  return Lh.isValidElement(e)
    ? Lh.cloneElement(e, t)
    : typeof e == `function`
      ? Lh.createElement(e, t)
      : Lh.createElement(co, t);
}
function Ih(e) {
  var t = hs(e, Vh),
    {
      active: n,
      allowEscapeViewBox: r,
      animationDuration: i,
      animationEasing: a,
      content: o,
      filterNull: s,
      isAnimationActive: c,
      offset: l,
      payloadUniqBy: u,
      position: d,
      reverseDirection: f,
      useTranslate3d: p,
      wrapperStyle: m,
      cursor: h,
      shared: g,
      trigger: _,
      defaultIndex: v,
      portal: y,
      axisId: b,
    } = t,
    x = F(),
    S = typeof v == `number` ? String(v) : v;
  (0, Rh.useEffect)(() => {
    x(Pf({ shared: g, trigger: _, axisId: b, active: n, defaultIndex: S }));
  }, [x, g, _, b, n, S]);
  var C = ya(),
    w = Ao(),
    T = xf(g),
    { activeIndex: ee, isActive: E } = P((e) => Nm(e, T, _, S)),
    te = P((e) => Mm(e, T, _, S)),
    ne = P((e) => jm(e, T, _, S)),
    re = P((e) => Am(e, T, _, S)),
    ie = te,
    ae = Ym(),
    oe = n ?? E,
    [se, ce] = Ir([ie, oe]),
    le = T === `axis` ? ne : void 0;
  wh(T, _, re, le, ee, oe);
  var ue = y ?? ae;
  if (ue == null) return null;
  var de = ie ?? Bh;
  (oe || (de = Bh),
    s &&
      de.length &&
      (de = nr(
        ie.filter((e) => e.value != null && (e.hide !== !0 || t.includeHidden)),
        u,
        Ph,
      )));
  var fe = de.length > 0,
    pe = Lh.createElement(
      To,
      {
        allowEscapeViewBox: r,
        animationDuration: i,
        animationEasing: a,
        isAnimationActive: c,
        active: oe,
        coordinate: re,
        hasPayload: fe,
        offset: l,
        position: d,
        reverseDirection: f,
        useTranslate3d: p,
        viewBox: C,
        wrapperStyle: m,
        lastBoundingBox: se,
        innerRef: ce,
        hasPortalFromProps: !!y,
      },
      Fh(
        o,
        Ah(
          Ah({}, t),
          {},
          {
            payload: de,
            label: le,
            active: oe,
            coordinate: re,
            accessibilityLayer: w,
          },
        ),
      ),
    );
  return Lh.createElement(
    Lh.Fragment,
    null,
    (0, zh.createPortal)(pe, ue),
    oe &&
      Lh.createElement(Um, {
        cursor: h,
        tooltipEventType: T,
        coordinate: re,
        payload: ie,
        index: ee,
      }),
  );
}
var Lh, Rh, zh, Bh, Vh;
function Hh() {
  return (Hh = e(() => {
    ((Lh = t(c())),
      (Rh = c()),
      (zh = i()),
      lo(),
      Eo(),
      ko(),
      ir(),
      W(),
      jo(),
      zr(),
      Km(),
      Fm(),
      Xm(),
      I(),
      Wf(),
      Oh(),
      wf(),
      (Bh = []),
      (Vh = {
        allowEscapeViewBox: { x: !1, y: !1 },
        animationDuration: 400,
        animationEasing: `ease`,
        axisId: 0,
        contentStyle: {},
        cursor: !0,
        filterNull: !0,
        isAnimationActive: !Oo.isSsr,
        itemSorter: `name`,
        itemStyle: {},
        labelStyle: {},
        offset: 10,
        reverseDirection: { x: !1, y: !1 },
        separator: ` : `,
        trigger: `hover`,
        useTranslate3d: !1,
        wrapperStyle: {},
      }));
  }))();
}
var Uh;
function Wh() {
  return (Wh = e(() => {
    Uh = function (e, t) {};
  }))();
}
function Gh(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Kh(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Gh(Object(n), !0).forEach(function (t) {
          qh(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Gh(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function qh(e, t, n) {
  return (
    (t = Jh(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Jh(e) {
  var t = Yh(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Yh(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Xh, Zh, Qh, $h;
function eg() {
  return (eg = e(() => {
    (a(),
      (Xh = t(c())),
      (Zh = c()),
      (Qh = t(We())),
      A(),
      Wh(),
      ($h = (0, Zh.forwardRef)((e, t) => {
        var {
            aspect: n,
            initialDimension: i = { width: -1, height: -1 },
            width: a = `100%`,
            height: o = `100%`,
            minWidth: s = 0,
            minHeight: c,
            maxHeight: l,
            children: u,
            debounce: d = 0,
            id: f,
            className: p,
            onResize: m,
            style: h = {},
          } = e,
          g = (0, Zh.useRef)(null),
          _ = (0, Zh.useRef)();
        ((_.current = m), (0, Zh.useImperativeHandle)(t, () => g.current));
        var [v, y] = (0, Zh.useState)({
            containerWidth: i.width,
            containerHeight: i.height,
          }),
          b = (0, Zh.useCallback)((e, t) => {
            y((n) => {
              var r = Math.round(e),
                i = Math.round(t);
              return n.containerWidth === r && n.containerHeight === i
                ? n
                : { containerWidth: r, containerHeight: i };
            });
          }, []);
        (0, Zh.useEffect)(() => {
          var e = (e) => {
            var t,
              { width: n, height: r } = e[0].contentRect;
            (b(n, r), (t = _.current) == null || t.call(_, n, r));
          };
          d > 0 && (e = (0, Qh.default)(e, d, { trailing: !0, leading: !1 }));
          var t = new ResizeObserver(e),
            { width: n, height: r } = g.current.getBoundingClientRect();
          return (
            b(n, r),
            t.observe(g.current),
            () => {
              t.disconnect();
            }
          );
        }, [b, d]);
        var x = (0, Zh.useMemo)(() => {
          var { containerWidth: e, containerHeight: t } = v;
          if (e < 0 || t < 0) return null;
          (Uh(
            kt(a) || kt(o),
            `The width(%s) and height(%s) are both fixed numbers,
       maybe you don't need to use a ResponsiveContainer.`,
            a,
            o,
          ),
            Uh(!n || n > 0, `The aspect(%s) must be greater than zero.`, n));
          var r = kt(a) ? e : a,
            i = kt(o) ? t : o;
          return (
            n &&
              n > 0 &&
              (r ? (i = r / n) : i && (r = i * n), l && i > l && (i = l)),
            Uh(
              r > 0 || i > 0,
              `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`,
              r,
              i,
              a,
              o,
              s,
              c,
              n,
            ),
            Xh.Children.map(u, (e) =>
              (0, Zh.cloneElement)(e, {
                width: r,
                height: i,
                style: Kh({ width: r, height: i }, e.props.style),
              }),
            )
          );
        }, [n, u, o, l, c, s, v, a]);
        return Xh.createElement(
          `div`,
          {
            id: f ? `${f}` : void 0,
            className: r(`recharts-responsive-container`, p),
            style: Kh(
              Kh({}, h),
              {},
              { width: a, height: o, minWidth: s, minHeight: c, maxHeight: l },
            ),
            ref: g,
          },
          Xh.createElement(
            `div`,
            { style: { width: 0, height: 0, overflow: `visible` } },
            x,
          ),
        );
      })));
  }))();
}
var tg;
function ng() {
  return (ng = e(() => {
    ((tg = (e) => null), (tg.displayName = `Cell`));
  }))();
}
function rg(e, t, n) {
  return (
    (t = ig(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function ig(e) {
  var t = ag(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function ag(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var og;
function sg() {
  return (sg = e(() => {
    og = class {
      constructor(e) {
        (rg(this, `cache`, new Map()), (this.maxSize = e));
      }
      get(e) {
        var t = this.cache.get(e);
        return (
          t !== void 0 && (this.cache.delete(e), this.cache.set(e, t)),
          t
        );
      }
      set(e, t) {
        if (this.cache.has(e)) this.cache.delete(e);
        else if (this.cache.size >= this.maxSize) {
          var n = this.cache.keys().next().value;
          this.cache.delete(n);
        }
        this.cache.set(e, t);
      }
      clear() {
        this.cache.clear();
      }
      size() {
        return this.cache.size;
      }
    };
  }))();
}
function cg(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function lg(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? cg(Object(n), !0).forEach(function (t) {
          ug(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : cg(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ug(e, t, n) {
  return (
    (t = dg(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function dg(e) {
  var t = fg(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function fg(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function pg(e, t) {
  return `${e}|${t.fontSize || ``}|${t.fontFamily || ``}|${t.fontWeight || ``}|${t.fontStyle || ``}|${t.letterSpacing || ``}|${t.textTransform || ``}`;
}
var mg, hg, gg, _g, vg, yg;
function bg() {
  return (bg = e(() => {
    (ko(),
      sg(),
      (mg = lg({}, { cacheSize: 2e3, enableCache: !0 })),
      (hg = new og(mg.cacheSize)),
      (gg = {
        position: `absolute`,
        top: `-20000px`,
        left: 0,
        padding: 0,
        margin: 0,
        border: `none`,
        whiteSpace: `pre`,
      }),
      (_g = `recharts_measurement_span`),
      (vg = (e, t) => {
        try {
          var n = document.getElementById(_g);
          (n ||
            ((n = document.createElement(`span`)),
            n.setAttribute(`id`, _g),
            n.setAttribute(`aria-hidden`, `true`),
            document.body.appendChild(n)),
            Object.assign(n.style, gg, t),
            (n.textContent = `${e}`));
          var r = n.getBoundingClientRect();
          return { width: r.width, height: r.height };
        } catch {
          return { width: 0, height: 0 };
        }
      }),
      (yg = function (e) {
        var t =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        if (e == null || Oo.isSsr) return { width: 0, height: 0 };
        if (!mg.enableCache) return vg(e, t);
        var n = pg(e, t),
          r = hg.get(n);
        if (r) return r;
        var i = vg(e, t);
        return (hg.set(n, i), i);
      }));
  }))();
}
function xg(e, t) {
  return e * jg[t];
}
function Sg(e) {
  if (e.includes(Ng)) return Ng;
  for (var t = e; t.includes(`*`) || t.includes(`/`); ) {
    var [, n, r, i] = Dg.exec(t) ?? [],
      a = Pg.parse(n ?? ``),
      o = Pg.parse(i ?? ``),
      s = r === `*` ? a.multiply(o) : a.divide(o);
    if (s.isNaN()) return Ng;
    t = t.replace(Dg, s.toString());
  }
  for (; t.includes(`+`) || /.-\d+(?:\.\d+)?/.test(t); ) {
    var [, c, l, u] = Og.exec(t) ?? [],
      d = Pg.parse(c ?? ``),
      f = Pg.parse(u ?? ``),
      p = l === `+` ? d.add(f) : d.subtract(f);
    if (p.isNaN()) return Ng;
    t = t.replace(Og, p.toString());
  }
  return t;
}
function Cg(e) {
  for (var t = e, n; (n = Fg.exec(t)) != null; ) {
    var [, r] = n;
    t = t.replace(Fg, Sg(r));
  }
  return t;
}
function wg(e) {
  var t = e.replace(/\s+/g, ``);
  return ((t = Cg(t)), (t = Sg(t)), t);
}
function Tg(e) {
  try {
    return wg(e);
  } catch {
    return Ng;
  }
}
function Eg(e) {
  var t = Tg(e.slice(5, -1));
  return t === Ng ? `` : t;
}
var Dg, Og, kg, Ag, jg, Mg, Ng, Pg, Fg;
function Ig() {
  return (Ig = e(() => {
    (A(),
      (Dg = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/),
      (Og = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/),
      (kg = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/),
      (Ag = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/),
      (jg = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1,
      }),
      (Mg = Object.keys(jg)),
      (Ng = `NaN`),
      (Pg = class e {
        static parse(t) {
          var [, n, r] = Ag.exec(t) ?? [];
          return new e(parseFloat(n), r ?? ``);
        }
        constructor(e, t) {
          ((this.num = e),
            (this.unit = t),
            (this.num = e),
            (this.unit = t),
            Ot(e) && (this.unit = ``),
            t !== `` && !kg.test(t) && ((this.num = NaN), (this.unit = ``)),
            Mg.includes(t) && ((this.num = xg(e, t)), (this.unit = `px`)));
        }
        add(t) {
          return this.unit === t.unit
            ? new e(this.num + t.num, this.unit)
            : new e(NaN, ``);
        }
        subtract(t) {
          return this.unit === t.unit
            ? new e(this.num - t.num, this.unit)
            : new e(NaN, ``);
        }
        multiply(t) {
          return this.unit !== `` && t.unit !== `` && this.unit !== t.unit
            ? new e(NaN, ``)
            : new e(this.num * t.num, this.unit || t.unit);
        }
        divide(t) {
          return this.unit !== `` && t.unit !== `` && this.unit !== t.unit
            ? new e(NaN, ``)
            : new e(this.num / t.num, this.unit || t.unit);
        }
        toString() {
          return `${this.num}${this.unit}`;
        }
        isNaN() {
          return Ot(this.num);
        }
      }),
      (Fg = /\(([^()]*)\)/));
  }))();
}
function Lg() {
  return (
    (Lg = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Lg.apply(null, arguments)
  );
}
function Rg(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = zg(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function zg(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Bg, Vg, Hg, Ug, Wg, Gg, Kg, qg, Jg, Yg, Xg;
function Zg() {
  return (Zg = e(() => {
    ((Bg = t(c())),
      (Vg = c()),
      a(),
      A(),
      ko(),
      M(),
      bg(),
      Ig(),
      (Hg = [
        `x`,
        `y`,
        `lineHeight`,
        `capHeight`,
        `scaleToFit`,
        `textAnchor`,
        `verticalAnchor`,
        `fill`,
      ]),
      (Ug = [`dx`, `dy`, `angle`, `className`, `breakAll`]),
      (Wg = /[ \f\n\r\t\v\u2028\u2029]+/),
      (Gg = (e) => {
        var { children: t, breakAll: n, style: r } = e;
        try {
          var i = [];
          return (
            k(t) || (i = n ? t.toString().split(``) : t.toString().split(Wg)),
            {
              wordsWithComputedWidth: i.map((e) => ({
                word: e,
                width: yg(e, r).width,
              })),
              spaceWidth: n ? 0 : yg(`\xA0`, r).width,
            }
          );
        } catch {
          return null;
        }
      }),
      (Kg = (e, t, n, r, i) => {
        var { maxLines: a, children: o, style: s, breakAll: c } = e,
          l = O(a),
          u = o,
          d = function () {
            return (
              arguments.length > 0 && arguments[0] !== void 0
                ? arguments[0]
                : []
            ).reduce((e, t) => {
              var { word: a, width: o } = t,
                s = e[e.length - 1];
              if (s && (r == null || i || s.width + o + n < Number(r)))
                (s.words.push(a), (s.width += o + n));
              else {
                var c = { words: [a], width: o };
                e.push(c);
              }
              return e;
            }, []);
          },
          f = d(t),
          p = (e) => e.reduce((e, t) => (e.width > t.width ? e : t));
        if (!l || i || !(f.length > a || p(f).width > Number(r))) return f;
        for (
          var m = `…`,
            h = (e) => {
              var t = Gg({
                  breakAll: c,
                  style: s,
                  children: u.slice(0, e) + m,
                }).wordsWithComputedWidth,
                n = d(t);
              return [n.length > a || p(n).width > Number(r), n];
            },
            g = 0,
            _ = u.length - 1,
            v = 0,
            y;
          g <= _ && v <= u.length - 1;

        ) {
          var b = Math.floor((g + _) / 2),
            [x, S] = h(b - 1),
            [C] = h(b);
          if ((!x && !C && (g = b + 1), x && C && (_ = b - 1), !x && C)) {
            y = S;
            break;
          }
          v++;
        }
        return y || f;
      }),
      (qg = (e) => [{ words: k(e) ? [] : e.toString().split(Wg) }]),
      (Jg = (e) => {
        var {
          width: t,
          scaleToFit: n,
          children: r,
          style: i,
          breakAll: a,
          maxLines: o,
        } = e;
        if ((t || n) && !Oo.isSsr) {
          var s,
            c,
            l = Gg({ breakAll: a, children: r, style: i });
          if (l) {
            var { wordsWithComputedWidth: u, spaceWidth: d } = l;
            ((s = u), (c = d));
          } else return qg(r);
          return Kg(
            { breakAll: a, children: r, maxLines: o, style: i },
            s,
            c,
            t,
            n,
          );
        }
        return qg(r);
      }),
      (Yg = `#808080`),
      (Xg = (0, Vg.forwardRef)((e, t) => {
        var {
            x: n = 0,
            y: i = 0,
            lineHeight: a = `1em`,
            capHeight: o = `0.71em`,
            scaleToFit: s = !1,
            textAnchor: c = `start`,
            verticalAnchor: l = `end`,
            fill: u = Yg,
          } = e,
          d = Rg(e, Hg),
          f = (0, Vg.useMemo)(
            () =>
              Jg({
                breakAll: d.breakAll,
                children: d.children,
                maxLines: d.maxLines,
                scaleToFit: s,
                style: d.style,
                width: d.width,
              }),
            [d.breakAll, d.children, d.maxLines, s, d.style, d.width],
          ),
          { dx: p, dy: m, angle: h, className: g, breakAll: _ } = d,
          v = Rg(d, Ug);
        if (!At(n) || !At(i) || f.length === 0) return null;
        var y = n + (O(p) ? p : 0),
          b = i + (O(m) ? m : 0),
          x;
        switch (l) {
          case `start`:
            x = Eg(`calc(${o})`);
            break;
          case `middle`:
            x = Eg(`calc(${(f.length - 1) / 2} * -${a} + (${o} / 2))`);
            break;
          default:
            x = Eg(`calc(${f.length - 1} * -${a})`);
        }
        var S = [];
        if (s) {
          var C = f[0].width,
            { width: w } = d;
          S.push(`scale(${O(w) ? w / C : 1})`);
        }
        return (
          h && S.push(`rotate(${h}, ${y}, ${b})`),
          S.length && (v.transform = S.join(` `)),
          Bg.createElement(
            `text`,
            Lg({}, j(v, !0), {
              ref: t,
              x: y,
              y: b,
              className: r(`recharts-text`, g),
              textAnchor: c,
              fill: u.includes(`url`) ? Yg : u,
            }),
            f.map((e, t) => {
              var n = e.words.join(_ ? `` : ` `);
              return Bg.createElement(
                `tspan`,
                { x: y, dy: t === 0 ? x : a, key: `${n}-${t}` },
                n,
              );
            }),
          )
        );
      })),
      (Xg.displayName = `Text`));
  }))();
}
function Qg(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = $g(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function $g(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function e_(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Y(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? e_(Object(n), !0).forEach(function (t) {
          t_(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : e_(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function t_(e, t, n) {
  return (
    (t = n_(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function n_(e) {
  var t = r_(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function r_(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function i_() {
  return (
    (i_ = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    i_.apply(null, arguments)
  );
}
function a_(e) {
  var t = hs(e, S_),
    {
      viewBox: n,
      position: i,
      value: a,
      children: o,
      content: s,
      className: c = ``,
      textBreakAll: l,
      labelRef: u,
    } = t,
    d = m_(),
    f = f_(),
    p = n || (i === `center` ? f : (d ?? f));
  if (
    !p ||
    (k(a) && k(o) && !(0, c_.isValidElement)(s) && typeof s != `function`)
  )
    return null;
  var m = Y(Y({}, t), {}, { viewBox: p });
  if ((0, c_.isValidElement)(s)) {
    var { labelRef: h } = m,
      g = Qg(m, l_);
    return (0, c_.cloneElement)(s, g);
  }
  var _;
  if (typeof s == `function`) {
    if (((_ = (0, c_.createElement)(s, m)), (0, c_.isValidElement)(_)))
      return _;
  } else _ = h_(t);
  var v = b_(p),
    y = j(t, !0);
  if (v && (i === `insideStart` || i === `insideEnd` || i === `end`))
    return v_(t, i, _, y, p);
  var b = v ? y_(p, t.offset, t.position) : x_(t, p);
  return s_.createElement(
    Xg,
    i_({ ref: u, className: r(`recharts-label`, c) }, y, b, { breakAll: l }),
    _,
  );
}
function o_(e) {
  var { label: t } = e;
  return C_(t, f_()) || null;
}
var s_, c_, l_, u_, d_, f_, p_, m_, h_, g_, __, v_, y_, b_, x_, S_, C_;
function w_() {
  return (w_ = e(() => {
    ((s_ = t(c())),
      (c_ = c()),
      a(),
      Zg(),
      M(),
      A(),
      oi(),
      W(),
      I(),
      Kl(),
      (l_ = [`labelRef`]),
      (u_ = (0, c_.createContext)(null)),
      (d_ = (e) => {
        var { x: t, y: n, width: r, height: i, children: a } = e,
          o = (0, c_.useMemo)(
            () => ({ x: t, y: n, width: r, height: i }),
            [t, n, r, i],
          );
        return s_.createElement(u_.Provider, { value: o }, a);
      }),
      (f_ = () => {
        var e = (0, c_.useContext)(u_),
          t = ya();
        return e || t;
      }),
      (p_ = (0, c_.createContext)(null)),
      (m_ = () => {
        var e = (0, c_.useContext)(p_),
          t = P(Gl);
        return e || t;
      }),
      (h_ = (e) => {
        var { value: t, formatter: n } = e,
          r = k(e.children) ? t : e.children;
        return typeof n == `function` ? n(r) : r;
      }),
      (g_ = (e) => e != null && typeof e == `function`),
      (__ = (e, t) => Dt(t - e) * Math.min(Math.abs(t - e), 360)),
      (v_ = (e, t, n, i, a) => {
        var { offset: o, className: s } = e,
          {
            cx: c,
            cy: l,
            innerRadius: u,
            outerRadius: d,
            startAngle: f,
            endAngle: p,
            clockWise: m,
          } = a,
          h = (u + d) / 2,
          g = __(f, p),
          _ = g >= 0 ? 1 : -1,
          v,
          y;
        switch (t) {
          case `insideStart`:
            ((v = f + _ * o), (y = m));
            break;
          case `insideEnd`:
            ((v = p - _ * o), (y = !m));
            break;
          case `end`:
            ((v = p + _ * o), (y = m));
            break;
          default:
            throw Error(`Unsupported position ${t}`);
        }
        y = g <= 0 ? y : !y;
        var b = z(c, l, h, v),
          x = z(c, l, h, v + (y ? 1 : -1) * 359),
          S = `M${b.x},${b.y}
    A${h},${h},0,1,${+!y},
    ${x.x},${x.y}`,
          C = k(e.id) ? Mt(`recharts-radial-line-`) : e.id;
        return s_.createElement(
          `text`,
          i_({}, i, {
            dominantBaseline: `central`,
            className: r(`recharts-radial-bar-label`, s),
          }),
          s_.createElement(
            `defs`,
            null,
            s_.createElement(`path`, { id: C, d: S }),
          ),
          s_.createElement(`textPath`, { xlinkHref: `#${C}` }, n),
        );
      }),
      (y_ = (e, t, n) => {
        var {
            cx: r,
            cy: i,
            innerRadius: a,
            outerRadius: o,
            startAngle: s,
            endAngle: c,
          } = e,
          l = (s + c) / 2;
        if (n === `outside`) {
          var { x: u, y: d } = z(r, i, o + t, l);
          return {
            x: u,
            y: d,
            textAnchor: u >= r ? `start` : `end`,
            verticalAnchor: `middle`,
          };
        }
        if (n === `center`)
          return { x: r, y: i, textAnchor: `middle`, verticalAnchor: `middle` };
        if (n === `centerTop`)
          return { x: r, y: i, textAnchor: `middle`, verticalAnchor: `start` };
        if (n === `centerBottom`)
          return { x: r, y: i, textAnchor: `middle`, verticalAnchor: `end` };
        var f = (a + o) / 2,
          { x: p, y: m } = z(r, i, f, l);
        return { x: p, y: m, textAnchor: `middle`, verticalAnchor: `middle` };
      }),
      (b_ = (e) => `cx` in e && O(e.cx)),
      (x_ = (e, t) => {
        var { parentViewBox: n, offset: r, position: i } = e,
          a;
        n != null && !b_(n) && (a = n);
        var { x: o, y: s, width: c, height: l } = t,
          u = l >= 0 ? 1 : -1,
          d = u * r,
          f = u > 0 ? `end` : `start`,
          p = u > 0 ? `start` : `end`,
          m = c >= 0 ? 1 : -1,
          h = m * r,
          g = m > 0 ? `end` : `start`,
          _ = m > 0 ? `start` : `end`;
        if (i === `top`)
          return Y(
            Y(
              {},
              {
                x: o + c / 2,
                y: s - u * r,
                textAnchor: `middle`,
                verticalAnchor: f,
              },
            ),
            a ? { height: Math.max(s - a.y, 0), width: c } : {},
          );
        if (i === `bottom`)
          return Y(
            Y(
              {},
              {
                x: o + c / 2,
                y: s + l + d,
                textAnchor: `middle`,
                verticalAnchor: p,
              },
            ),
            a
              ? { height: Math.max(a.y + a.height - (s + l), 0), width: c }
              : {},
          );
        if (i === `left`) {
          var v = {
            x: o - h,
            y: s + l / 2,
            textAnchor: g,
            verticalAnchor: `middle`,
          };
          return Y(
            Y({}, v),
            a ? { width: Math.max(v.x - a.x, 0), height: l } : {},
          );
        }
        if (i === `right`) {
          var y = {
            x: o + c + h,
            y: s + l / 2,
            textAnchor: _,
            verticalAnchor: `middle`,
          };
          return Y(
            Y({}, y),
            a ? { width: Math.max(a.x + a.width - y.x, 0), height: l } : {},
          );
        }
        var b = a ? { width: c, height: l } : {};
        return i === `insideLeft`
          ? Y(
              {
                x: o + h,
                y: s + l / 2,
                textAnchor: _,
                verticalAnchor: `middle`,
              },
              b,
            )
          : i === `insideRight`
            ? Y(
                {
                  x: o + c - h,
                  y: s + l / 2,
                  textAnchor: g,
                  verticalAnchor: `middle`,
                },
                b,
              )
            : i === `insideTop`
              ? Y(
                  {
                    x: o + c / 2,
                    y: s + d,
                    textAnchor: `middle`,
                    verticalAnchor: p,
                  },
                  b,
                )
              : i === `insideBottom`
                ? Y(
                    {
                      x: o + c / 2,
                      y: s + l - d,
                      textAnchor: `middle`,
                      verticalAnchor: f,
                    },
                    b,
                  )
                : i === `insideTopLeft`
                  ? Y(
                      { x: o + h, y: s + d, textAnchor: _, verticalAnchor: p },
                      b,
                    )
                  : i === `insideTopRight`
                    ? Y(
                        {
                          x: o + c - h,
                          y: s + d,
                          textAnchor: g,
                          verticalAnchor: p,
                        },
                        b,
                      )
                    : i === `insideBottomLeft`
                      ? Y(
                          {
                            x: o + h,
                            y: s + l - d,
                            textAnchor: _,
                            verticalAnchor: f,
                          },
                          b,
                        )
                      : i === `insideBottomRight`
                        ? Y(
                            {
                              x: o + c - h,
                              y: s + l - d,
                              textAnchor: g,
                              verticalAnchor: f,
                            },
                            b,
                          )
                        : i &&
                            typeof i == `object` &&
                            (O(i.x) || kt(i.x)) &&
                            (O(i.y) || kt(i.y))
                          ? Y(
                              {
                                x: o + Nt(i.x, c),
                                y: s + Nt(i.y, l),
                                textAnchor: `end`,
                                verticalAnchor: `end`,
                              },
                              b,
                            )
                          : Y(
                              {
                                x: o + c / 2,
                                y: s + l / 2,
                                textAnchor: `middle`,
                                verticalAnchor: `middle`,
                              },
                              b,
                            );
      }),
      (S_ = { offset: 5 }),
      (a_.displayName = `Label`),
      (C_ = (e, t, n) => {
        if (!e) return null;
        var r = { viewBox: t, labelRef: n };
        return e === !0
          ? s_.createElement(a_, i_({ key: `label-implicit` }, r))
          : At(e)
            ? s_.createElement(a_, i_({ key: `label-implicit`, value: e }, r))
            : (0, c_.isValidElement)(e)
              ? e.type === a_
                ? (0, c_.cloneElement)(e, Y({ key: `label-implicit` }, r))
                : s_.createElement(
                    a_,
                    i_({ key: `label-implicit`, content: e }, r),
                  )
              : g_(e)
                ? s_.createElement(
                    a_,
                    i_({ key: `label-implicit`, content: e }, r),
                  )
                : e && typeof e == `object`
                  ? s_.createElement(
                      a_,
                      i_({}, e, { key: `label-implicit` }, r),
                    )
                  : null;
      }));
  }))();
}
function T_() {
  return (
    (T_ = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    T_.apply(null, arguments)
  );
}
function E_(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = D_(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function D_(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function O_() {
  return (0, N_.useContext)(R_);
}
function k_() {
  return (0, N_.useContext)(B_);
}
function A_(e) {
  var { valueAccessor: t = L_ } = e,
    n = E_(e, F_),
    { dataKey: r, clockWise: i, id: a, textBreakAll: o } = n,
    s = E_(n, I_),
    c = O_(),
    l = k_(),
    u = c || l;
  return !u || !u.length
    ? null
    : M_.createElement(
        N,
        { className: `recharts-label-list` },
        u.map((e, i) => {
          var c = k(r) ? t(e, i) : B(e && e.payload, r),
            l = k(a) ? {} : { id: `${a}-${i}` };
          return M_.createElement(
            a_,
            T_({}, j(e, !0), s, l, {
              fill: n.fill ?? e.fill,
              parentViewBox: e.parentViewBox,
              value: c,
              textBreakAll: o,
              viewBox: e.viewBox,
              key: `label-${i}`,
              index: i,
            }),
          );
        }),
      );
}
function j_(e) {
  var { label: t } = e;
  return t
    ? t === !0
      ? M_.createElement(A_, { key: `labelList-implicit` })
      : M_.isValidElement(t) || g_(t)
        ? M_.createElement(A_, { key: `labelList-implicit`, content: t })
        : typeof t == `object`
          ? M_.createElement(
              A_,
              T_({ key: `labelList-implicit` }, t, { type: String(t.type) }),
            )
          : null
    : null;
}
var M_, N_, P_, F_, I_, L_, R_, z_, B_, V_;
function H_() {
  return (H_ = e(() => {
    ((M_ = t(c())),
      (N_ = c()),
      (P_ = t(f())),
      w_(),
      Cn(),
      M(),
      V(),
      A(),
      (F_ = [`valueAccessor`]),
      (I_ = [`dataKey`, `clockWise`, `id`, `textBreakAll`]),
      (L_ = (e) =>
        Array.isArray(e.value) ? (0, P_.default)(e.value) : e.value),
      (R_ = (0, N_.createContext)(void 0)),
      (z_ = R_.Provider),
      (B_ = (0, N_.createContext)(void 0)),
      (V_ = B_.Provider),
      (A_.displayName = `LabelList`));
  }))();
}
function U_() {
  return (
    (U_ = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    U_.apply(null, arguments)
  );
}
var W_, G_;
function K_() {
  return (K_ = e(() => {
    ((W_ = t(c())),
      a(),
      Jt(),
      Qt(),
      (G_ = (e) => {
        var { cx: t, cy: n, r: i, className: a } = e,
          o = r(`recharts-dot`, a);
        return t === +t && n === +n && i === +i
          ? W_.createElement(
              `circle`,
              U_({}, Xt(e), Gt(e), { className: o, cx: t, cy: n, r: i }),
            )
          : null;
      }));
  }))();
}
var q_, J_, Y_, X_, Z_, Q_;
function $_() {
  return ($_ = e(() => {
    (Ve(),
      o(),
      (q_ = Ne({
        name: `polarAxis`,
        initialState: { radiusAxis: {}, angleAxis: {} },
        reducers: {
          addRadiusAxis(e, t) {
            e.radiusAxis[t.payload.id] = s(t.payload);
          },
          removeRadiusAxis(e, t) {
            delete e.radiusAxis[t.payload.id];
          },
          addAngleAxis(e, t) {
            e.angleAxis[t.payload.id] = s(t.payload);
          },
          removeAngleAxis(e, t) {
            delete e.angleAxis[t.payload.id];
          },
        },
      })),
      ({
        addRadiusAxis: J_,
        removeRadiusAxis: Y_,
        addAngleAxis: X_,
        removeAngleAxis: Z_,
      } = q_.actions),
      (Q_ = q_.reducer));
  }))();
}
function ev(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function tv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ev(Object(n), !0).forEach(function (t) {
          nv(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ev(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function nv(e, t, n) {
  return (
    (t = rv(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function rv(e) {
  var t = iv(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function iv(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function av() {
  return (
    (av = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    av.apply(null, arguments)
  );
}
var ov, sv, cv, lv, uv;
function dv() {
  return (dv = e(() => {
    ((ov = t(c())),
      (sv = c()),
      a(),
      M(),
      sc(),
      uc(),
      A(),
      Es(),
      (cv = (e, t, n, r, i) => {
        var a = n - r,
          o = `M ${e},${t}`;
        return (
          (o += `L ${e + n},${t}`),
          (o += `L ${e + n - a / 2},${t + i}`),
          (o += `L ${e + n - a / 2 - r},${t + i}`),
          (o += `L ${e},${t} Z`),
          o
        );
      }),
      (lv = {
        x: 0,
        y: 0,
        upperWidth: 0,
        lowerWidth: 0,
        height: 0,
        isUpdateAnimationActive: !1,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: `ease`,
      }),
      (uv = (e) => {
        var t = hs(e, lv),
          {
            x: n,
            y: i,
            upperWidth: a,
            lowerWidth: o,
            height: s,
            className: c,
          } = t,
          {
            animationEasing: l,
            animationDuration: u,
            animationBegin: d,
            isUpdateAnimationActive: f,
          } = t,
          p = (0, sv.useRef)(),
          [m, h] = (0, sv.useState)(-1),
          g = (0, sv.useRef)(a),
          _ = (0, sv.useRef)(o),
          v = (0, sv.useRef)(s),
          y = (0, sv.useRef)(n),
          b = (0, sv.useRef)(i),
          x = cc(e, `trapezoid-`);
        if (
          ((0, sv.useEffect)(() => {
            if (p.current && p.current.getTotalLength)
              try {
                var e = p.current.getTotalLength();
                e && h(e);
              } catch {}
          }, []),
          n !== +n ||
            i !== +i ||
            a !== +a ||
            o !== +o ||
            s !== +s ||
            (a === 0 && o === 0) ||
            s === 0)
        )
          return null;
        var S = r(`recharts-trapezoid`, c);
        if (!f)
          return ov.createElement(
            `g`,
            null,
            ov.createElement(
              `path`,
              av({}, j(t, !0), { className: S, d: cv(n, i, a, o, s) }),
            ),
          );
        var C = g.current,
          w = _.current,
          T = v.current,
          ee = y.current,
          E = b.current,
          te = `0px ${m === -1 ? 1 : m}px`,
          ne = `${m}px 0px`,
          re = Cs([`strokeDasharray`], u, l);
        return ov.createElement(
          nc,
          {
            animationId: x,
            key: x,
            canBegin: m > 0,
            duration: u,
            easing: l,
            isActive: f,
            begin: d,
          },
          (e) => {
            var r = D(C, a, e),
              c = D(w, o, e),
              l = D(T, s, e),
              u = D(ee, n, e),
              d = D(E, i, e);
            p.current &&
              ((g.current = r),
              (_.current = c),
              (v.current = l),
              (y.current = u),
              (b.current = d));
            var f =
              e > 0
                ? { transition: re, strokeDasharray: ne }
                : { strokeDasharray: te };
            return ov.createElement(
              `path`,
              av({}, j(t, !0), {
                className: S,
                d: cv(u, d, r, c, l),
                ref: p,
                style: tv(tv({}, f), t.style),
              }),
            );
          },
        );
      }));
  }))();
}
function fv(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = pv(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function pv(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function mv(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function hv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? mv(Object(n), !0).forEach(function (t) {
          gv(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : mv(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function gv(e, t, n) {
  return (
    (t = _v(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function _v(e) {
  var t = vv(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function vv(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function yv(e, t) {
  return hv(hv({}, t), e);
}
function bv(e, t) {
  return e === `symbols`;
}
function xv(e) {
  var { shapeType: t, elementProps: n } = e;
  switch (t) {
    case `rectangle`:
      return wv.createElement(xc, n);
    case `trapezoid`:
      return wv.createElement(uv, n);
    case `sector`:
      return wv.createElement(Mc, n);
    case `symbols`:
      if (bv(t, n)) return wv.createElement(Un, n);
      break;
    default:
      return null;
  }
}
function Sv(e) {
  return (0, Tv.isValidElement)(e) ? e.props : e;
}
function Cv(e) {
  var {
      option: t,
      shapeType: n,
      propTransformer: r = yv,
      activeClassName: i = `recharts-active-shape`,
      isActive: a,
    } = e,
    o = fv(e, Dv),
    s;
  if ((0, Tv.isValidElement)(t))
    s = (0, Tv.cloneElement)(t, hv(hv({}, o), Sv(t)));
  else if (typeof t == `function`) s = t(o);
  else if ((0, Ev.default)(t) && typeof t != `boolean`) {
    var c = r(t, o);
    s = wv.createElement(xv, { shapeType: n, elementProps: c });
  } else {
    var l = o;
    s = wv.createElement(xv, { shapeType: n, elementProps: l });
  }
  return a ? wv.createElement(N, { className: i }, s) : s;
}
var wv, Tv, Ev, Dv;
function Ov() {
  return (Ov = e(() => {
    ((wv = t(c())),
      (Tv = c()),
      (Ev = t(l())),
      Sc(),
      dv(),
      Nc(),
      Cn(),
      Wn(),
      (Dv = [
        `option`,
        `shapeType`,
        `propTransformer`,
        `activeClassName`,
        `isActive`,
      ]));
  }))();
}
var kv, Av, jv;
function Mv() {
  return (Mv = e(() => {
    (I(),
      Wf(),
      (kv = (e, t) => {
        var n = F();
        return (r, i) => (a) => {
          (e?.(r, i, a),
            n(
              Ff({
                activeIndex: String(i),
                activeDataKey: t,
                activeCoordinate: r.tooltipPosition,
              }),
            ));
        };
      }),
      (Av = (e) => {
        var t = F();
        return (n, r) => (i) => {
          (e?.(n, r, i), t(If()));
        };
      }),
      (jv = (e, t) => {
        var n = F();
        return (r, i) => (a) => {
          (e?.(r, i, a),
            n(
              Rf({
                activeIndex: String(i),
                activeDataKey: t,
                activeCoordinate: r.tooltipPosition,
              }),
            ));
        };
      }));
  }))();
}
function Nv(e) {
  var { fn: t, args: n } = e,
    r = F(),
    i = ma();
  return (
    (0, Pv.useEffect)(() => {
      if (!i) {
        var e = t(n);
        return (
          r(Mf(e)),
          () => {
            r(Nf(e));
          }
        );
      }
    }, [t, n, r, i]),
    null
  );
}
var Pv;
function Fv() {
  return (Fv = e(() => {
    ((Pv = c()), I(), Wf(), ha());
  }))();
}
function Iv(e) {
  var { legendPayload: t } = e,
    n = F(),
    r = ma();
  return (
    (0, Rv.useEffect)(
      () =>
        r
          ? zv
          : (n(ka(t)),
            () => {
              n(Aa(t));
            }),
      [n, r, t],
    ),
    null
  );
}
function Lv(e) {
  var { legendPayload: t } = e,
    n = F(),
    r = P(U);
  return (
    (0, Rv.useEffect)(
      () =>
        r !== `centric` && r !== `radial`
          ? zv
          : (n(ka(t)),
            () => {
              n(Aa(t));
            }),
      [n, r, t],
    ),
    null
  );
}
var Rv, zv;
function Bv() {
  return (Bv = e(() => {
    ((Rv = c()), ha(), W(), I(), Ma(), (zv = () => {}));
  }))();
}
var Vv, Hv, Uv;
function Wv() {
  return (Wv = e(() => {
    ((Vv = t(c())),
      A(),
      (Hv = () => {
        var [e] = Vv.useState(() => Mt(`uid-`));
        return e;
      }),
      (Uv = Vv.useId ?? Hv));
  }))();
}
function Gv(e, t) {
  var n = Uv();
  return t || (e ? `${e}-${n}` : n);
}
function Kv() {
  return (Kv = e(() => {
    Wv();
  }))();
}
var qv, Jv, Yv, Xv;
function Zv() {
  return (Zv = e(() => {
    ((qv = t(c())),
      (Jv = c()),
      Kv(),
      (Yv = (0, Jv.createContext)(void 0)),
      (Xv = (e) => {
        var { id: t, type: n, children: r } = e,
          i = Gv(`recharts-${n}`, t);
        return qv.createElement(Yv.Provider, { value: i }, r(i));
      }));
  }))();
}
var Qv, $v, ey, ty, ny, ry, iy;
function ay() {
  return (ay = e(() => {
    (Ve(),
      o(),
      (Qv = Ne({
        name: `graphicalItems`,
        initialState: { cartesianItems: [], polarItems: [] },
        reducers: {
          addCartesianGraphicalItem(e, t) {
            e.cartesianItems.push(s(t.payload));
          },
          replaceCartesianGraphicalItem(e, t) {
            var { prev: n, next: r } = t.payload,
              i = Re(e).cartesianItems.indexOf(s(n));
            i > -1 && (e.cartesianItems[i] = s(r));
          },
          removeCartesianGraphicalItem(e, t) {
            var n = Re(e).cartesianItems.indexOf(s(t.payload));
            n > -1 && e.cartesianItems.splice(n, 1);
          },
          addPolarGraphicalItem(e, t) {
            e.polarItems.push(s(t.payload));
          },
          removePolarGraphicalItem(e, t) {
            var n = Re(e).polarItems.indexOf(s(t.payload));
            n > -1 && e.polarItems.splice(n, 1);
          },
        },
      })),
      ({
        addCartesianGraphicalItem: $v,
        replaceCartesianGraphicalItem: ey,
        removeCartesianGraphicalItem: ty,
        addPolarGraphicalItem: ny,
        removePolarGraphicalItem: ry,
      } = Qv.actions),
      (iy = Qv.reducer));
  }))();
}
function oy(e) {
  var t = F(),
    n = (0, cy.useRef)(null);
  return (
    (0, cy.useEffect)(() => {
      (n.current === null
        ? t($v(e))
        : n.current !== e && t(ey({ prev: n.current, next: e })),
        (n.current = e));
    }, [t, e]),
    (0, cy.useEffect)(
      () => () => {
        n.current &&= (t(ty(n.current)), null);
      },
      [t],
    ),
    null
  );
}
function sy(e) {
  var t = F();
  return (
    (0, cy.useEffect)(
      () => (
        t(ny(e)),
        () => {
          t(ry(e));
        }
      ),
      [t, e],
    ),
    null
  );
}
var cy;
function ly() {
  return (ly = e(() => {
    ((cy = c()), I(), ay());
  }))();
}
function uy(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function dy(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? uy(Object(n), !0).forEach(function (t) {
          fy(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : uy(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function fy(e, t, n) {
  return (
    (t = py(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function py(e) {
  var t = my(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function my(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var hy, gy, _y, vy, yy, by, xy, Sy, Cy;
function wy() {
  return (wy = e(() => {
    (Ve(),
      o(),
      (hy = Ne({
        name: `cartesianAxis`,
        initialState: { xAxis: {}, yAxis: {}, zAxis: {} },
        reducers: {
          addXAxis(e, t) {
            e.xAxis[t.payload.id] = s(t.payload);
          },
          removeXAxis(e, t) {
            delete e.xAxis[t.payload.id];
          },
          addYAxis(e, t) {
            e.yAxis[t.payload.id] = s(t.payload);
          },
          removeYAxis(e, t) {
            delete e.yAxis[t.payload.id];
          },
          addZAxis(e, t) {
            e.zAxis[t.payload.id] = s(t.payload);
          },
          removeZAxis(e, t) {
            delete e.zAxis[t.payload.id];
          },
          updateYAxisWidth(e, t) {
            var { id: n, width: r } = t.payload;
            e.yAxis[n] &&
              (e.yAxis[n] = dy(dy({}, e.yAxis[n]), {}, { width: r }));
          },
        },
      })),
      ({
        addXAxis: gy,
        removeXAxis: _y,
        addYAxis: vy,
        removeYAxis: yy,
        addZAxis: by,
        removeZAxis: xy,
        updateYAxisWidth: Sy,
      } = hy.actions),
      (Cy = hy.reducer));
  }))();
}
var Ty;
function Ey() {
  return (Ey = e(() => {
    (R(),
      da(),
      (Ty = L([H], (e) => {
        if (e)
          return { top: e.top, bottom: e.bottom, left: e.left, right: e.right };
      })));
  }))();
}
var Dy;
function Oy() {
  return (Oy = e(() => {
    (R(),
      Ey(),
      Ki(),
      (Dy = L([Ty, Hi, Ui], (e, t, n) => {
        if (e && t != null && n != null)
          return {
            x: e.left,
            y: e.top,
            width: Math.max(0, t - e.left - e.right),
            height: Math.max(0, n - e.top - e.bottom),
          };
      })));
  }))();
}
var ky, Ay;
function jy() {
  return (jy = e(() => {
    (I(), um(), Oy(), (ky = () => P(Dy)), (Ay = () => P(lm)));
  }))();
}
function My(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Ny(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? My(Object(n), !0).forEach(function (t) {
          Py(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : My(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Py(e, t, n) {
  return (
    (t = Fy(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Fy(e) {
  var t = Iy(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Iy(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ly(e) {
  var { points: t, mainColor: n, activeDot: r, itemDataKey: i } = e,
    a = P(tm),
    o = Ay();
  if (t == null || o == null) return null;
  var s = t.find((e) => o.includes(e.payload));
  return k(s)
    ? null
    : By({
        point: s,
        childIndex: Number(a),
        mainColor: n,
        dataKey: i,
        activeDot: r,
      });
}
var Ry, zy, By;
function Vy() {
  return (Vy = e(() => {
    ((Ry = t(c())),
      (zy = c()),
      Jt(),
      M(),
      K_(),
      Cn(),
      I(),
      um(),
      jy(),
      A(),
      (By = (e) => {
        var {
          point: t,
          childIndex: n,
          mainColor: r,
          activeDot: i,
          dataKey: a,
        } = e;
        if (i === !1 || t.x == null || t.y == null) return null;
        var o = Ny(
            Ny(
              {
                index: n,
                dataKey: a,
                cx: t.x,
                cy: t.y,
                r: 4,
                fill: r ?? `none`,
                strokeWidth: 2,
                stroke: `#fff`,
                payload: t.payload,
                value: t.value,
              },
              j(i, !1),
            ),
            Gt(i),
          ),
          s = (0, zy.isValidElement)(i)
            ? (0, zy.cloneElement)(i, o)
            : typeof i == `function`
              ? i(o)
              : Ry.createElement(G_, o);
        return Ry.createElement(N, { className: `recharts-active-dot` }, s);
      }));
  }))();
}
function Hy() {
  return (
    (Hy = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Hy.apply(null, arguments)
  );
}
function Uy(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Wy(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Uy(Object(n), !0).forEach(function (t) {
          Gy(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Uy(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Gy(e, t, n) {
  return (
    (t = Ky(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Ky(e) {
  var t = qy(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function qy(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Jy(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Yy(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Yy(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Xy(e, t) {
  var { x: n, y: r } = e,
    i = Jy(e, $y),
    a = `${n}`,
    o = parseInt(a, 10),
    s = `${r}`,
    c = parseInt(s, 10),
    l = `${t.height || i.height}`,
    u = parseInt(l, 10),
    d = `${t.width || i.width}`,
    f = parseInt(d, 10);
  return Wy(
    Wy(Wy(Wy(Wy({}, t), i), o ? { x: o } : {}), c ? { y: c } : {}),
    {},
    { height: u, width: f, name: t.name, radius: t.radius },
  );
}
function Zy(e) {
  return Qy.createElement(
    Cv,
    Hy(
      {
        shapeType: `rectangle`,
        propTransformer: Xy,
        activeClassName: `recharts-active-bar`,
      },
      e,
    ),
  );
}
var Qy, $y, eb;
function tb() {
  return (tb = e(() => {
    ((Qy = t(c())),
      Ze(),
      Ov(),
      A(),
      ($y = [`x`, `y`]),
      (eb = function (e) {
        var t =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
        return (n, r) => {
          if (O(e)) return e;
          var i = O(n) || k(n);
          return i ? e(n, r) : (!i && Xe(!1), t);
        };
      }));
  }))();
}
var nb, rb, ib, ab, ob;
function sb() {
  return (sb = e(() => {
    (Ve(),
      (nb = Ne({
        name: `errorBars`,
        initialState: {},
        reducers: {
          addErrorBar: (e, t) => {
            var { itemId: n, errorBar: r } = t.payload;
            (e[n] || (e[n] = []), e[n].push(r));
          },
          replaceErrorBar: (e, t) => {
            var { itemId: n, prev: r, next: i } = t.payload;
            e[n] &&
              (e[n] = e[n].map((e) =>
                e.dataKey === r.dataKey && e.direction === r.direction ? i : e,
              ));
          },
          removeErrorBar: (e, t) => {
            var { itemId: n, errorBar: r } = t.payload;
            e[n] &&
              (e[n] = e[n].filter(
                (e) => e.dataKey !== r.dataKey || e.direction !== r.direction,
              ));
          },
        },
      })),
      ({
        addErrorBar: rb,
        replaceErrorBar: ib,
        removeErrorBar: ab,
      } = nb.actions),
      (ob = nb.reducer));
  }))();
}
function cb(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = lb(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function lb(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function ub(e) {
  var { children: t } = e,
    n = cb(e, pb);
  return db.createElement(mb.Provider, { value: n }, t);
}
var db, fb, pb, mb;
function hb() {
  return (hb = e(() => {
    ((db = t(c())),
      (fb = c()),
      (pb = [`children`]),
      (mb = (0, fb.createContext)({
        data: [],
        xAxisId: `xAxis-0`,
        yAxisId: `yAxis-0`,
        dataPointFormatter: () => ({ x: 0, y: 0, value: 0 }),
        errorBarOffset: 0,
      })));
  }))();
}
function gb(e, t) {
  var n = P((t) => Su(t, e)),
    r = P((e) => Tu(e, t)),
    i = n?.allowDataOverflow ?? bu.allowDataOverflow,
    a = r?.allowDataOverflow ?? Cu.allowDataOverflow;
  return { needClip: i || a, needClipX: i, needClipY: a };
}
function _b(e) {
  var { xAxisId: t, yAxisId: n, clipPathId: r } = e,
    i = ky(),
    { needClipX: a, needClipY: o, needClip: s } = gb(t, n);
  if (!s) return null;
  var { x: c, y: l, width: u, height: d } = i;
  return vb.createElement(
    `clipPath`,
    { id: `clipPath-${r}` },
    vb.createElement(`rect`, {
      x: a ? c : c - u / 2,
      y: o ? l : l - d / 2,
      width: a ? u : u * 2,
      height: o ? d : d * 2,
    }),
  );
}
var vb;
function yb() {
  return (yb = e(() => {
    ((vb = t(c())), I(), vf(), jy());
  }))();
}
function bb() {
  return (
    (bb = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    bb.apply(null, arguments)
  );
}
function xb(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Sb(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? xb(Object(n), !0).forEach(function (t) {
          Cb(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : xb(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Cb(e, t, n) {
  return (
    (t = wb(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function wb(e) {
  var t = Tb(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Tb(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Eb(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Db(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Db(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Ob(e) {
  var {
    dataKey: t,
    stroke: n,
    strokeWidth: r,
    fill: i,
    name: a,
    hide: o,
    unit: s,
  } = e;
  return {
    dataDefinedOnItem: void 0,
    positions: void 0,
    settings: {
      stroke: n,
      strokeWidth: r,
      fill: i,
      dataKey: t,
      nameKey: void 0,
      name: gi(a, t),
      hide: o,
      type: e.tooltipType,
      color: e.fill,
      unit: s,
    },
  };
}
function kb(e) {
  var t = P(tm),
    { data: n, dataKey: r, background: i, allOtherBarProps: a } = e,
    { onMouseEnter: o, onMouseLeave: s, onClick: c } = a,
    l = Eb(a, Bb),
    u = kv(o, r),
    d = Av(s),
    f = jv(c, r);
  if (!i || n == null) return null;
  var p = j(i, !1);
  return X.createElement(
    X.Fragment,
    null,
    n.map((e, n) => {
      var { value: a, background: o, tooltipPosition: s } = e,
        c = Eb(e, Vb);
      if (!o) return null;
      var m = u(e, n),
        h = d(e, n),
        g = f(e, n),
        _ = Sb(
          Sb(
            Sb(
              Sb(
                Sb({ option: i, isActive: String(n) === t }, c),
                {},
                { fill: `#eee` },
                o,
              ),
              p,
            ),
            qt(l, e, n),
          ),
          {},
          {
            onMouseEnter: m,
            onMouseLeave: h,
            onClick: g,
            dataKey: r,
            index: n,
            className: `recharts-bar-background-rectangle`,
          },
        );
      return X.createElement(Zy, bb({ key: `background-bar-${_.index}` }, _));
    }),
  );
}
function Ab(e) {
  var { showLabels: t, children: n, rects: r } = e,
    i = r?.map((e) => {
      var t = { x: e.x, y: e.y, width: e.width, height: e.height };
      return Sb(
        Sb({}, t),
        {},
        {
          value: e.value,
          payload: e.payload,
          parentViewBox: e.parentViewBox,
          viewBox: t,
          fill: e.fill,
        },
      );
    });
  return X.createElement(z_, { value: t ? i : void 0 }, n);
}
function jb(e) {
  var {
      shape: t,
      activeBar: n,
      baseProps: r,
      entry: i,
      index: a,
      dataKey: o,
    } = e,
    s = P(tm),
    c = P(rm),
    l = n && String(a) === s && (c == null || o === c),
    u = l ? n : t;
  return X.createElement(
    Zy,
    bb({}, r, i, { isActive: l, option: u, index: a, dataKey: o }),
  );
}
function Mb(e) {
  var { shape: t, baseProps: n, entry: r, index: i, dataKey: a } = e;
  return X.createElement(
    Zy,
    bb({}, n, r, { isActive: !1, option: t, index: i, dataKey: a }),
  );
}
function Nb(e) {
  var { data: t, props: n } = e,
    r = Xt(n),
    { id: i } = r,
    a = Eb(r, Hb),
    { shape: o, dataKey: s, activeBar: c } = n,
    { onMouseEnter: l, onClick: u, onMouseLeave: d } = n,
    f = Eb(n, Ub),
    p = kv(l, s),
    m = Av(d),
    h = jv(u, s);
  return t
    ? X.createElement(
        X.Fragment,
        null,
        t.map((e, t) =>
          X.createElement(
            N,
            bb({ className: `recharts-bar-rectangle` }, qt(f, e, t), {
              onMouseEnter: p(e, t),
              onMouseLeave: m(e, t),
              onClick: h(e, t),
              key: `rectangle-${e?.x}-${e?.y}-${e?.value}-${t}`,
            }),
            c
              ? X.createElement(jb, {
                  shape: o,
                  activeBar: c,
                  baseProps: a,
                  entry: e,
                  index: t,
                  dataKey: s,
                })
              : X.createElement(Mb, {
                  shape: o,
                  baseProps: a,
                  entry: e,
                  index: t,
                  dataKey: s,
                }),
          ),
        ),
      )
    : null;
}
function Pb(e) {
  var { props: t, previousRectanglesRef: n } = e,
    {
      data: r,
      layout: i,
      isAnimationActive: a,
      animationBegin: o,
      animationDuration: s,
      animationEasing: c,
      onAnimationEnd: l,
      onAnimationStart: u,
    } = t,
    d = n.current,
    f = cc(t, `recharts-bar-`),
    [p, m] = (0, zb.useState)(!1),
    h = !p,
    g = (0, zb.useCallback)(() => {
      (typeof l == `function` && l(), m(!1));
    }, [l]),
    _ = (0, zb.useCallback)(() => {
      (typeof u == `function` && u(), m(!0));
    }, [u]);
  return X.createElement(
    Ab,
    { showLabels: h, rects: r },
    X.createElement(
      nc,
      {
        animationId: f,
        begin: o,
        duration: s,
        isActive: a,
        easing: c,
        onAnimationEnd: g,
        onAnimationStart: _,
        key: f,
      },
      (e) => {
        var a =
          e === 1
            ? r
            : r?.map((t, n) => {
                var r = d && d[n];
                if (r)
                  return Sb(
                    Sb({}, t),
                    {},
                    {
                      x: D(r.x, t.x, e),
                      y: D(r.y, t.y, e),
                      width: D(r.width, t.width, e),
                      height: D(r.height, t.height, e),
                    },
                  );
                if (i === `horizontal`) {
                  var a = D(0, t.height, e);
                  return Sb(
                    Sb({}, t),
                    {},
                    { y: t.y + t.height - a, height: a },
                  );
                }
                var o = D(0, t.width, e);
                return Sb(Sb({}, t), {}, { width: o });
              });
        return (
          e > 0 && (n.current = a ?? null),
          a == null
            ? null
            : X.createElement(
                N,
                null,
                X.createElement(Nb, { props: t, data: a }),
              )
        );
      },
    ),
    X.createElement(j_, { label: t.label }),
    t.children,
  );
}
function Fb(e) {
  var t = (0, zb.useRef)(null);
  return X.createElement(Pb, { previousRectanglesRef: t, props: e });
}
function Ib(e) {
  var {
      xAxisId: t,
      yAxisId: n,
      hide: r,
      legendType: i,
      minPointSize: a,
      activeBar: o,
      animationBegin: s,
      animationDuration: c,
      animationEasing: l,
      isAnimationActive: u,
    } = e,
    { needClip: d } = gb(t, n),
    f = Ta(),
    p = ma(),
    m = $t(e.children, tg),
    h = P((r) => Dx(r, t, n, p, e.id, m));
  if (f !== `vertical` && f !== `horizontal`) return null;
  var g,
    _ = h?.[0];
  return (
    (g =
      _ == null || _.height == null || _.width == null
        ? 0
        : f === `vertical`
          ? _.height / 2
          : _.width / 2),
    X.createElement(
      ub,
      {
        xAxisId: t,
        yAxisId: n,
        data: h,
        dataPointFormatter: Kb,
        errorBarOffset: g,
      },
      X.createElement(
        qb,
        bb({}, e, {
          layout: f,
          needClip: d,
          data: h,
          xAxisId: t,
          yAxisId: n,
          hide: r,
          legendType: i,
          minPointSize: a,
          activeBar: o,
          animationBegin: s,
          animationDuration: c,
          animationEasing: l,
          isAnimationActive: u,
        }),
      ),
    )
  );
}
function Lb(e) {
  var {
      layout: t,
      barSettings: { dataKey: n, minPointSize: r },
      pos: i,
      bandSize: a,
      xAxis: o,
      yAxis: s,
      xAxisTicks: c,
      yAxisTicks: l,
      stackedData: u,
      displayedData: d,
      offset: f,
      cells: p,
      parentViewBox: m,
    } = e,
    h = t === `horizontal` ? s : o,
    g = u ? h.scale.domain() : null,
    _ = Ni({ numericAxis: h });
  return d
    .map((e, d) => {
      var h, v, y, b, x, S;
      u ? (h = Di(u[d], g)) : ((h = B(e, n)), Array.isArray(h) || (h = [_, h]));
      var C = eb(r, Gb)(h[1], d);
      if (t === `horizontal`) {
        var [w, T] = [s.scale(h[0]), s.scale(h[1])];
        ((v = Mi({
          axis: o,
          ticks: c,
          bandSize: a,
          offset: i.offset,
          entry: e,
          index: d,
        })),
          (y = T ?? w ?? void 0),
          (b = i.size));
        var ee = w - T;
        if (
          ((x = Ot(ee) ? 0 : ee),
          (S = { x: v, y: f.top, width: b, height: f.height }),
          Math.abs(C) > 0 && Math.abs(x) < Math.abs(C))
        ) {
          var E = Dt(x || C) * (Math.abs(C) - Math.abs(x));
          ((y -= E), (x += E));
        }
      } else {
        var [te, ne] = [o.scale(h[0]), o.scale(h[1])];
        if (
          ((v = te),
          (y = Mi({
            axis: s,
            ticks: l,
            bandSize: a,
            offset: i.offset,
            entry: e,
            index: d,
          })),
          (b = ne - te),
          (x = i.size),
          (S = { x: f.left, y, width: f.width, height: x }),
          Math.abs(C) > 0 && Math.abs(b) < Math.abs(C))
        ) {
          var re = Dt(b || C) * (Math.abs(C) - Math.abs(b));
          b += re;
        }
      }
      return v == null || y == null || b == null || x == null
        ? null
        : Sb(
            Sb({}, e),
            {},
            {
              x: v,
              y,
              width: b,
              height: x,
              value: u ? h : h[1],
              payload: e,
              background: S,
              tooltipPosition: { x: v + b / 2, y: y + x / 2 },
              parentViewBox: m,
            },
            p && p[d] && p[d].props,
          );
    })
    .filter(Boolean);
}
function Rb(e) {
  var t = hs(e, Jb),
    n = ma();
  return X.createElement(Xv, { id: t.id, type: `bar` }, (e) =>
    X.createElement(
      X.Fragment,
      null,
      X.createElement(Iv, { legendPayload: Wb(t) }),
      X.createElement(Nv, { fn: Ob, args: t }),
      X.createElement(oy, {
        type: `bar`,
        id: e,
        data: void 0,
        xAxisId: t.xAxisId,
        yAxisId: t.yAxisId,
        zAxisId: 0,
        dataKey: t.dataKey,
        stackId: pi(t.stackId),
        hide: t.hide,
        barSize: t.barSize,
        minPointSize: t.minPointSize,
        maxBarSize: t.maxBarSize,
        isPanorama: n,
      }),
      X.createElement(Ib, bb({}, t, { id: e })),
    ),
  );
}
var X, zb, Bb, Vb, Hb, Ub, Wb, Gb, Kb, qb, Jb, Yb;
function Xb() {
  return (Xb = e(() => {
    ((X = t(c())),
      (zb = c()),
      a(),
      Cn(),
      ng(),
      H_(),
      A(),
      M(),
      ko(),
      V(),
      Jt(),
      tb(),
      Mv(),
      Fv(),
      hb(),
      yb(),
      W(),
      Ox(),
      I(),
      ha(),
      um(),
      Bv(),
      uc(),
      Zv(),
      ly(),
      Qt(),
      sc(),
      (Bb = [`onMouseEnter`, `onMouseLeave`, `onClick`]),
      (Vb = [`value`, `background`, `tooltipPosition`]),
      (Hb = [`id`]),
      (Ub = [`onMouseEnter`, `onClick`, `onMouseLeave`]),
      (Wb = (e) => {
        var { dataKey: t, name: n, fill: r, legendType: i, hide: a } = e;
        return [
          {
            inactive: a,
            dataKey: t,
            type: i,
            color: r,
            value: gi(n, t),
            payload: e,
          },
        ];
      }),
      (Gb = 0),
      (Kb = (e, t) => {
        var n = Array.isArray(e.value) ? e.value[1] : e.value;
        return { x: e.x, y: e.y, value: n, errorVal: B(e, t) };
      }),
      (qb = class extends zb.PureComponent {
        render() {
          var {
            hide: e,
            data: t,
            dataKey: n,
            className: i,
            xAxisId: a,
            yAxisId: o,
            needClip: s,
            background: c,
            id: l,
          } = this.props;
          if (e || t == null) return null;
          var u = r(`recharts-bar`, i),
            d = l;
          return X.createElement(
            N,
            { className: u, id: l },
            s &&
              X.createElement(
                `defs`,
                null,
                X.createElement(_b, { clipPathId: d, xAxisId: a, yAxisId: o }),
              ),
            X.createElement(
              N,
              {
                className: `recharts-bar-rectangles`,
                clipPath: s ? `url(#clipPath-${d})` : void 0,
              },
              X.createElement(kb, {
                data: t,
                dataKey: n,
                background: c,
                allOtherBarProps: this.props,
              }),
              X.createElement(Fb, this.props),
            ),
          );
        }
      }),
      (Jb = {
        activeBar: !1,
        animationBegin: 0,
        animationDuration: 400,
        animationEasing: `ease`,
        hide: !1,
        isAnimationActive: !Oo.isSsr,
        legendType: `rect`,
        minPointSize: Gb,
        xAxisId: 0,
        yAxisId: 0,
      }),
      (Yb = X.memo(Rb)),
      (Yb.displayName = `Bar`));
  }))();
}
function Zb(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Qb(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Zb(Object(n), !0).forEach(function (t) {
          $b(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Zb(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function $b(e, t, n) {
  return (
    (t = ex(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function ex(e) {
  var t = tx(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function tx(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function nx(e, t, n, r, i) {
  var a = r.length;
  if (!(a < 1)) {
    var o = Nt(e, n, 0, !0),
      s,
      c = [];
    if (Mo(r[0].barSize)) {
      var l = !1,
        u = n / a,
        d = r.reduce((e, t) => e + (t.barSize || 0), 0);
      ((d += (a - 1) * o),
        d >= n && ((d -= (a - 1) * o), (o = 0)),
        d >= n && u > 0 && ((l = !0), (u *= 0.9), (d = a * u)));
      var f = { offset: (((n - d) / 2) >> 0) - o, size: 0 };
      s = r.reduce((e, t) => {
        var n = {
            stackId: t.stackId,
            dataKeys: t.dataKeys,
            position: {
              offset: f.offset + f.size + o,
              size: l ? u : (t.barSize ?? 0),
            },
          },
          r = [...e, n];
        return ((f = r[r.length - 1].position), r);
      }, c);
    } else {
      var p = Nt(t, n, 0, !0);
      n - 2 * p - (a - 1) * o <= 0 && (o = 0);
      var m = (n - 2 * p - (a - 1) * o) / a;
      m > 1 && (m >>= 0);
      var h = Mo(i) ? Math.min(m, i) : m;
      s = r.reduce(
        (e, t, n) => [
          ...e,
          {
            stackId: t.stackId,
            dataKeys: t.dataKeys,
            position: { offset: p + (m + o) * n + (m - h) / 2, size: h },
          },
        ],
        c,
      );
    }
    return s;
  }
}
var rx,
  ix,
  ax,
  ox,
  sx,
  cx,
  lx,
  ux,
  dx,
  fx,
  px,
  mx,
  hx,
  gx,
  _x,
  vx,
  yx,
  bx,
  xx,
  Sx,
  Cx,
  wx,
  Tx,
  Ex,
  Dx;
function Ox() {
  return (Ox = e(() => {
    (R(),
      vf(),
      A(),
      V(),
      Xb(),
      W(),
      zc(),
      da(),
      Tl(),
      (rx = (e, t) => t),
      (ix = (e, t, n) => n),
      (ax = (e, t, n, r) => r),
      (ox = (e, t, n, r, i) => i),
      (sx = L([Mu, ox], (e, t) =>
        e.filter((e) => e.type === `bar`).find((e) => e.id === t),
      )),
      (cx = L([sx], (e) => e?.maxBarSize)),
      (lx = (e, t, n, r, i, a) => a),
      (ux = (e, t, n) => {
        var r = n ?? e;
        if (!k(r)) return Nt(r, t, 0);
      }),
      (dx = L([U, Mu, rx, ix, ax], (e, t, n, r, i) =>
        t
          .filter((t) =>
            e === `horizontal` ? t.xAxisId === n : t.yAxisId === r,
          )
          .filter((e) => e.isPanorama === i)
          .filter((e) => e.hide === !1)
          .filter((e) => e.type === `bar`),
      )),
      (fx = (e, t, n, r) =>
        U(e) === `horizontal` ? qu(e, `yAxis`, n, r) : qu(e, `xAxis`, t, r)),
      (px = (e, t, n) =>
        U(e) === `horizontal` ? rf(e, `xAxis`, t) : rf(e, `yAxis`, n)),
      (mx = (e, t, n) => {
        var r = {},
          i = e.filter(iu),
          a = e.filter((e) => e.stackId == null),
          o = i.reduce(
            (e, t) => (
              e[t.stackId] || (e[t.stackId] = []),
              e[t.stackId].push(t),
              e
            ),
            r,
          ),
          s = Object.entries(o).map((e) => {
            var [r, i] = e;
            return {
              stackId: r,
              dataKeys: i.map((e) => e.dataKey),
              barSize: ux(t, n, i[0].barSize),
            };
          }),
          c = a.map((e) => ({
            stackId: void 0,
            dataKeys: [e.dataKey].filter((e) => e != null),
            barSize: ux(t, n, e.barSize),
          }));
        return [...s, ...c];
      }),
      (hx = L([dx, yl, px], mx)),
      (gx = (e, t, n, r, i) => {
        var a = sx(e, t, n, r, i);
        if (a != null) {
          var o = U(e),
            s = gl(e),
            { maxBarSize: c } = a,
            l = k(c) ? s : c,
            u,
            d;
          return (
            o === `horizontal`
              ? ((u = mf(e, `xAxis`, t, r)), (d = pf(e, `xAxis`, t, r)))
              : ((u = mf(e, `yAxis`, n, r)), (d = pf(e, `yAxis`, n, r))),
            zi(u, d, !0) ?? l ?? 0
          );
        }
      }),
      (_x = (e, t, n, r) => {
        var i = U(e),
          a,
          o;
        return (
          i === `horizontal`
            ? ((a = mf(e, `xAxis`, t, r)), (o = pf(e, `xAxis`, t, r)))
            : ((a = mf(e, `yAxis`, n, r)), (o = pf(e, `yAxis`, n, r))),
          zi(a, o)
        );
      }),
      (vx = (e, t, n, r, i, a, o) => {
        var s = k(o) ? t : o,
          c = nx(n, r, i === a ? a : i, e, s);
        return (
          i !== a &&
            c != null &&
            (c = c.map((e) =>
              Qb(
                Qb({}, e),
                {},
                {
                  position: Qb(
                    Qb({}, e.position),
                    {},
                    { offset: e.position.offset - i / 2 },
                  ),
                },
              ),
            )),
          c
        );
      }),
      (yx = L([hx, gl, _l, vl, gx, _x, cx], vx)),
      (bx = (e, t, n, r) => mf(e, `xAxis`, t, r)),
      (xx = (e, t, n, r) => mf(e, `yAxis`, n, r)),
      (Sx = (e, t, n, r) => pf(e, `xAxis`, t, r)),
      (Cx = (e, t, n, r) => pf(e, `yAxis`, n, r)),
      (wx = L([yx, sx], (e, t) => {
        if (e != null && t != null) {
          var n = e.find(
            (e) =>
              e.stackId === t.stackId &&
              t.dataKey != null &&
              e.dataKeys.includes(t.dataKey),
          );
          if (n != null) return n.position;
        }
      })),
      (Tx = (e, t) => {
        var n = Xl(t);
        if (e && n != null && t != null) {
          var { stackId: r } = t;
          if (r != null) {
            var i = e[r];
            if (i) {
              var { stackedData: a } = i;
              if (a) return a.find((e) => e.key === n);
            }
          }
        }
      }),
      (Ex = L([fx, sx], Tx)),
      (Dx = L(
        [H, ua, bx, xx, Sx, Cx, wx, U, Rc, _x, Ex, sx, lx],
        (e, t, n, r, i, a, o, s, c, l, u, d, f) => {
          var { chartData: p, dataStartIndex: m, dataEndIndex: h } = c;
          if (
            !(
              d == null ||
              o == null ||
              t == null ||
              (s !== `horizontal` && s !== `vertical`) ||
              n == null ||
              r == null ||
              i == null ||
              a == null ||
              l == null
            )
          ) {
            var { data: g } = d,
              _ = g != null && g.length > 0 ? g : p?.slice(m, h + 1);
            if (_ != null)
              return Lb({
                layout: s,
                barSettings: d,
                pos: o,
                parentViewBox: t,
                bandSize: l,
                xAxis: n,
                yAxis: r,
                xAxisTicks: i,
                yAxisTicks: a,
                stackedData: u,
                displayedData: _,
                offset: e,
                cells: f,
              });
          }
        },
      )));
  }))();
}
var kx, Ax;
function jx() {
  return (jx = e(() => {
    ((kx = c()),
      ph(),
      I(),
      ha(),
      (Ax = (e) => {
        var { chartData: t } = e,
          n = F(),
          r = ma();
        return (
          (0, kx.useEffect)(
            () =>
              r
                ? () => {}
                : (n(lh(t)),
                  () => {
                    n(lh(void 0));
                  }),
            [t, n, r],
          ),
          null
        );
      }));
  }))();
}
var Mx, Nx, Px, Fx;
function Ix() {
  return (Ix = e(() => {
    (Ve(),
      (Mx = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
      }),
      (Nx = Ne({
        name: `brush`,
        initialState: Mx,
        reducers: {
          setBrushSettings(e, t) {
            return t.payload == null ? Mx : t.payload;
          },
        },
      })),
      ({ setBrushSettings: Px } = Nx.actions),
      (Fx = Nx.reducer));
  }))();
}
function Lx(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Rx(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Lx(Object(n), !0).forEach(function (t) {
          zx(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Lx(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function zx(e, t, n) {
  return (
    (t = Bx(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Bx(e) {
  var t = Vx(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Vx(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Hx(e) {
  return ((e % 180) + 180) % 180;
}
var Ux, Wx, Gx, Kx, qx;
function Jx() {
  return (Jx = e(() => {
    ((Ux = (e, t) => {
      var { x: n, y: r } = e,
        { x: i, y: a } = t;
      return {
        x: Math.min(n, i),
        y: Math.min(r, a),
        width: Math.abs(i - n),
        height: Math.abs(a - r),
      };
    }),
      (Wx = (e) => {
        var { x1: t, y1: n, x2: r, y2: i } = e;
        return Ux({ x: t, y: n }, { x: r, y: i });
      }),
      (Gx = class e {
        static create(t) {
          return new e(t);
        }
        constructor(e) {
          this.scale = e;
        }
        get domain() {
          return this.scale.domain;
        }
        get range() {
          return this.scale.range;
        }
        get rangeMin() {
          return this.range()[0];
        }
        get rangeMax() {
          return this.range()[1];
        }
        get bandwidth() {
          return this.scale.bandwidth;
        }
        apply(e) {
          var { bandAware: t, position: n } =
            arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          if (e !== void 0) {
            if (n)
              switch (n) {
                case `start`:
                  return this.scale(e);
                case `middle`:
                  var r = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(e) + r;
                case `end`:
                  var i = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(e) + i;
                default:
                  return this.scale(e);
              }
            if (t) {
              var a = this.bandwidth ? this.bandwidth() / 2 : 0;
              return this.scale(e) + a;
            }
            return this.scale(e);
          }
        }
        isInRange(e) {
          var t = this.range(),
            n = t[0],
            r = t[t.length - 1];
          return n <= r ? e >= n && e <= r : e >= r && e <= n;
        }
      }),
      zx(Gx, `EPS`, 1e-4),
      (Kx = (e) => {
        var t = Object.keys(e).reduce(
          (t, n) => Rx(Rx({}, t), {}, { [n]: Gx.create(e[n]) }),
          {},
        );
        return Rx(
          Rx({}, t),
          {},
          {
            apply(e) {
              var { bandAware: n, position: r } =
                arguments.length > 1 && arguments[1] !== void 0
                  ? arguments[1]
                  : {};
              return Object.fromEntries(
                Object.entries(e).map((e) => {
                  var [i, a] = e;
                  return [i, t[i].apply(a, { bandAware: n, position: r })];
                }),
              );
            },
            isInRange(e) {
              return Object.keys(e).every((n) => t[n].isInRange(e[n]));
            },
          },
        );
      }),
      (qx = function (e) {
        var { width: t, height: n } = e,
          r =
            (Hx(
              arguments.length > 1 && arguments[1] !== void 0
                ? arguments[1]
                : 0,
            ) *
              Math.PI) /
            180,
          i = Math.atan(n / t),
          a = r > i && r < Math.PI - i ? n / Math.sin(r) : t / Math.cos(r);
        return Math.abs(a);
      }));
  }))();
}
var Yx, Xx, Zx, Qx, $x, eS, tS, nS, rS;
function iS() {
  return (iS = e(() => {
    (Ve(),
      (Yx = { dots: [], areas: [], lines: [] }),
      (Xx = Ne({
        name: `referenceElements`,
        initialState: Yx,
        reducers: {
          addDot: (e, t) => {
            e.dots.push(t.payload);
          },
          removeDot: (e, t) => {
            var n = Re(e).dots.findIndex((e) => e === t.payload);
            n !== -1 && e.dots.splice(n, 1);
          },
          addArea: (e, t) => {
            e.areas.push(t.payload);
          },
          removeArea: (e, t) => {
            var n = Re(e).areas.findIndex((e) => e === t.payload);
            n !== -1 && e.areas.splice(n, 1);
          },
          addLine: (e, t) => {
            e.lines.push(t.payload);
          },
          removeLine: (e, t) => {
            var n = Re(e).lines.findIndex((e) => e === t.payload);
            n !== -1 && e.lines.splice(n, 1);
          },
        },
      })),
      ({
        addDot: Zx,
        removeDot: Qx,
        addArea: $x,
        removeArea: eS,
        addLine: tS,
        removeLine: nS,
      } = Xx.actions),
      (rS = Xx.reducer));
  }))();
}
var aS, oS, sS, cS, lS;
function uS() {
  return (uS = e(() => {
    ((aS = t(c())),
      (oS = c()),
      A(),
      jy(),
      (sS = (0, oS.createContext)(void 0)),
      (cS = (e) => {
        var { children: t } = e,
          [n] = (0, oS.useState)(`${Mt(`recharts`)}-clip`),
          r = ky();
        if (r == null) return null;
        var { x: i, y: a, width: o, height: s } = r;
        return aS.createElement(
          sS.Provider,
          { value: n },
          aS.createElement(
            `defs`,
            null,
            aS.createElement(
              `clipPath`,
              { id: n },
              aS.createElement(`rect`, { x: i, y: a, height: s, width: o }),
            ),
          ),
          t,
        );
      }),
      (lS = () => (0, oS.useContext)(sS)));
  }))();
}
function dS(e, t) {
  for (var n in e)
    if (
      {}.hasOwnProperty.call(e, n) &&
      (!{}.hasOwnProperty.call(t, n) || e[n] !== t[n])
    )
      return !1;
  for (var r in t)
    if ({}.hasOwnProperty.call(t, r) && !{}.hasOwnProperty.call(e, r))
      return !1;
  return !0;
}
function fS(e, t, n) {
  if (t < 1) return [];
  if (t === 1 && n === void 0) return e;
  for (var r = [], i = 0; i < e.length; i += t)
    if (n === void 0 || n(e[i]) === !0) r.push(e[i]);
    else return;
  return r;
}
function pS(e, t, n) {
  var r = { width: e.width + t.width, height: e.height + t.height };
  return qx(r, n);
}
function mS(e, t, n) {
  var r = n === `width`,
    { x: i, y: a, width: o, height: s } = e;
  return t === 1
    ? { start: r ? i : a, end: r ? i + o : a + s }
    : { start: r ? i + o : a + s, end: r ? i : a };
}
function hS(e, t, n, r, i) {
  if (e * t < e * r || e * t > e * i) return !1;
  var a = n();
  return e * (t - (e * a) / 2 - r) >= 0 && e * (t + (e * a) / 2 - i) <= 0;
}
function gS(e, t) {
  return fS(e, t + 1);
}
function _S() {
  return (_S = e(() => {
    Jx();
  }))();
}
function vS(e, t, n, r, i) {
  for (
    var a = (r || []).slice(),
      { start: o, end: s } = t,
      c = 0,
      l = 1,
      u = o,
      d = function () {
        var t = r?.[c];
        if (t === void 0) return { v: fS(r, l) };
        var a = c,
          d,
          f = () => (d === void 0 && (d = n(t, a)), d),
          p = t.coordinate,
          m = c === 0 || hS(e, p, f, u, s);
        (m || ((c = 0), (u = o), (l += 1)),
          m && ((u = p + e * (f() / 2 + i)), (c += l)));
      },
      f;
    l <= a.length;

  )
    if (((f = d()), f)) return f.v;
  return [];
}
function yS() {
  return (yS = e(() => {
    _S();
  }))();
}
function bS(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function xS(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? bS(Object(n), !0).forEach(function (t) {
          SS(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : bS(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function SS(e, t, n) {
  return (
    (t = CS(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function CS(e) {
  var t = wS(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function wS(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function TS(e, t, n, r, i) {
  for (
    var a = (r || []).slice(),
      o = a.length,
      { start: s } = t,
      { end: c } = t,
      l = function (t) {
        var r = a[t],
          l,
          u = () => (l === void 0 && (l = n(r, t)), l);
        if (t === o - 1) {
          var d = e * (r.coordinate + (e * u()) / 2 - c);
          a[t] = r = xS(
            xS({}, r),
            {},
            { tickCoord: d > 0 ? r.coordinate - d * e : r.coordinate },
          );
        } else a[t] = r = xS(xS({}, r), {}, { tickCoord: r.coordinate });
        hS(e, r.tickCoord, u, s, c) &&
          ((c = r.tickCoord - e * (u() / 2 + i)),
          (a[t] = xS(xS({}, r), {}, { isShow: !0 })));
      },
      u = o - 1;
    u >= 0;
    u--
  )
    l(u);
  return a;
}
function ES(e, t, n, r, i, a) {
  var o = (r || []).slice(),
    s = o.length,
    { start: c, end: l } = t;
  if (a) {
    var u = r[s - 1],
      d = n(u, s - 1),
      f = e * (u.coordinate + (e * d) / 2 - l);
    ((o[s - 1] = u =
      xS(
        xS({}, u),
        {},
        { tickCoord: f > 0 ? u.coordinate - f * e : u.coordinate },
      )),
      hS(e, u.tickCoord, () => d, c, l) &&
        ((l = u.tickCoord - e * (d / 2 + i)),
        (o[s - 1] = xS(xS({}, u), {}, { isShow: !0 }))));
  }
  for (
    var p = a ? s - 1 : s,
      m = function (t) {
        var r = o[t],
          a,
          s = () => (a === void 0 && (a = n(r, t)), a);
        if (t === 0) {
          var u = e * (r.coordinate - (e * s()) / 2 - c);
          o[t] = r = xS(
            xS({}, r),
            {},
            { tickCoord: u < 0 ? r.coordinate - u * e : r.coordinate },
          );
        } else o[t] = r = xS(xS({}, r), {}, { tickCoord: r.coordinate });
        hS(e, r.tickCoord, s, c, l) &&
          ((c = r.tickCoord + e * (s() / 2 + i)),
          (o[t] = xS(xS({}, r), {}, { isShow: !0 })));
      },
      h = 0;
    h < p;
    h++
  )
    m(h);
  return o;
}
function DS(e, t, n) {
  var {
    tick: r,
    ticks: i,
    viewBox: a,
    minTickGap: o,
    orientation: s,
    interval: c,
    tickFormatter: l,
    unit: u,
    angle: d,
  } = e;
  if (!i || !i.length || !r) return [];
  if (O(c) || Oo.isSsr) return gS(i, O(c) ? c : 0) ?? [];
  var f = [],
    p = s === `top` || s === `bottom` ? `width` : `height`,
    m =
      u && p === `width`
        ? yg(u, { fontSize: t, letterSpacing: n })
        : { width: 0, height: 0 },
    h = (e, r) => {
      var i = typeof l == `function` ? l(e.value, r) : e.value;
      return p === `width`
        ? pS(yg(i, { fontSize: t, letterSpacing: n }), m, d)
        : yg(i, { fontSize: t, letterSpacing: n })[p];
    },
    g = i.length >= 2 ? Dt(i[1].coordinate - i[0].coordinate) : 1,
    _ = mS(a, g, p);
  return c === `equidistantPreserveStart`
    ? vS(g, _, h, i, o)
    : ((f =
        c === `preserveStart` || c === `preserveStartEnd`
          ? ES(g, _, h, i, o, c === `preserveStartEnd`)
          : TS(g, _, h, i, o)),
      f.filter((e) => e.isShow));
}
function OS() {
  return (OS = e(() => {
    (A(), bg(), ko(), _S(), yS());
  }))();
}
var kS;
function AS() {
  return (AS = e(() => {
    kS = (e) => {
      var {
          ticks: t,
          label: n,
          labelGapWithTick: r = 5,
          tickSize: i = 0,
          tickMargin: a = 0,
        } = e,
        o = 0;
      if (t) {
        t.forEach((e) => {
          if (e) {
            var t = e.getBoundingClientRect();
            t.width > o && (o = t.width);
          }
        });
        var s = n ? n.getBoundingClientRect().width : 0,
          c = i + a,
          l = o + c + s + (n ? r : 0);
        return Math.round(l);
      }
      return 0;
    };
  }))();
}
function jS(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = MS(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function MS(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function NS() {
  return (
    (NS = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    NS.apply(null, arguments)
  );
}
function PS(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Z(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? PS(Object(n), !0).forEach(function (t) {
          FS(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : PS(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function FS(e, t, n) {
  return (
    (t = IS(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function IS(e) {
  var t = LS(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function LS(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function RS(e) {
  var {
    x: t,
    y: n,
    width: i,
    height: a,
    orientation: o,
    mirror: s,
    axisLine: c,
    otherSvgProps: l,
  } = e;
  if (!c) return null;
  var u = Z(Z(Z({}, l), j(c, !1)), {}, { fill: `none` });
  if (o === `top` || o === `bottom`) {
    var d = +((o === `top` && !s) || (o === `bottom` && s));
    u = Z(Z({}, u), {}, { x1: t, y1: n + d * a, x2: t + i, y2: n + d * a });
  } else {
    var f = +((o === `left` && !s) || (o === `right` && s));
    u = Z(Z({}, u), {}, { x1: t + f * i, y1: n, x2: t + f * i, y2: n + a });
  }
  return WS.createElement(
    `line`,
    NS({}, u, {
      className: r(
        `recharts-cartesian-axis-line`,
        (0, KS.default)(c, `className`),
      ),
    }),
  );
}
function zS(e, t, n, r, i, a, o, s, c) {
  var l,
    u,
    d,
    f,
    p,
    m,
    h = s ? -1 : 1,
    g = e.tickSize || o,
    _ = O(e.tickCoord) ? e.tickCoord : e.coordinate;
  switch (a) {
    case `top`:
      ((l = u = e.coordinate),
        (f = n + +!s * i),
        (d = f - h * g),
        (m = d - h * c),
        (p = _));
      break;
    case `left`:
      ((d = f = e.coordinate),
        (u = t + +!s * r),
        (l = u - h * g),
        (p = l - h * c),
        (m = _));
      break;
    case `right`:
      ((d = f = e.coordinate),
        (u = t + +s * r),
        (l = u + h * g),
        (p = l + h * c),
        (m = _));
      break;
    default:
      ((l = u = e.coordinate),
        (f = n + +s * i),
        (d = f + h * g),
        (m = d + h * c),
        (p = _));
  }
  return { line: { x1: l, y1: d, x2: u, y2: f }, tick: { x: p, y: m } };
}
function BS(e, t) {
  switch (e) {
    case `left`:
      return t ? `start` : `end`;
    case `right`:
      return t ? `end` : `start`;
    default:
      return `middle`;
  }
}
function VS(e, t) {
  switch (e) {
    case `left`:
    case `right`:
      return `middle`;
    case `top`:
      return t ? `start` : `end`;
    default:
      return t ? `end` : `start`;
  }
}
function HS(e) {
  var { option: t, tickProps: n, value: i } = e,
    a,
    o = r(n.className, `recharts-cartesian-axis-tick-value`);
  if (WS.isValidElement(t))
    a = WS.cloneElement(t, Z(Z({}, n), {}, { className: o }));
  else if (typeof t == `function`) a = t(Z(Z({}, n), {}, { className: o }));
  else {
    var s = `recharts-cartesian-axis-tick-value`;
    (typeof t != `boolean` && (s = r(s, t?.className)),
      (a = WS.createElement(Xg, NS({}, n, { className: s }), i)));
  }
  return a;
}
function US(e) {
  var {
      ticks: t = [],
      tick: n,
      tickLine: i,
      stroke: a,
      tickFormatter: o,
      unit: s,
      padding: c,
      tickTextProps: l,
      orientation: u,
      mirror: d,
      x: f,
      y: p,
      width: m,
      height: h,
      tickSize: g,
      tickMargin: _,
      fontSize: v,
      letterSpacing: y,
      getTicksConfig: b,
      events: x,
    } = e,
    S = DS(Z(Z({}, b), {}, { ticks: t }), v, y),
    C = BS(u, d),
    w = VS(u, d),
    T = Xt(b),
    ee = j(n, !1),
    E = Z(Z({}, T), {}, { fill: `none` }, j(i, !1)),
    te = S.map((e, t) => {
      var { line: v, tick: y } = zS(e, f, p, m, h, u, g, d, _),
        b = Z(
          Z(
            Z(
              Z({ textAnchor: C, verticalAnchor: w }, T),
              {},
              { stroke: `none`, fill: a },
              ee,
            ),
            y,
          ),
          {},
          {
            index: t,
            payload: e,
            visibleTicksCount: S.length,
            tickFormatter: o,
            padding: c,
          },
          l,
        );
      return WS.createElement(
        N,
        NS(
          {
            className: `recharts-cartesian-axis-tick`,
            key: `tick-${e.value}-${e.coordinate}-${e.tickCoord}`,
          },
          qt(x, e, t),
        ),
        i &&
          WS.createElement(
            `line`,
            NS({}, E, v, {
              className: r(
                `recharts-cartesian-axis-tick-line`,
                (0, KS.default)(i, `className`),
              ),
            }),
          ),
        n &&
          WS.createElement(HS, {
            option: n,
            tickProps: b,
            value: `${typeof o == `function` ? o(e.value, t) : e.value}${s || ``}`,
          }),
      );
    });
  return te.length > 0
    ? WS.createElement(`g`, { className: `recharts-cartesian-axis-ticks` }, te)
    : null;
}
var WS, GS, KS, qS, JS, YS, XS, ZS, QS, $S;
function eC() {
  return (eC = e(() => {
    ((WS = t(c())),
      (GS = c()),
      (KS = t(n())),
      a(),
      Cn(),
      Zg(),
      w_(),
      A(),
      Jt(),
      M(),
      OS(),
      Qt(),
      AS(),
      (qS = [`axisLine`, `width`, `height`, `className`, `hide`, `ticks`]),
      (JS = [`viewBox`]),
      (YS = [`viewBox`]),
      (XS = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        viewBox: { x: 0, y: 0, width: 0, height: 0 },
        orientation: `bottom`,
        ticks: [],
        stroke: `#666`,
        tickLine: !0,
        axisLine: !0,
        tick: !0,
        mirror: !1,
        minTickGap: 5,
        tickSize: 6,
        tickMargin: 2,
        interval: `preserveEnd`,
      }),
      (ZS = (0, GS.forwardRef)((e, t) => {
        var {
            axisLine: n,
            width: i,
            height: a,
            className: o,
            hide: s,
            ticks: c,
          } = e,
          l = jS(e, qS),
          [u, d] = (0, GS.useState)(``),
          [f, p] = (0, GS.useState)(``),
          m = (0, GS.useRef)([]);
        (0, GS.useImperativeHandle)(t, () => ({
          getCalculatedWidth: () =>
            kS({
              ticks: m.current,
              label: e.labelRef?.current,
              labelGapWithTick: 5,
              tickSize: e.tickSize,
              tickMargin: e.tickMargin,
            }),
        }));
        var h = (0, GS.useCallback)(
          (e) => {
            if (e) {
              var t = e.getElementsByClassName(
                `recharts-cartesian-axis-tick-value`,
              );
              m.current = Array.from(t);
              var n = t[0];
              if (n) {
                var r = window.getComputedStyle(n),
                  i = r.fontSize,
                  a = r.letterSpacing;
                (i !== u || a !== f) && (d(i), p(a));
              }
            }
          },
          [u, f],
        );
        return s || (i != null && i <= 0) || (a != null && a <= 0)
          ? null
          : WS.createElement(
              N,
              { className: r(`recharts-cartesian-axis`, o), ref: h },
              WS.createElement(RS, {
                x: e.x,
                y: e.y,
                width: i,
                height: a,
                orientation: e.orientation,
                mirror: e.mirror,
                axisLine: n,
                otherSvgProps: Xt(e),
              }),
              WS.createElement(US, {
                ticks: c,
                tick: e.tick,
                tickLine: e.tickLine,
                stroke: e.stroke,
                tickFormatter: e.tickFormatter,
                unit: e.unit,
                padding: e.padding,
                tickTextProps: e.tickTextProps,
                orientation: e.orientation,
                mirror: e.mirror,
                x: e.x,
                y: e.y,
                width: e.width,
                height: e.height,
                tickSize: e.tickSize,
                tickMargin: e.tickMargin,
                fontSize: u,
                letterSpacing: f,
                getTicksConfig: e,
                events: l,
              }),
              WS.createElement(
                d_,
                { x: e.x, y: e.y, width: e.width, height: e.height },
                WS.createElement(o_, { label: e.label }),
                e.children,
              ),
            );
      })),
      (QS = WS.memo(ZS, (e, t) => {
        var { viewBox: n } = e,
          r = jS(e, JS),
          { viewBox: i } = t,
          a = jS(t, YS);
        return dS(n, i) && dS(r, a);
      })),
      ($S = WS.forwardRef((e, t) => {
        var n = hs(e, XS);
        return WS.createElement(QS, NS({}, n, { ref: t }));
      })),
      ($S.displayName = `CartesianAxis`));
  }))();
}
function tC(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function nC(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? tC(Object(n), !0).forEach(function (t) {
          rC(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : tC(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function rC(e, t, n) {
  return (
    (t = iC(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function iC(e) {
  var t = aC(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function aC(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function oC() {
  return (
    (oC = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    oC.apply(null, arguments)
  );
}
function sC(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = cC(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function cC(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function lC(e, t) {
  var n;
  if (hC.isValidElement(e)) n = hC.cloneElement(e, t);
  else if (typeof e == `function`) n = e(t);
  else {
    var { x1: r, y1: i, x2: a, y2: o, key: s } = t,
      c = Xt(sC(t, gC)),
      { offset: l } = c,
      u = sC(c, _C);
    n = hC.createElement(
      `line`,
      oC({}, u, { x1: r, y1: i, x2: a, y2: o, fill: `none`, key: s }),
    );
  }
  return n;
}
function uC(e) {
  var { x: t, width: n, horizontal: r = !0, horizontalPoints: i } = e;
  if (!r || !i || !i.length) return null;
  var { xAxisId: a, yAxisId: o } = e,
    s = sC(e, vC),
    c = i.map((e, i) =>
      lC(
        r,
        nC(
          nC({}, s),
          {},
          { x1: t, y1: e, x2: t + n, y2: e, key: `line-${i}`, index: i },
        ),
      ),
    );
  return hC.createElement(
    `g`,
    { className: `recharts-cartesian-grid-horizontal` },
    c,
  );
}
function dC(e) {
  var { y: t, height: n, vertical: r = !0, verticalPoints: i } = e;
  if (!r || !i || !i.length) return null;
  var { xAxisId: a, yAxisId: o } = e,
    s = sC(e, yC),
    c = i.map((e, i) =>
      lC(
        r,
        nC(
          nC({}, s),
          {},
          { x1: e, y1: t, x2: e, y2: t + n, key: `line-${i}`, index: i },
        ),
      ),
    );
  return hC.createElement(
    `g`,
    { className: `recharts-cartesian-grid-vertical` },
    c,
  );
}
function fC(e) {
  var {
    horizontalFill: t,
    fillOpacity: n,
    x: r,
    y: i,
    width: a,
    height: o,
    horizontalPoints: s,
    horizontal: c = !0,
  } = e;
  if (!c || !t || !t.length) return null;
  var l = s.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
  i !== l[0] && l.unshift(0);
  var u = l.map((e, s) => {
    var c = l[s + 1] ? l[s + 1] - e : i + o - e;
    if (c <= 0) return null;
    var u = s % t.length;
    return hC.createElement(`rect`, {
      key: `react-${s}`,
      y: e,
      x: r,
      height: c,
      width: a,
      stroke: `none`,
      fill: t[u],
      fillOpacity: n,
      className: `recharts-cartesian-grid-bg`,
    });
  });
  return hC.createElement(
    `g`,
    { className: `recharts-cartesian-gridstripes-horizontal` },
    u,
  );
}
function pC(e) {
  var {
    vertical: t = !0,
    verticalFill: n,
    fillOpacity: r,
    x: i,
    y: a,
    width: o,
    height: s,
    verticalPoints: c,
  } = e;
  if (!t || !n || !n.length) return null;
  var l = c.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
  i !== l[0] && l.unshift(0);
  var u = l.map((e, t) => {
    var c = l[t + 1] ? l[t + 1] - e : i + o - e;
    if (c <= 0) return null;
    var u = t % n.length;
    return hC.createElement(`rect`, {
      key: `react-${t}`,
      x: e,
      y: a,
      width: c,
      height: s,
      stroke: `none`,
      fill: n[u],
      fillOpacity: r,
      className: `recharts-cartesian-grid-bg`,
    });
  });
  return hC.createElement(
    `g`,
    { className: `recharts-cartesian-gridstripes-vertical` },
    u,
  );
}
function mC(e) {
  var t = Sa(),
    n = Ca(),
    r = xa(),
    i = nC(
      nC({}, hs(e, CC)),
      {},
      {
        x: O(e.x) ? e.x : r.left,
        y: O(e.y) ? e.y : r.top,
        width: O(e.width) ? e.width : r.width,
        height: O(e.height) ? e.height : r.height,
      },
    ),
    {
      xAxisId: a,
      yAxisId: o,
      x: s,
      y: c,
      width: l,
      height: u,
      syncWithTicks: d,
      horizontalValues: f,
      verticalValues: p,
    } = i,
    m = ma(),
    h = P((e) => lf(e, `xAxis`, a, m)),
    g = P((e) => lf(e, `yAxis`, o, m));
  if (
    !O(l) ||
    l <= 0 ||
    !O(u) ||
    u <= 0 ||
    !O(s) ||
    s !== +s ||
    !O(c) ||
    c !== +c
  )
    return null;
  var _ = i.verticalCoordinatesGenerator || xC,
    v = i.horizontalCoordinatesGenerator || SC,
    { horizontalPoints: y, verticalPoints: b } = i;
  if ((!y || !y.length) && typeof v == `function`) {
    var x = f && f.length,
      S = v(
        {
          yAxis: g ? nC(nC({}, g), {}, { ticks: x ? f : g.ticks }) : void 0,
          width: t,
          height: n,
          offset: r,
        },
        x ? !0 : d,
      );
    (Uh(
      Array.isArray(S),
      `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof S}]`,
    ),
      Array.isArray(S) && (y = S));
  }
  if ((!b || !b.length) && typeof _ == `function`) {
    var C = p && p.length,
      w = _(
        {
          xAxis: h ? nC(nC({}, h), {}, { ticks: C ? p : h.ticks }) : void 0,
          width: t,
          height: n,
          offset: r,
        },
        C ? !0 : d,
      );
    (Uh(
      Array.isArray(w),
      `verticalCoordinatesGenerator should return Array but instead it returned [${typeof w}]`,
    ),
      Array.isArray(w) && (b = w));
  }
  return hC.createElement(
    `g`,
    { className: `recharts-cartesian-grid` },
    hC.createElement(bC, {
      fill: i.fill,
      fillOpacity: i.fillOpacity,
      x: i.x,
      y: i.y,
      width: i.width,
      height: i.height,
      ry: i.ry,
    }),
    hC.createElement(fC, oC({}, i, { horizontalPoints: y })),
    hC.createElement(pC, oC({}, i, { verticalPoints: b })),
    hC.createElement(
      uC,
      oC({}, i, { offset: r, horizontalPoints: y, xAxis: h, yAxis: g }),
    ),
    hC.createElement(
      dC,
      oC({}, i, { offset: r, verticalPoints: b, xAxis: h, yAxis: g }),
    ),
  );
}
var hC, gC, _C, vC, yC, bC, xC, SC, CC;
function wC() {
  return (wC = e(() => {
    ((hC = t(c())),
      Wh(),
      A(),
      V(),
      OS(),
      eC(),
      W(),
      vf(),
      I(),
      ha(),
      Qt(),
      (gC = [`x1`, `y1`, `x2`, `y2`, `key`]),
      (_C = [`offset`]),
      (vC = [`xAxisId`, `yAxisId`]),
      (yC = [`xAxisId`, `yAxisId`]),
      (bC = (e) => {
        var { fill: t } = e;
        if (!t || t === `none`) return null;
        var { fillOpacity: n, x: r, y: i, width: a, height: o, ry: s } = e;
        return hC.createElement(`rect`, {
          x: r,
          y: i,
          ry: s,
          width: a,
          height: o,
          stroke: `none`,
          fill: t,
          fillOpacity: n,
          className: `recharts-cartesian-grid-bg`,
        });
      }),
      (xC = (e, t) => {
        var { xAxis: n, width: r, height: i, offset: a } = e;
        return Ci(
          DS(
            nC(
              nC(nC({}, XS), n),
              {},
              {
                ticks: wi(n, !0),
                viewBox: { x: 0, y: 0, width: r, height: i },
              },
            ),
          ),
          a.left,
          a.left + a.width,
          t,
        );
      }),
      (SC = (e, t) => {
        var { yAxis: n, width: r, height: i, offset: a } = e;
        return Ci(
          DS(
            nC(
              nC(nC({}, XS), n),
              {},
              {
                ticks: wi(n, !0),
                viewBox: { x: 0, y: 0, width: r, height: i },
              },
            ),
          ),
          a.top,
          a.top + a.height,
          t,
        );
      }),
      (CC = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: `#ccc`,
        fill: `none`,
        verticalFill: [],
        horizontalFill: [],
        xAxisId: 0,
        yAxisId: 0,
      }),
      (mC.displayName = `CartesianGrid`));
  }))();
}
function TC(e) {
  return e.type === `line`;
}
var EC, DC, OC, kC, AC, jC, MC, NC;
function PC() {
  return (PC = e(() => {
    (R(),
      pw(),
      zc(),
      W(),
      vf(),
      V(),
      (EC = (e, t, n, r) => mf(e, `xAxis`, t, r)),
      (DC = (e, t, n, r) => pf(e, `xAxis`, t, r)),
      (OC = (e, t, n, r) => mf(e, `yAxis`, n, r)),
      (kC = (e, t, n, r) => pf(e, `yAxis`, n, r)),
      (AC = L([U, EC, OC, DC, kC], (e, t, n, r, i) =>
        Si(e, `xAxis`) ? zi(t, r, !1) : zi(n, i, !1),
      )),
      (jC = (e, t, n, r, i) => i),
      (MC = L([Mu, jC], (e, t) => e.filter(TC).find((e) => e.id === t))),
      (NC = L([U, EC, OC, DC, kC, MC, AC, Rc], (e, t, n, r, i, a, o, s) => {
        var { chartData: c, dataStartIndex: l, dataEndIndex: u } = s;
        if (
          a != null &&
          t != null &&
          n != null &&
          r != null &&
          i != null &&
          r.length !== 0 &&
          i.length !== 0 &&
          o != null
        ) {
          var { dataKey: d, data: f } = a,
            p = f != null && f.length > 0 ? f : c?.slice(l, u + 1);
          if (p != null)
            return ew({
              layout: e,
              xAxis: t,
              yAxis: n,
              xAxisTicks: r,
              yAxisTicks: i,
              dataKey: d,
              bandSize: o,
              displayedData: p,
            });
        }
      })));
  }))();
}
function FC(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function IC(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? FC(Object(n), !0).forEach(function (t) {
          LC(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : FC(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function LC(e, t, n) {
  return (
    (t = RC(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function RC(e) {
  var t = zC(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function zC(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function BC(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = VC(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function VC(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function HC() {
  return (
    (HC = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    HC.apply(null, arguments)
  );
}
function UC(e) {
  var {
    dataKey: t,
    data: n,
    stroke: r,
    strokeWidth: i,
    fill: a,
    name: o,
    hide: s,
    unit: c,
  } = e;
  return {
    dataDefinedOnItem: n,
    positions: void 0,
    settings: {
      stroke: r,
      strokeWidth: i,
      fill: a,
      dataKey: t,
      nameKey: void 0,
      name: gi(o, t),
      hide: s,
      type: e.tooltipType,
      color: e.stroke,
      unit: c,
    },
  };
}
function WC(e, t) {
  for (var n = e.length % 2 == 0 ? e : [...e, 0], r = [], i = 0; i < t; ++i)
    r = [...r, ...n];
  return r;
}
function GC(e, t) {
  var n;
  if (Q.isValidElement(e)) n = Q.cloneElement(e, t);
  else if (typeof e == `function`) n = e(t);
  else {
    var i = r(`recharts-line-dot`, typeof e == `boolean` ? `` : e.className);
    n = Q.createElement(G_, HC({}, t, { className: i }));
  }
  return n;
}
function KC(e, t) {
  return e == null ? !1 : t ? !0 : e.length === 1;
}
function qC(e) {
  var { clipPathId: t, points: n, props: r } = e,
    { dot: i, dataKey: a, needClip: o } = r;
  if (!KC(n, i)) return null;
  var { id: s } = r,
    c = BC(r, rw),
    l = cn(i),
    u = Xt(c),
    d = j(i, !0),
    f = n.map((e, t) =>
      GC(
        i,
        IC(
          IC(IC({ key: `dot-${t}`, r: 3 }, u), d),
          {},
          {
            index: t,
            cx: e.x,
            cy: e.y,
            dataKey: a,
            value: e.value,
            payload: e.payload,
            points: n,
          },
        ),
      ),
    ),
    p = { clipPath: o ? `url(#clipPath-${l ? `` : `dots-`}${t})` : void 0 };
  return Q.createElement(
    N,
    HC({ className: `recharts-line-dots`, key: `dots` }, p),
    f,
  );
}
function JC(e) {
  var { showLabels: t, children: n, points: r } = e,
    i = (0, nw.useMemo)(
      () =>
        r?.map((e) => {
          var t = { x: e.x, y: e.y, width: 0, height: 0 };
          return IC(
            IC({}, t),
            {},
            {
              value: e.value,
              payload: e.payload,
              viewBox: t,
              parentViewBox: void 0,
              fill: void 0,
            },
          );
        }),
      [r],
    );
  return Q.createElement(z_, { value: t ? i : null }, n);
}
function YC(e) {
  var {
      clipPathId: t,
      pathRef: n,
      points: r,
      strokeDasharray: i,
      props: a,
    } = e,
    { type: o, layout: s, connectNulls: c, needClip: l } = a,
    u = BC(a, iw),
    d = IC(
      IC({}, j(u, !0)),
      {},
      {
        fill: `none`,
        className: `recharts-line-curve`,
        clipPath: l ? `url(#clipPath-${t})` : void 0,
        points: r,
        type: o,
        layout: s,
        connectNulls: c,
        strokeDasharray: i ?? a.strokeDasharray,
      },
    );
  return Q.createElement(
    Q.Fragment,
    null,
    r?.length > 1 && Q.createElement(Jo, HC({}, d, { pathRef: n })),
    Q.createElement(qC, { points: r, clipPathId: t, props: a }),
  );
}
function XC(e) {
  try {
    return (e && e.getTotalLength && e.getTotalLength()) || 0;
  } catch {
    return 0;
  }
}
function ZC(e) {
  var {
      clipPathId: t,
      props: n,
      pathRef: r,
      previousPointsRef: i,
      longestAnimatedLengthRef: a,
    } = e,
    {
      points: o,
      strokeDasharray: s,
      isAnimationActive: c,
      animationBegin: l,
      animationDuration: u,
      animationEasing: d,
      animateNewValues: f,
      width: p,
      height: m,
      onAnimationEnd: h,
      onAnimationStart: g,
    } = n,
    _ = i.current,
    v = cc(n, `recharts-line-`),
    [y, b] = (0, nw.useState)(!1),
    x = !y,
    S = (0, nw.useCallback)(() => {
      (typeof h == `function` && h(), b(!1));
    }, [h]),
    C = (0, nw.useCallback)(() => {
      (typeof g == `function` && g(), b(!0));
    }, [g]),
    w = XC(r.current),
    T = a.current;
  return Q.createElement(
    JC,
    { points: o, showLabels: x },
    n.children,
    Q.createElement(
      nc,
      {
        animationId: v,
        begin: l,
        duration: u,
        isActive: c,
        easing: d,
        onAnimationEnd: S,
        onAnimationStart: C,
        key: v,
      },
      (e) => {
        var l = D(T, w + T, e),
          u = Math.min(l, w),
          d = c
            ? s
              ? cw(
                  u,
                  w,
                  `${s}`.split(/[,\s]+/gim).map((e) => parseFloat(e)),
                )
              : sw(w, u)
            : s == null
              ? void 0
              : String(s);
        if (_) {
          var h = _.length / o.length,
            g =
              e === 1
                ? o
                : o.map((t, n) => {
                    var r = Math.floor(n * h);
                    if (_[r]) {
                      var i = _[r];
                      return IC(
                        IC({}, t),
                        {},
                        { x: D(i.x, t.x, e), y: D(i.y, t.y, e) },
                      );
                    }
                    return f
                      ? IC(
                          IC({}, t),
                          {},
                          { x: D(p * 2, t.x, e), y: D(m / 2, t.y, e) },
                        )
                      : IC(IC({}, t), {}, { x: t.x, y: t.y });
                  });
          return (
            (i.current = g),
            Q.createElement(YC, {
              props: n,
              points: g,
              clipPathId: t,
              pathRef: r,
              strokeDasharray: d,
            })
          );
        }
        return (
          e > 0 && w > 0 && ((i.current = o), (a.current = u)),
          Q.createElement(YC, {
            props: n,
            points: o,
            clipPathId: t,
            pathRef: r,
            strokeDasharray: d,
          })
        );
      },
    ),
    Q.createElement(j_, { label: n.label }),
  );
}
function QC(e) {
  var { clipPathId: t, props: n } = e,
    r = (0, nw.useRef)(null),
    i = (0, nw.useRef)(0),
    a = (0, nw.useRef)(null);
  return Q.createElement(ZC, {
    props: n,
    clipPathId: t,
    previousPointsRef: r,
    longestAnimatedLengthRef: i,
    pathRef: a,
  });
}
function $C(e) {
  var t = hs(e, dw),
    {
      activeDot: n,
      animateNewValues: r,
      animationBegin: i,
      animationDuration: a,
      animationEasing: o,
      connectNulls: s,
      dot: c,
      hide: l,
      isAnimationActive: u,
      label: d,
      legendType: f,
      xAxisId: p,
      yAxisId: m,
      id: h,
    } = t,
    g = BC(t, aw),
    { needClip: _ } = gb(p, m),
    v = ky(),
    y = Ta(),
    b = ma(),
    x = P((e) => NC(e, p, m, b, h));
  if ((y !== `horizontal` && y !== `vertical`) || x == null || v == null)
    return null;
  var { height: S, width: C, x: w, y: T } = v;
  return Q.createElement(
    uw,
    HC({}, g, {
      id: h,
      connectNulls: s,
      dot: c,
      activeDot: n,
      animateNewValues: r,
      animationBegin: i,
      animationDuration: a,
      animationEasing: o,
      isAnimationActive: u,
      hide: l,
      label: d,
      legendType: f,
      xAxisId: p,
      yAxisId: m,
      points: x,
      layout: y,
      height: S,
      width: C,
      left: w,
      top: T,
      needClip: _,
    }),
  );
}
function ew(e) {
  var {
    layout: t,
    xAxis: n,
    yAxis: r,
    xAxisTicks: i,
    yAxisTicks: a,
    dataKey: o,
    bandSize: s,
    displayedData: c,
  } = e;
  return c
    .map((e, c) => {
      var l = B(e, o);
      if (t === `horizontal`)
        return {
          x: mi({ axis: n, ticks: i, bandSize: s, entry: e, index: c }),
          y: k(l) ? null : r.scale(l),
          value: l,
          payload: e,
        };
      var u = k(l) ? null : n.scale(l),
        d = mi({ axis: r, ticks: a, bandSize: s, entry: e, index: c });
      return u == null || d == null
        ? null
        : { x: u, y: d, value: l, payload: e };
    })
    .filter(Boolean);
}
function tw(e) {
  var t = hs(e, dw),
    n = ma();
  return Q.createElement(Xv, { id: t.id, type: `line` }, (e) =>
    Q.createElement(
      Q.Fragment,
      null,
      Q.createElement(Iv, { legendPayload: ow(t) }),
      Q.createElement(Nv, { fn: UC, args: t }),
      Q.createElement(oy, {
        type: `line`,
        id: e,
        data: t.data,
        xAxisId: t.xAxisId,
        yAxisId: t.yAxisId,
        zAxisId: 0,
        dataKey: t.dataKey,
        hide: t.hide,
        isPanorama: n,
      }),
      Q.createElement($C, HC({}, t, { id: e })),
    ),
  );
}
var Q, nw, rw, iw, aw, ow, sw, cw, lw, uw, dw, fw;
function pw() {
  return (pw = e(() => {
    ((Q = t(c())),
      (nw = c()),
      a(),
      Yo(),
      K_(),
      Cn(),
      H_(),
      A(),
      M(),
      ko(),
      V(),
      Vy(),
      Fv(),
      hb(),
      yb(),
      W(),
      ha(),
      PC(),
      I(),
      Bv(),
      uc(),
      jy(),
      Zv(),
      ly(),
      Qt(),
      sc(),
      (rw = [`id`]),
      (iw = [`type`, `layout`, `connectNulls`, `needClip`]),
      (aw = [
        `activeDot`,
        `animateNewValues`,
        `animationBegin`,
        `animationDuration`,
        `animationEasing`,
        `connectNulls`,
        `dot`,
        `hide`,
        `isAnimationActive`,
        `label`,
        `legendType`,
        `xAxisId`,
        `yAxisId`,
        `id`,
      ]),
      (ow = (e) => {
        var { dataKey: t, name: n, stroke: r, legendType: i, hide: a } = e;
        return [
          {
            inactive: a,
            dataKey: t,
            type: i,
            color: r,
            value: gi(n, t),
            payload: e,
          },
        ];
      }),
      (sw = (e, t) => `${t}px ${e - t}px`),
      (cw = (e, t, n) => {
        var r = n.reduce((e, t) => e + t);
        if (!r) return sw(t, e);
        for (
          var i = Math.floor(e / r), a = e % r, o = t - e, s = [], c = 0, l = 0;
          c < n.length;
          l += n[c], ++c
        )
          if (l + n[c] > a) {
            s = [...n.slice(0, c), a - l];
            break;
          }
        var u = s.length % 2 == 0 ? [0, o] : [o];
        return [...WC(n, i), ...s, ...u].map((e) => `${e}px`).join(`, `);
      }),
      (lw = (e, t) => ({
        x: e.x,
        y: e.y,
        value: e.value,
        errorVal: B(e.payload, t),
      })),
      (uw = class extends nw.Component {
        render() {
          var {
            hide: e,
            dot: t,
            points: n,
            className: i,
            xAxisId: a,
            yAxisId: o,
            top: s,
            left: c,
            width: l,
            height: u,
            id: d,
            needClip: f,
          } = this.props;
          if (e) return null;
          var p = r(`recharts-line`, i),
            m = d,
            { r: h = 3, strokeWidth: g = 2 } = j(t, !1) ?? {
              r: 3,
              strokeWidth: 2,
            },
            _ = cn(t),
            v = h * 2 + g;
          return Q.createElement(
            Q.Fragment,
            null,
            Q.createElement(
              N,
              { className: p },
              f &&
                Q.createElement(
                  `defs`,
                  null,
                  Q.createElement(_b, {
                    clipPathId: m,
                    xAxisId: a,
                    yAxisId: o,
                  }),
                  !_ &&
                    Q.createElement(
                      `clipPath`,
                      { id: `clipPath-dots-${m}` },
                      Q.createElement(`rect`, {
                        x: c - v / 2,
                        y: s - v / 2,
                        width: l + v,
                        height: u + v,
                      }),
                    ),
                ),
              Q.createElement(
                ub,
                {
                  xAxisId: a,
                  yAxisId: o,
                  data: n,
                  dataPointFormatter: lw,
                  errorBarOffset: 0,
                },
                Q.createElement(QC, { props: this.props, clipPathId: m }),
              ),
            ),
            Q.createElement(Ly, {
              activeDot: this.props.activeDot,
              points: n,
              mainColor: this.props.stroke,
              itemDataKey: this.props.dataKey,
            }),
          );
        }
      }),
      (dw = {
        activeDot: !0,
        animateNewValues: !0,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: `ease`,
        connectNulls: !1,
        dot: !0,
        fill: `#fff`,
        hide: !1,
        isAnimationActive: !Oo.isSsr,
        label: !1,
        legendType: `line`,
        stroke: `#3182bd`,
        strokeWidth: 1,
        xAxisId: 0,
        yAxisId: 0,
      }),
      (fw = Q.memo(tw)),
      (fw.displayName = `Line`));
  }))();
}
var mw, hw, gw, _w, vw, yw, bw, xw, Sw;
function Cw() {
  return (Cw = e(() => {
    (R(),
      tT(),
      vf(),
      W(),
      zc(),
      V(),
      (mw = (e, t, n, r) => mf(e, `xAxis`, t, r)),
      (hw = (e, t, n, r) => pf(e, `xAxis`, t, r)),
      (gw = (e, t, n, r) => mf(e, `yAxis`, n, r)),
      (_w = (e, t, n, r) => pf(e, `yAxis`, n, r)),
      (vw = L([U, mw, gw, hw, _w], (e, t, n, r, i) =>
        Si(e, `xAxis`) ? zi(t, r, !1) : zi(n, i, !1),
      )),
      (yw = (e, t, n, r, i) => i),
      (bw = L([Mu, yw], (e, t) =>
        e.filter((e) => e.type === `area`).find((e) => e.id === t),
      )),
      (xw = (e, t, n, r, i) => {
        var a = bw(e, t, n, r, i);
        if (a != null) {
          var o = U(e),
            s = Si(o, `xAxis`) ? qu(e, `yAxis`, n, r) : qu(e, `xAxis`, t, r);
          if (s != null) {
            var { stackId: c } = a,
              l = Xl(a);
            if (c != null && l != null)
              return s[c]?.stackedData?.find((e) => e.key === l);
          }
        }
      }),
      (Sw = L(
        [U, mw, gw, hw, _w, xw, Rc, vw, bw],
        (e, t, n, r, i, a, o, s, c) => {
          var { chartData: l, dataStartIndex: u, dataEndIndex: d } = o;
          if (
            !(
              c == null ||
              (e !== `horizontal` && e !== `vertical`) ||
              t == null ||
              n == null ||
              r == null ||
              i == null ||
              r.length === 0 ||
              i.length === 0 ||
              s == null
            )
          ) {
            var { data: f } = c,
              p = f && f.length > 0 ? f : l?.slice(u, d + 1);
            if (p != null)
              return Ww({
                layout: e,
                xAxis: t,
                yAxis: n,
                xAxisTicks: r,
                yAxisTicks: i,
                dataStartIndex: u,
                areaSettings: c,
                stackedData: a,
                displayedData: p,
                chartBaseValue: void 0,
                bandSize: s,
              });
          }
        },
      )));
  }))();
}
function ww(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Tw(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Tw(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Ew(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Dw(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Ew(Object(n), !0).forEach(function (t) {
          Ow(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Ew(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ow(e, t, n) {
  return (
    (t = kw(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function kw(e) {
  var t = Aw(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Aw(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function jw() {
  return (
    (jw = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    jw.apply(null, arguments)
  );
}
function Mw(e, t) {
  return e && e !== `none` ? e : t;
}
function Nw(e) {
  var {
    dataKey: t,
    data: n,
    stroke: r,
    strokeWidth: i,
    fill: a,
    name: o,
    hide: s,
    unit: c,
  } = e;
  return {
    dataDefinedOnItem: n,
    positions: void 0,
    settings: {
      stroke: r,
      strokeWidth: i,
      fill: a,
      dataKey: t,
      nameKey: void 0,
      name: gi(o, t),
      hide: s,
      type: e.tooltipType,
      color: Mw(r, a),
      unit: c,
    },
  };
}
function Pw(e, t) {
  return e == null ? !1 : t ? !0 : e.length === 1;
}
function Fw(e) {
  var { clipPathId: t, points: n, props: r } = e,
    { needClip: i, dot: a, dataKey: o } = r;
  if (!Pw(n, a)) return null;
  var s = cn(a),
    c = Xt(r),
    l = j(a, !0),
    u = n.map((e, t) =>
      Xw(
        a,
        Dw(
          Dw(Dw({ key: `dot-${t}`, r: 3 }, c), l),
          {},
          {
            index: t,
            cx: e.x,
            cy: e.y,
            dataKey: o,
            value: e.value,
            payload: e.payload,
            points: n,
          },
        ),
      ),
    ),
    d = { clipPath: i ? `url(#clipPath-${s ? `` : `dots-`}${t})` : void 0 };
  return $.createElement(N, jw({ className: `recharts-area-dots` }, d), u);
}
function Iw(e) {
  var { showLabels: t, children: n, points: r } = e,
    i = r.map((e) => {
      var t = { x: e.x, y: e.y, width: 0, height: 0 };
      return Dw(
        Dw({}, t),
        {},
        {
          value: e.value,
          payload: e.payload,
          parentViewBox: void 0,
          viewBox: t,
          fill: void 0,
        },
      );
    });
  return $.createElement(z_, { value: t ? i : null }, n);
}
function Lw(e) {
  var { points: t, baseLine: n, needClip: r, clipPathId: i, props: a } = e,
    { layout: o, type: s, stroke: c, connectNulls: l, isRange: u } = a,
    { id: d } = a,
    f = ww(a, qw),
    p = Xt(f);
  return $.createElement(
    $.Fragment,
    null,
    t?.length > 1 &&
      $.createElement(
        N,
        { clipPath: r ? `url(#clipPath-${i})` : void 0 },
        $.createElement(
          Jo,
          jw({}, p, {
            id: d,
            points: t,
            connectNulls: l,
            type: s,
            baseLine: n,
            layout: o,
            stroke: `none`,
            className: `recharts-area-area`,
          }),
        ),
        c !== `none` &&
          $.createElement(
            Jo,
            jw({}, p, {
              className: `recharts-area-curve`,
              layout: o,
              type: s,
              connectNulls: l,
              fill: `none`,
              points: t,
            }),
          ),
        c !== `none` &&
          u &&
          $.createElement(
            Jo,
            jw({}, p, {
              className: `recharts-area-curve`,
              layout: o,
              type: s,
              connectNulls: l,
              fill: `none`,
              points: n,
            }),
          ),
      ),
    $.createElement(Fw, { points: t, props: f, clipPathId: i }),
  );
}
function Rw(e) {
  var { alpha: t, baseLine: n, points: r, strokeWidth: i } = e,
    a = r[0].y,
    o = r[r.length - 1].y;
  if (!Mo(a) || !Mo(o)) return null;
  var s = t * Math.abs(a - o),
    c = Math.max(...r.map((e) => e.x || 0));
  return (
    O(n)
      ? (c = Math.max(n, c))
      : n &&
        Array.isArray(n) &&
        n.length &&
        (c = Math.max(...n.map((e) => e.x || 0), c)),
    O(c)
      ? $.createElement(`rect`, {
          x: 0,
          y: a < o ? a : a - s,
          width: c + (i ? parseInt(`${i}`, 10) : 1),
          height: Math.floor(s),
        })
      : null
  );
}
function zw(e) {
  var { alpha: t, baseLine: n, points: r, strokeWidth: i } = e,
    a = r[0].x,
    o = r[r.length - 1].x;
  if (!Mo(a) || !Mo(o)) return null;
  var s = t * Math.abs(a - o),
    c = Math.max(...r.map((e) => e.y || 0));
  return (
    O(n)
      ? (c = Math.max(n, c))
      : n &&
        Array.isArray(n) &&
        n.length &&
        (c = Math.max(...n.map((e) => e.y || 0), c)),
    O(c)
      ? $.createElement(`rect`, {
          x: a < o ? a : a - s,
          y: 0,
          width: s,
          height: Math.floor(c + (i ? parseInt(`${i}`, 10) : 1)),
        })
      : null
  );
}
function Bw(e) {
  var { alpha: t, layout: n, points: r, baseLine: i, strokeWidth: a } = e;
  return n === `vertical`
    ? $.createElement(Rw, { alpha: t, points: r, baseLine: i, strokeWidth: a })
    : $.createElement(zw, { alpha: t, points: r, baseLine: i, strokeWidth: a });
}
function Vw(e) {
  var {
      needClip: t,
      clipPathId: n,
      props: r,
      previousPointsRef: i,
      previousBaselineRef: a,
    } = e,
    {
      points: o,
      baseLine: s,
      isAnimationActive: c,
      animationBegin: l,
      animationDuration: u,
      animationEasing: d,
      onAnimationStart: f,
      onAnimationEnd: p,
    } = r,
    m = cc(r, `recharts-area-`),
    [h, g] = (0, Kw.useState)(!1),
    _ = !h,
    v = (0, Kw.useCallback)(() => {
      (typeof p == `function` && p(), g(!1));
    }, [p]),
    y = (0, Kw.useCallback)(() => {
      (typeof f == `function` && f(), g(!0));
    }, [f]),
    b = i.current,
    x = a.current;
  return $.createElement(
    Iw,
    { showLabels: _, points: o },
    r.children,
    $.createElement(
      nc,
      {
        animationId: m,
        begin: l,
        duration: u,
        isActive: c,
        easing: d,
        onAnimationEnd: v,
        onAnimationStart: y,
        key: m,
      },
      (e) => {
        if (b) {
          var l = b.length / o.length,
            u =
              e === 1
                ? o
                : o.map((t, n) => {
                    var r = Math.floor(n * l);
                    if (b[r]) {
                      var i = b[r];
                      return Dw(
                        Dw({}, t),
                        {},
                        { x: D(i.x, t.x, e), y: D(i.y, t.y, e) },
                      );
                    }
                    return t;
                  }),
            d = O(s)
              ? D(x, s, e)
              : k(s) || Ot(s)
                ? D(x, 0, e)
                : s.map((t, n) => {
                    var r = Math.floor(n * l);
                    if (Array.isArray(x) && x[r]) {
                      var i = x[r];
                      return Dw(
                        Dw({}, t),
                        {},
                        { x: D(i.x, t.x, e), y: D(i.y, t.y, e) },
                      );
                    }
                    return t;
                  });
          return (
            e > 0 && ((i.current = u), (a.current = d)),
            $.createElement(Lw, {
              points: u,
              baseLine: d,
              needClip: t,
              clipPathId: n,
              props: r,
            })
          );
        }
        return (
          e > 0 && ((i.current = o), (a.current = s)),
          $.createElement(
            N,
            null,
            c &&
              $.createElement(
                `defs`,
                null,
                $.createElement(
                  `clipPath`,
                  { id: `animationClipPath-${n}` },
                  $.createElement(Bw, {
                    alpha: e,
                    points: o,
                    baseLine: s,
                    layout: r.layout,
                    strokeWidth: r.strokeWidth,
                  }),
                ),
              ),
            $.createElement(
              N,
              { clipPath: `url(#animationClipPath-${n})` },
              $.createElement(Lw, {
                points: o,
                baseLine: s,
                needClip: t,
                clipPathId: n,
                props: r,
              }),
            ),
          )
        );
      },
    ),
    $.createElement(j_, { label: r.label }),
  );
}
function Hw(e) {
  var { needClip: t, clipPathId: n, props: r } = e,
    i = (0, Kw.useRef)(null),
    a = (0, Kw.useRef)();
  return $.createElement(Vw, {
    needClip: t,
    clipPathId: n,
    props: r,
    previousPointsRef: i,
    previousBaselineRef: a,
  });
}
function Uw(e) {
  var t = hs(e, Qw),
    {
      activeDot: n,
      animationBegin: r,
      animationDuration: i,
      animationEasing: a,
      connectNulls: o,
      dot: s,
      fill: c,
      fillOpacity: l,
      hide: u,
      isAnimationActive: d,
      legendType: f,
      stroke: p,
      xAxisId: m,
      yAxisId: h,
    } = t,
    g = ww(t, Jw),
    _ = Ta(),
    v = bm(),
    { needClip: y } = gb(m, h),
    b = ma(),
    {
      points: x,
      isRange: S,
      baseLine: C,
    } = P((t) => Sw(t, m, h, b, e.id)) ?? {},
    w = ky();
  if (
    (_ !== `horizontal` && _ !== `vertical`) ||
    w == null ||
    (v !== `AreaChart` && v !== `ComposedChart`)
  )
    return null;
  var { height: T, width: ee, x: E, y: te } = w;
  return !x || !x.length
    ? null
    : $.createElement(
        Zw,
        jw({}, g, {
          activeDot: n,
          animationBegin: r,
          animationDuration: i,
          animationEasing: a,
          baseLine: C,
          connectNulls: o,
          dot: s,
          fill: c,
          fillOpacity: l,
          height: T,
          hide: u,
          layout: _,
          isAnimationActive: d,
          isRange: S,
          legendType: f,
          needClip: y,
          points: x,
          stroke: p,
          width: ee,
          left: E,
          top: te,
          xAxisId: m,
          yAxisId: h,
        }),
      );
}
function Ww(e) {
  var {
      areaSettings: { connectNulls: t, baseValue: n, dataKey: r },
      stackedData: i,
      layout: a,
      chartBaseValue: o,
      xAxis: s,
      yAxis: c,
      displayedData: l,
      dataStartIndex: u,
      xAxisTicks: d,
      yAxisTicks: f,
      bandSize: p,
    } = e,
    m = i && i.length,
    h = $w(a, o, n, s, c),
    g = a === `horizontal`,
    _ = !1,
    v = l.map((e, n) => {
      var a;
      m
        ? (a = i[u + n])
        : ((a = B(e, r)), Array.isArray(a) ? (_ = !0) : (a = [h, a]));
      var o = a[1] == null || (m && !t && B(e, r) == null);
      return g
        ? {
            x: mi({ axis: s, ticks: d, bandSize: p, entry: e, index: n }),
            y: o ? null : c.scale(a[1]),
            value: a,
            payload: e,
          }
        : {
            x: o ? null : s.scale(a[1]),
            y: mi({ axis: c, ticks: f, bandSize: p, entry: e, index: n }),
            value: a,
            payload: e,
          };
    });
  return {
    points: v,
    baseLine:
      m || _
        ? v.map((e) => {
            var t = Array.isArray(e.value) ? e.value[0] : null;
            return g
              ? {
                  x: e.x,
                  y: t != null && e.y != null ? c.scale(t) : null,
                  payload: e.payload,
                }
              : {
                  x: t == null ? null : s.scale(t),
                  y: e.y,
                  payload: e.payload,
                };
          })
        : g
          ? c.scale(h)
          : s.scale(h),
    isRange: _,
  };
}
function Gw(e) {
  var t = hs(e, Qw),
    n = ma();
  return $.createElement(Xv, { id: t.id, type: `area` }, (e) =>
    $.createElement(
      $.Fragment,
      null,
      $.createElement(Iv, { legendPayload: Yw(t) }),
      $.createElement(Nv, { fn: Nw, args: t }),
      $.createElement(oy, {
        type: `area`,
        id: e,
        data: t.data,
        dataKey: t.dataKey,
        xAxisId: t.xAxisId,
        yAxisId: t.yAxisId,
        zAxisId: 0,
        stackId: pi(t.stackId),
        hide: t.hide,
        barSize: void 0,
        baseValue: t.baseValue,
        isPanorama: n,
        connectNulls: t.connectNulls,
      }),
      $.createElement(Uw, jw({}, t, { id: e })),
    ),
  );
}
var $, Kw, qw, Jw, Yw, Xw, Zw, Qw, $w, eT;
function tT() {
  return (tT = e(() => {
    (($ = t(c())),
      (Kw = c()),
      a(),
      Yo(),
      K_(),
      Cn(),
      H_(),
      ko(),
      A(),
      V(),
      M(),
      Vy(),
      Fv(),
      yb(),
      Cw(),
      ha(),
      W(),
      Fm(),
      Bv(),
      I(),
      uc(),
      jy(),
      Zv(),
      ly(),
      Qt(),
      sc(),
      (qw = [`id`]),
      (Jw = [
        `activeDot`,
        `animationBegin`,
        `animationDuration`,
        `animationEasing`,
        `connectNulls`,
        `dot`,
        `fill`,
        `fillOpacity`,
        `hide`,
        `isAnimationActive`,
        `legendType`,
        `stroke`,
        `xAxisId`,
        `yAxisId`,
      ]),
      (Yw = (e) => {
        var {
          dataKey: t,
          name: n,
          stroke: r,
          fill: i,
          legendType: a,
          hide: o,
        } = e;
        return [
          {
            inactive: o,
            dataKey: t,
            type: a,
            color: Mw(r, i),
            value: gi(n, t),
            payload: e,
          },
        ];
      }),
      (Xw = (e, t) => {
        var n;
        if ($.isValidElement(e)) n = $.cloneElement(e, t);
        else if (typeof e == `function`) n = e(t);
        else {
          var i = r(
            `recharts-area-dot`,
            typeof e == `boolean` ? `` : e.className,
          );
          n = $.createElement(G_, jw({}, t, { className: i }));
        }
        return n;
      }),
      (Zw = class extends Kw.PureComponent {
        render() {
          var {
            hide: e,
            dot: t,
            points: n,
            className: i,
            top: a,
            left: o,
            needClip: s,
            xAxisId: c,
            yAxisId: l,
            width: u,
            height: d,
            id: f,
            baseLine: p,
          } = this.props;
          if (e) return null;
          var m = r(`recharts-area`, i),
            h = f,
            { r: g = 3, strokeWidth: _ = 2 } = j(t, !1) ?? {
              r: 3,
              strokeWidth: 2,
            },
            v = cn(t),
            y = g * 2 + _;
          return $.createElement(
            $.Fragment,
            null,
            $.createElement(
              N,
              { className: m },
              s &&
                $.createElement(
                  `defs`,
                  null,
                  $.createElement(_b, {
                    clipPathId: h,
                    xAxisId: c,
                    yAxisId: l,
                  }),
                  !v &&
                    $.createElement(
                      `clipPath`,
                      { id: `clipPath-dots-${h}` },
                      $.createElement(`rect`, {
                        x: o - y / 2,
                        y: a - y / 2,
                        width: u + y,
                        height: d + y,
                      }),
                    ),
                ),
              $.createElement(Hw, {
                needClip: s,
                clipPathId: h,
                props: this.props,
              }),
            ),
            $.createElement(Ly, {
              points: n,
              mainColor: Mw(this.props.stroke, this.props.fill),
              itemDataKey: this.props.dataKey,
              activeDot: this.props.activeDot,
            }),
            this.props.isRange &&
              Array.isArray(p) &&
              $.createElement(Ly, {
                points: p,
                mainColor: Mw(this.props.stroke, this.props.fill),
                itemDataKey: this.props.dataKey,
                activeDot: this.props.activeDot,
              }),
          );
        }
      }),
      (Qw = {
        activeDot: !0,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: `ease`,
        connectNulls: !1,
        dot: !1,
        fill: `#3182bd`,
        fillOpacity: 0.6,
        hide: !1,
        isAnimationActive: !Oo.isSsr,
        legendType: `line`,
        stroke: `#3182bd`,
        xAxisId: 0,
        yAxisId: 0,
      }),
      ($w = (e, t, n, r, i) => {
        var a = n ?? t;
        if (O(a)) return a;
        var o = e === `horizontal` ? i : r,
          s = o.scale.domain();
        if (o.type === `number`) {
          var c = Math.max(s[0], s[1]),
            l = Math.min(s[0], s[1]);
          return a === `dataMin`
            ? l
            : a === `dataMax` || c < 0
              ? c
              : Math.max(Math.min(s[0], s[1]), 0);
        }
        return a === `dataMin` ? s[0] : a === `dataMax` ? s[1] : s[0];
      }),
      (eT = $.memo(Gw)),
      (eT.displayName = `Area`));
  }))();
}
function nT() {
  return (
    (nT = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    nT.apply(null, arguments)
  );
}
function rT(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = iT(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function iT(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function aT(e) {
  var t = F();
  return (
    (0, sT.useEffect)(
      () => (
        t(gy(e)),
        () => {
          t(_y(e));
        }
      ),
      [e, t],
    ),
    null
  );
}
var oT, sT, cT, lT, uT, dT, fT, pT, mT, hT, gT;
function _T() {
  return (_T = e(() => {
    ((oT = t(c())),
      (sT = c()),
      a(),
      eC(),
      I(),
      wy(),
      vf(),
      da(),
      ha(),
      (cT = [`dangerouslySetInnerHTML`, `ticks`]),
      (lT = [`id`]),
      (uT = [`domain`]),
      (dT = [`domain`]),
      (fT = (e) => {
        var { xAxisId: t, className: n } = e,
          i = P(ua),
          a = ma(),
          o = `xAxis`,
          s = P((e) => Bd(e, o, t, a)),
          c = P((e) => df(e, o, t, a)),
          l = P((e) => qd(e, t)),
          u = P((e) => $d(e, t)),
          d = P((e) => xu(e, t));
        if (l == null || u == null || d == null) return null;
        var { dangerouslySetInnerHTML: f, ticks: p } = e,
          m = rT(e, cT),
          { id: h } = d,
          g = rT(d, lT);
        return oT.createElement(
          $S,
          nT({}, m, g, {
            scale: s,
            x: u.x,
            y: u.y,
            width: l.width,
            height: l.height,
            className: r(`recharts-${o} ${o}`, n),
            viewBox: i,
            ticks: c,
          }),
        );
      }),
      (pT = {
        allowDataOverflow: bu.allowDataOverflow,
        allowDecimals: bu.allowDecimals,
        allowDuplicatedCategory: bu.allowDuplicatedCategory,
        height: bu.height,
        hide: !1,
        mirror: bu.mirror,
        orientation: bu.orientation,
        padding: bu.padding,
        reversed: bu.reversed,
        scale: bu.scale,
        tickCount: bu.tickCount,
        type: bu.type,
        xAxisId: 0,
      }),
      (mT = (e) => {
        var t = hs(e, pT);
        return oT.createElement(
          oT.Fragment,
          null,
          oT.createElement(aT, {
            interval: t.interval ?? `preserveEnd`,
            id: t.xAxisId,
            scale: t.scale,
            type: t.type,
            padding: t.padding,
            allowDataOverflow: t.allowDataOverflow,
            domain: t.domain,
            dataKey: t.dataKey,
            allowDuplicatedCategory: t.allowDuplicatedCategory,
            allowDecimals: t.allowDecimals,
            tickCount: t.tickCount,
            includeHidden: t.includeHidden ?? !1,
            reversed: t.reversed,
            ticks: t.ticks,
            height: t.height,
            orientation: t.orientation,
            mirror: t.mirror,
            hide: t.hide,
            unit: t.unit,
            name: t.name,
            angle: t.angle ?? 0,
            minTickGap: t.minTickGap ?? 5,
            tick: t.tick ?? !0,
            tickFormatter: t.tickFormatter,
          }),
          oT.createElement(fT, t),
        );
      }),
      (hT = (e, t) => {
        var { domain: n } = e,
          r = rT(e, uT),
          { domain: i } = t;
        return dS(r, rT(t, dT))
          ? Array.isArray(n) &&
            n.length === 2 &&
            Array.isArray(i) &&
            i.length === 2
            ? n[0] === i[0] && n[1] === i[1]
            : dS({ domain: n }, { domain: i })
          : !1;
      }),
      (gT = oT.memo(mT, hT)),
      (gT.displayName = `XAxis`));
  }))();
}
function vT() {
  return (
    (vT = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    vT.apply(null, arguments)
  );
}
function yT(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = bT(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function bT(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function xT(e) {
  var t = F();
  return (
    (0, CT.useEffect)(
      () => (
        t(vy(e)),
        () => {
          t(yy(e));
        }
      ),
      [e, t],
    ),
    null
  );
}
var ST, CT, wT, TT, ET, DT, OT, kT, AT, jT, MT;
function NT() {
  return (NT = e(() => {
    ((ST = t(c())),
      (CT = c()),
      a(),
      eC(),
      wy(),
      I(),
      vf(),
      da(),
      ha(),
      w_(),
      (wT = [`dangerouslySetInnerHTML`, `ticks`]),
      (TT = [`id`]),
      (ET = [`domain`]),
      (DT = [`domain`]),
      (OT = (e) => {
        var { yAxisId: t, className: n, width: i, label: a } = e,
          o = (0, CT.useRef)(null),
          s = (0, CT.useRef)(null),
          c = P(ua),
          l = ma(),
          u = F(),
          d = `yAxis`,
          f = P((e) => Bd(e, d, t, l)),
          p = P((e) => nf(e, t)),
          m = P((e) => tf(e, t)),
          h = P((e) => df(e, d, t, l)),
          g = P((e) => wu(e, t));
        if (
          ((0, CT.useLayoutEffect)(() => {
            if (
              !(
                i !== `auto` ||
                !p ||
                g_(a) ||
                (0, CT.isValidElement)(a) ||
                g == null
              )
            ) {
              var e = o.current;
              if (e) {
                var n = e.getCalculatedWidth();
                Math.round(p.width) !== Math.round(n) &&
                  u(Sy({ id: t, width: n }));
              }
            }
          }, [h, p, u, a, t, i, g]),
          p == null || m == null || g == null)
        )
          return null;
        var { dangerouslySetInnerHTML: _, ticks: v } = e,
          y = yT(e, wT),
          { id: b } = g,
          x = yT(g, TT);
        return ST.createElement(
          $S,
          vT({}, y, x, {
            ref: o,
            labelRef: s,
            scale: f,
            x: m.x,
            y: m.y,
            tickTextProps: i === `auto` ? { width: void 0 } : { width: i },
            width: p.width,
            height: p.height,
            className: r(`recharts-${d} ${d}`, n),
            viewBox: c,
            ticks: h,
          }),
        );
      }),
      (kT = {
        allowDataOverflow: Cu.allowDataOverflow,
        allowDecimals: Cu.allowDecimals,
        allowDuplicatedCategory: Cu.allowDuplicatedCategory,
        hide: !1,
        mirror: Cu.mirror,
        orientation: Cu.orientation,
        padding: Cu.padding,
        reversed: Cu.reversed,
        scale: Cu.scale,
        tickCount: Cu.tickCount,
        type: Cu.type,
        width: Cu.width,
        yAxisId: 0,
      }),
      (AT = (e) => {
        var t = hs(e, kT);
        return ST.createElement(
          ST.Fragment,
          null,
          ST.createElement(xT, {
            interval: t.interval ?? `preserveEnd`,
            id: t.yAxisId,
            scale: t.scale,
            type: t.type,
            domain: t.domain,
            allowDataOverflow: t.allowDataOverflow,
            dataKey: t.dataKey,
            allowDuplicatedCategory: t.allowDuplicatedCategory,
            allowDecimals: t.allowDecimals,
            tickCount: t.tickCount,
            padding: t.padding,
            includeHidden: t.includeHidden ?? !1,
            reversed: t.reversed,
            ticks: t.ticks,
            width: t.width,
            orientation: t.orientation,
            mirror: t.mirror,
            hide: t.hide,
            unit: t.unit,
            name: t.name,
            angle: t.angle ?? 0,
            minTickGap: t.minTickGap ?? 5,
            tick: t.tick ?? !0,
            tickFormatter: t.tickFormatter,
          }),
          ST.createElement(OT, t),
        );
      }),
      (jT = (e, t) => {
        var { domain: n } = e,
          r = yT(e, ET),
          { domain: i } = t;
        return dS(r, yT(t, DT))
          ? Array.isArray(n) &&
            n.length === 2 &&
            Array.isArray(i) &&
            i.length === 2
            ? n[0] === i[0] && n[1] === i[1]
            : dS({ domain: n }, { domain: i })
          : !1;
      }),
      (MT = ST.memo(AT, jT)),
      (MT.displayName = `YAxis`));
  }))();
}
var PT, FT;
function IT() {
  return (IT = e(() => {
    (R(),
      W(),
      um(),
      da(),
      Fm(),
      Kl(),
      Zl(),
      (PT = (e, t) => t),
      (FT = L([PT, U, Gl, q, Gp, Xp, wm, H], Pm)));
  }))();
}
var LT;
function RT() {
  return (RT = e(() => {
    LT = (e) => {
      var t = e.currentTarget.getBoundingClientRect(),
        n = t.width / e.currentTarget.offsetWidth,
        r = t.height / e.currentTarget.offsetHeight;
      return {
        chartX: Math.round((e.clientX - t.left) / n),
        chartY: Math.round((e.clientY - t.top) / r),
      };
    };
  }))();
}
var zT, BT, VT, HT;
function UT() {
  return (UT = e(() => {
    (Ve(),
      Wf(),
      IT(),
      wf(),
      RT(),
      (zT = Ue(`mouseClick`)),
      (BT = Le()),
      BT.startListening({
        actionCreator: zT,
        effect: (e, t) => {
          var n = e.payload,
            r = FT(t.getState(), LT(n));
          r?.activeIndex != null &&
            t.dispatch(
              Bf({
                activeIndex: r.activeIndex,
                activeDataKey: void 0,
                activeCoordinate: r.activeCoordinate,
              }),
            );
        },
      }),
      (VT = Ue(`mouseMove`)),
      (HT = Le()),
      HT.startListening({
        actionCreator: VT,
        effect: (e, t) => {
          var n = e.payload,
            r = t.getState(),
            i = bf(r, r.tooltip.settings.shared),
            a = FT(r, LT(n));
          i === `axis` &&
            (a?.activeIndex == null
              ? t.dispatch(Lf())
              : t.dispatch(
                  zf({
                    activeIndex: a.activeIndex,
                    activeDataKey: void 0,
                    activeCoordinate: a.activeCoordinate,
                  }),
                ));
        },
      }));
  }))();
}
function WT(e, t) {
  return t instanceof HTMLElement
    ? `HTMLElement <${t.tagName} class="${t.className}">`
    : t === window
      ? `global.window`
      : t;
}
var GT, KT, qT, JT;
function YT() {
  return (YT = e(() => {
    (Ve(),
      (GT = {
        accessibilityLayer: !0,
        barCategoryGap: `10%`,
        barGap: 4,
        barSize: void 0,
        className: void 0,
        maxBarSize: void 0,
        stackOffset: `none`,
        syncId: void 0,
        syncMethod: `index`,
      }),
      (KT = Ne({
        name: `rootProps`,
        initialState: GT,
        reducers: {
          updateOptions: (e, t) => {
            ((e.accessibilityLayer = t.payload.accessibilityLayer),
              (e.barCategoryGap = t.payload.barCategoryGap),
              (e.barGap = t.payload.barGap ?? GT.barGap),
              (e.barSize = t.payload.barSize),
              (e.maxBarSize = t.payload.maxBarSize),
              (e.stackOffset = t.payload.stackOffset),
              (e.syncId = t.payload.syncId),
              (e.syncMethod = t.payload.syncMethod),
              (e.className = t.payload.className));
          },
        },
      })),
      (qT = KT.reducer),
      ({ updateOptions: JT } = KT.actions));
  }))();
}
var XT, ZT, QT;
function $T() {
  return ($T = e(() => {
    (Ve(),
      (XT = Ne({
        name: `polarOptions`,
        initialState: null,
        reducers: { updatePolarOptions: (e, t) => t.payload },
      })),
      ({ updatePolarOptions: ZT } = XT.actions),
      (QT = XT.reducer));
  }))();
}
var eE, tE, nE;
function rE() {
  return (rE = e(() => {
    (Ve(),
      Wf(),
      um(),
      Fm(),
      vf(),
      tp(),
      (eE = Ue(`keyDown`)),
      (tE = Ue(`focus`)),
      (nE = Le()),
      nE.startListening({
        actionCreator: eE,
        effect: (e, t) => {
          var n = t.getState();
          if (n.rootProps.accessibilityLayer !== !1) {
            var { keyboardInteraction: r } = n.tooltip,
              i = e.payload;
            if (i === `ArrowRight` || i === `ArrowLeft` || i === `Enter`) {
              var a = Number(ep(r, wp(n))),
                o = Xp(n);
              if (i === `Enter`) {
                var s = km(n, `axis`, `hover`, String(r.index));
                t.dispatch(
                  Hf({
                    active: !r.active,
                    activeIndex: r.index,
                    activeDataKey: r.dataKey,
                    activeCoordinate: s,
                  }),
                );
                return;
              }
              var c = _f(n) === `left-to-right` ? 1 : -1,
                l = a + (i === `ArrowRight` ? 1 : -1) * c;
              if (!(o == null || l >= o.length || l < 0)) {
                var u = km(n, `axis`, `hover`, String(l));
                t.dispatch(
                  Hf({
                    active: !0,
                    activeIndex: l.toString(),
                    activeDataKey: void 0,
                    activeCoordinate: u,
                  }),
                );
              }
            }
          }
        },
      }),
      nE.startListening({
        actionCreator: tE,
        effect: (e, t) => {
          var n = t.getState();
          if (n.rootProps.accessibilityLayer !== !1) {
            var { keyboardInteraction: r } = n.tooltip;
            if (!r.active && r.index == null) {
              var i = `0`,
                a = km(n, `axis`, `hover`, String(i));
              t.dispatch(
                Hf({
                  activeDataKey: void 0,
                  active: !0,
                  activeIndex: i,
                  activeCoordinate: a,
                }),
              );
            }
          }
        },
      }));
  }))();
}
var iE, aE;
function oE() {
  return (oE = e(() => {
    (Ve(),
      um(),
      (iE = Ue(`externalEvent`)),
      (aE = Le()),
      aE.startListening({
        actionCreator: iE,
        effect: (e, t) => {
          if (e.payload.handler != null) {
            var n = t.getState(),
              r = {
                activeCoordinate: om(n),
                activeDataKey: rm(n),
                activeIndex: tm(n),
                activeLabel: nm(n),
                activeTooltipIndex: tm(n),
                isTooltipActive: sm(n),
              };
            e.payload.handler(r, e.payload.reactEvent);
          }
        },
      }));
  }))();
}
var sE, cE;
function lE() {
  return (lE = e(() => {
    (R(),
      sp(),
      lp(),
      (sE = L([cp], (e) => e.tooltipItemPayloads)),
      (cE = L([sE, op, (e, t, n) => t, (e, t, n) => n], (e, t, n, r) => {
        var i = e.find((e) => e.settings.dataKey === r);
        if (i != null) {
          var { positions: a } = i;
          if (a != null) return t(a, n);
        }
      })));
  }))();
}
var uE, dE;
function fE() {
  return (fE = e(() => {
    (Ve(),
      Wf(),
      IT(),
      RT(),
      wf(),
      Qi(),
      lE(),
      (uE = Ue(`touchMove`)),
      (dE = Le()),
      dE.startListening({
        actionCreator: uE,
        effect: (e, t) => {
          var n = e.payload,
            r = t.getState(),
            i = bf(r, r.tooltip.settings.shared);
          if (i === `axis`) {
            var a = FT(
              r,
              LT({
                clientX: n.touches[0].clientX,
                clientY: n.touches[0].clientY,
                currentTarget: n.currentTarget,
              }),
            );
            a?.activeIndex != null &&
              t.dispatch(
                zf({
                  activeIndex: a.activeIndex,
                  activeDataKey: void 0,
                  activeCoordinate: a.activeCoordinate,
                }),
              );
          } else if (i === `item`) {
            var o = n.touches[0],
              s = document.elementFromPoint(o.clientX, o.clientY);
            if (!s || !s.getAttribute) return;
            var c = s.getAttribute(Xi),
              l = s.getAttribute(`data-recharts-item-data-key`) ?? void 0,
              u = cE(t.getState(), c, l);
            t.dispatch(
              Ff({ activeDataKey: l, activeIndex: c, activeCoordinate: u }),
            );
          }
        },
      }));
  }))();
}
var pE, mE;
function hE() {
  return (hE = e(() => {
    (Ve(),
      ah(),
      Wf(),
      ph(),
      Kr(),
      UT(),
      wy(),
      ay(),
      iS(),
      Ix(),
      Ma(),
      YT(),
      $_(),
      $T(),
      rE(),
      oE(),
      fE(),
      sb(),
      ko(),
      (pE = Pe({
        brush: Fx,
        cartesianAxis: Cy,
        chartData: fh,
        errorBars: ob,
        graphicalItems: iy,
        layout: Gr,
        legend: ja,
        options: rh,
        polarAxis: Q_,
        polarOptions: QT,
        referenceElements: rS,
        rootProps: qT,
        tooltip: Uf,
      })),
      (mE = function (e) {
        var t =
          arguments.length > 1 && arguments[1] !== void 0
            ? arguments[1]
            : `Chart`;
        return Be({
          reducer: pE,
          preloadedState: e,
          middleware: (e) =>
            e({ serializableCheck: !1 }).concat([
              BT.middleware,
              HT.middleware,
              nE.middleware,
              aE.middleware,
              dE.middleware,
            ]),
          devTools: Oo.devToolsEnabled && {
            serialize: { replacer: WT },
            name: `recharts-${t}`,
          },
        });
      }));
  }))();
}
function gE(e) {
  var { preloadedState: t, children: n, reduxStoreName: r } = e,
    i = ma(),
    a = (0, vE.useRef)(null);
  if (i) return n;
  a.current ??= mE(t, r);
  var o = or;
  return _E.createElement(Ye, { context: o, store: a.current }, n);
}
var _E, vE;
function yE() {
  return (yE = e(() => {
    ((_E = t(c())), (vE = c()), Je(), hE(), ha(), sr());
  }))();
}
function bE(e) {
  var { layout: t, width: n, height: r, margin: i } = e,
    a = F(),
    o = ma();
  return (
    (0, xE.useEffect)(() => {
      o || (a(Hr(t)), a(Ur({ width: n, height: r })), a(Vr(i)));
    }, [a, o, t, n, r, i]),
    null
  );
}
var xE;
function SE() {
  return (SE = e(() => {
    ((xE = c()), ha(), Kr(), I());
  }))();
}
function CE(e) {
  var t = F();
  return (
    (0, wE.useEffect)(() => {
      t(JT(e));
    }, [t, e]),
    null
  );
}
var wE;
function TE() {
  return (TE = e(() => {
    ((wE = c()), YT(), I());
  }))();
}
function EE(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = DE(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function DE(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function OE() {
  return (
    (OE = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    OE.apply(null, arguments)
  );
}
var kE, AE, jE, ME, NE, PE, FE;
function IE() {
  return (IE = e(() => {
    ((kE = t(c())),
      (AE = c()),
      W(),
      jo(),
      ha(),
      _n(),
      I(),
      va(),
      (jE = [`children`]),
      (ME = { width: `100%`, height: `100%` }),
      (NE = (0, AE.forwardRef)((e, t) => {
        var n = Sa(),
          r = Ca(),
          i = Ao();
        if (!No(n) || !No(r)) return null;
        var { children: a, otherAttributes: o, title: s, desc: c } = e,
          l = typeof o.tabIndex == `number` ? o.tabIndex : i ? 0 : void 0,
          u = typeof o.role == `string` ? o.role : i ? `application` : void 0;
        return kE.createElement(
          gn,
          OE({}, o, {
            title: s,
            desc: c,
            role: u,
            tabIndex: l,
            width: n,
            height: r,
            style: ME,
            ref: t,
          }),
          a,
        );
      })),
      (PE = (e) => {
        var { children: t } = e,
          n = P(_a);
        if (!n) return null;
        var { width: r, height: i, y: a, x: o } = n;
        return kE.createElement(gn, { width: r, height: i, x: o, y: a }, t);
      }),
      (FE = (0, AE.forwardRef)((e, t) => {
        var { children: n } = e,
          r = EE(e, jE);
        return ma()
          ? kE.createElement(PE, null, n)
          : kE.createElement(NE, OE({ ref: t }, r), n);
      })));
  }))();
}
function LE() {
  var e = F(),
    [t, n] = (0, RE.useState)(null),
    r = P(Wi);
  return (
    (0, RE.useEffect)(() => {
      if (t != null) {
        var n = t.getBoundingClientRect().width / t.offsetWidth;
        Mo(n) && n !== r && e(Wr(n));
      }
    }, [t, e, r]),
    n
  );
}
var RE;
function zE() {
  return (zE = e(() => {
    ((RE = c()), I(), Ki(), Kr());
  }))();
}
function BE(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function VE(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? BE(Object(n), !0).forEach(function (t) {
          HE(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : BE(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function HE(e, t, n) {
  return (
    (t = UE(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function UE(e) {
  var t = WE(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function WE(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var GE, KE, qE;
function JE() {
  return (JE = e(() => {
    ((GE = t(c())),
      (KE = c()),
      a(),
      Wf(),
      I(),
      UT(),
      Oh(),
      rE(),
      zE(),
      oE(),
      fE(),
      Xm(),
      Dn(),
      (qE = (0, KE.forwardRef)((e, t) => {
        var {
            children: n,
            className: i,
            height: a,
            onClick: o,
            onContextMenu: s,
            onDoubleClick: c,
            onMouseDown: l,
            onMouseEnter: u,
            onMouseLeave: d,
            onMouseMove: f,
            onMouseUp: p,
            onTouchEnd: m,
            onTouchMove: h,
            onTouchStart: g,
            style: _,
            width: v,
          } = e,
          y = F(),
          [b, x] = (0, KE.useState)(null),
          [S, C] = (0, KE.useState)(null);
        Ch();
        var w = LE(),
          T = (0, KE.useCallback)(
            (e) => {
              (w(e), typeof t == `function` && t(e), x(e), C(e));
            },
            [w, t, x, C],
          ),
          ee = (0, KE.useCallback)(
            (e) => {
              (y(zT(e)), y(iE({ handler: o, reactEvent: e })));
            },
            [y, o],
          ),
          E = (0, KE.useCallback)(
            (e) => {
              (y(VT(e)), y(iE({ handler: u, reactEvent: e })));
            },
            [y, u],
          ),
          te = (0, KE.useCallback)(
            (e) => {
              (y(Lf()), y(iE({ handler: d, reactEvent: e })));
            },
            [y, d],
          ),
          ne = (0, KE.useCallback)(
            (e) => {
              (y(VT(e)), y(iE({ handler: f, reactEvent: e })));
            },
            [y, f],
          ),
          re = (0, KE.useCallback)(() => {
            y(tE());
          }, [y]),
          ie = (0, KE.useCallback)(
            (e) => {
              y(eE(e.key));
            },
            [y],
          ),
          ae = (0, KE.useCallback)(
            (e) => {
              y(iE({ handler: s, reactEvent: e }));
            },
            [y, s],
          ),
          oe = (0, KE.useCallback)(
            (e) => {
              y(iE({ handler: c, reactEvent: e }));
            },
            [y, c],
          ),
          se = (0, KE.useCallback)(
            (e) => {
              y(iE({ handler: l, reactEvent: e }));
            },
            [y, l],
          ),
          ce = (0, KE.useCallback)(
            (e) => {
              y(iE({ handler: p, reactEvent: e }));
            },
            [y, p],
          ),
          le = (0, KE.useCallback)(
            (e) => {
              y(iE({ handler: g, reactEvent: e }));
            },
            [y, g],
          ),
          ue = (0, KE.useCallback)(
            (e) => {
              (y(uE(e)), y(iE({ handler: h, reactEvent: e })));
            },
            [y, h],
          ),
          de = (0, KE.useCallback)(
            (e) => {
              y(iE({ handler: m, reactEvent: e }));
            },
            [y, m],
          );
        return GE.createElement(
          Jm.Provider,
          { value: b },
          GE.createElement(
            Tn.Provider,
            { value: S },
            GE.createElement(
              `div`,
              {
                className: r(`recharts-wrapper`, i),
                style: VE(
                  {
                    position: `relative`,
                    cursor: `default`,
                    width: v,
                    height: a,
                  },
                  _,
                ),
                onClick: ee,
                onContextMenu: ae,
                onDoubleClick: oe,
                onFocus: re,
                onKeyDown: ie,
                onMouseDown: se,
                onMouseEnter: E,
                onMouseLeave: te,
                onMouseMove: ne,
                onMouseUp: ce,
                onTouchEnd: de,
                onTouchMove: ue,
                onTouchStart: le,
                ref: T,
              },
              n,
            ),
          ),
        );
      })));
  }))();
}
function YE(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = XE(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function XE(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var ZE, QE, $E, eD;
function tD() {
  return (tD = e(() => {
    ((ZE = t(c())),
      (QE = c()),
      IE(),
      JE(),
      uS(),
      Qt(),
      ($E = [
        `children`,
        `className`,
        `width`,
        `height`,
        `style`,
        `compact`,
        `title`,
        `desc`,
      ]),
      (eD = (0, QE.forwardRef)((e, t) => {
        var {
            children: n,
            className: r,
            width: i,
            height: a,
            style: o,
            compact: s,
            title: c,
            desc: l,
          } = e,
          u = Xt(YE(e, $E));
        return s
          ? ZE.createElement(FE, { otherAttributes: u, title: c, desc: l }, n)
          : ZE.createElement(
              qE,
              {
                className: r,
                style: o,
                width: i,
                height: a,
                onClick: e.onClick,
                onMouseLeave: e.onMouseLeave,
                onMouseEnter: e.onMouseEnter,
                onMouseMove: e.onMouseMove,
                onMouseDown: e.onMouseDown,
                onMouseUp: e.onMouseUp,
                onContextMenu: e.onContextMenu,
                onDoubleClick: e.onDoubleClick,
                onTouchStart: e.onTouchStart,
                onTouchMove: e.onTouchMove,
                onTouchEnd: e.onTouchEnd,
              },
              ZE.createElement(
                FE,
                { otherAttributes: u, title: c, desc: l, ref: t },
                ZE.createElement(cS, null, n),
              ),
            );
      })));
  }))();
}
function nD() {
  return (
    (nD = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    nD.apply(null, arguments)
  );
}
function rD(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = iD(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function iD(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var aD, oD, sD, cD, lD;
function uD() {
  return (uD = e(() => {
    ((aD = t(c())),
      (oD = c()),
      yE(),
      jx(),
      SE(),
      TE(),
      tD(),
      (sD = [`width`, `height`]),
      (cD = {
        accessibilityLayer: !0,
        layout: `horizontal`,
        stackOffset: `none`,
        barCategoryGap: `10%`,
        barGap: 4,
        margin: { top: 5, right: 5, bottom: 5, left: 5 },
        reverseStackOrder: !1,
        syncMethod: `index`,
      }),
      (lD = (0, oD.forwardRef)(function (e, t) {
        var n = hs(e.categoricalChartProps, cD),
          { width: r, height: i } = n,
          a = rD(n, sD);
        if (!No(r) || !No(i)) return null;
        var {
            chartName: o,
            defaultTooltipEventType: s,
            validateTooltipEventTypes: c,
            tooltipPayloadSearcher: l,
            categoricalChartProps: u,
          } = e,
          d = {
            chartName: o,
            defaultTooltipEventType: s,
            validateTooltipEventTypes: c,
            tooltipPayloadSearcher: l,
            eventEmitter: void 0,
          };
        return aD.createElement(
          gE,
          { preloadedState: { options: d }, reduxStoreName: u.id ?? o },
          aD.createElement(Ax, { chartData: u.data }),
          aD.createElement(bE, {
            width: r,
            height: i,
            layout: n.layout,
            margin: n.margin,
          }),
          aD.createElement(CE, {
            accessibilityLayer: n.accessibilityLayer,
            barCategoryGap: n.barCategoryGap,
            maxBarSize: n.maxBarSize,
            stackOffset: n.stackOffset,
            barGap: n.barGap,
            barSize: n.barSize,
            syncId: n.syncId,
            syncMethod: n.syncMethod,
            className: n.className,
          }),
          aD.createElement(eD, nD({}, a, { width: r, height: i, ref: t })),
        );
      })));
  }))();
}
var dD, fD, pD, mD;
function hD() {
  return (hD = e(() => {
    ((dD = t(c())),
      (fD = c()),
      ah(),
      uD(),
      (pD = [`axis`]),
      (mD = (0, fD.forwardRef)((e, t) =>
        dD.createElement(lD, {
          chartName: `ComposedChart`,
          defaultTooltipEventType: `axis`,
          validateTooltipEventTypes: pD,
          tooltipPayloadSearcher: th,
          categoricalChartProps: e,
          ref: t,
        }),
      )));
  }))();
}
export {
  Nv as $,
  Jt as $n,
  K as $t,
  Kx as A,
  Qi as An,
  Sd as At,
  ub as B,
  I as Bn,
  Bd as Bt,
  uS as C,
  ya as Cn,
  Ih as Ct,
  iS as D,
  H as Dn,
  um as Dt,
  tS as E,
  da as En,
  ah as Et,
  Yb as F,
  ei as Fn,
  Ed as Ft,
  oy as G,
  N as Gn,
  pf as Gt,
  by as H,
  P as Hn,
  Ou as Ht,
  Xb as I,
  oi as In,
  yd as It,
  Xv as J,
  $t as Jn,
  Tu as Jt,
  sy as K,
  Cn as Kn,
  Mu as Kt,
  _b as L,
  z as Ln,
  Eu as Lt,
  Wx as M,
  gi as Mn,
  Vu as Mt,
  Ax as N,
  B as Nn,
  zu as Nt,
  Qx as O,
  Zi as On,
  tm as Ot,
  jx as P,
  V as Pn,
  Pu as Pt,
  Bv as Q,
  qt as Qn,
  ql as Qt,
  yb as R,
  L as Rn,
  vf as Rt,
  wC as S,
  U as Sn,
  eg as St,
  Zx as T,
  ma as Tn,
  th as Tt,
  wy as U,
  Un,
  vd as Ut,
  hb as V,
  F as Vn,
  mf as Vt,
  xy as W,
  Wn,
  Td as Wt,
  Iv as X,
  Qt as Xn,
  Yl as Xt,
  Zv as Y,
  M as Yn,
  gf as Yt,
  Lv as Z,
  Xt as Zn,
  Jl as Zt,
  eT as _,
  Oo as _n,
  Xg as _t,
  CE as a,
  xc as an,
  Ot as ar,
  Cv as at,
  pw as b,
  Qa as bn,
  ng as bt,
  SE as c,
  cc as cn,
  O as cr,
  K_ as ct,
  $T as d,
  gs as dn,
  j_ as dt,
  Tl as en,
  It as er,
  Fv as et,
  ZT as f,
  hs as fn,
  V_ as ft,
  _T as g,
  No as gn,
  w_ as gt,
  gT as h,
  Po as hn,
  o_ as ht,
  tD as i,
  Rc as in,
  Ft as ir,
  Av as it,
  Jx as j,
  mi as jn,
  Od as jt,
  nS as k,
  Xi as kn,
  Uu as kt,
  gE as l,
  nc as ln,
  Dt as lr,
  z_ as lt,
  NT as m,
  Yo as mn,
  d_ as mt,
  hD as n,
  zc as nn,
  A as nr,
  jv as nt,
  TE as o,
  Sc as on,
  k as or,
  Ov as ot,
  MT as p,
  Jo as pn,
  H_ as pt,
  ly as q,
  j as qn,
  Su as qt,
  eD as r,
  Lc as rn,
  D as rr,
  kv as rt,
  bE as s,
  uc as sn,
  At as sr,
  G_ as st,
  mD as t,
  bl as tn,
  Nt as tr,
  Mv as tt,
  yE as u,
  sc as un,
  A_ as ut,
  tT as v,
  ko as vn,
  Zg as vt,
  lS as w,
  ha as wn,
  Hh as wt,
  mC as x,
  W as xn,
  $h as xt,
  fw as y,
  Za as yn,
  tg as yt,
  gb as z,
  R as zn,
  uu as zt,
};
//# sourceMappingURL=ComposedChart-f3e0c8646485.js.map
