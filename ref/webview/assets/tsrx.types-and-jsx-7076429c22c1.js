import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((t = {
      patterns: [
        { include: `#comment` },
        { include: `#type-string` },
        { include: `#numeric-literal` },
        { include: `#type-primitive` },
        { include: `#type-builtin-literals` },
        { include: `#type-parameters` },
        { include: `#type-tuple` },
        { include: `#type-object` },
        { include: `#type-operators` },
        { include: `#type-conditional` },
        { include: `#type-fn-type-parameters` },
        { include: `#type-paren-or-function-parameters` },
        { include: `#type-function-return-type` },
        {
          match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(readonly)(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))\\s*`,
          captures: { 1: { name: `storage.modifier.js` } },
        },
        { include: `#type-name` },
      ],
    }),
      (n = {
        patterns: [
          { include: `#qstring-single` },
          { include: `#qstring-double` },
          { include: `#template` },
        ],
      }),
      (r = {
        patterns: [
          { include: `#template-call` },
          {
            contentName: `string.template.js`,
            begin: "([_$[:alpha:]][_$[:alnum:]]*)?(`)",
            beginCaptures: {
              1: { name: `entity.name.function.tagged-template.js` },
              2: {
                name: `string.template.js punctuation.definition.string.template.begin.js`,
              },
            },
            end: "`",
            endCaptures: {
              0: {
                name: `string.template.js punctuation.definition.string.template.end.js`,
              },
            },
            patterns: [
              { include: `#template-substitution-element` },
              { include: `#string-character-escape` },
            ],
          },
        ],
      }),
      (i = {
        patterns: [
          {
            name: `string.regexp.js`,
            begin: `(?<!\\+\\+|--|})(?<=[=(:,\\[?+!]|^return|[^\\._$[:alnum:]]return|^case|[^\\._$[:alnum:]]case|=>|&&|\\|\\||\\*\\/)\\s*(\\/)(?![\\/*])(?=(?:[^\\/\\\\\\[\\()]|\\\\.|\\[([^\\]\\\\]|\\\\.)+\\]|\\(([^\\)\\\\]|\\\\.)+\\))+\\/([dgimsuvy]+|(?![\\/\\*])|(?=\\/\\*))(?!\\s*[a-zA-Z0-9_$]))`,
            beginCaptures: {
              1: { name: `punctuation.definition.string.begin.js` },
            },
            end: `(/)([dgimsuvy]*)`,
            endCaptures: {
              1: { name: `punctuation.definition.string.end.js` },
              2: { name: `keyword.other.js` },
            },
            patterns: [{ include: `#regexp` }],
          },
          {
            name: `string.regexp.js`,
            begin: `((?<![_$[:alnum:])\\]]|\\+\\+|--|}|\\*\\/)|((?<=^return|[^\\._$[:alnum:]]return|^case|[^\\._$[:alnum:]]case))\\s*)\\/(?![\\/*])(?=(?:[^\\/\\\\\\[]|\\\\.|\\[([^\\]\\\\]|\\\\.)*\\])+\\/([dgimsuvy]+|(?![\\/\\*])|(?=\\/\\*))(?!\\s*[a-zA-Z0-9_$]))`,
            beginCaptures: {
              0: { name: `punctuation.definition.string.begin.js` },
            },
            end: `(/)([dgimsuvy]*)`,
            endCaptures: {
              1: { name: `punctuation.definition.string.end.js` },
              2: { name: `keyword.other.js` },
            },
            patterns: [{ include: `#regexp` }],
          },
        ],
      }),
      (a = {
        patterns: [
          { name: `keyword.control.anchor.regexp`, match: `\\\\[bB]|\\^|\\$` },
          {
            match: `\\\\[1-9]\\d*|\\\\k<([a-zA-Z_$][\\w$]*)>`,
            captures: {
              0: { name: `keyword.other.back-reference.regexp` },
              1: { name: `variable.other.regexp` },
            },
          },
          {
            name: `keyword.operator.quantifier.regexp`,
            match: `[?+*]|\\{(\\d+,\\d+|\\d+,|,\\d+|\\d+)\\}\\??`,
          },
          { name: `keyword.operator.or.regexp`, match: `\\|` },
          {
            name: `meta.group.assertion.regexp`,
            begin: `(\\()((\\?=)|(\\?!)|(\\?<=)|(\\?<!))`,
            beginCaptures: {
              1: { name: `punctuation.definition.group.regexp` },
              2: { name: `punctuation.definition.group.assertion.regexp` },
              3: { name: `meta.assertion.look-ahead.regexp` },
              4: { name: `meta.assertion.negative-look-ahead.regexp` },
              5: { name: `meta.assertion.look-behind.regexp` },
              6: { name: `meta.assertion.negative-look-behind.regexp` },
            },
            end: `(\\))`,
            endCaptures: { 1: { name: `punctuation.definition.group.regexp` } },
            patterns: [{ include: `#regexp` }],
          },
          {
            name: `meta.group.regexp`,
            begin: `\\((?:(\\?:)|(?:\\?<([a-zA-Z_$][\\w$]*)>))?`,
            beginCaptures: {
              0: { name: `punctuation.definition.group.regexp` },
              1: { name: `punctuation.definition.group.no-capture.regexp` },
              2: { name: `variable.other.regexp` },
            },
            end: `\\)`,
            endCaptures: { 0: { name: `punctuation.definition.group.regexp` } },
            patterns: [{ include: `#regexp` }],
          },
          {
            name: `constant.other.character-class.set.regexp`,
            begin: `(\\[)(\\^)?`,
            beginCaptures: {
              1: { name: `punctuation.definition.character-class.regexp` },
              2: { name: `keyword.operator.negation.regexp` },
            },
            end: `(\\])`,
            endCaptures: {
              1: { name: `punctuation.definition.character-class.regexp` },
            },
            patterns: [
              {
                name: `constant.other.character-class.range.regexp`,
                match: `(?:.|(\\\\(?:[0-7]{3}|x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4}))|(\\\\c[A-Z])|(\\\\.))\\-(?:[^\\]\\\\]|(\\\\(?:[0-7]{3}|x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4}))|(\\\\c[A-Z])|(\\\\.))`,
                captures: {
                  1: { name: `constant.character.numeric.regexp` },
                  2: { name: `constant.character.control.regexp` },
                  3: { name: `constant.character.escape.backslash.regexp` },
                  4: { name: `constant.character.numeric.regexp` },
                  5: { name: `constant.character.control.regexp` },
                  6: { name: `constant.character.escape.backslash.regexp` },
                },
              },
              { include: `#regex-character-class` },
            ],
          },
          { include: `#regex-character-class` },
        ],
      }),
      (o = {
        patterns: [
          {
            name: `comment.block.documentation.js`,
            begin: `/\\*\\*(?!/)`,
            beginCaptures: { 0: { name: `punctuation.definition.comment.js` } },
            end: `\\*/`,
            endCaptures: { 0: { name: `punctuation.definition.comment.js` } },
            patterns: [{ include: `#docblock` }],
          },
          {
            name: `comment.block.js`,
            begin: `(/\\*)(?:\\s*((@)internal)(?=\\s|(\\*/)))?`,
            beginCaptures: {
              1: { name: `punctuation.definition.comment.js` },
              2: { name: `storage.type.internaldeclaration.js` },
              3: { name: `punctuation.decorator.internaldeclaration.js` },
            },
            end: `\\*/`,
            endCaptures: { 0: { name: `punctuation.definition.comment.js` } },
          },
          {
            begin: `(^[ \\t]+)?((//)(?:\\s*((@)internal)(?=\\s|$))?)`,
            beginCaptures: {
              1: { name: `punctuation.whitespace.comment.leading.js` },
              2: { name: `comment.line.double-slash.js` },
              3: { name: `punctuation.definition.comment.js` },
              4: { name: `storage.type.internaldeclaration.js` },
              5: { name: `punctuation.decorator.internaldeclaration.js` },
            },
            end: `(?=$)`,
            contentName: `comment.line.double-slash.js`,
          },
        ],
      }),
      (s = {
        name: `comment.line.triple-slash.directive.js`,
        begin: `^(///)\\s*(?=<(reference|amd-dependency|amd-module)(\\s+(path|types|no-default-lib|lib|name|resolution-mode)\\s*=\\s*((\\'([^\\'\\\\]|\\\\.)*\\')|(\\"([^\\"\\\\]|\\\\.)*\\")|(\\\`([^\\\`\\\\]|\\\\.)*\\\`)))+\\s*/>\\s*$)`,
        beginCaptures: { 1: { name: `punctuation.definition.comment.js` } },
        end: `(?=$)`,
        patterns: [
          {
            name: `meta.tag.js`,
            begin: `(<)(reference|amd-dependency|amd-module)`,
            beginCaptures: {
              1: { name: `punctuation.definition.tag.directive.js` },
              2: { name: `entity.name.tag.directive.js` },
            },
            end: `/>`,
            endCaptures: {
              0: { name: `punctuation.definition.tag.directive.js` },
            },
            patterns: [
              {
                name: `entity.other.attribute-name.directive.js`,
                match: `path|types|no-default-lib|lib|name|resolution-mode`,
              },
              { name: `keyword.operator.assignment.js`, match: `=` },
              { include: `#string` },
            ],
          },
        ],
      }),
      (c = {
        patterns: [
          {
            match: `(?x)
((@)(?:access|api))
\\s+
(private|protected|public)
\\b`,
            captures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
              3: { name: `constant.language.access-type.jsdoc` },
            },
          },
          {
            match: `(?x)
((@)author)
\\s+
(
  [^@\\s<>*/]
  (?:[^@<>*/]|\\*[^/])*
)
(?:
  \\s*
  (<)
  ([^>\\s]+)
  (>)
)?`,
            captures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
              3: { name: `entity.name.type.instance.jsdoc` },
              4: { name: `punctuation.definition.bracket.angle.begin.jsdoc` },
              5: { name: `constant.other.email.link.underline.jsdoc` },
              6: { name: `punctuation.definition.bracket.angle.end.jsdoc` },
            },
          },
          {
            match: `(?x)
((@)borrows) \\s+
((?:[^@\\s*/]|\\*[^/])+)    # <that namepath>
\\s+ (as) \\s+              # as
((?:[^@\\s*/]|\\*[^/])+)    # <this namepath>`,
            captures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
              3: { name: `entity.name.type.instance.jsdoc` },
              4: { name: `keyword.operator.control.jsdoc` },
              5: { name: `entity.name.type.instance.jsdoc` },
            },
          },
          {
            name: `meta.example.jsdoc`,
            begin: `((@)example)\\s+`,
            end: `(?=@|\\*/)`,
            beginCaptures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
            },
            patterns: [
              { match: `^\\s\\*\\s+` },
              {
                contentName: `constant.other.description.jsdoc`,
                begin: `\\G(<)caption(>)`,
                beginCaptures: {
                  0: { name: `entity.name.tag.inline.jsdoc` },
                  1: {
                    name: `punctuation.definition.bracket.angle.begin.jsdoc`,
                  },
                  2: { name: `punctuation.definition.bracket.angle.end.jsdoc` },
                },
                end: `(</)caption(>)|(?=\\*/)`,
                endCaptures: {
                  0: { name: `entity.name.tag.inline.jsdoc` },
                  1: {
                    name: `punctuation.definition.bracket.angle.begin.jsdoc`,
                  },
                  2: { name: `punctuation.definition.bracket.angle.end.jsdoc` },
                },
              },
              {
                match: `[^\\s@*](?:[^*]|\\*[^/])*`,
                captures: { 0: { name: `source.embedded.js` } },
              },
            ],
          },
          {
            match: `(?x) ((@)kind) \\s+ (class|constant|event|external|file|function|member|mixin|module|namespace|typedef) \\b`,
            captures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
              3: { name: `constant.language.symbol-type.jsdoc` },
            },
          },
          {
            match: `(?x)
((@)see)
\\s+
(?:
  # URL
  (
    (?=https?://)
    (?:[^\\s*]|\\*[^/])+
  )
  |
  # JSDoc namepath
  (
    (?!
      # Avoid matching bare URIs (also acceptable as links)
      https?://
      |
      # Avoid matching {@inline tags}; we match those below
      (?:\\[[^\\[\\]]*\\])? # Possible description [preceding]{@tag}
      {@(?:link|linkcode|linkplain|tutorial)\\b
    )
    # Matched namepath
    (?:[^@\\s*/]|\\*[^/])+
  )
)`,
            captures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
              3: { name: `variable.other.link.underline.jsdoc` },
              4: { name: `entity.name.type.instance.jsdoc` },
            },
          },
          {
            match: `(?x)
((@)template)
\\s+
# One or more valid identifiers
(
  [A-Za-z_$]         # First character: non-numeric word character
  [\\w$.\\[\\]]*        # Rest of identifier
  (?:                # Possible list of additional identifiers
    \\s* , \\s*
    [A-Za-z_$]
    [\\w$.\\[\\]]*
  )*
)`,
            captures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
              3: { name: `variable.other.jsdoc` },
            },
          },
          {
            begin: `(?x)((@)template)\\s+(?={)`,
            beginCaptures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
            },
            end: `(?=\\s|\\*/|[^{}\\[\\]A-Za-z_$])`,
            patterns: [
              { include: `#jsdoctype` },
              {
                name: `variable.other.jsdoc`,
                match: `([A-Za-z_$][\\w$.\\[\\]]*)`,
              },
            ],
          },
          {
            match: `(?x)
(
  (@)
  (?:arg|argument|const|constant|member|namespace|param|var)
)
\\s+
(
  [A-Za-z_$]
  [\\w$.\\[\\]]*
)`,
            captures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
              3: { name: `variable.other.jsdoc` },
            },
          },
          {
            begin: `((@)typedef)\\s+(?={)`,
            beginCaptures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
            },
            end: `(?=\\s|\\*/|[^{}\\[\\]A-Za-z_$])`,
            patterns: [
              { include: `#jsdoctype` },
              {
                name: `entity.name.type.instance.jsdoc`,
                match: `(?:[^@\\s*/]|\\*[^/])+`,
              },
            ],
          },
          {
            begin: `((@)(?:arg|argument|const|constant|member|namespace|param|prop|property|var))\\s+(?={)`,
            beginCaptures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
            },
            end: `(?=\\s|\\*/|[^{}\\[\\]A-Za-z_$])`,
            patterns: [
              { include: `#jsdoctype` },
              {
                name: `variable.other.jsdoc`,
                match: `([A-Za-z_$][\\w$.\\[\\]]*)`,
              },
              {
                name: `variable.other.jsdoc`,
                match: `(?x)
(\\[)\\s*
[\\w$]+
(?:
  (?:\\[\\])?                                        # Foo[ ].bar properties within an array
  \\.                                                # Foo.Bar namespaced parameter
  [\\w$]+
)*
(?:
  \\s*
  (=)                                                # [foo=bar] Default parameter value
  \\s*
  (
    # The inner regexes are to stop the match early at */ and to not stop at escaped quotes
    (?>
      "(?:(?:\\*(?!/))|(?:\\\\(?!"))|[^*\\\\])*?" |                      # [foo="bar"] Double-quoted
      '(?:(?:\\*(?!/))|(?:\\\\(?!'))|[^*\\\\])*?' |                      # [foo='bar'] Single-quoted
      \\[ (?:(?:\\*(?!/))|[^*])*? \\] |                                # [foo=[1,2]] Array literal
      (?:(?:\\*(?!/))|\\s(?!\\s*\\])|\\[.*?(?:\\]|(?=\\*/))|[^*\\s\\[\\]])*   # Everything else
    )*
  )
)?
\\s*(?:(\\])((?:[^*\\s]|\\*[^\\s/])+)?|(?=\\*/))`,
                captures: {
                  1: {
                    name: `punctuation.definition.optional-value.begin.bracket.square.jsdoc`,
                  },
                  2: { name: `keyword.operator.assignment.jsdoc` },
                  3: { name: `source.embedded.js` },
                  4: {
                    name: `punctuation.definition.optional-value.end.bracket.square.jsdoc`,
                  },
                  5: { name: `invalid.illegal.syntax.jsdoc` },
                },
              },
            ],
          },
          {
            begin: `(?x)
(
  (@)
  (?:define|enum|exception|export|extends|lends|implements|modifies
  |namespace|private|protected|returns?|satisfies|suppress|this|throws|type
  |yields?)
)
\\s+(?={)`,
            beginCaptures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
            },
            end: `(?=\\s|\\*/|[^{}\\[\\]A-Za-z_$])`,
            patterns: [{ include: `#jsdoctype` }],
          },
          {
            match: `(?x)
(
  (@)
  (?:alias|augments|callback|constructs|emits|event|fires|exports?
  |extends|external|function|func|host|lends|listens|interface|memberof!?
  |method|module|mixes|mixin|name|requires|see|this|typedef|uses)
)
\\s+
(
  (?:
    [^{}@\\s*] | \\*[^/]
  )+
)`,
            captures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
              3: { name: `entity.name.type.instance.jsdoc` },
            },
          },
          {
            contentName: `variable.other.jsdoc`,
            begin: `((@)(?:default(?:value)?|license|version))\\s+(([''"]))`,
            beginCaptures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
              3: { name: `variable.other.jsdoc` },
              4: { name: `punctuation.definition.string.begin.jsdoc` },
            },
            end: `(\\3)|(?=$|\\*/)`,
            endCaptures: {
              0: { name: `variable.other.jsdoc` },
              1: { name: `punctuation.definition.string.end.jsdoc` },
            },
          },
          {
            match: `((@)(?:default(?:value)?|license|tutorial|variation|version))\\s+([^\\s*]+)`,
            captures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
              3: { name: `variable.other.jsdoc` },
            },
          },
          {
            name: `storage.type.class.jsdoc`,
            match: `(?x) (@) (?:abstract|access|alias|api|arg|argument|async|attribute|augments|author|beta|borrows|bubbles |callback|chainable|class|classdesc|code|config|const|constant|constructor|constructs|copyright |default|defaultvalue|define|deprecated|desc|description|dict|emits|enum|event|example|exception |exports?|extends|extension(?:_?for)?|external|externs|file|fileoverview|final|fires|for|func |function|generator|global|hideconstructor|host|ignore|implements|implicitCast|inherit[Dd]oc |inner|instance|interface|internal|kind|lends|license|listens|main|member|memberof!?|method |mixes|mixins?|modifies|module|name|namespace|noalias|nocollapse|nocompile|nosideeffects |override|overview|package|param|polymer(?:Behavior)?|preserve|private|prop|property|protected |public|read[Oo]nly|record|require[ds]|returns?|see|since|static|struct|submodule|summary |suppress|template|this|throws|todo|tutorial|type|typedef|unrestricted|uses|var|variation |version|virtual|writeOnce|yields?) \\b`,
            captures: { 1: { name: `punctuation.definition.block.tag.jsdoc` } },
          },
          { include: `#inline-tags` },
          {
            match: `((@)(?:[_$[:alpha:]][_$[:alnum:]]*))(?=\\s+)`,
            captures: {
              1: { name: `storage.type.class.jsdoc` },
              2: { name: `punctuation.definition.block.tag.jsdoc` },
            },
          },
        ],
      }),
      (l = {
        patterns: [
          {
            begin: `{`,
            end: `}|(?=\\*/)`,
            patterns: [{ include: `#brackets` }],
          },
          {
            begin: `\\[`,
            end: `\\]|(?=\\*/)`,
            patterns: [{ include: `#brackets` }],
          },
        ],
      }),
      (u = {
        patterns: [
          {
            contentName: `entity.name.type.instance.jsdoc`,
            begin: `\\G({)`,
            beginCaptures: {
              0: { name: `entity.name.type.instance.jsdoc` },
              1: { name: `punctuation.definition.bracket.curly.begin.jsdoc` },
            },
            end: `((}))\\s*|(?=\\*/)`,
            endCaptures: {
              1: { name: `entity.name.type.instance.jsdoc` },
              2: { name: `punctuation.definition.bracket.curly.end.jsdoc` },
            },
            patterns: [{ include: `#brackets` }],
          },
        ],
      }),
      (d = {
        patterns: [
          { include: `#jsx-tag-code` },
          { include: `#jsx-tag-style` },
          { include: `#jsx-tag-script` },
          { include: `#jsx-tag-fragment` },
          { include: `#jsx-tag-dynamic` },
          { include: `#jsx-tag-without-attributes` },
          { include: `#jsx-tag` },
        ],
      }),
      (f = {
        "type-annotation": {
          patterns: [
            {
              name: `meta.type.annotation.js`,
              begin: `(:)(?=\\s*\\S)`,
              beginCaptures: {
                1: { name: `keyword.operator.type.annotation.js` },
              },
              end: `(?<![:|&])(?!\\s*[|&]\\s+)((?=^|[,);\\}\\]]|//)|(?==[^>])|((?<=[\\}>\\]\\)]|[_$[:alpha:]])\\s*(?=\\{)))`,
              patterns: [{ include: `#type` }],
            },
            {
              name: `meta.type.annotation.js`,
              begin: `(:)`,
              beginCaptures: {
                1: { name: `keyword.operator.type.annotation.js` },
              },
              end: `(?<![:|&])((?=[,);\\}\\]]|\\/\\/)|(?==[^>])|(?=^\\s*$)|((?<=[\\}>\\]\\)]|[_$[:alpha:]])\\s*(?=\\{)))`,
              patterns: [{ include: `#type` }],
            },
          ],
        },
        "parameter-type-annotation": {
          patterns: [
            {
              name: `meta.type.annotation.js`,
              begin: `(:)`,
              beginCaptures: {
                1: { name: `keyword.operator.type.annotation.js` },
              },
              end: `(?=[,)])|(?==[^>])`,
              patterns: [{ include: `#type` }],
            },
          ],
        },
        "return-type": {
          patterns: [
            {
              name: `meta.return.type.js`,
              begin: `(?<=\\))\\s*(:)(?=\\s*\\S)`,
              beginCaptures: {
                1: { name: `keyword.operator.type.annotation.js` },
              },
              end: `(?<![:|&])(?=$|^|@(?=\\{)|[{};,]|//)`,
              patterns: [{ include: `#return-type-core` }],
            },
            {
              name: `meta.return.type.js`,
              begin: `(?<=\\))\\s*(:)`,
              beginCaptures: {
                1: { name: `keyword.operator.type.annotation.js` },
              },
              end: `(?<![:|&])((?=@(?=\\{)|[{};,]|//|^\\s*$)|((?<=\\S)(?=\\s*$)))`,
              patterns: [{ include: `#return-type-core` }],
            },
          ],
        },
        "return-type-core": {
          patterns: [
            { include: `#comment` },
            {
              begin: `(?<=[:|&])(?=\\s*\\{)`,
              end: `(?<=\\})`,
              patterns: [{ include: `#type-object` }],
            },
            { include: `#type-predicate-operator` },
            { include: `#type` },
          ],
        },
        "arrow-return-type": {
          name: `meta.return.type.arrow.js`,
          begin: `(?<=\\))\\s*(:)`,
          beginCaptures: { 1: { name: `keyword.operator.type.annotation.js` } },
          end: `(?==>|@(?=\\{)|\\{|(^\\s*(export|function|class|interface|let|var|(?:\\busing(?=\\s+(?!in\\b|of\\b(?!\\s*(?:of\\b|=)))[_$[:alpha:]])\\b)|(?:\\bawait\\s+(?:\\busing(?=\\s+(?!in\\b|of\\b(?!\\s*(?:of\\b|=)))[_$[:alpha:]])\\b)\\b)|const|import|enum|namespace|module|type|abstract|declare)\\s+))`,
          patterns: [{ include: `#arrow-return-type-body` }],
        },
        "possibly-arrow-return-type": {
          begin: `(?<=\\)|^)\\s*(:)(?=\\s*([^<>\\(\\)\\{\\}]|\\<([^<>]|\\<([^<>]|\\<[^<>]+\\>)+\\>)+\\>|\\([^\\(\\)]+\\)|\\{[^\\{\\}]+\\})+\\s*=>)`,
          beginCaptures: {
            1: {
              name: `meta.arrow.js meta.return.type.arrow.js keyword.operator.type.annotation.js`,
            },
          },
          end: `(?==>|@(?=\\{)|\\{|(^\\s*(export|function|class|interface|let|var|(?:\\busing(?=\\s+(?!in\\b|of\\b(?!\\s*(?:of\\b|=)))[_$[:alpha:]])\\b)|(?:\\bawait\\s+(?:\\busing(?=\\s+(?!in\\b|of\\b(?!\\s*(?:of\\b|=)))[_$[:alpha:]])\\b)\\b)|const|import|enum|namespace|module|type|abstract|declare)\\s+))`,
          contentName: `meta.arrow.js meta.return.type.arrow.js`,
          patterns: [{ include: `#arrow-return-type-body` }],
        },
        "arrow-return-type-body": {
          patterns: [
            {
              begin: `(?<=[:])(?=\\s*\\{)`,
              end: `(?<=\\})`,
              patterns: [{ include: `#type-object` }],
            },
            { include: `#type-predicate-operator` },
            { include: `#type` },
          ],
        },
        "type-parameters": {
          name: `meta.type.parameters.js`,
          begin: `(<)`,
          beginCaptures: {
            1: { name: `punctuation.definition.typeparameters.begin.js` },
          },
          end: `(>)`,
          endCaptures: {
            1: { name: `punctuation.definition.typeparameters.end.js` },
          },
          patterns: [
            { include: `#comment` },
            {
              name: `storage.modifier.js`,
              match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(extends|in|out|const)(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))`,
            },
            { include: `#type` },
            { include: `#punctuation-comma` },
            { name: `keyword.operator.assignment.js`, match: `(=)(?!>)` },
          ],
        },
        "type-arguments": {
          name: `meta.type.parameters.js`,
          begin: `\\<`,
          beginCaptures: {
            0: { name: `punctuation.definition.typeparameters.begin.js` },
          },
          end: `\\>`,
          endCaptures: {
            0: { name: `punctuation.definition.typeparameters.end.js` },
          },
          patterns: [{ include: `#type-arguments-body` }],
        },
        "type-arguments-body": {
          patterns: [
            {
              match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(_)(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))`,
              captures: { 0: { name: `keyword.operator.type.js` } },
            },
            { include: `#type` },
            { include: `#punctuation-comma` },
          ],
        },
        type: t,
        "type-primitive": {
          name: `support.type.primitive.js`,
          match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(string|number|bigint|boolean|symbol|any|void|never|unknown)(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))`,
        },
        "type-builtin-literals": {
          name: `support.type.builtin.js`,
          match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(this|true|false|undefined|null|object)(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))`,
        },
        "type-tuple": {
          name: `meta.type.tuple.js`,
          begin: `\\[`,
          beginCaptures: { 0: { name: `meta.brace.square.js` } },
          end: `\\]`,
          endCaptures: { 0: { name: `meta.brace.square.js` } },
          patterns: [
            { name: `keyword.operator.rest.js`, match: `\\.\\.\\.` },
            {
              match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))([_$[:alpha:]][_$[:alnum:]]*)\\s*(\\?)?\\s*(:)`,
              captures: {
                1: { name: `entity.name.label.js` },
                2: { name: `keyword.operator.optional.js` },
                3: { name: `punctuation.separator.label.js` },
              },
            },
            { include: `#type` },
            { include: `#punctuation-comma` },
          ],
        },
        "type-object": {
          name: `meta.object.type.js`,
          begin: `\\{`,
          beginCaptures: { 0: { name: `punctuation.definition.block.js` } },
          end: `\\}`,
          endCaptures: { 0: { name: `punctuation.definition.block.js` } },
          patterns: [
            { include: `#comment` },
            { include: `#method-declaration` },
            { include: `#indexer-declaration` },
            { include: `#indexer-mapped-type-declaration` },
            { include: `#field-declaration` },
            { include: `#type-annotation` },
            {
              begin: `\\.\\.\\.`,
              beginCaptures: { 0: { name: `keyword.operator.spread.js` } },
              end: `(?=\\}|;|,|$)|(?<=\\})`,
              patterns: [{ include: `#type` }],
            },
            { include: `#punctuation-comma` },
            { include: `#punctuation-semicolon` },
            { include: `#type` },
          ],
        },
        "type-conditional": {
          patterns: [
            {
              begin: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(extends)\\s+`,
              beginCaptures: { 1: { name: `storage.modifier.js` } },
              end: `(?<=:)`,
              patterns: [
                {
                  begin: `\\?`,
                  beginCaptures: { 0: { name: `keyword.operator.ternary.js` } },
                  end: `:`,
                  endCaptures: { 0: { name: `keyword.operator.ternary.js` } },
                  patterns: [{ include: `#type` }],
                },
                { include: `#type` },
              ],
            },
          ],
        },
        "type-paren-or-function-parameters": {
          name: `meta.type.paren.cover.js`,
          begin: `\\(`,
          beginCaptures: { 0: { name: `meta.brace.round.js` } },
          end: `\\)`,
          endCaptures: { 0: { name: `meta.brace.round.js` } },
          patterns: [
            {
              match: `(?x)(?:(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(public|private|protected|readonly)\\s+)?(?:(\\.\\.\\.)\\s*)?(?<!=|:)(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(?:(this)|([_$[:alpha:]][_$[:alnum:]]*))\\s*(\\??)(?=\\s*(:\\s*(
  (<) |
  ([(]\\s*(
    ([)]) |
    (\\.\\.\\.) |
    ([_$[:alnum:]]+\\s*(
      ([:,?=])|
      ([)]\\s*=>)
    ))
  ))
)) |
(:\\s*(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))Function(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))) |
(:\\s*((<\\s*$)|([\\(]\\s*((([\\{\\[]\\s*)?$)|((\\{([^\\{\\}]|(\\{([^\\{\\}]|\\{[^\\{\\}]*\\})*\\}))*\\})\\s*((:\\s*\\{?$)|((\\s*([^<>\\(\\)\\{\\}]|\\<([^<>]|\\<([^<>]|\\<[^<>]+\\>)+\\>)+\\>|\\([^\\(\\)]+\\)|\\{[^\\{\\}]+\\})+\\s*)?=\\s*)))|((\\[([^\\[\\]]|(\\[([^\\[\\]]|\\[[^\\[\\]]*\\])*\\]))*\\])\\s*((:\\s*\\[?$)|((\\s*([^<>\\(\\)\\{\\}]|\\<([^<>]|\\<([^<>]|\\<[^<>]+\\>)+\\>)+\\>|\\([^\\(\\)]+\\)|\\{[^\\{\\}]+\\})+\\s*)?=\\s*))))))))`,
              captures: {
                1: { name: `storage.modifier.js` },
                2: { name: `keyword.operator.rest.js` },
                3: {
                  name: `entity.name.function.js variable.language.this.js`,
                },
                4: { name: `entity.name.function.js` },
                5: { name: `keyword.operator.optional.js` },
              },
            },
            {
              match: `(?x)(?:(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(public|private|protected|readonly)\\s+)?(?:(\\.\\.\\.)\\s*)?(?<!=|:)(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(?:(this)|([_$[:alpha:]][_$[:alnum:]]*))\\s*(\\??)(?=:)`,
              captures: {
                1: { name: `storage.modifier.js` },
                2: { name: `keyword.operator.rest.js` },
                3: { name: `variable.parameter.js variable.language.this.js` },
                4: { name: `variable.parameter.js` },
                5: { name: `keyword.operator.optional.js` },
              },
            },
            { include: `#type-annotation` },
            { name: `punctuation.separator.parameter.js`, match: `,` },
            { include: `#type` },
          ],
        },
        "type-fn-type-parameters": {
          patterns: [
            {
              begin: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(?:(abstract)\\s+)?(new)\\b(?=\\s*\\<)`,
              beginCaptures: {
                1: { name: `meta.type.constructor.js storage.modifier.js` },
                2: { name: `meta.type.constructor.js keyword.control.new.js` },
              },
              end: `(?<=>)`,
              patterns: [
                { include: `#comment` },
                { include: `#type-parameters` },
              ],
            },
            {
              name: `meta.type.constructor.js`,
              begin: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(?:(abstract)\\s+)?(new)\\b\\s*(?=\\()`,
              beginCaptures: {
                1: { name: `storage.modifier.js` },
                2: { name: `keyword.control.new.js` },
              },
              end: `(?<=\\))`,
              patterns: [{ include: `#function-parameters` }],
            },
            {
              name: `meta.type.function.js`,
              begin: `(?x)(
  (?=
    [(]\\s*(
      ([)]) |
      (\\.\\.\\.) |
      ([_$[:alnum:]]+\\s*(
        ([:,?=])|
        ([)]\\s*=>)
      ))
    )
  )
)`,
              end: `(?<=\\))`,
              patterns: [{ include: `#function-parameters` }],
            },
          ],
        },
        "type-function-return-type": {
          patterns: [
            {
              name: `meta.type.function.return.js`,
              begin: `(=>)(?=\\s*\\S)`,
              beginCaptures: { 1: { name: `storage.type.function.arrow.js` } },
              end: `(?<!=>)(?<![|&])(?=[,\\]\\)\\{\\}=;>:\\?]|//|$)`,
              patterns: [{ include: `#type-function-return-type-core` }],
            },
            {
              name: `meta.type.function.return.js`,
              begin: `=>`,
              beginCaptures: { 0: { name: `storage.type.function.arrow.js` } },
              end: `(?<!=>)(?<![|&])((?=[,\\]\\)\\{\\}=;:\\?>]|//|^\\s*$)|((?<=\\S)(?=\\s*$)))`,
              patterns: [{ include: `#type-function-return-type-core` }],
            },
          ],
        },
        "type-function-return-type-core": {
          patterns: [
            { include: `#comment` },
            {
              begin: `(?<==>)(?=\\s*\\{)`,
              end: `(?<=\\})`,
              patterns: [{ include: `#type-object` }],
            },
            { include: `#type-predicate-operator` },
            { include: `#type` },
          ],
        },
        "type-operators": {
          patterns: [
            { include: `#typeof-operator` },
            { include: `#type-infer` },
            {
              begin: `([&|])(?=\\s*\\{)`,
              beginCaptures: { 0: { name: `keyword.operator.type.js` } },
              end: `(?<=\\})`,
              patterns: [{ include: `#type-object` }],
            },
            {
              begin: `[&|]`,
              beginCaptures: { 0: { name: `keyword.operator.type.js` } },
              end: `(?=\\S)`,
            },
            {
              name: `keyword.operator.expression.keyof.js`,
              match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))keyof(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))`,
            },
            { name: `keyword.operator.ternary.js`, match: `(\\?|\\:)` },
            {
              name: `keyword.operator.expression.import.js`,
              match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))import(?=\\s*\\()`,
            },
          ],
        },
        "type-infer": {
          patterns: [
            {
              match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(infer)\\s+([_$[:alpha:]][_$[:alnum:]]*)(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))(?:\\s+(extends)(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.)))?`,
              name: `meta.type.infer.js`,
              captures: {
                1: { name: `keyword.operator.expression.infer.js` },
                2: { name: `entity.name.type.js` },
                3: { name: `keyword.operator.expression.extends.js` },
              },
            },
          ],
        },
        "type-predicate-operator": {
          patterns: [
            {
              match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(?:(asserts)\\s+)?(?!asserts)(?:(this)|([_$[:alpha:]][_$[:alnum:]]*))\\s(is)(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))`,
              captures: {
                1: { name: `keyword.operator.type.asserts.js` },
                2: { name: `variable.parameter.js variable.language.this.js` },
                3: { name: `variable.parameter.js` },
                4: { name: `keyword.operator.expression.is.js` },
              },
            },
            {
              match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))(asserts)\\s+(?!is)(?:(this)|([_$[:alpha:]][_$[:alnum:]]*))(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))`,
              captures: {
                1: { name: `keyword.operator.type.asserts.js` },
                2: { name: `variable.parameter.js variable.language.this.js` },
                3: { name: `variable.parameter.js` },
              },
            },
            {
              name: `keyword.operator.type.asserts.js`,
              match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))asserts(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))`,
            },
            {
              name: `keyword.operator.expression.is.js`,
              match: `(?<![_$[:alnum:]])(?:(?<=\\.\\.\\.)|(?<!\\.))is(?![_$[:alnum:]])(?:(?=\\.\\.\\.)|(?!\\.))`,
            },
          ],
        },
        "type-name": {
          patterns: [
            {
              begin: `([_$[:alpha:]][_$[:alnum:]]*)\\s*(?:(\\.)|(\\?\\.(?!\\s*[[:digit:]])))\\s*(<)`,
              captures: {
                1: { name: `entity.name.type.module.js` },
                2: { name: `punctuation.accessor.js` },
                3: { name: `punctuation.accessor.optional.js` },
                4: {
                  name: `meta.type.parameters.js punctuation.definition.typeparameters.begin.js`,
                },
              },
              end: `(>)`,
              endCaptures: {
                1: {
                  name: `meta.type.parameters.js punctuation.definition.typeparameters.end.js`,
                },
              },
              contentName: `meta.type.parameters.js`,
              patterns: [{ include: `#type-arguments-body` }],
            },
            {
              begin: `([_$[:alpha:]][_$[:alnum:]]*)\\s*(<)`,
              beginCaptures: {
                1: { name: `entity.name.type.js` },
                2: {
                  name: `meta.type.parameters.js punctuation.definition.typeparameters.begin.js`,
                },
              },
              end: `(>)`,
              endCaptures: {
                1: {
                  name: `meta.type.parameters.js punctuation.definition.typeparameters.end.js`,
                },
              },
              contentName: `meta.type.parameters.js`,
              patterns: [{ include: `#type-arguments-body` }],
            },
            {
              match: `([_$[:alpha:]][_$[:alnum:]]*)\\s*(?:(\\.)|(\\?\\.(?!\\s*[[:digit:]])))`,
              captures: {
                1: { name: `entity.name.type.module.js` },
                2: { name: `punctuation.accessor.js` },
                3: { name: `punctuation.accessor.optional.js` },
              },
            },
            {
              name: `entity.name.type.js`,
              match: `[_$[:alpha:]][_$[:alnum:]]*`,
            },
          ],
        },
        "punctuation-comma": {
          name: `punctuation.separator.comma.js`,
          match: `,`,
        },
        "punctuation-semicolon": {
          name: `punctuation.terminator.statement.js`,
          match: `;`,
        },
        "punctuation-accessor": {
          patterns: [
            {
              match: `(?:(\\.)|(\\?\\.(?!\\s*[[:digit:]])))`,
              captures: {
                1: { name: `punctuation.accessor.js` },
                2: { name: `punctuation.accessor.optional.js` },
              },
            },
          ],
        },
        string: n,
        "qstring-double": {
          name: `string.quoted.double.js`,
          begin: `"`,
          beginCaptures: {
            0: { name: `punctuation.definition.string.begin.js` },
          },
          end: `(")|((?:[^\\\\\\n])$)`,
          endCaptures: {
            1: { name: `punctuation.definition.string.end.js` },
            2: { name: `invalid.illegal.newline.js` },
          },
          patterns: [{ include: `#string-character-escape` }],
        },
        "qstring-single": {
          name: `string.quoted.single.js`,
          begin: `'`,
          beginCaptures: {
            0: { name: `punctuation.definition.string.begin.js` },
          },
          end: `(\\')|((?:[^\\\\\\n])$)`,
          endCaptures: {
            1: { name: `punctuation.definition.string.end.js` },
            2: { name: `invalid.illegal.newline.js` },
          },
          patterns: [{ include: `#string-character-escape` }],
        },
        "string-character-escape": {
          name: `constant.character.escape.js`,
          match: `\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4}|u\\{[0-9A-Fa-f]+\\}|[0-2][0-7]{0,2}|3[0-6][0-7]?|37[0-7]?|[4-7][0-7]?|.|$)`,
        },
        template: r,
        "template-call": {
          patterns: [
            {
              begin:
                "(?=(([_$[:alpha:]][_$[:alnum:]]*\\s*\\??\\.\\s*)*|(\\??\\.\\s*)?)([_$[:alpha:]][_$[:alnum:]]*)(<\\s*(((keyof|infer|typeof|readonly)\\s+)|(([_$[:alpha:]][_$[:alnum:]]*|(\\{([^\\{\\}]|(\\{([^\\{\\}]|\\{[^\\{\\}]*\\})*\\}))*\\})|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(\\[([^\\[\\]]|(\\[([^\\[\\]]|\\[[^\\[\\]]*\\])*\\]))*\\])|(\\'([^\\'\\\\]|\\\\.)*\\')|(\\\"([^\\\"\\\\]|\\\\.)*\\\")|(\\`([^\\`\\\\]|\\\\.)*\\`))(?=\\s*([\\<\\>\\,\\.\\[]|=>|&(?!&)|\\|(?!\\|)))))([^<>\\(]|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(?<==)\\>|\\<\\s*(((keyof|infer|typeof|readonly)\\s+)|(([_$[:alpha:]][_$[:alnum:]]*|(\\{([^\\{\\}]|(\\{([^\\{\\}]|\\{[^\\{\\}]*\\})*\\}))*\\})|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(\\[([^\\[\\]]|(\\[([^\\[\\]]|\\[[^\\[\\]]*\\])*\\]))*\\])|(\\'([^\\'\\\\]|\\\\.)*\\')|(\\\"([^\\\"\\\\]|\\\\.)*\\\")|(\\`([^\\`\\\\]|\\\\.)*\\`))(?=\\s*([\\<\\>\\,\\.\\[]|=>|&(?!&)|\\|(?!\\|)))))(([^<>\\(]|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(?<==)\\>|\\<\\s*(((keyof|infer|typeof|readonly)\\s+)|(([_$[:alpha:]][_$[:alnum:]]*|(\\{([^\\{\\}]|(\\{([^\\{\\}]|\\{[^\\{\\}]*\\})*\\}))*\\})|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(\\[([^\\[\\]]|(\\[([^\\[\\]]|\\[[^\\[\\]]*\\])*\\]))*\\])|(\\'([^\\'\\\\]|\\\\.)*\\')|(\\\"([^\\\"\\\\]|\\\\.)*\\\")|(\\`([^\\`\\\\]|\\\\.)*\\`))(?=\\s*([\\<\\>\\,\\.\\[]|=>|&(?!&)|\\|(?!\\|)))))([^<>\\(]|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(?<==)\\>)*(?<!=)\\>))*(?<!=)\\>)*(?<!=)>\\s*)?`)",
              end: "(?=`)",
              patterns: [
                {
                  begin: `(?=(([_$[:alpha:]][_$[:alnum:]]*\\s*\\??\\.\\s*)*|(\\??\\.\\s*)?)([_$[:alpha:]][_$[:alnum:]]*))`,
                  end: "(?=(<\\s*(((keyof|infer|typeof|readonly)\\s+)|(([_$[:alpha:]][_$[:alnum:]]*|(\\{([^\\{\\}]|(\\{([^\\{\\}]|\\{[^\\{\\}]*\\})*\\}))*\\})|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(\\[([^\\[\\]]|(\\[([^\\[\\]]|\\[[^\\[\\]]*\\])*\\]))*\\])|(\\'([^\\'\\\\]|\\\\.)*\\')|(\\\"([^\\\"\\\\]|\\\\.)*\\\")|(\\`([^\\`\\\\]|\\\\.)*\\`))(?=\\s*([\\<\\>\\,\\.\\[]|=>|&(?!&)|\\|(?!\\|)))))([^<>\\(]|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(?<==)\\>|\\<\\s*(((keyof|infer|typeof|readonly)\\s+)|(([_$[:alpha:]][_$[:alnum:]]*|(\\{([^\\{\\}]|(\\{([^\\{\\}]|\\{[^\\{\\}]*\\})*\\}))*\\})|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(\\[([^\\[\\]]|(\\[([^\\[\\]]|\\[[^\\[\\]]*\\])*\\]))*\\])|(\\'([^\\'\\\\]|\\\\.)*\\')|(\\\"([^\\\"\\\\]|\\\\.)*\\\")|(\\`([^\\`\\\\]|\\\\.)*\\`))(?=\\s*([\\<\\>\\,\\.\\[]|=>|&(?!&)|\\|(?!\\|)))))(([^<>\\(]|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(?<==)\\>|\\<\\s*(((keyof|infer|typeof|readonly)\\s+)|(([_$[:alpha:]][_$[:alnum:]]*|(\\{([^\\{\\}]|(\\{([^\\{\\}]|\\{[^\\{\\}]*\\})*\\}))*\\})|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(\\[([^\\[\\]]|(\\[([^\\[\\]]|\\[[^\\[\\]]*\\])*\\]))*\\])|(\\'([^\\'\\\\]|\\\\.)*\\')|(\\\"([^\\\"\\\\]|\\\\.)*\\\")|(\\`([^\\`\\\\]|\\\\.)*\\`))(?=\\s*([\\<\\>\\,\\.\\[]|=>|&(?!&)|\\|(?!\\|)))))([^<>\\(]|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(?<==)\\>)*(?<!=)\\>))*(?<!=)\\>)*(?<!=)>\\s*)?`)",
                  patterns: [
                    { include: `#support-function-call-identifiers` },
                    {
                      name: `entity.name.function.tagged-template.js`,
                      match: `([_$[:alpha:]][_$[:alnum:]]*)`,
                    },
                  ],
                },
                { include: `#type-arguments` },
              ],
            },
            {
              begin:
                "([_$[:alpha:]][_$[:alnum:]]*)?\\s*(?=(<\\s*(((keyof|infer|typeof|readonly)\\s+)|(([_$[:alpha:]][_$[:alnum:]]*|(\\{([^\\{\\}]|(\\{([^\\{\\}]|\\{[^\\{\\}]*\\})*\\}))*\\})|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(\\[([^\\[\\]]|(\\[([^\\[\\]]|\\[[^\\[\\]]*\\])*\\]))*\\])|(\\'([^\\'\\\\]|\\\\.)*\\')|(\\\"([^\\\"\\\\]|\\\\.)*\\\")|(\\`([^\\`\\\\]|\\\\.)*\\`))(?=\\s*([\\<\\>\\,\\.\\[]|=>|&(?!&)|\\|(?!\\|)))))([^<>\\(]|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(?<==)\\>|\\<\\s*(((keyof|infer|typeof|readonly)\\s+)|(([_$[:alpha:]][_$[:alnum:]]*|(\\{([^\\{\\}]|(\\{([^\\{\\}]|\\{[^\\{\\}]*\\})*\\}))*\\})|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(\\[([^\\[\\]]|(\\[([^\\[\\]]|\\[[^\\[\\]]*\\])*\\]))*\\])|(\\'([^\\'\\\\]|\\\\.)*\\')|(\\\"([^\\\"\\\\]|\\\\.)*\\\")|(\\`([^\\`\\\\]|\\\\.)*\\`))(?=\\s*([\\<\\>\\,\\.\\[]|=>|&(?!&)|\\|(?!\\|)))))(([^<>\\(]|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(?<==)\\>|\\<\\s*(((keyof|infer|typeof|readonly)\\s+)|(([_$[:alpha:]][_$[:alnum:]]*|(\\{([^\\{\\}]|(\\{([^\\{\\}]|\\{[^\\{\\}]*\\})*\\}))*\\})|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(\\[([^\\[\\]]|(\\[([^\\[\\]]|\\[[^\\[\\]]*\\])*\\]))*\\])|(\\'([^\\'\\\\]|\\\\.)*\\')|(\\\"([^\\\"\\\\]|\\\\.)*\\\")|(\\`([^\\`\\\\]|\\\\.)*\\`))(?=\\s*([\\<\\>\\,\\.\\[]|=>|&(?!&)|\\|(?!\\|)))))([^<>\\(]|(\\(([^\\(\\)]|(\\(([^\\(\\)]|\\([^\\(\\)]*\\))*\\)))*\\))|(?<==)\\>)*(?<!=)\\>))*(?<!=)\\>)*(?<!=)>\\s*)`)",
              beginCaptures: {
                1: { name: `entity.name.function.tagged-template.js` },
              },
              end: "(?=`)",
              patterns: [{ include: `#type-arguments` }],
            },
          ],
        },
        "template-substitution-element": {
          name: `meta.template.expression.js`,
          begin: `\\$\\{`,
          beginCaptures: {
            0: { name: `punctuation.definition.template-expression.begin.js` },
          },
          end: `\\}`,
          endCaptures: {
            0: { name: `punctuation.definition.template-expression.end.js` },
          },
          patterns: [{ include: `#expression` }],
          contentName: `meta.embedded.line.js`,
        },
        "type-string": {
          patterns: [
            { include: `#qstring-single` },
            { include: `#qstring-double` },
            { include: `#template-type` },
          ],
        },
        "template-type": {
          patterns: [
            { include: `#template-call` },
            {
              contentName: `string.template.js`,
              begin: "([_$[:alpha:]][_$[:alnum:]]*)?(`)",
              beginCaptures: {
                1: { name: `entity.name.function.tagged-template.js` },
                2: {
                  name: `string.template.js punctuation.definition.string.template.begin.js`,
                },
              },
              end: "`",
              endCaptures: {
                0: {
                  name: `string.template.js punctuation.definition.string.template.end.js`,
                },
              },
              patterns: [
                { include: `#template-type-substitution-element` },
                { include: `#string-character-escape` },
              ],
            },
          ],
        },
        "template-type-substitution-element": {
          name: `meta.template.expression.js`,
          begin: `\\$\\{`,
          beginCaptures: {
            0: { name: `punctuation.definition.template-expression.begin.js` },
          },
          end: `\\}`,
          endCaptures: {
            0: { name: `punctuation.definition.template-expression.end.js` },
          },
          patterns: [{ include: `#type` }],
          contentName: `meta.embedded.line.js`,
        },
        regex: i,
        regexp: a,
        "regex-character-class": {
          patterns: [
            {
              name: `constant.other.character-class.regexp`,
              match: `\\\\[wWsSdDtrnvf]|\\.`,
            },
            {
              name: `constant.character.numeric.regexp`,
              match: `\\\\([0-7]{3}|x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4})`,
            },
            { name: `constant.character.control.regexp`, match: `\\\\c[A-Z]` },
            {
              name: `constant.character.escape.backslash.regexp`,
              match: `\\\\.`,
            },
          ],
        },
        comment: o,
        "single-line-comment-consuming-line-ending": {
          begin: `(^[ \\t]+)?((//)(?:\\s*((@)internal)(?=\\s|$))?)`,
          beginCaptures: {
            1: { name: `punctuation.whitespace.comment.leading.js` },
            2: { name: `comment.line.double-slash.js` },
            3: { name: `punctuation.definition.comment.js` },
            4: { name: `storage.type.internaldeclaration.js` },
            5: { name: `punctuation.decorator.internaldeclaration.js` },
          },
          end: `(?=^)`,
          contentName: `comment.line.double-slash.js`,
        },
        directives: s,
        docblock: c,
        brackets: l,
        "inline-tags": {
          patterns: [
            {
              name: `constant.other.description.jsdoc`,
              match: `(\\[)[^\\]]+(\\])(?={@(?:link|linkcode|linkplain|tutorial))`,
              captures: {
                1: {
                  name: `punctuation.definition.bracket.square.begin.jsdoc`,
                },
                2: { name: `punctuation.definition.bracket.square.end.jsdoc` },
              },
            },
            {
              name: `entity.name.type.instance.jsdoc`,
              begin: `({)((@)(?:link(?:code|plain)?|tutorial))\\s*`,
              beginCaptures: {
                1: { name: `punctuation.definition.bracket.curly.begin.jsdoc` },
                2: { name: `storage.type.class.jsdoc` },
                3: { name: `punctuation.definition.inline.tag.jsdoc` },
              },
              end: `}|(?=\\*/)`,
              endCaptures: {
                0: { name: `punctuation.definition.bracket.curly.end.jsdoc` },
              },
              patterns: [
                {
                  match: `\\G((?=https?://)(?:[^|}\\s*]|\\*[/])+)(\\|)?`,
                  captures: {
                    1: { name: `variable.other.link.underline.jsdoc` },
                    2: { name: `punctuation.separator.pipe.jsdoc` },
                  },
                },
                {
                  match: `\\G((?:[^{}@\\s|*]|\\*[^/])+)(\\|)?`,
                  captures: {
                    1: { name: `variable.other.description.jsdoc` },
                    2: { name: `punctuation.separator.pipe.jsdoc` },
                  },
                },
              ],
            },
          ],
        },
        jsdoctype: u,
        jsx: d,
        "jsx-tag-without-attributes-in-expression": {
          begin: `(?<!\\+\\+|--)(?<=[({\\[,?=>:*]|&&|\\|\\||\\?|\\*\\/|^await|[^\\._$[:alnum:]]await|^return|[^\\._$[:alnum:]]return|^default|[^\\._$[:alnum:]]default|^yield|[^\\._$[:alnum:]]yield|^)\\s*(?=(<)\\s*(?:([_$[:alpha:]][-_$[:alnum:].]*)(?<!\\.|-)(:))?((?![sS][tT][yY][lL][eE]\\b)(?:(?!children)[a-z][a-z0-9]*|(?:children|([_$[:alpha:]][-_$[:alnum:]]*(?:\\.[_$[:alpha:]][-_$[:alnum:]]*)*)))(?<!-))?\\s*(>))`,
          end: `(?!(<)\\s*(?:([_$[:alpha:]][-_$[:alnum:].]*)(?<!\\.|-)(:))?((?![sS][tT][yY][lL][eE]\\b)(?:(?!children)[a-z][a-z0-9]*|(?:children|([_$[:alpha:]][-_$[:alnum:]]*(?:\\.[_$[:alpha:]][-_$[:alnum:]]*)*)))(?<!-))?\\s*(>))`,
          patterns: [{ include: `#jsx-tag-without-attributes` }],
        },
        "jsx-tag-without-attributes": {
          name: `meta.tag.without-attributes.js`,
          begin: `(<)\\s*(?:([_$[:alpha:]][-_$[:alnum:].]*)(?<!\\.|-)(:))?((?:(?!children)[a-z][a-z0-9]*|(?:children|([_$[:alpha:]][-_$[:alnum:]]*(?:\\.[_$[:alpha:]][-_$[:alnum:]]*)*)))(?<!-))?\\s*(>)`,
          end: `(</)\\s*(?:([_$[:alpha:]][-_$[:alnum:].]*)(?<!\\.|-)(:))?((?:(?!children)[a-z][a-z0-9]*|(?:children|([_$[:alpha:]][-_$[:alnum:]]*(?:\\.[_$[:alpha:]][-_$[:alnum:]]*)*)))(?<!-))?\\s*(>)`,
          beginCaptures: {
            1: { name: `punctuation.definition.tag.begin.js` },
            2: { name: `entity.name.tag.namespace.js` },
            3: { name: `punctuation.separator.namespace.js` },
            4: { name: `entity.name.tag.js` },
            5: { name: `support.class.component.js` },
            6: { name: `punctuation.definition.tag.end.js` },
          },
          endCaptures: {
            1: { name: `punctuation.definition.tag.begin.js` },
            2: { name: `entity.name.tag.namespace.js` },
            3: { name: `punctuation.separator.namespace.js` },
            4: { name: `entity.name.tag.js` },
            5: { name: `support.class.component.js` },
            6: { name: `punctuation.definition.tag.end.js` },
          },
          contentName: `meta.jsx.children.js`,
          patterns: [{ include: `#jsx-children` }],
        },
        "jsx-tag-in-expression": {
          begin: `(?x)
  (?<!\\+\\+|--)(?<=[({\\[,?=>:*]|&&|\\|\\||\\?|\\*\\/|^await|[^\\._$[:alnum:]]await|^return|[^\\._$[:alnum:]]return|^default|[^\\._$[:alnum:]]default|^yield|[^\\._$[:alnum:]]yield|^)\\s*
  (?!<\\s*[_$[:alpha:]][_$[:alnum:]]*((\\s+extends\\s+[^=>])|,)) # look ahead is not type parameter of arrow
  (?=(<)\\s*(?:([_$[:alpha:]][-_$[:alnum:].]*)(?<!\\.|-)(:))?((?![sS][tT][yY][lL][eE]\\b)(?:(?!children)[a-z][a-z0-9]*|(?:children|([_$[:alpha:]][-_$[:alnum:]]*(?:\\.[_$[:alpha:]][-_$[:alnum:]]*)*)))(?<!-))(?=((<\\s*)|(\\s+))(?!\\?)|\\/?>))`,
          end: `(?!(<)\\s*(?:([_$[:alpha:]][-_$[:alnum:].]*)(?<!\\.|-)(:))?((?![sS][tT][yY][lL][eE]\\b)(?:(?!children)[a-z][a-z0-9]*|(?:children|([_$[:alpha:]][-_$[:alnum:]]*(?:\\.[_$[:alpha:]][-_$[:alnum:]]*)*)))(?<!-))(?=((<\\s*)|(\\s+))(?!\\?)|\\/?>))`,
          patterns: [{ include: `#jsx-tag` }],
        },
        "jsx-tag-code": {
          name: `meta.tag.js`,
          begin: `(?=(<)\\s*(code)\\b(?=[\\s>/]))`,
          end: `(/>)|(?:(</)\\s*(code)\\s*(>))`,
          endCaptures: {
            1: { name: `punctuation.definition.tag.end.js` },
            2: { name: `punctuation.definition.tag.begin.js` },
            3: { name: `entity.name.tag.js` },
            4: { name: `punctuation.definition.tag.end.js` },
          },
          patterns: [
            {
              begin: `(<)\\s*(code)\\b(?=[\\s>/])`,
              beginCaptures: {
                1: { name: `punctuation.definition.tag.begin.js` },
                2: { name: `entity.name.tag.js` },
              },
              end: `(?=[/]?>)`,
              patterns: [
                { include: `#comment` },
                { include: `#jsx-tag-attributes` },
              ],
            },
            {
              begin: `(>)`,
              beginCaptures: {
                1: { name: `punctuation.definition.tag.end.js` },
              },
              end: `(?=</\\s*code\\s*>)`,
              contentName: `meta.jsx.children.js`,
              patterns: [
                { include: `#jsx-evaluated-code` },
                { include: `#jsx-entities` },
                { include: `#jsx-code-text` },
              ],
            },
          ],
        },
        "jsx-tag-code-in-expression": {
          begin: `(?<!\\+\\+|--)(?<=[({\\[,?=>:*]|&&|\\|\\||\\?|\\*\\/|^await|[^\\._$[:alnum:]]await|^return|[^\\._$[:alnum:]]return|^default|[^\\._$[:alnum:]]default|^yield|[^\\._$[:alnum:]]yield|^)\\s*(?=(<)\\s*(code)\\b(?=[\\s>/]))`,
          end: `(?!(<)\\s*(code)\\b(?=[\\s>/]))`,
          patterns: [{ include: `#jsx-tag-code` }],
        },
        "jsx-tag-style": {
          name: `style.tag.js`,
          begin: `(<)\\s*(style)\\b(?=[\\s/>])`,
          beginCaptures: {
            1: { name: `punctuation.definition.tag.begin.js` },
            2: { name: `entity.name.tag.js` },
          },
          end: `(/>)|(</)(style)(>)`,
          endCaptures: {
            1: { name: `punctuation.definition.tag.end.js` },
            2: { name: `punctuation.definition.tag.begin.js` },
            3: { name: `entity.name.tag.js` },
            4: { name: `punctuation.definition.tag.end.js` },
          },
          patterns: [
            {
              begin: `(>)`,
              beginCaptures: {
                1: { name: `punctuation.definition.tag.end.js` },
              },
              end: `(?=</style>)`,
              contentName: `source.css`,
              patterns: [{ include: `source.css` }],
            },
            {
              begin: `(?<=style)(?=[\\s/>])`,
              end: `(?=/?>)`,
              patterns: [{ include: `#jsx-tag-attributes` }],
            },
          ],
        },
        "jsx-tag-script": {
          name: `script.tag.js`,
          begin: `(<)\\s*(script)\\b(?![^>]*/>)(?=[^>]*>)`,
          beginCaptures: {
            1: { name: `punctuation.definition.tag.begin.js` },
            2: { name: `entity.name.tag.js` },
          },
          end: `(</)(script)(>)`,
          endCaptures: {
            1: { name: `punctuation.definition.tag.begin.js` },
            2: { name: `entity.name.tag.js` },
            3: { name: `punctuation.definition.tag.end.js` },
          },
          patterns: [
            {
              begin: `(>)`,
              beginCaptures: {
                1: { name: `punctuation.definition.tag.end.js` },
              },
              end: `(?=<\/script>)`,
              contentName: `source.ts`,
              patterns: [{ include: `source.ts` }],
            },
            {
              begin: `(?<=<script)(?![^>]*/>)`,
              end: `(?=>)`,
              patterns: [{ include: `#jsx-tag-attributes` }],
            },
          ],
        },
        "jsx-tag-style-in-expression": {
          begin: `(?<!\\+\\+|--)(?<=[({\\[,?=>:*]|&&|\\|\\||\\?|\\*\\/|^await|[^\\._$[:alnum:]]await|^return|[^\\._$[:alnum:]]return|^default|[^\\._$[:alnum:]]default|^yield|[^\\._$[:alnum:]]yield|^)\\s*(?=(<)\\s*(style)\\b(?=[\\s/>]))`,
          end: `(?!(<)\\s*(style)\\b(?=[\\s/>]))`,
          patterns: [{ include: `#jsx-tag-style` }],
        },
        "jsx-tag-script-in-expression": {
          begin: `(?<!\\+\\+|--)(?<=[({\\[,?=>:*]|&&|\\|\\||\\?|\\*\\/|^await|[^\\._$[:alnum:]]await|^return|[^\\._$[:alnum:]]return|^default|[^\\._$[:alnum:]]default|^yield|[^\\._$[:alnum:]]yield|^)\\s*(?=(<)\\s*(script)\\b(?![^>]*/>)(?=[^>]*>))`,
          end: `(?!(<)\\s*(script)\\b(?![^>]*/>)(?=[^>]*>))`,
          patterns: [{ include: `#jsx-tag-script` }],
        },
        "jsx-tag": {
          name: `meta.tag.js`,
          begin: `(?=(<)\\s*(?:([_$[:alpha:]][-_$[:alnum:].]*)(?<!\\.|-)(:))?((?:(?!children)[a-z][a-z0-9]*|(?:children|([_$[:alpha:]][-_$[:alnum:]]*(?:\\.[_$[:alpha:]][-_$[:alnum:]]*)*)))(?<!-))(?=((<\\s*)|(\\s+))(?!\\?)|\\/?>))`,
          end: `(/>)|(?:(</)\\s*(?:([_$[:alpha:]][-_$[:alnum:].]*)(?<!\\.|-)(:))?((?:(?!children)[a-z][a-z0-9]*|(?:children|([_$[:alpha:]][-_$[:alnum:]]*(?:\\.[_$[:alpha:]][-_$[:alnum:]]*)*)))(?<!-))?\\s*(>))`,
          endCaptures: {
            1: { name: `punctuation.definition.tag.end.js` },
            2: { name: `punctuation.definition.tag.begin.js` },
            3: { name: `entity.name.tag.namespace.js` },
            4: { name: `punctuation.separator.namespace.js` },
            5: { name: `entity.name.tag.js` },
            6: { name: `support.class.component.js` },
            7: { name: `punctuation.definition.tag.end.js` },
          },
          patterns: [
            {
              begin: `(<)\\s*(?:([_$[:alpha:]][-_$[:alnum:].]*)(?<!\\.|-)(:))?((?:(?!children)[a-z][a-z0-9]*|(?:children|([_$[:alpha:]][-_$[:alnum:]]*(?:\\.[_$[:alpha:]][-_$[:alnum:]]*)*)))(?<!-))(?=((<\\s*)|(\\s+))(?!\\?)|\\/?>)`,
              beginCaptures: {
                1: { name: `punctuation.definition.tag.begin.js` },
                2: { name: `entity.name.tag.namespace.js` },
                3: { name: `punctuation.separator.namespace.js` },
                4: { name: `entity.name.tag.js` },
                5: { name: `support.class.component.js` },
              },
              end: `(?=[/]?>)`,
              patterns: [
                { include: `#comment` },
                { include: `#type-arguments` },
                { include: `#jsx-tag-attributes` },
              ],
            },
            {
              begin: `(>)`,
              beginCaptures: {
                1: { name: `punctuation.definition.tag.end.js` },
              },
              end: `(?=</)`,
              contentName: `meta.jsx.children.js`,
              patterns: [{ include: `#jsx-children` }],
            },
          ],
        },
        "jsx-tag-dynamic-in-expression": {
          begin: `(?<!\\+\\+|--)(?<=[({\\[,?=>:*]|&&|\\|\\||\\?|\\*\\/|^await|[^\\._$[:alnum:]]await|^return|[^\\._$[:alnum:]]return|^default|[^\\._$[:alnum:]]default|^yield|[^\\._$[:alnum:]]yield|^)\\s*(?=<\\{)`,
          end: `(?!<\\{)`,
          patterns: [{ include: `#jsx-tag-dynamic` }],
        },
        "jsx-tag-dynamic": {
          name: `meta.tag.js`,
          begin: `(?=<\\{)`,
          end: `(/>)|(?:(</)\\s*(\\{)\\s*([[:upper:]][_$[:alnum:]]*(?:\\.[_$[:alpha:]][_$[:alnum:]]*)*)\\s*(\\})\\s*(>))|(?:(</)\\s*(\\{)([^}]*)(\\})\\s*(>))`,
          endCaptures: {
            1: { name: `punctuation.definition.tag.end.js` },
            2: { name: `punctuation.definition.tag.begin.js` },
            3: { name: `punctuation.definition.tag.begin.js` },
            4: {
              name: `meta.embedded.expression.js source.js.embedded.tsrx support.class.component.js`,
            },
            5: { name: `punctuation.definition.tag.end.js` },
            6: { name: `punctuation.definition.tag.end.js` },
            7: { name: `punctuation.definition.tag.begin.js` },
            8: { name: `punctuation.definition.tag.begin.js` },
            9: {
              name: `meta.embedded.expression.js source.js.embedded.tsrx`,
              patterns: [{ include: `#expression` }],
            },
            10: { name: `punctuation.definition.tag.end.js` },
            11: { name: `punctuation.definition.tag.end.js` },
          },
          patterns: [
            {
              begin: `(<)(\\{)`,
              beginCaptures: {
                1: { name: `punctuation.definition.tag.begin.js` },
                2: { name: `punctuation.definition.tag.begin.js` },
              },
              end: `(?=[/]?>)`,
              patterns: [
                {
                  begin: `\\G`,
                  end: `(\\})`,
                  endCaptures: {
                    1: { name: `punctuation.definition.tag.end.js` },
                  },
                  contentName: `meta.embedded.expression.js source.js.embedded.tsrx`,
                  patterns: [
                    {
                      match: `\\G\\s*([[:upper:]][_$[:alnum:]]*(?:\\.[_$[:alpha:]][_$[:alnum:]]*)*)\\s*(?=\\})`,
                      captures: { 1: { name: `support.class.component.js` } },
                    },
                    { include: `#expression` },
                  ],
                },
                { include: `#comment` },
                { include: `#type-arguments` },
                { include: `#jsx-tag-attributes` },
              ],
            },
            {
              begin: `(>)`,
              beginCaptures: {
                1: { name: `punctuation.definition.tag.end.js` },
              },
              end: `(?=</)`,
              contentName: `meta.jsx.children.js`,
              patterns: [{ include: `#jsx-children` }],
            },
          ],
        },
        "jsx-children": {
          patterns: [
            { include: `#jsx-evaluated-code` },
            { include: `#tsrx-template-comment` },
            { include: `#tsrx-template-child-directive` },
            { include: `#jsx-tag-code` },
            { include: `#jsx-tag-style` },
            { include: `#jsx-tag-script` },
            { include: `#jsx-tag-fragment` },
            { include: `#jsx-tag-dynamic` },
            { include: `#jsx-tag-without-attributes` },
            { include: `#jsx-tag` },
            { include: `#jsx-entities` },
            { include: `#jsx-text` },
          ],
        },
        "jsx-text": {
          match: `(?:(?![ \\t]*/\\*)(?![ \\t]*@(?:\\{|if|for|switch|try)(?![_$[:alnum:]]))(?![ \\t]*@(?:case|default)(?![_$[:alnum:]])(?=[^\\n{}]*:))(?![ \\t]*@(?:else|empty|pending|catch)(?![_$[:alnum:]])(?=[ \\t]*(?:\\(|\\{|[^\\n{}]+\\{)))(?:@(?!(?:\\{|if|for|switch|try|case|default|else|empty|pending|catch)(?![_$[:alnum:]]))|[^<>{}&@]))+`,
        },
        "jsx-code-text": { match: `[^<>{}&]+` },
        "jsx-attribute-expression": {
          patterns: [
            { include: `#tsrx-template-block-directive` },
            { include: `#jsx-tag-code-in-expression` },
            { include: `#jsx-tag-style-in-expression` },
            { include: `#jsx-tag-script-in-expression` },
            { include: `#jsx-tag-fragment` },
            { include: `#jsx-tag-dynamic-in-expression` },
            { include: `#jsx-tag-without-attributes-in-expression` },
            { include: `#jsx-tag-in-expression` },
            { include: `#expressionWithoutIdentifiers` },
            { include: `#identifiers` },
            { include: `#expressionPunctuations` },
          ],
        },
        "non-jsx-expression": {
          patterns: [
            { include: `#tsrx-template-child-directive` },
            { include: `#tsrx-template-block-directive` },
            { include: `#tsrx-template-directive` },
            { include: `#jsx-tag-code-in-expression` },
            { include: `#jsx-tag-style-in-expression` },
            { include: `#jsx-tag-script-in-expression` },
            { include: `#jsx-tag-fragment` },
            { include: `#jsx-tag-dynamic-in-expression` },
            { include: `#jsx-tag-without-attributes-in-expression` },
            { include: `#jsx-tag-in-expression` },
            { include: `#expressionWithoutIdentifiers` },
            { include: `#identifiers` },
            { include: `#expressionPunctuations` },
          ],
        },
        "jsx-evaluated-code": {
          contentName: `meta.embedded.expression.js source.js.embedded.tsrx`,
          begin: `\\{`,
          end: `\\}`,
          beginCaptures: {
            0: { name: `punctuation.section.embedded.begin.js` },
          },
          endCaptures: { 0: { name: `punctuation.section.embedded.end.js` } },
          patterns: [{ include: `#jsx-attribute-expression` }],
        },
        "jsx-entities": {
          patterns: [
            {
              name: `constant.character.entity.js`,
              match: `(&)([a-zA-Z0-9]+|#[0-9]+|#x[0-9a-fA-F]+)(;)`,
              captures: {
                1: { name: `punctuation.definition.entity.js` },
                3: { name: `punctuation.definition.entity.js` },
              },
            },
          ],
        },
        "jsx-tag-attributes": {
          name: `meta.tag.attributes.js`,
          begin: `\\s+`,
          end: `(?=[/]?>)`,
          patterns: [
            { include: `#comment` },
            { include: `#jsx-tag-attribute-name` },
            { include: `#jsx-tag-attribute-assignment` },
            { include: `#jsx-string-double-quoted` },
            { include: `#jsx-string-single-quoted` },
            { include: `#jsx-evaluated-code` },
            { include: `#jsx-tag-attributes-illegal` },
          ],
        },
        "jsx-tag-attribute-name": {
          match: `(?x)
  \\s*
  (?:([_$[:alpha:]][-_$[:alnum:].]*)(:))?
  ([_$[:alpha:]][-_$[:alnum:]]*)
  (?=\\s|=|/?>|/\\*|//)`,
          captures: {
            1: { name: `entity.other.attribute-name.namespace.js` },
            2: { name: `punctuation.separator.namespace.js` },
            3: { name: `entity.other.attribute-name.js` },
          },
        },
        "jsx-tag-attribute-assignment": {
          name: `keyword.operator.assignment.js`,
          match: `=(?=\\s*(?:'|"|{|/\\*|//|\\n))`,
        },
        "jsx-string-double-quoted": {
          name: `string.quoted.double.js`,
          begin: `"`,
          end: `"`,
          beginCaptures: {
            0: { name: `punctuation.definition.string.begin.js` },
          },
          endCaptures: { 0: { name: `punctuation.definition.string.end.js` } },
          patterns: [{ include: `#jsx-entities` }],
        },
        "jsx-string-single-quoted": {
          name: `string.quoted.single.js`,
          begin: `'`,
          end: `'`,
          beginCaptures: {
            0: { name: `punctuation.definition.string.begin.js` },
          },
          endCaptures: { 0: { name: `punctuation.definition.string.end.js` } },
          patterns: [{ include: `#jsx-entities` }],
        },
        "module-declaration": {
          name: `meta.module-declaration.js`,
          begin: `\\b(module)\\s+([A-Za-z_$][\\w$]*)\\s*(\\{)`,
          beginCaptures: {
            1: { name: `keyword.control.module.js` },
            2: { name: `entity.name.namespace.module.js` },
            3: { name: `punctuation.definition.block.js` },
          },
          end: `\\}`,
          endCaptures: { 0: { name: `punctuation.definition.block.js` } },
          patterns: [{ include: `#statements` }],
        },
        "jsx-tag-attributes-illegal": {
          name: `invalid.illegal.attribute.js`,
          match: `\\S+`,
        },
        "jsx-tag-fragment": {
          name: `meta.tag.fragment.js`,
          begin: `(<)(>)`,
          beginCaptures: {
            1: { name: `punctuation.definition.tag.begin.js` },
            2: { name: `punctuation.definition.tag.end.js` },
          },
          end: `(</)\\s*(>)`,
          endCaptures: {
            1: { name: `punctuation.definition.tag.begin.js` },
            2: { name: `punctuation.definition.tag.end.js` },
          },
          contentName: `meta.jsx.children.js`,
          patterns: [{ include: `#jsx-children` }],
        },
      }));
  }))();
}
p();
export {
  l as brackets,
  o as comment,
  f as default,
  s as directives,
  c as docblock,
  u as jsdoctype,
  d as jsx,
  i as regex,
  a as regexp,
  n as string,
  r as template,
  t as type,
};
//# sourceMappingURL=tsrx.types-and-jsx-7076429c22c1.js.map
