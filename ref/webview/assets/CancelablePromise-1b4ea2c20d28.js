import { t as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t } from "./CompilerIntrinsics-6c455d02932c.js";
var n = e((e, n) => {
    ((n.path = `valdi_core/src/JsonSerializationRuntime`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.createRecursiveJsonSerializer =
        e.createJsonSerializer =
        e.JsonSchemaKind =
          void 0));
    var r = t().getValdiRuntime(),
      i;
    (function (e) {
      ((e[(e.String = 0)] = `String`),
        (e[(e.Number = 1)] = `Number`),
        (e[(e.Boolean = 2)] = `Boolean`),
        (e[(e.Array = 3)] = `Array`),
        (e[(e.Dictionary = 4)] = `Dictionary`),
        (e[(e.Object = 5)] = `Object`),
        (e[(e.Enum = 6)] = `Enum`),
        (e[(e.Union = 7)] = `Union`),
        (e[(e.Reference = 8)] = `Reference`),
        (e[(e.Null = 9)] = `Null`));
    })(i || (e.JsonSchemaKind = i = {}));
    function a(e, t) {
      return TypeError(`${e} expected ${t}`);
    }
    function o(e) {
      return typeof e == `object` && !!e && !Array.isArray(e);
    }
    function s(e, t) {
      let n = t instanceof Error ? t.message : `invalid JSON value`;
      r.isLoggingEnabled &&
        console.warn(`Resilient JSON decoding recovered at ${e}: ${n}`);
    }
    function c(e, t, n) {
      if ((s(t, n), !e.optional)) {
        switch (e.schema.kind) {
          case i.String:
            return ``;
          case i.Number:
            return 0;
          case i.Boolean:
            return !1;
          case i.Array:
            return [];
          case i.Dictionary:
            return {};
          case i.Enum:
            if (e.schema.unknownValue !== void 0) return e.schema.unknownValue;
            break;
          case i.Object:
        }
        throw n;
      }
    }
    function l(e, t, n, r) {
      let o = `${n}.${t.name}`,
        l = e[t.jsonName];
      if (l === null && (t.schema.nullable === !0 || t.schema.kind === i.Null))
        return null;
      if (l == null) {
        if (t.fallback !== void 0) return t.fallback === null ? null : [];
        if (t.optional) return;
        if (t.schema.kind === i.Array) return [];
        if (t.schema.kind === i.Dictionary) return {};
        if (t.resilient) return c(t, o, a(o, `a value`));
        throw a(o, `a value`);
      }
      try {
        return m(l, t.schema, o, t.resilient, r);
      } catch (e) {
        if (t.fallback !== void 0)
          return (s(o, e), t.fallback === null ? null : []);
        if (t.resilient) return c(t, o, e);
        throw e;
      }
    }
    function u(e, t, n, r, i) {
      if (!Array.isArray(e)) throw a(n, `an array`);
      let o = t.element;
      if (o === void 0) throw a(n, `an array element schema`);
      let c = [];
      for (let t = 0; t < e.length; t++) {
        let a = `${n}[${t}]`;
        try {
          c.push(m(e[t], o, a, !1, i));
        } catch (e) {
          if (!r) throw e;
          s(a, e);
        }
      }
      return c;
    }
    function d(e, t, n, r, i) {
      if (!o(e)) throw a(n, `an object`);
      let c = t.element;
      if (c === void 0) throw a(n, `a dictionary value schema`);
      let l = {},
        u = 0;
      for (let t of Object.keys(e)) {
        let a = `${n}[${u++}]`;
        try {
          l[t] = m(e[t], c, a, !1, i);
        } catch (e) {
          if (!r) throw e;
          s(a, e);
        }
      }
      return l;
    }
    function f(e, t, n, r) {
      if (!o(e)) throw a(n, `an object`);
      let i = t.fields;
      if (i === void 0) throw a(n, `an object schema`);
      let s = {};
      for (let t of i) {
        let i = l(e, t, n, r);
        (i !== void 0 || !t.optional) && (s[t.name] = i);
      }
      return s;
    }
    function p(e, t, n) {
      if (typeof e == `boolean` && t.values?.includes(e) === !0) return e;
      if (typeof e != `string` && typeof e != `number`)
        throw a(n, `an enum value`);
      if (t.values?.includes(e) === !0) return e;
      if (t.unknownValue !== void 0) return t.unknownValue;
      throw a(n, `a known enum value`);
    }
    function m(e, t, n, r, s) {
      if (e === null && t.nullable === !0) return null;
      switch (t.kind) {
        case i.Null:
          if (e !== null) throw a(n, `null`);
          return null;
        case i.String:
          if (typeof e != `string`) throw a(n, `a string`);
          return e;
        case i.Number:
          if (typeof e != `number` || !Number.isFinite(e))
            throw a(n, `a finite number`);
          return e;
        case i.Boolean:
          if (typeof e != `boolean`) throw a(n, `a boolean`);
          return e;
        case i.Array:
          return u(e, t, n, r, s);
        case i.Dictionary:
          return d(e, t, n, r, s);
        case i.Object:
          return f(e, t, n, s);
        case i.Enum:
          return p(e, t, n);
        case i.Reference: {
          let i = t.referenceId === void 0 ? void 0 : s?.get(t.referenceId);
          if (i === void 0) throw a(n, `a defined schema reference`);
          return m(e, i, n, r, s);
        }
        case i.Union:
          for (let i of t.variants ?? []) {
            if (t.discriminatorKey !== void 0) {
              let a = i.fields?.find((e) => e.name === t.discriminatorKey);
              if (!o(e) || !a?.schema.values?.includes(e[a.jsonName])) continue;
              return m(e, i, n, r, s);
            }
            try {
              return m(e, i, n, r, s);
            } catch (e) {
              if (!(e instanceof TypeError)) throw e;
            }
          }
          throw a(n, `a supported union value`);
      }
    }
    function h(e) {
      return {
        decode(t) {
          return m(t, e, e.name ?? `$`, !1, void 0);
        },
      };
    }
    e.createJsonSerializer = h;
    function g(e) {
      let t = new Map(),
        n = [e];
      for (; n.length > 0; ) {
        let e = n.pop();
        (e.schemaId !== void 0 && t.set(e.schemaId, e),
          n.push(
            ...(e.variants ?? []),
            ...(e.fields ?? []).map((e) => e.schema),
          ),
          e.element !== void 0 && n.push(e.element));
      }
      return {
        decode(n) {
          return m(n, e, e.name ?? `$`, !1, t);
        },
      };
    }
    e.createRecursiveJsonSerializer = g;
  }),
  r = e((e, t) => {
    ((t.path = `valdi_core/src/JsonSerialization`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.serializer = void 0));
    function n(e) {
      throw Error(
        `serializer<T>() requires the Valdi JSON serialization compiler transform`,
      );
    }
    e.serializer = n;
  }),
  i = e((e, t) => {
    ((t.path = `collaborative_editor/src/DocumentPersistenceTypes`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.DocumentUpdateSource =
        e.DocumentAccess =
        e.DocumentConnectionState =
        e.DocumentPersistenceErrorKind =
        e.DocumentLocalSaveState =
          void 0));
    var n;
    (function (e) {
      ((e[(e.Saved = 0)] = `Saved`),
        (e[(e.Saving = 1)] = `Saving`),
        (e[(e.Failed = 2)] = `Failed`));
    })(n || (e.DocumentLocalSaveState = n = {}));
    var r;
    (function (e) {
      ((e[(e.NotDownloaded = 0)] = `NotDownloaded`),
        (e[(e.Storage = 1)] = `Storage`),
        (e[(e.Recovery = 2)] = `Recovery`),
        (e[(e.UnsupportedSchema = 3)] = `UnsupportedSchema`),
        (e[(e.HostUnavailable = 4)] = `HostUnavailable`),
        (e[(e.Closed = 5)] = `Closed`));
    })(r || (e.DocumentPersistenceErrorKind = r = {}));
    var i;
    (function (e) {
      ((e[(e.Offline = 0)] = `Offline`),
        (e[(e.Unavailable = 1)] = `Unavailable`));
    })(i || (e.DocumentConnectionState = i = {}));
    var a;
    (function (e) {
      ((e[(e.View = 0)] = `View`), (e[(e.Edit = 1)] = `Edit`));
    })(a || (e.DocumentAccess = a = {}));
    var o;
    (function (e) {
      ((e[(e.Local = 0)] = `Local`),
        (e[(e.Remote = 1)] = `Remote`),
        (e[(e.AuthoritativeSnapshot = 2)] = `AuthoritativeSnapshot`),
        (e[(e.Acknowledgment = 3)] = `Acknowledgment`));
    })(o || (e.DocumentUpdateSource = o = {}));
  }),
  a = e((e, t) => {
    ((t.path = `collaborative_editor/src/DocumentPersistenceFailure`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getDocumentPersistenceError = e.DocumentPersistenceFailure = void 0));
    var n = i();
    e.DocumentPersistenceFailure = class extends Error {
      constructor(e) {
        (super(e.message),
          (this.detail = e),
          (this.name = `DocumentPersistenceFailure`));
      }
    };
    function r(e) {
      if (typeof e != `object` || !e) return;
      let t = e;
      if (t.name !== `DocumentPersistenceFailure`) return;
      let r = t.detail;
      if (typeof r == `object` && r && typeof r.message == `string`)
        switch (r.kind) {
          case n.DocumentPersistenceErrorKind.NotDownloaded:
          case n.DocumentPersistenceErrorKind.Storage:
          case n.DocumentPersistenceErrorKind.Recovery:
          case n.DocumentPersistenceErrorKind.UnsupportedSchema:
          case n.DocumentPersistenceErrorKind.HostUnavailable:
          case n.DocumentPersistenceErrorKind.Closed:
            return { kind: r.kind, message: r.message };
          default:
            return;
        }
    }
    e.getDocumentPersistenceError = r;
  }),
  o = e((e, t) => {
    ((t.path = `collaborative_editor/src/EditorDebugCapture`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.EditorDebugCapture =
        e.getEditorDebugCaptures =
        e.findEditorDebugCapture =
          void 0));
    var n = 300,
      r = new Set(),
      i = 0;
    function a(e) {
      let t;
      for (let n of r) n.getState().documentId === e && (t = n);
      return t;
    }
    e.findEditorDebugCapture = a;
    function o() {
      return Array.from(r);
    }
    ((e.getEditorDebugCaptures = o),
      (e.EditorDebugCapture = class {
        constructor(e) {
          ((this.sessionId = `editor-${Date.now().toString(36)}-${++i}`),
            (this.startedAt = Date.now()),
            (this.lines = []),
            (this.listeners = new Set()),
            (this.owners = 0),
            (this.getState = () => this.state),
            (this.subscribe = (e) => (
              this.listeners.add(e),
              () => this.listeners.delete(e)
            )),
            (this.state = Object.freeze({
              documentId: e,
              events: Object.freeze([]),
              eventCount: 0,
              byteCount: 0,
              closed: !1,
              error: void 0,
            })),
            r.add(this));
        }
        setDocumentId(e) {
          this.state.documentId !== e &&
            ((this.state = Object.freeze(
              Object.assign(Object.assign({}, this.state), { documentId: e }),
            )),
            this.notify());
        }
        record(e, t, n) {
          try {
            let r = typeof n == `function` ? n() : n,
              i = Date.now(),
              a = JSON.stringify(
                {
                  id: this.lines.length + 1,
                  timestamp: new Date(i).toISOString(),
                  elapsedMs: i - this.startedAt,
                  category: e,
                  name: t,
                  data: r,
                },
                (e, t) =>
                  t instanceof ArrayBuffer
                    ? s(new Uint8Array(t))
                    : ArrayBuffer.isView(t)
                      ? s(new Uint8Array(t.buffer, t.byteOffset, t.byteLength))
                      : t instanceof Error
                        ? { name: t.name, message: t.message, stack: t.stack }
                        : typeof t == `bigint`
                          ? { bigint: t.toString() }
                          : typeof t == `number` && !Number.isFinite(t)
                            ? { number: String(t) }
                            : t,
              ),
              o = c(JSON.parse(a));
            (this.lines.push(a),
              (this.state = Object.freeze(
                Object.assign(Object.assign({}, this.state), {
                  events: Object.freeze([...this.state.events, o].slice(-300)),
                  eventCount: this.lines.length,
                  byteCount: this.state.byteCount + l(a) + 1,
                }),
              )),
              this.notify());
          } catch {
            this.markIncomplete(`Some debug data could not be recorded.`);
          }
        }
        markIncomplete(e) {
          this.state.error !== e &&
            ((this.state = Object.freeze(
              Object.assign(Object.assign({}, this.state), { error: e }),
            )),
            this.notify());
        }
        retain() {
          ((this.owners += 1),
            this.state.closed &&
              ((this.state = Object.freeze(
                Object.assign(Object.assign({}, this.state), { closed: !1 }),
              )),
              this.notify()));
          let e = !1;
          return () => {
            e || ((e = !0), --this.owners === 0 && this.close());
          };
        }
        close() {
          this.state.closed ||
            ((this.state = Object.freeze(
              Object.assign(Object.assign({}, this.state), { closed: !0 }),
            )),
            this.notify());
        }
        readEvents(e) {
          let t = Math.max(0, Math.min(this.lines.length, e - 1));
          return this.lines
            .slice(Math.max(0, t - n), t)
            .map((e) => c(JSON.parse(e)));
        }
        exportJSONL() {
          return [
            JSON.stringify({
              format: `multiplayer-note-debug`,
              version: 1,
              sessionId: this.sessionId,
              documentId: this.state.documentId,
              startedAt: new Date(this.startedAt).toISOString(),
              eventCount: this.state.eventCount,
              byteCount: this.state.byteCount,
              closed: this.state.closed,
              incomplete: this.state.error !== void 0,
              error: this.state.error,
            }),
            ...this.lines,
            ``,
          ].join(`
`);
        }
        notify() {
          for (let e of this.listeners)
            try {
              e();
            } catch {}
        }
      }));
    function s(e) {
      return { type: `Uint8Array`, data: Array.from(e) };
    }
    function c(e) {
      if (typeof e == `object` && e) {
        for (let t of Object.values(e)) c(t);
        Object.freeze(e);
      }
      return e;
    }
    function l(e) {
      let t = 0;
      for (let n of e) {
        let e = n.charCodeAt(0);
        t += n.length > 1 ? 4 : e <= 127 ? 1 : e <= 2047 ? 2 : 3;
      }
      return t;
    }
  }),
  s = e((e, t) => {
    ((t.path = `collaborative_editor/src/EditorTypes`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.EditorOpenStatus =
        e.EditorEventKind =
        e.EditorInitialStateKind =
        e.EditorChangeOrigin =
        e.EditorSnapshotStatus =
        e.EditorResultStatus =
        e.EditorErrorCode =
        e.EditorListStyle =
        e.EditorBlockStyle =
        e.EditorInputAction =
        e.EditorOperationKind =
        e.IndentDelta =
        e.EditorReplacementKind =
        e.EditorAffinity =
        e.TableCellAlignment =
        e.DocumentMarkType =
        e.DocumentNodeType =
        e.YjsUpdateEncoding =
        e.EditorSchema =
          void 0));
    var n;
    (function (e) {
      e[(e.WRITING_BLOCKS_V1 = 0)] = `WRITING_BLOCKS_V1`;
    })(n || (e.EditorSchema = n = {}));
    var r;
    (function (e) {
      e[(e.V1 = 0)] = `V1`;
    })(r || (e.YjsUpdateEncoding = r = {}));
    var i;
    (function (e) {
      ((e.DOC = `doc`),
        (e.PARAGRAPH = `paragraph`),
        (e.HEADING = `heading`),
        (e.BLOCKQUOTE = `blockquote`),
        (e.LIST = `list`),
        (e.BULLET_LIST = `bullet_list`),
        (e.ORDERED_LIST = `ordered_list`),
        (e.REGULAR_LIST_ITEM = `regular_list_item`),
        (e.LIST_ITEM = `list_item`),
        (e.TASK_LIST_ITEM = `task_list_item`),
        (e.CODE_BLOCK = `code_block`),
        (e.HORIZONTAL_RULE = `horizontal_rule`),
        (e.HARD_BREAK = `hard_break`),
        (e.WRITING_BLOCK_IMAGE = `writing_block_image`),
        (e.TABLE = `table`),
        (e.TABLE_ROW = `table_row`),
        (e.TABLE_CELL = `table_cell`),
        (e.TEXT = `text`));
    })(i || (e.DocumentNodeType = i = {}));
    var a;
    (function (e) {
      ((e.STRONG = `strong`),
        (e.BOLD = `bold`),
        (e.EM = `em`),
        (e.ITALIC = `italic`),
        (e.CODE = `code`),
        (e.STRIKETHROUGH = `strikethrough`),
        (e.LINK = `link`));
    })(a || (e.DocumentMarkType = a = {}));
    var o;
    (function (e) {
      ((e.LEFT = `left`), (e.CENTER = `center`), (e.RIGHT = `right`));
    })(o || (e.TableCellAlignment = o = {}));
    var s;
    (function (e) {
      ((e[(e.BACKWARD = 0)] = `BACKWARD`), (e[(e.FORWARD = 1)] = `FORWARD`));
    })(s || (e.EditorAffinity = s = {}));
    var c;
    (function (e) {
      ((e[(e.TEXT = 0)] = `TEXT`),
        (e[(e.SLICE = 1)] = `SLICE`),
        (e[(e.PARAGRAPH_BREAK = 2)] = `PARAGRAPH_BREAK`),
        (e[(e.LINE_BREAK = 3)] = `LINE_BREAK`),
        (e[(e.EMPTY = 4)] = `EMPTY`));
    })(c || (e.EditorReplacementKind = c = {}));
    var l;
    (function (e) {
      ((e[(e.OUTDENT = -1)] = `OUTDENT`), (e[(e.INDENT = 1)] = `INDENT`));
    })(l || (e.IndentDelta = l = {}));
    var u;
    (function (e) {
      ((e[(e.REPLACE_RANGE = 0)] = `REPLACE_RANGE`),
        (e[(e.SET_MARK = 1)] = `SET_MARK`),
        (e[(e.SET_BLOCK_TYPE = 2)] = `SET_BLOCK_TYPE`),
        (e[(e.SET_LIST = 3)] = `SET_LIST`),
        (e[(e.INDENT = 4)] = `INDENT`),
        (e[(e.SET_CHECKED = 5)] = `SET_CHECKED`),
        (e[(e.SET_NODE_ATTRIBUTES = 6)] = `SET_NODE_ATTRIBUTES`),
        (e[(e.INSERT_SLICE = 7)] = `INSERT_SLICE`),
        (e[(e.REMOVE_NODE = 8)] = `REMOVE_NODE`),
        (e[(e.REPLACE_AROUND = 9)] = `REPLACE_AROUND`),
        (e[(e.PASTE = 10)] = `PASTE`),
        (e[(e.INPUT = 11)] = `INPUT`),
        (e[(e.SET_DOCUMENT_THEME = 12)] = `SET_DOCUMENT_THEME`));
    })(u || (e.EditorOperationKind = u = {}));
    var d;
    (function (e) {
      ((e[(e.REPLACE_TEXT = 0)] = `REPLACE_TEXT`),
        (e[(e.PARAGRAPH_BREAK = 1)] = `PARAGRAPH_BREAK`),
        (e[(e.LINE_BREAK = 2)] = `LINE_BREAK`),
        (e[(e.DELETE_BACKWARD = 3)] = `DELETE_BACKWARD`),
        (e[(e.DELETE_FORWARD = 4)] = `DELETE_FORWARD`),
        (e[(e.TOGGLE_MARK = 5)] = `TOGGLE_MARK`),
        (e[(e.TOGGLE_BLOCK = 6)] = `TOGGLE_BLOCK`),
        (e[(e.TOGGLE_LIST = 7)] = `TOGGLE_LIST`),
        (e[(e.INSERT_DIVIDER = 8)] = `INSERT_DIVIDER`),
        (e[(e.TOGGLE_CHECKED = 9)] = `TOGGLE_CHECKED`),
        (e[(e.INDENT = 10)] = `INDENT`),
        (e[(e.OUTDENT = 11)] = `OUTDENT`),
        (e[(e.TAB = 12)] = `TAB`),
        (e[(e.TEXT_TRANSACTION = 13)] = `TEXT_TRANSACTION`));
    })(d || (e.EditorInputAction = d = {}));
    var f;
    (function (e) {
      ((e[(e.PARAGRAPH = 0)] = `PARAGRAPH`),
        (e[(e.HEADING_1 = 1)] = `HEADING_1`),
        (e[(e.HEADING_2 = 2)] = `HEADING_2`),
        (e[(e.HEADING_3 = 3)] = `HEADING_3`),
        (e[(e.HEADING_4 = 4)] = `HEADING_4`),
        (e[(e.HEADING_5 = 5)] = `HEADING_5`),
        (e[(e.HEADING_6 = 6)] = `HEADING_6`));
    })(f || (e.EditorBlockStyle = f = {}));
    var p;
    (function (e) {
      ((e[(e.BULLET = 0)] = `BULLET`),
        (e[(e.NUMBERED = 1)] = `NUMBERED`),
        (e[(e.CHECKLIST = 2)] = `CHECKLIST`));
    })(p || (e.EditorListStyle = p = {}));
    var m;
    (function (e) {
      ((e[(e.STALE_REVISION = 0)] = `STALE_REVISION`),
        (e[(e.INVALID_OPERATION = 1)] = `INVALID_OPERATION`),
        (e[(e.UNSUPPORTED_SCHEMA = 2)] = `UNSUPPORTED_SCHEMA`),
        (e[(e.INVALID_UPDATE = 3)] = `INVALID_UPDATE`),
        (e[(e.CLOSED = 4)] = `CLOSED`),
        (e[(e.INVALID_ANCHOR = 5)] = `INVALID_ANCHOR`),
        (e[(e.INTERNAL_ERROR = 6)] = `INTERNAL_ERROR`),
        (e[(e.INVALID_PRESENCE = 7)] = `INVALID_PRESENCE`),
        (e[(e.UNSUPPORTED_MARKDOWN = 9)] = `UNSUPPORTED_MARKDOWN`));
    })(m || (e.EditorErrorCode = m = {}));
    var h;
    (function (e) {
      ((e[(e.APPLIED = 0)] = `APPLIED`),
        (e[(e.NO_CHANGE = 1)] = `NO_CHANGE`),
        (e[(e.REJECTED = 2)] = `REJECTED`));
    })(h || (e.EditorResultStatus = h = {}));
    var g;
    (function (e) {
      ((e[(e.EDITABLE = 0)] = `EDITABLE`),
        (e[(e.UNSUPPORTED_SCHEMA = 1)] = `UNSUPPORTED_SCHEMA`));
    })(g || (e.EditorSnapshotStatus = g = {}));
    var _;
    (function (e) {
      ((e[(e.LOCAL = 0)] = `LOCAL`),
        (e[(e.REMOTE = 1)] = `REMOTE`),
        (e[(e.HISTORY = 2)] = `HISTORY`));
    })(_ || (e.EditorChangeOrigin = _ = {}));
    var v;
    (function (e) {
      ((e[(e.EMPTY = 0)] = `EMPTY`), (e[(e.UPDATE = 1)] = `UPDATE`));
    })(v || (e.EditorInitialStateKind = v = {}));
    var y;
    (function (e) {
      ((e[(e.CHANGE = 0)] = `CHANGE`),
        (e[(e.PRESENCE_CHANGE = 1)] = `PRESENCE_CHANGE`),
        (e[(e.FAILED = 2)] = `FAILED`),
        (e[(e.PERSISTENCE = 3)] = `PERSISTENCE`),
        (e[(e.SYNCHRONIZATION = 4)] = `SYNCHRONIZATION`));
    })(y || (e.EditorEventKind = y = {}));
    var b;
    (function (e) {
      ((e[(e.OPENED = 0)] = `OPENED`),
        (e[(e.UNSUPPORTED_SCHEMA = 1)] = `UNSUPPORTED_SCHEMA`),
        (e[(e.INVALID_INITIAL_STATE = 2)] = `INVALID_INITIAL_STATE`));
    })(b || (e.EditorOpenStatus = b = {}));
  }),
  c = e((e, t) => {
    ((t.path = `collaborative_editor/src/storage/DocumentStorage`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.DocumentStoreQueue =
        e.nextDocumentSequence =
        e.requireCheckpointSequence =
        e.requireStoredDocument =
        e.requireDocumentStorageState =
        e.requireStoreGeneration =
        e.requireDocumentSchema =
        e.requireDocumentSource =
        e.requireDocumentAccess =
        e.copyDocumentBytes =
        e.documentStoreName =
          void 0));
    var n = s(),
      r = i();
    function a(e) {
      if (e.userId.trim() === `` || e.accountId.trim() === ``)
        throw Error(
          `Document storage requires an authenticated user and account.`,
        );
      return `collaborative-documents-v1-${encodeURIComponent(JSON.stringify([e.userId, e.accountId]))}`;
    }
    e.documentStoreName = a;
    function o(e) {
      return new Uint8Array(e).buffer;
    }
    e.copyDocumentBytes = o;
    function c(e) {
      if (e !== r.DocumentAccess.View && e !== r.DocumentAccess.Edit)
        throw Error(`Document access has an unsupported value.`);
    }
    e.requireDocumentAccess = c;
    function l(e) {
      if (
        e !== r.DocumentUpdateSource.Local &&
        e !== r.DocumentUpdateSource.Remote &&
        e !== r.DocumentUpdateSource.AuthoritativeSnapshot &&
        e !== r.DocumentUpdateSource.Acknowledgment
      )
        throw Error(`Document update source has an unsupported value.`);
    }
    e.requireDocumentSource = l;
    function u(e) {
      if (e !== n.EditorSchema.WRITING_BLOCKS_V1)
        throw Error(`Stored document has an unsupported schema.`);
    }
    e.requireDocumentSchema = u;
    function d(e) {
      if (!Number.isSafeInteger(e) || e < 1)
        throw Error(`Document storage contains an invalid account generation.`);
    }
    e.requireStoreGeneration = d;
    function f(e) {
      if (
        !Number.isSafeInteger(e.checkpointVersion) ||
        e.checkpointVersion < 1 ||
        !Number.isSafeInteger(e.checkpointSequence) ||
        e.checkpointSequence < 0 ||
        !Number.isSafeInteger(e.headSequence) ||
        e.headSequence < e.checkpointSequence ||
        typeof e.hasLocalEdits != `boolean`
      )
        throw Error(`Stored document recovery data is inconsistent.`);
      return e;
    }
    e.requireDocumentStorageState = f;
    function p(e) {
      if (
        (c(e.access),
        u(e.schema),
        f(e),
        typeof e.documentId != `string` ||
          !(e.checkpoint instanceof Uint8Array) ||
          !(e.authoritativeCheckpoint instanceof Uint8Array) ||
          (e.pendingLocalUpdate !== void 0 &&
            !(e.pendingLocalUpdate instanceof Uint8Array)) ||
          (e.savedSnapshot !== void 0 &&
            !(e.savedSnapshot instanceof Uint8Array)) ||
          (e.pendingLocalUpdate === void 0) != (e.savedSnapshot === void 0) ||
          e.journal.length !== e.headSequence - e.checkpointSequence)
      )
        throw Error(`Stored document recovery data is inconsistent.`);
      for (let t = 0; t < e.journal.length; t++) {
        let n = e.journal[t];
        if (
          (l(n.source),
          n.sequence !== e.checkpointSequence + t + 1 ||
            !(n.bytes instanceof Uint8Array) ||
            (n.source === r.DocumentUpdateSource.Local && !e.hasLocalEdits))
        )
          throw Error(`Stored document update journal is incomplete.`);
      }
      return e;
    }
    e.requireStoredDocument = p;
    function m(e, t) {
      if (
        !Number.isSafeInteger(t) ||
        t < e.checkpointSequence ||
        t > e.headSequence
      )
        throw Error(
          `A document checkpoint must cover an existing journal prefix.`,
        );
    }
    e.requireCheckpointSequence = m;
    function h(e) {
      let t = e + 1;
      if (!Number.isSafeInteger(t))
        throw Error(`Document storage sequence is exhausted.`);
      return t;
    }
    e.nextDocumentSequence = h;
    var g;
    ((function (e) {
      ((e[(e.Open = 0)] = `Open`),
        (e[(e.Closing = 1)] = `Closing`),
        (e[(e.Clearing = 2)] = `Clearing`));
    })((g ||= {})),
      (e.DocumentStoreQueue = class {
        constructor() {
          ((this.pending = Promise.resolve()), (this.state = g.Open));
        }
        run(e) {
          if (this.state !== g.Open)
            return Promise.reject(Error(`Document store has been closed.`));
          let t = this.pending.then(e);
          return (
            (this.pending = t.then(
              () => void 0,
              (e) => {
                this.failure = this.failure ?? e;
              },
            )),
            t
          );
        }
        flush() {
          if (this.state !== g.Open)
            return Promise.reject(Error(`Document store has been closed.`));
          let e = this.pending.then(() => {
            let e = this.failure;
            if (((this.failure = void 0), e !== void 0)) throw e;
          });
          return (
            (this.pending = e.then(
              () => void 0,
              () => void 0,
            )),
            e
          );
        }
        close(e) {
          return this.stop(g.Closing, e);
        }
        clear(e) {
          return this.stop(g.Clearing, e);
        }
        stop(e, t) {
          return this.shutdown === void 0
            ? ((this.state = e),
              (this.shutdown = this.pending.then(t)),
              this.shutdown)
            : this.state !== e && e !== g.Closing
              ? Promise.reject(
                  Error(`Document store has already started closing.`),
                )
              : this.shutdown;
        }
      }));
  }),
  l = e((e, t) => {
    ((t.path = `valdi_core/src/CancelablePromise`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.PromiseCanceler = e.promiseToCancelablePromise = void 0));
    function n(e, t) {
      return { cancel: t, then: (t, n) => e.then(t, n) };
    }
    ((e.promiseToCancelablePromise = n),
      (e.PromiseCanceler = class {
        get canceled() {
          return this._canceled === !0;
        }
        constructor() {}
        onCancel(e) {
          if (this._canceled) {
            e();
            return;
          }
          this._onCancels
            ? Array.isArray(this._onCancels)
              ? this._onCancels.push(e)
              : (this._onCancels = [this._onCancels, e])
            : (this._onCancels = e);
        }
        cancel() {
          if (!this._canceled) {
            this._canceled = !0;
            let e = this._onCancels;
            if (!e) return;
            if (((this._onCancels = void 0), Array.isArray(e)))
              for (let t of e) t();
            else e();
          }
        }
        clear() {
          this._onCancels = void 0;
        }
        toCancelablePromise(e) {
          let t = e;
          return ((t.cancel = this.cancel.bind(this)), t);
        }
      }));
  });
export { a, n as c, o as i, c as n, i as o, s as r, r as s, l as t };
//# sourceMappingURL=CancelablePromise-1b4ea2c20d28.js.map
