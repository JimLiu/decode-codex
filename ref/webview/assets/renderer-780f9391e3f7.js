import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  a as t,
  c as n,
  d as r,
  s as i,
  t as a,
} from "./xterm-display-helpers-7a5eb92e7007.js";
var o;
function s() {
  return (s = e(() => {
    o = class {
      terminal;
      onChange = null;
      pending = ``;
      active = !1;
      promptSeen = !1;
      confirmed = !1;
      outputPending = !1;
      timeout;
      subscriptions;
      constructor(e) {
        ((this.terminal = e),
          (this.subscriptions = [
            e.parser.registerOscHandler(
              133,
              (e) => (
                (e === `A` || e === `C` || e.startsWith(`D`)) &&
                  (this.reset(), (this.promptSeen = e === `A`)),
                !1
              ),
            ),
            ...[`h`, `l`].map((t) =>
              e.parser.registerCsiHandler({ prefix: `?`, final: t }, (e) => {
                if (e.includes(2004)) {
                  let e = this.promptSeen;
                  (this.reset(),
                    (this.promptSeen = t === `h` && e),
                    (this.active = this.promptSeen));
                }
                return !1;
              }),
            ),
            e.onWriteParsed(() => {
              ((this.outputPending = !1), this.onChange?.());
            }),
            e.onResize(() => this.reset()),
            e.onScroll(() => this.onChange?.()),
          ]));
      }
      get text() {
        let e = this.terminal.buffer.active;
        return !this.active ||
          !this.confirmed ||
          this.outputPending ||
          this.pending.length === 0 ||
          !this.terminal.modes.bracketedPasteMode ||
          e.type !== `normal` ||
          e.viewportY !== e.baseY ||
          e.cursorX + this.pending.length >= this.terminal.cols ||
          e.getLine(e.baseY + e.cursorY)?.translateToString(!0, e.cursorX)
          ? null
          : this.pending;
      }
      handleInput(e) {
        if (!/^[\x20-\x7e]$/.test(e) || this.pending.length >= 128) {
          this.reset();
          return;
        }
        this.active &&
          this.terminal.buffer.active.type === `normal` &&
          ((this.pending += e),
          clearTimeout(this.timeout),
          (this.timeout = setTimeout(() => this.reset(), 5e3)),
          this.outputPending || this.onChange?.());
      }
      handleOutput(e) {
        e.length !== 0 &&
          (this.pending.startsWith(e)
            ? ((this.pending = this.pending.slice(e.length)),
              (this.confirmed = !0),
              this.pending.length === 0 && clearTimeout(this.timeout))
            : (this.pending.length > 0 || this.confirmed) && this.reset(),
          (this.outputPending = !0));
      }
      reset() {
        (clearTimeout(this.timeout),
          (this.pending = ``),
          (this.active = !1),
          (this.promptSeen = !1),
          (this.confirmed = !1),
          this.onChange?.());
      }
      dispose() {
        this.reset();
        for (let e of this.subscriptions) e.dispose();
        this.onChange = null;
      }
    };
  }))();
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = r()),
      s(),
      n(),
      t(),
      (l = class {
        alternateScreenMode;
        terminal;
        ready = Promise.resolve();
        isReady = !0;
        isReplayingInitLog = !1;
        isRestoringAlternateScreen;
        onOutput = null;
        writer;
        finishReady = null;
        queuedOutput = [];
        restoreAlternateScreen;
        isReplacingInitLog = !1;
        disposed = !1;
        inputPreview = null;
        inputPreviewDecoration = null;
        removeInputPreview = null;
        constructor(e, t) {
          ((this.alternateScreenMode = t),
            (this.terminal = new c.Terminal({
              allowTransparency: !0,
              allowProposedApi: !0,
              cursorStyle: `bar`,
              cursorBlink: !0,
              letterSpacing: 0,
              lineHeight: 1.2,
              ...e,
            })),
            (this.writer = a(this.terminal)),
            (this.restoreAlternateScreen = t != null),
            (this.isRestoringAlternateScreen = this.restoreAlternateScreen));
        }
        setInputPreviewEnabled(e) {
          e && this.inputPreview == null
            ? ((this.inputPreview = new o(this.terminal)),
              (this.inputPreview.onChange = () => this.renderInputPreview()))
            : e || (this.inputPreview?.dispose(), (this.inputPreview = null));
        }
        handleInput(e) {
          this.isReady && this.inputPreview?.handleInput(e);
        }
        resetInputPreview() {
          this.inputPreview?.reset();
        }
        renderInputPreview() {
          if (this.inputPreview?.text == null) {
            (this.removeInputPreview?.(),
              (this.removeInputPreview = null),
              (this.inputPreviewDecoration = null),
              this.terminal.element?.style.removeProperty(
                `--terminal-input-preview-offset`,
              ));
            return;
          }
          if (this.inputPreviewDecoration != null) {
            this.updateInputPreview();
            return;
          }
          let e = this.terminal.registerMarker(0);
          if (e == null) return;
          let t = this.terminal.registerDecoration({
            marker: e,
            width: this.terminal.cols,
            layer: `top`,
          });
          ((this.inputPreviewDecoration = t ?? null),
            t?.onRender((e) => {
              (e.classList.add(
                `pointer-events-none`,
                `select-none`,
                `whitespace-pre`,
                `text-secondary`,
              ),
                e.setAttribute(`aria-hidden`, `true`),
                this.updateInputPreview());
            }),
            (this.removeInputPreview = () => {
              (t?.dispose(), e.dispose());
            }));
        }
        updateInputPreview() {
          let e = this.inputPreviewDecoration?.element,
            t = this.inputPreview?.text;
          if (e != null && t != null) {
            let n = parseFloat(e.style.width) / this.terminal.cols;
            ((e.textContent = t),
              (e.style.textIndent = `${this.terminal.buffer.active.cursorX * n}px`),
              (e.style.fontFamily = this.terminal.options.fontFamily ?? ``),
              (e.style.fontSize = `${this.terminal.options.fontSize}px`),
              (e.style.letterSpacing =
                this.terminal.element?.querySelector(`.xterm-rows`)?.style
                  .letterSpacing ?? ``),
              (e.style.lineHeight = e.style.height),
              this.terminal.element?.style.setProperty(
                `--terminal-input-preview-offset`,
                `${t.length * n}px`,
              ));
          }
        }
        write(e) {
          if (!this.disposed) {
            if (this.isReplacingInitLog) {
              this.queuedOutput.push(e);
              return;
            }
            (this.inputPreview?.handleOutput(e),
              this.writer.write(e),
              this.onOutput?.());
          }
        }
        replaceOutput(e) {
          if (this.disposed) return;
          (this.finishReady?.(),
            this.resetInputPreview(),
            (this.ready = new Promise((e) => {
              this.finishReady = e;
            })),
            (this.isReady = !1));
          let t = this.restoreAlternateScreen;
          ((this.restoreAlternateScreen = !1),
            (this.isRestoringAlternateScreen = t),
            (this.isReplacingInitLog = !0),
            (this.queuedOutput.length = 0),
            this.writer.replaceOutput(
              t ? `\u001b[?${this.alternateScreenMode ?? 1049}h${e}` : e,
              () => {
                ((this.isReplacingInitLog = !1),
                  (this.isReplayingInitLog = !1),
                  (this.isRestoringAlternateScreen = !1),
                  (this.isReady = !0),
                  this.resetInputPreview());
                for (let e of this.queuedOutput.splice(0)) this.write(e);
                (this.onOutput?.(),
                  this.finishReady?.(),
                  (this.finishReady = null));
              },
              () => {
                this.isReplayingInitLog = !0;
              },
            ));
        }
        getRenderedOutput() {
          return this.isReady ? i(this.terminal) : null;
        }
        dispose() {
          this.disposed ||
            ((this.disposed = !0),
            (this.isReady = !1),
            (this.onOutput = null),
            this.setInputPreviewEnabled(!1),
            (this.queuedOutput.length = 0),
            this.writer.dispose(),
            this.terminal.dispose(),
            this.finishReady?.(),
            (this.finishReady = null));
        }
      }));
  }))();
}
export { u as n, l as t };
//# sourceMappingURL=renderer-780f9391e3f7.js.map
