import { n as e, r as t } from "./rolldown-runtime-2d059c5e81f4.js";
import { PJn as n, zJn as r } from "./app-initial-69cd8dbddec5.js";
import { et as i } from "./prism-light-58182810b62b.js";
var a;
function o() {
  return (o = e(() => {
    ((a = class {
      constructor(e, t, n) {
        ((this.normal = t), (this.property = e), n && (this.space = n));
      }
    }),
      (a.prototype.normal = {}),
      (a.prototype.property = {}),
      (a.prototype.space = void 0));
  }))();
}
function s(e, t) {
  let n = {},
    r = {};
  for (let t of e) (Object.assign(n, t.property), Object.assign(r, t.normal));
  return new a(n, r, t);
}
function c() {
  return (c = e(() => {
    o();
  }))();
}
function l(e) {
  return e.toLowerCase();
}
var u;
function d() {
  return (d = e(() => {
    ((u = class {
      constructor(e, t) {
        ((this.attribute = t), (this.property = e));
      }
    }),
      (u.prototype.attribute = ``),
      (u.prototype.booleanish = !1),
      (u.prototype.boolean = !1),
      (u.prototype.commaOrSpaceSeparated = !1),
      (u.prototype.commaSeparated = !1),
      (u.prototype.defined = !1),
      (u.prototype.mustUseProperty = !1),
      (u.prototype.number = !1),
      (u.prototype.overloadedBoolean = !1),
      (u.prototype.property = ``),
      (u.prototype.spaceSeparated = !1),
      (u.prototype.space = void 0));
  }))();
}
var f = t({
  boolean: () => h,
  booleanish: () => g,
  commaOrSpaceSeparated: () => x,
  commaSeparated: () => b,
  number: () => v,
  overloadedBoolean: () => _,
  spaceSeparated: () => y,
});
function p() {
  return 2 ** ++m;
}
var m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    ((m = 0),
      (h = p()),
      (g = p()),
      (_ = p()),
      (v = p()),
      (y = p()),
      (b = p()),
      (x = p()));
  }))();
}
function C(e, t, n) {
  n && (e[t] = n);
}
var w, T;
function E() {
  return (E = e(() => {
    (d(),
      S(),
      (w = Object.keys(f)),
      (T = class extends u {
        constructor(e, t, n, r) {
          let i = -1;
          if ((super(e, t), C(this, `space`, r), typeof n == `number`))
            for (; ++i < w.length; ) {
              let e = w[i];
              C(this, w[i], (n & f[e]) === f[e]);
            }
        }
      }),
      (T.prototype.defined = !0));
  }))();
}
function D(e) {
  let t = {},
    n = {};
  for (let [r, i] of Object.entries(e.properties)) {
    let a = new T(r, e.transform(e.attributes || {}, r), i, e.space);
    (e.mustUseProperty &&
      e.mustUseProperty.includes(r) &&
      (a.mustUseProperty = !0),
      (t[r] = a),
      (n[l(r)] = r),
      (n[l(a.attribute)] = r));
  }
  return new a(t, n, e.space);
}
function O() {
  return (O = e(() => {
    (E(), o());
  }))();
}
var k;
function A() {
  return (A = e(() => {
    (O(),
      S(),
      (k = D({
        properties: {
          ariaActiveDescendant: null,
          ariaAtomic: g,
          ariaAutoComplete: null,
          ariaBusy: g,
          ariaChecked: g,
          ariaColCount: v,
          ariaColIndex: v,
          ariaColSpan: v,
          ariaControls: y,
          ariaCurrent: null,
          ariaDescribedBy: y,
          ariaDetails: null,
          ariaDisabled: g,
          ariaDropEffect: y,
          ariaErrorMessage: null,
          ariaExpanded: g,
          ariaFlowTo: y,
          ariaGrabbed: g,
          ariaHasPopup: null,
          ariaHidden: g,
          ariaInvalid: null,
          ariaKeyShortcuts: null,
          ariaLabel: null,
          ariaLabelledBy: y,
          ariaLevel: v,
          ariaLive: null,
          ariaModal: g,
          ariaMultiLine: g,
          ariaMultiSelectable: g,
          ariaOrientation: null,
          ariaOwns: y,
          ariaPlaceholder: null,
          ariaPosInSet: v,
          ariaPressed: g,
          ariaReadOnly: g,
          ariaRelevant: null,
          ariaRequired: g,
          ariaRoleDescription: y,
          ariaRowCount: v,
          ariaRowIndex: v,
          ariaRowSpan: v,
          ariaSelected: g,
          ariaSetSize: v,
          ariaSort: null,
          ariaValueMax: v,
          ariaValueMin: v,
          ariaValueNow: v,
          ariaValueText: null,
          role: null,
        },
        transform(e, t) {
          return t === `role` ? t : `aria-` + t.slice(4).toLowerCase();
        },
      })));
  }))();
}
function j(e, t) {
  return t in e ? e[t] : t;
}
function M(e, t) {
  return j(e, t.toLowerCase());
}
function N() {
  return (N = e(() => {}))();
}
var P;
function F() {
  return (F = e(() => {
    (N(),
      O(),
      S(),
      (P = D({
        attributes: {
          acceptcharset: `accept-charset`,
          classname: `class`,
          htmlfor: `for`,
          httpequiv: `http-equiv`,
        },
        mustUseProperty: [`checked`, `multiple`, `muted`, `selected`],
        properties: {
          abbr: null,
          accept: b,
          acceptCharset: y,
          accessKey: y,
          action: null,
          allow: null,
          allowFullScreen: h,
          allowPaymentRequest: h,
          allowUserMedia: h,
          alpha: h,
          alt: null,
          as: null,
          async: h,
          autoCapitalize: null,
          autoComplete: y,
          autoFocus: h,
          autoPlay: h,
          blocking: y,
          capture: null,
          charSet: null,
          checked: h,
          cite: null,
          className: y,
          closedBy: null,
          colorSpace: null,
          cols: v,
          colSpan: v,
          command: null,
          commandFor: null,
          content: null,
          contentEditable: g,
          controls: h,
          controlsList: y,
          coords: v | b,
          crossOrigin: null,
          data: null,
          dateTime: null,
          decoding: null,
          default: h,
          defer: h,
          dir: null,
          dirName: null,
          disabled: h,
          download: _,
          draggable: g,
          encType: null,
          enterKeyHint: null,
          fetchPriority: null,
          form: null,
          formAction: null,
          formEncType: null,
          formMethod: null,
          formNoValidate: h,
          formTarget: null,
          headers: y,
          height: v,
          hidden: _,
          high: v,
          href: null,
          hrefLang: null,
          htmlFor: y,
          httpEquiv: y,
          id: null,
          imageSizes: null,
          imageSrcSet: null,
          inert: h,
          inputMode: null,
          integrity: null,
          is: null,
          isMap: h,
          itemId: null,
          itemProp: y,
          itemRef: y,
          itemScope: h,
          itemType: y,
          kind: null,
          label: null,
          lang: null,
          language: null,
          list: null,
          loading: null,
          loop: h,
          low: v,
          manifest: null,
          max: null,
          maxLength: v,
          media: null,
          method: null,
          min: null,
          minLength: v,
          multiple: h,
          muted: h,
          name: null,
          nonce: null,
          noModule: h,
          noValidate: h,
          onAbort: null,
          onAfterPrint: null,
          onAuxClick: null,
          onBeforeMatch: null,
          onBeforePrint: null,
          onBeforeToggle: null,
          onBeforeUnload: null,
          onBlur: null,
          onCancel: null,
          onCanPlay: null,
          onCanPlayThrough: null,
          onChange: null,
          onClick: null,
          onClose: null,
          onContextLost: null,
          onContextMenu: null,
          onContextRestored: null,
          onCopy: null,
          onCueChange: null,
          onCut: null,
          onDblClick: null,
          onDrag: null,
          onDragEnd: null,
          onDragEnter: null,
          onDragExit: null,
          onDragLeave: null,
          onDragOver: null,
          onDragStart: null,
          onDrop: null,
          onDurationChange: null,
          onEmptied: null,
          onEnded: null,
          onError: null,
          onFocus: null,
          onFormData: null,
          onHashChange: null,
          onInput: null,
          onInvalid: null,
          onKeyDown: null,
          onKeyPress: null,
          onKeyUp: null,
          onLanguageChange: null,
          onLoad: null,
          onLoadedData: null,
          onLoadedMetadata: null,
          onLoadEnd: null,
          onLoadStart: null,
          onMessage: null,
          onMessageError: null,
          onMouseDown: null,
          onMouseEnter: null,
          onMouseLeave: null,
          onMouseMove: null,
          onMouseOut: null,
          onMouseOver: null,
          onMouseUp: null,
          onOffline: null,
          onOnline: null,
          onPageHide: null,
          onPageShow: null,
          onPaste: null,
          onPause: null,
          onPlay: null,
          onPlaying: null,
          onPopState: null,
          onProgress: null,
          onRateChange: null,
          onRejectionHandled: null,
          onReset: null,
          onResize: null,
          onScroll: null,
          onScrollEnd: null,
          onSecurityPolicyViolation: null,
          onSeeked: null,
          onSeeking: null,
          onSelect: null,
          onSlotChange: null,
          onStalled: null,
          onStorage: null,
          onSubmit: null,
          onSuspend: null,
          onTimeUpdate: null,
          onToggle: null,
          onUnhandledRejection: null,
          onUnload: null,
          onVolumeChange: null,
          onWaiting: null,
          onWheel: null,
          open: h,
          optimum: v,
          pattern: null,
          ping: y,
          placeholder: null,
          playsInline: h,
          popover: null,
          popoverTarget: null,
          popoverTargetAction: null,
          poster: null,
          preload: null,
          readOnly: h,
          referrerPolicy: null,
          rel: y,
          required: h,
          reversed: h,
          rows: v,
          rowSpan: v,
          sandbox: y,
          scope: null,
          scoped: h,
          seamless: h,
          selected: h,
          shadowRootClonable: h,
          shadowRootCustomElementRegistry: h,
          shadowRootDelegatesFocus: h,
          shadowRootMode: null,
          shadowRootSerializable: h,
          shape: null,
          size: v,
          sizes: null,
          slot: null,
          span: v,
          spellCheck: g,
          src: null,
          srcDoc: null,
          srcLang: null,
          srcSet: null,
          start: v,
          step: null,
          style: null,
          tabIndex: v,
          target: null,
          title: null,
          translate: null,
          type: null,
          typeMustMatch: h,
          useMap: null,
          value: g,
          width: v,
          wrap: null,
          writingSuggestions: null,
          align: null,
          aLink: null,
          archive: y,
          axis: null,
          background: null,
          bgColor: null,
          border: v,
          borderColor: null,
          bottomMargin: v,
          cellPadding: null,
          cellSpacing: null,
          char: null,
          charOff: null,
          classId: null,
          clear: null,
          code: null,
          codeBase: null,
          codeType: null,
          color: null,
          compact: h,
          declare: h,
          event: null,
          face: null,
          frame: null,
          frameBorder: null,
          hSpace: v,
          leftMargin: v,
          link: null,
          longDesc: null,
          lowSrc: null,
          marginHeight: v,
          marginWidth: v,
          noResize: h,
          noHref: h,
          noShade: h,
          noWrap: h,
          object: null,
          profile: null,
          prompt: null,
          rev: null,
          rightMargin: v,
          rules: null,
          scheme: null,
          scrolling: g,
          standby: null,
          summary: null,
          text: null,
          topMargin: v,
          valueType: null,
          version: null,
          vAlign: null,
          vLink: null,
          vSpace: v,
          allowTransparency: null,
          autoCorrect: null,
          autoSave: null,
          credentialless: h,
          disablePictureInPicture: h,
          disableRemotePlayback: h,
          exportParts: b,
          part: y,
          prefix: null,
          property: null,
          results: v,
          security: null,
          unselectable: null,
        },
        space: `html`,
        transform: M,
      })));
  }))();
}
var I;
function L() {
  return (L = e(() => {
    (O(),
      S(),
      (I = D({
        attributes: {
          accentHeight: `accent-height`,
          alignmentBaseline: `alignment-baseline`,
          arabicForm: `arabic-form`,
          baselineShift: `baseline-shift`,
          capHeight: `cap-height`,
          className: `class`,
          clipPath: `clip-path`,
          clipRule: `clip-rule`,
          colorInterpolation: `color-interpolation`,
          colorInterpolationFilters: `color-interpolation-filters`,
          colorProfile: `color-profile`,
          colorRendering: `color-rendering`,
          crossOrigin: `crossorigin`,
          dataType: `datatype`,
          dominantBaseline: `dominant-baseline`,
          enableBackground: `enable-background`,
          fillOpacity: `fill-opacity`,
          fillRule: `fill-rule`,
          floodColor: `flood-color`,
          floodOpacity: `flood-opacity`,
          fontFamily: `font-family`,
          fontSize: `font-size`,
          fontSizeAdjust: `font-size-adjust`,
          fontStretch: `font-stretch`,
          fontStyle: `font-style`,
          fontVariant: `font-variant`,
          fontWeight: `font-weight`,
          glyphName: `glyph-name`,
          glyphOrientationHorizontal: `glyph-orientation-horizontal`,
          glyphOrientationVertical: `glyph-orientation-vertical`,
          hrefLang: `hreflang`,
          horizAdvX: `horiz-adv-x`,
          horizOriginX: `horiz-origin-x`,
          horizOriginY: `horiz-origin-y`,
          imageRendering: `image-rendering`,
          letterSpacing: `letter-spacing`,
          lightingColor: `lighting-color`,
          markerEnd: `marker-end`,
          markerMid: `marker-mid`,
          markerStart: `marker-start`,
          maskType: `mask-type`,
          navDown: `nav-down`,
          navDownLeft: `nav-down-left`,
          navDownRight: `nav-down-right`,
          navLeft: `nav-left`,
          navNext: `nav-next`,
          navPrev: `nav-prev`,
          navRight: `nav-right`,
          navUp: `nav-up`,
          navUpLeft: `nav-up-left`,
          navUpRight: `nav-up-right`,
          onAbort: `onabort`,
          onActivate: `onactivate`,
          onAfterPrint: `onafterprint`,
          onBeforePrint: `onbeforeprint`,
          onBegin: `onbegin`,
          onCancel: `oncancel`,
          onCanPlay: `oncanplay`,
          onCanPlayThrough: `oncanplaythrough`,
          onChange: `onchange`,
          onClick: `onclick`,
          onClose: `onclose`,
          onCopy: `oncopy`,
          onCueChange: `oncuechange`,
          onCut: `oncut`,
          onDblClick: `ondblclick`,
          onDrag: `ondrag`,
          onDragEnd: `ondragend`,
          onDragEnter: `ondragenter`,
          onDragExit: `ondragexit`,
          onDragLeave: `ondragleave`,
          onDragOver: `ondragover`,
          onDragStart: `ondragstart`,
          onDrop: `ondrop`,
          onDurationChange: `ondurationchange`,
          onEmptied: `onemptied`,
          onEnd: `onend`,
          onEnded: `onended`,
          onError: `onerror`,
          onFocus: `onfocus`,
          onFocusIn: `onfocusin`,
          onFocusOut: `onfocusout`,
          onHashChange: `onhashchange`,
          onInput: `oninput`,
          onInvalid: `oninvalid`,
          onKeyDown: `onkeydown`,
          onKeyPress: `onkeypress`,
          onKeyUp: `onkeyup`,
          onLoad: `onload`,
          onLoadedData: `onloadeddata`,
          onLoadedMetadata: `onloadedmetadata`,
          onLoadStart: `onloadstart`,
          onMessage: `onmessage`,
          onMouseDown: `onmousedown`,
          onMouseEnter: `onmouseenter`,
          onMouseLeave: `onmouseleave`,
          onMouseMove: `onmousemove`,
          onMouseOut: `onmouseout`,
          onMouseOver: `onmouseover`,
          onMouseUp: `onmouseup`,
          onMouseWheel: `onmousewheel`,
          onOffline: `onoffline`,
          onOnline: `ononline`,
          onPageHide: `onpagehide`,
          onPageShow: `onpageshow`,
          onPaste: `onpaste`,
          onPause: `onpause`,
          onPlay: `onplay`,
          onPlaying: `onplaying`,
          onPopState: `onpopstate`,
          onProgress: `onprogress`,
          onRateChange: `onratechange`,
          onRepeat: `onrepeat`,
          onReset: `onreset`,
          onResize: `onresize`,
          onScroll: `onscroll`,
          onSeeked: `onseeked`,
          onSeeking: `onseeking`,
          onSelect: `onselect`,
          onShow: `onshow`,
          onStalled: `onstalled`,
          onStorage: `onstorage`,
          onSubmit: `onsubmit`,
          onSuspend: `onsuspend`,
          onTimeUpdate: `ontimeupdate`,
          onToggle: `ontoggle`,
          onUnload: `onunload`,
          onVolumeChange: `onvolumechange`,
          onWaiting: `onwaiting`,
          onZoom: `onzoom`,
          overlinePosition: `overline-position`,
          overlineThickness: `overline-thickness`,
          paintOrder: `paint-order`,
          panose1: `panose-1`,
          pointerEvents: `pointer-events`,
          referrerPolicy: `referrerpolicy`,
          renderingIntent: `rendering-intent`,
          shapeRendering: `shape-rendering`,
          stopColor: `stop-color`,
          stopOpacity: `stop-opacity`,
          strikethroughPosition: `strikethrough-position`,
          strikethroughThickness: `strikethrough-thickness`,
          strokeDashArray: `stroke-dasharray`,
          strokeDashOffset: `stroke-dashoffset`,
          strokeLineCap: `stroke-linecap`,
          strokeLineJoin: `stroke-linejoin`,
          strokeMiterLimit: `stroke-miterlimit`,
          strokeOpacity: `stroke-opacity`,
          strokeWidth: `stroke-width`,
          tabIndex: `tabindex`,
          textAnchor: `text-anchor`,
          textDecoration: `text-decoration`,
          textRendering: `text-rendering`,
          transformOrigin: `transform-origin`,
          typeOf: `typeof`,
          underlinePosition: `underline-position`,
          underlineThickness: `underline-thickness`,
          unicodeBidi: `unicode-bidi`,
          unicodeRange: `unicode-range`,
          unitsPerEm: `units-per-em`,
          vAlphabetic: `v-alphabetic`,
          vHanging: `v-hanging`,
          vIdeographic: `v-ideographic`,
          vMathematical: `v-mathematical`,
          vectorEffect: `vector-effect`,
          vertAdvY: `vert-adv-y`,
          vertOriginX: `vert-origin-x`,
          vertOriginY: `vert-origin-y`,
          wordSpacing: `word-spacing`,
          writingMode: `writing-mode`,
          xHeight: `x-height`,
          playbackOrder: `playbackorder`,
          timelineBegin: `timelinebegin`,
        },
        properties: {
          about: x,
          accentHeight: v,
          accumulate: null,
          additive: null,
          alignmentBaseline: null,
          alphabetic: v,
          amplitude: v,
          arabicForm: null,
          ascent: v,
          attributeName: null,
          attributeType: null,
          azimuth: v,
          bandwidth: null,
          baselineShift: null,
          baseFrequency: null,
          baseProfile: null,
          bbox: null,
          begin: null,
          bias: v,
          by: null,
          calcMode: null,
          capHeight: v,
          className: y,
          clip: null,
          clipPath: null,
          clipPathUnits: null,
          clipRule: null,
          color: null,
          colorInterpolation: null,
          colorInterpolationFilters: null,
          colorProfile: null,
          colorRendering: null,
          content: null,
          contentScriptType: null,
          contentStyleType: null,
          crossOrigin: null,
          cursor: null,
          cx: null,
          cy: null,
          d: null,
          dataType: null,
          defaultAction: null,
          descent: v,
          diffuseConstant: v,
          direction: null,
          display: null,
          dur: null,
          divisor: v,
          dominantBaseline: null,
          download: h,
          dx: null,
          dy: null,
          edgeMode: null,
          editable: null,
          elevation: v,
          enableBackground: null,
          end: null,
          event: null,
          exponent: v,
          externalResourcesRequired: null,
          fill: null,
          fillOpacity: v,
          fillRule: null,
          filter: null,
          filterRes: null,
          filterUnits: null,
          floodColor: null,
          floodOpacity: null,
          focusable: null,
          focusHighlight: null,
          fontFamily: null,
          fontSize: null,
          fontSizeAdjust: null,
          fontStretch: null,
          fontStyle: null,
          fontVariant: null,
          fontWeight: null,
          format: null,
          fr: null,
          from: null,
          fx: null,
          fy: null,
          g1: b,
          g2: b,
          glyphName: b,
          glyphOrientationHorizontal: null,
          glyphOrientationVertical: null,
          glyphRef: null,
          gradientTransform: null,
          gradientUnits: null,
          handler: null,
          hanging: v,
          hatchContentUnits: null,
          hatchUnits: null,
          height: null,
          href: null,
          hrefLang: null,
          horizAdvX: v,
          horizOriginX: v,
          horizOriginY: v,
          id: null,
          ideographic: v,
          imageRendering: null,
          initialVisibility: null,
          in: null,
          in2: null,
          intercept: v,
          k: v,
          k1: v,
          k2: v,
          k3: v,
          k4: v,
          kernelMatrix: x,
          kernelUnitLength: null,
          keyPoints: null,
          keySplines: null,
          keyTimes: null,
          kerning: null,
          lang: null,
          lengthAdjust: null,
          letterSpacing: null,
          lightingColor: null,
          limitingConeAngle: v,
          local: null,
          markerEnd: null,
          markerMid: null,
          markerStart: null,
          markerHeight: null,
          markerUnits: null,
          markerWidth: null,
          mask: null,
          maskContentUnits: null,
          maskType: null,
          maskUnits: null,
          mathematical: null,
          max: null,
          media: null,
          mediaCharacterEncoding: null,
          mediaContentEncodings: null,
          mediaSize: v,
          mediaTime: null,
          method: null,
          min: null,
          mode: null,
          name: null,
          navDown: null,
          navDownLeft: null,
          navDownRight: null,
          navLeft: null,
          navNext: null,
          navPrev: null,
          navRight: null,
          navUp: null,
          navUpLeft: null,
          navUpRight: null,
          numOctaves: null,
          observer: null,
          offset: null,
          onAbort: null,
          onActivate: null,
          onAfterPrint: null,
          onBeforePrint: null,
          onBegin: null,
          onCancel: null,
          onCanPlay: null,
          onCanPlayThrough: null,
          onChange: null,
          onClick: null,
          onClose: null,
          onCopy: null,
          onCueChange: null,
          onCut: null,
          onDblClick: null,
          onDrag: null,
          onDragEnd: null,
          onDragEnter: null,
          onDragExit: null,
          onDragLeave: null,
          onDragOver: null,
          onDragStart: null,
          onDrop: null,
          onDurationChange: null,
          onEmptied: null,
          onEnd: null,
          onEnded: null,
          onError: null,
          onFocus: null,
          onFocusIn: null,
          onFocusOut: null,
          onHashChange: null,
          onInput: null,
          onInvalid: null,
          onKeyDown: null,
          onKeyPress: null,
          onKeyUp: null,
          onLoad: null,
          onLoadedData: null,
          onLoadedMetadata: null,
          onLoadStart: null,
          onMessage: null,
          onMouseDown: null,
          onMouseEnter: null,
          onMouseLeave: null,
          onMouseMove: null,
          onMouseOut: null,
          onMouseOver: null,
          onMouseUp: null,
          onMouseWheel: null,
          onOffline: null,
          onOnline: null,
          onPageHide: null,
          onPageShow: null,
          onPaste: null,
          onPause: null,
          onPlay: null,
          onPlaying: null,
          onPopState: null,
          onProgress: null,
          onRateChange: null,
          onRepeat: null,
          onReset: null,
          onResize: null,
          onScroll: null,
          onSeeked: null,
          onSeeking: null,
          onSelect: null,
          onShow: null,
          onStalled: null,
          onStorage: null,
          onSubmit: null,
          onSuspend: null,
          onTimeUpdate: null,
          onToggle: null,
          onUnload: null,
          onVolumeChange: null,
          onWaiting: null,
          onZoom: null,
          opacity: null,
          operator: null,
          order: null,
          orient: null,
          orientation: null,
          origin: null,
          overflow: null,
          overlay: null,
          overlinePosition: v,
          overlineThickness: v,
          paintOrder: null,
          panose1: null,
          path: null,
          pathLength: v,
          patternContentUnits: null,
          patternTransform: null,
          patternUnits: null,
          phase: null,
          ping: y,
          pitch: null,
          playbackOrder: null,
          pointerEvents: null,
          points: null,
          pointsAtX: v,
          pointsAtY: v,
          pointsAtZ: v,
          preserveAlpha: null,
          preserveAspectRatio: null,
          primitiveUnits: null,
          propagate: null,
          property: x,
          r: null,
          radius: null,
          referrerPolicy: null,
          refX: null,
          refY: null,
          rel: x,
          rev: x,
          renderingIntent: null,
          repeatCount: null,
          repeatDur: null,
          requiredExtensions: x,
          requiredFeatures: x,
          requiredFonts: x,
          requiredFormats: x,
          resource: null,
          restart: null,
          result: null,
          rotate: null,
          rx: null,
          ry: null,
          scale: null,
          seed: null,
          shapeRendering: null,
          side: null,
          slope: null,
          snapshotTime: null,
          specularConstant: v,
          specularExponent: v,
          spreadMethod: null,
          spacing: null,
          startOffset: null,
          stdDeviation: null,
          stemh: null,
          stemv: null,
          stitchTiles: null,
          stopColor: null,
          stopOpacity: null,
          strikethroughPosition: v,
          strikethroughThickness: v,
          string: null,
          stroke: null,
          strokeDashArray: x,
          strokeDashOffset: null,
          strokeLineCap: null,
          strokeLineJoin: null,
          strokeMiterLimit: v,
          strokeOpacity: v,
          strokeWidth: null,
          style: null,
          surfaceScale: v,
          syncBehavior: null,
          syncBehaviorDefault: null,
          syncMaster: null,
          syncTolerance: null,
          syncToleranceDefault: null,
          systemLanguage: x,
          tabIndex: v,
          tableValues: null,
          target: null,
          targetX: v,
          targetY: v,
          textAnchor: null,
          textDecoration: null,
          textRendering: null,
          textLength: null,
          timelineBegin: null,
          title: null,
          transformBehavior: null,
          type: null,
          typeOf: x,
          to: null,
          transform: null,
          transformOrigin: null,
          u1: null,
          u2: null,
          underlinePosition: v,
          underlineThickness: v,
          unicode: null,
          unicodeBidi: null,
          unicodeRange: null,
          unitsPerEm: v,
          values: null,
          vAlphabetic: v,
          vMathematical: v,
          vectorEffect: null,
          vHanging: v,
          vIdeographic: v,
          version: null,
          vertAdvY: v,
          vertOriginX: v,
          vertOriginY: v,
          viewBox: null,
          viewTarget: null,
          visibility: null,
          width: null,
          widths: null,
          wordSpacing: null,
          writingMode: null,
          x: null,
          x1: null,
          x2: null,
          xChannelSelector: null,
          xHeight: v,
          y: null,
          y1: null,
          y2: null,
          yChannelSelector: null,
          z: null,
          zoomAndPan: null,
        },
        space: `svg`,
        transform: j,
      })));
  }))();
}
var R;
function ee() {
  return (ee = e(() => {
    (O(),
      (R = D({
        properties: {
          xLinkActuate: null,
          xLinkArcRole: null,
          xLinkHref: null,
          xLinkRole: null,
          xLinkShow: null,
          xLinkTitle: null,
          xLinkType: null,
        },
        space: `xlink`,
        transform(e, t) {
          return `xlink:` + t.slice(5).toLowerCase();
        },
      })));
  }))();
}
var z;
function B() {
  return (B = e(() => {
    (O(),
      N(),
      (z = D({
        attributes: { xmlnsxlink: `xmlns:xlink` },
        properties: { xmlnsXLink: null, xmlns: null },
        space: `xmlns`,
        transform: M,
      })));
  }))();
}
var V;
function H() {
  return (H = e(() => {
    (O(),
      (V = D({
        properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
        space: `xml`,
        transform(e, t) {
          return `xml:` + t.slice(3).toLowerCase();
        },
      })));
  }))();
}
function U(e, t) {
  let n = l(t),
    r = t,
    i = u;
  if (n in e.normal) return e.property[e.normal[n]];
  if (n.length > 4 && n.slice(0, 4) === `data` && K.test(t)) {
    if (t.charAt(4) === `-`) {
      let e = t.slice(5).replace(G, ne);
      r = `data` + e.charAt(0).toUpperCase() + e.slice(1);
    } else {
      let e = t.slice(4);
      if (!G.test(e)) {
        let n = e.replace(W, te);
        (n.charAt(0) !== `-` && (n = `-` + n), (t = `data` + n));
      }
    }
    i = T;
  }
  return new i(r, t);
}
function te(e) {
  return `-` + e.toLowerCase();
}
function ne(e) {
  return e.charAt(1).toUpperCase();
}
var W, G, K;
function q() {
  return (q = e(() => {
    (E(), d(), (W = /[A-Z]/g), (G = /-[a-z]/g), (K = /^data[-\w.:]+$/i));
  }))();
}
var J, Y;
function X() {
  return (X = e(() => {
    (c(),
      A(),
      F(),
      L(),
      ee(),
      B(),
      H(),
      i(),
      q(),
      (J = s([k, P, R, z, V], `html`)),
      (Y = s([k, I, R, z, V], `svg`)));
  }))();
}
function re(e, t) {
  let n = e || ``,
    r = {},
    i = 0,
    a,
    o;
  for (; i < n.length; ) {
    Z.lastIndex = i;
    let e = Z.exec(n),
      t = n.slice(i, e ? e.index : n.length);
    (t &&
      (a
        ? a === `#`
          ? (r.id = t)
          : Array.isArray(r.className)
            ? r.className.push(t)
            : (r.className = [t])
        : (o = t),
      (i += t.length)),
      e && ((a = e[0]), i++));
  }
  return {
    type: `element`,
    tagName: o || t || `div`,
    properties: r,
    children: [],
  };
}
var Z;
function Q() {
  return (Q = e(() => {
    Z = /[#.]/g;
  }))();
}
function ie(e, t, n) {
  let r = n ? le(n) : void 0;
  function i(n, i, ...a) {
    let o;
    if (n == null) {
      o = { type: `root`, children: [] };
      let e = i;
      a.unshift(e);
    } else {
      o = re(n, t);
      let s = o.tagName.toLowerCase(),
        c = r ? r.get(s) : void 0;
      if (((o.tagName = c || s), ae(i))) a.unshift(i);
      else for (let [t, n] of Object.entries(i)) oe(e, o.properties, t, n);
    }
    for (let e of a) $(o.children, e);
    return (
      o.type === `element` &&
        o.tagName === `template` &&
        ((o.content = { type: `root`, children: o.children }),
        (o.children = [])),
      o
    );
  }
  return i;
}
function ae(e) {
  if (typeof e != `object` || !e || Array.isArray(e)) return !0;
  if (typeof e.type != `string`) return !1;
  let t = e,
    n = Object.keys(e);
  for (let e of n) {
    let n = t[e];
    if (n && typeof n == `object`) {
      if (!Array.isArray(n)) return !0;
      let e = n;
      for (let t of e)
        if (typeof t != `number` && typeof t != `string`) return !0;
    }
  }
  return !!(`children` in e && Array.isArray(e.children));
}
function oe(e, t, i, a) {
  let o = U(e, i),
    s;
  if (a != null) {
    if (typeof a == `number`) {
      if (Number.isNaN(a)) return;
      s = a;
    } else
      s =
        typeof a == `boolean`
          ? a
          : typeof a == `string`
            ? o.spaceSeparated
              ? n(a)
              : o.commaSeparated
                ? r(a)
                : o.commaOrSpaceSeparated
                  ? n(r(a).join(` `))
                  : se(o, o.property, a)
            : Array.isArray(a)
              ? [...a]
              : o.property === `style`
                ? ce(a)
                : String(a);
    if (Array.isArray(s)) {
      let e = [];
      for (let t of s) e.push(se(o, o.property, t));
      s = e;
    }
    (o.property === `className` &&
      Array.isArray(t.className) &&
      (s = t.className.concat(s)),
      (t[o.property] = s));
  }
}
function $(e, t) {
  if (t != null) {
    if (typeof t == `number` || typeof t == `string`)
      e.push({ type: `text`, value: String(t) });
    else if (Array.isArray(t)) for (let n of t) $(e, n);
    else if (typeof t == `object` && `type` in t)
      t.type === `root` ? $(e, t.children) : e.push(t);
    else throw Error("Expected node, nodes, or string, got `" + t + "`");
  }
}
function se(e, t, n) {
  if (typeof n == `string`) {
    if (e.number && n && !Number.isNaN(Number(n))) return Number(n);
    if ((e.boolean || e.overloadedBoolean) && (n === `` || l(n) === l(t)))
      return !0;
  }
  return n;
}
function ce(e) {
  let t = [];
  for (let [n, r] of Object.entries(e)) t.push([n, r].join(`: `));
  return t.join(`; `);
}
function le(e) {
  let t = new Map();
  for (let n of e) t.set(n.toLowerCase(), n);
  return t;
}
function ue() {
  return (ue = e(() => {
    (Q(), X());
  }))();
}
var de;
function fe() {
  return (fe = e(() => {
    de =
      `altGlyph.altGlyphDef.altGlyphItem.animateColor.animateMotion.animateTransform.clipPath.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.foreignObject.glyphRef.linearGradient.radialGradient.solidColor.textArea.textPath`.split(
        `.`,
      );
  }))();
}
var pe, me;
function he() {
  return (he = e(() => {
    (X(), ue(), fe(), (pe = ie(J, `div`)), (me = ie(Y, `g`, de)));
  }))();
}
export { X as a, q as c, J as i, he as n, Y as o, me as r, U as s, pe as t };
//# sourceMappingURL=lib-cf912d5fcfda.js.map
