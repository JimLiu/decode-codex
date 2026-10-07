import { a as e, n as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  N as r,
  P as i,
  h as a,
  n as o,
  t as s,
} from "./CompilerIntrinsics-6c455d02932c.js";
import { r as c } from "./LocaleResolver-18772a29cc05.js";
import { O as l, l as u } from "./src-6fce1607dcba.js";
import { c as d, s as f } from "./CancelablePromise-1b4ea2c20d28.js";
var p = n((e, t) => {
    ((t.path = `chatgpt_finance/src/TypeUtils`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.optionalNonNegativeInteger =
        e.stringValue =
        e.optionalNonBlankString =
        e.readPositiveInteger =
        e.readNonNegativeInteger =
        e.readNonBlankString =
        e.toEnum =
        e.readObject =
        e.isDefined =
        e.isFiniteNumber =
        e.isRecord =
          void 0));
    function n(e) {
      return typeof e == `object` && !!e && !Array.isArray(e);
    }
    e.isRecord = n;
    function r(e) {
      return typeof e == `number` && Number.isFinite(e);
    }
    e.isFiniteNumber = r;
    function i(e) {
      return e !== void 0;
    }
    e.isDefined = i;
    function a(e, t) {
      if (!n(e)) throw TypeError(`${t} must be an object`);
      return e;
    }
    e.readObject = a;
    function o(e, t) {
      return Object.values(e).find((e) => e === t) ?? e.Unknown;
    }
    e.toEnum = o;
    function s(e, t) {
      if (typeof e != `string` || e.trim().length === 0)
        throw TypeError(`${t} must be a nonempty string`);
      return e;
    }
    e.readNonBlankString = s;
    function c(e, t) {
      if (typeof e != `number` || !Number.isInteger(e) || e < 0)
        throw TypeError(`${t} must be a non-negative integer`);
      return e;
    }
    e.readNonNegativeInteger = c;
    function l(e, t) {
      let n = c(e, t);
      if (n === 0) throw TypeError(`${t} must be a positive integer`);
      return n;
    }
    e.readPositiveInteger = l;
    function u(e) {
      return typeof e == `string` && e.trim().length > 0 ? e : void 0;
    }
    e.optionalNonBlankString = u;
    function d(e) {
      return typeof e == `string` ? e : void 0;
    }
    e.stringValue = d;
    function f(e) {
      return typeof e == `number` && Number.isInteger(e) && e >= 0 ? e : void 0;
    }
    e.optionalNonNegativeInteger = f;
  }),
  m = n((e, t) => {
    ((t.path = `chatgpt_finance/src/FinanceInstitutionModels`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.resolveInstitutionLogo = e.decodeFinanceInstitutionsPage = void 0));
    var n = p();
    function r(e) {
      let t = (0, n.readObject)(e, `Finance institutions response`);
      if (!Array.isArray(t.institutions))
        throw TypeError(
          `Finance institutions response.institutions must be an array`,
        );
      return {
        institutions: t.institutions.map((e, t) => {
          let r = (0, n.readObject)(
              e,
              `Finance institutions response.institutions[${t}]`,
            ),
            a = (0, n.optionalNonBlankString)(r.logo);
          return Object.assign(
            {
              id: (0, n.readNonBlankString)(
                r.id,
                `Finance institutions response.institutions[${t}].id`,
              ),
              name: (0, n.readNonBlankString)(
                r.name,
                `Finance institutions response.institutions[${t}].name`,
              ),
            },
            a === void 0 ? {} : { logo: i(a) },
          );
        }),
        total: (0, n.readNonNegativeInteger)(
          t.total,
          `Finance institutions response.total`,
        ),
        offset: (0, n.readNonNegativeInteger)(
          t.offset,
          `Finance institutions response.offset`,
        ),
        limit: (0, n.readPositiveInteger)(
          t.limit,
          `Finance institutions response.limit`,
        ),
      };
    }
    e.decodeFinanceInstitutionsPage = r;
    function i(e) {
      return e.startsWith(`data:`) ||
        e.startsWith(`https://`) ||
        e.startsWith(`http://`)
        ? e
        : `data:image/png;base64,${e}`;
    }
    e.resolveInstitutionLogo = i;
  }),
  h = n(() => {
    var t = (globalThis.__valdiPreloadedStrings =
      globalThis.__valdiPreloadedStrings || {});
    ((t.chatgpt_finance = t.chatgpt_finance || {}),
      (t.chatgpt_finance[`strings/strings-en.json`] = function () {
        return (r(), e(i).default);
      }));
  }),
  g = n((e, t) => {
    ((t.path = `chatgpt_finance/src/Strings.js`),
      (e.default = l().buildInlineModule(
        `chatgpt_finance`,
        [
          `finance_dashboard_back_accessibility_label`,
          `finance_dashboard_empty_detail`,
          `finance_dashboard_empty_title`,
          `finance_dashboard_error_detail`,
          `finance_dashboard_error_title`,
          `finance_dashboard_hide_values_accessibility_label`,
          `finance_dashboard_load_more`,
          `finance_dashboard_loading_more_error`,
          `finance_dashboard_loading_more_status`,
          `finance_dashboard_overview_title`,
          `finance_dashboard_refresh`,
          `finance_dashboard_refreshing_status`,
          `finance_dashboard_show_values_accessibility_label`,
          `finance_dashboard_starter_card_accessibility_label`,
          `finance_dashboard_starter_section_title`,
          `finance_dashboard_subtitle`,
          `finance_dashboard_title`,
          `finance_dashboard_try_again`,
          `finance_dashboard_updated_status`,
          `finance_dashboard_widget_action_label`,
          `finance_dashboard_widgets_section_title`,
          `finance_linked_institution_fallback_name`,
        ],
        [
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          [0, 0],
          void 0,
          void 0,
          void 0,
          void 0,
          void 0,
          [0, 0],
          void 0,
          void 0,
        ],
        `am.ar.bg.bn.bs.ca.cs.da.de.el.en.es.es-ES.et.fi.fr.fr-CA.gu.hi.hr.hu.hy.id-ID.is.it.ja.ka.kk.kn.ko.lt.lv.mk.ml.mn.mr.ms.my.nb.nl.pa.pl.pt.pt-PT.ro.ru.sk.sl.so.sq.sr.sv.sw.ta.te.th.tl.tr.uk.ur.vi.zh-HK.zh-Hans.zh-Hant`.split(
          `.`,
        ),
        `strings/strings-am.json,strings/strings-ar.json,strings/strings-bg.json,strings/strings-bn.json,strings/strings-bs.json,strings/strings-ca.json,strings/strings-cs.json,strings/strings-da.json,strings/strings-de.json,strings/strings-el.json,strings/strings-en.json,strings/strings-es.json,strings/strings-es-ES.json,strings/strings-et.json,strings/strings-fi.json,strings/strings-fr.json,strings/strings-fr-CA.json,strings/strings-gu.json,strings/strings-hi.json,strings/strings-hr.json,strings/strings-hu.json,strings/strings-hy.json,strings/strings-id-ID.json,strings/strings-is.json,strings/strings-it.json,strings/strings-ja.json,strings/strings-ka.json,strings/strings-kk.json,strings/strings-kn.json,strings/strings-ko.json,strings/strings-lt.json,strings/strings-lv.json,strings/strings-mk.json,strings/strings-ml.json,strings/strings-mn.json,strings/strings-mr.json,strings/strings-ms.json,strings/strings-my.json,strings/strings-nb.json,strings/strings-nl.json,strings/strings-pa.json,strings/strings-pl.json,strings/strings-pt.json,strings/strings-pt-PT.json,strings/strings-ro.json,strings/strings-ru.json,strings/strings-sk.json,strings/strings-sl.json,strings/strings-so.json,strings/strings-sq.json,strings/strings-sr.json,strings/strings-sv.json,strings/strings-sw.json,strings/strings-ta.json,strings/strings-te.json,strings/strings-th.json,strings/strings-tl.json,strings/strings-tr.json,strings/strings-uk.json,strings/strings-ur.json,strings/strings-vi.json,strings/strings-zh-HK.json,strings/strings-zh-Hans.json,strings/strings-zh-Hant.json`.split(
          `,`,
        ),
      )),
      h());
  }),
  _ = n((e, t) => {
    ((t.path = `chatgpt_finance/src/FinanceAccountLinkingModels`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.decodeFinanceAccountLinkingStatus =
        e.decodeFinanceAccountLinkingSession =
        e.decodeFinanceAccountLinks =
        e.FinanceAccountLinkingPlatform =
          void 0));
    var n = d(),
      r = n.createJsonSerializer({
        kind: n.JsonSchemaKind.Object,
        name: `FinanceAccountLinkingStatusWire`,
        fields: [
          {
            name: `finished`,
            jsonName: `finished`,
            schema: { kind: n.JsonSchemaKind.Boolean },
            optional: !1,
            resilient: !1,
          },
          {
            name: `linkedInstitutions`,
            jsonName: `linked_institutions`,
            schema: {
              kind: n.JsonSchemaKind.Array,
              element: {
                kind: n.JsonSchemaKind.Object,
                name: `FinanceLinkedInstitutionWire`,
                fields: [
                  {
                    name: `institutionId`,
                    jsonName: `institution_id`,
                    schema: { kind: n.JsonSchemaKind.String },
                    optional: !1,
                    resilient: !1,
                  },
                  {
                    name: `name`,
                    jsonName: `name`,
                    schema: { kind: n.JsonSchemaKind.String, nullable: !0 },
                    optional: !1,
                    resilient: !1,
                  },
                  {
                    name: `logo`,
                    jsonName: `logo`,
                    schema: { kind: n.JsonSchemaKind.String, nullable: !0 },
                    optional: !1,
                    resilient: !1,
                  },
                  {
                    name: `accountCount`,
                    jsonName: `account_count`,
                    schema: { kind: n.JsonSchemaKind.Number },
                    optional: !1,
                    resilient: !1,
                  },
                ],
              },
            },
            optional: !0,
            resilient: !1,
          },
        ],
      });
    f();
    var i = m(),
      a = g(),
      o = p(),
      s;
    (function (e) {
      ((e[(e.IOS = 0)] = `IOS`),
        (e[(e.Android = 1)] = `Android`),
        (e[(e.Web = 2)] = `Web`));
    })(s || (e.FinanceAccountLinkingPlatform = s = {}));
    function c(e) {
      let t = (0, o.readObject)(e, `Finance account links response`);
      if (!Array.isArray(t.links))
        throw TypeError(
          `Finance account links response.links must be an array`,
        );
      return t.links.map((e, t) => {
        let n = (0, o.readObject)(
          e,
          `Finance account links response.links[${t}]`,
        );
        if (!Array.isArray(n.accounts))
          throw TypeError(
            `Finance account links response.links[${t}].accounts must be an array`,
          );
        let r = [];
        for (let [e, i] of n.accounts.entries()) {
          let n = (0, o.readObject)(
            i,
            `Finance account links response.links[${t}].accounts[${e}]`,
          );
          if (
            typeof n.account_id != `string` ||
            n.account_id.trim().length === 0
          )
            continue;
          let a = (0, o.optionalNonBlankString)(n.item_id),
            s = (0, o.optionalNonBlankString)(n.name),
            c = (0, o.optionalNonBlankString)(n.official_name),
            u = (0, o.optionalNonBlankString)(n.mask),
            d = (0, o.optionalNonBlankString)(n.type),
            f = (0, o.optionalNonBlankString)(n.subtype),
            p = (0, o.optionalNonBlankString)(n.display_account_type),
            m = (0, o.optionalNonBlankString)(n.institution_id),
            h = l(n.balances);
          r.push(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(
                    Object.assign(
                      Object.assign(
                        Object.assign(
                          Object.assign(
                            Object.assign(
                              { id: n.account_id },
                              a === void 0 ? {} : { itemId: a },
                            ),
                            s === void 0 ? {} : { name: s },
                          ),
                          c === void 0 ? {} : { officialName: c },
                        ),
                        u === void 0 ? {} : { mask: u },
                      ),
                      d === void 0 ? {} : { type: d },
                    ),
                    f === void 0 ? {} : { subtype: f },
                  ),
                  p === void 0 ? {} : { displayAccountType: p },
                ),
                m === void 0 ? {} : { institutionId: m },
              ),
              h === void 0 ? {} : { balances: h },
            ),
          );
        }
        let a = (0, o.optionalNonBlankString)(n.item_id),
          s = (0, o.optionalNonBlankString)(n.status),
          c = (0, o.optionalNonBlankString)(n.sync_status),
          u = (0, o.optionalNonBlankString)(n.last_update),
          d = (0, o.optionalNonBlankString)(n.institution_logo);
        return Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(
                    {
                      id: (0, o.readNonBlankString)(
                        n.id,
                        `Finance account links response.links[${t}].id`,
                      ),
                    },
                    a === void 0 ? {} : { itemId: a },
                  ),
                  {
                    institutionName: (0, o.optionalNonBlankString)(
                      n.institution_name,
                    ),
                    institutionLogo:
                      d === void 0 ? void 0 : (0, i.resolveInstitutionLogo)(d),
                  },
                ),
                s === void 0 ? {} : { status: s },
              ),
              c === void 0 ? {} : { syncStatus: c },
            ),
            u === void 0 ? {} : { lastUpdate: u },
          ),
          { accounts: r },
        );
      });
    }
    e.decodeFinanceAccountLinks = c;
    function l(e) {
      if (!(0, o.isRecord)(e)) return;
      let t = (0, o.isFiniteNumber)(e.available) ? e.available : void 0,
        n = (0, o.isFiniteNumber)(e.current) ? e.current : void 0,
        r = (0, o.isFiniteNumber)(e.display) ? e.display : void 0,
        i = (0, o.isFiniteNumber)(e.net) ? e.net : void 0,
        a = (0, o.isFiniteNumber)(e.limit) ? e.limit : void 0,
        s = (0, o.optionalNonBlankString)(e.iso_currency_code),
        c = (0, o.optionalNonBlankString)(e.unofficial_currency_code),
        l = (0, o.optionalNonBlankString)(e.last_updated_datetime);
      return Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(
                    Object.assign({}, t === void 0 ? {} : { available: t }),
                    n === void 0 ? {} : { current: n },
                  ),
                  r === void 0 ? {} : { display: r },
                ),
                i === void 0 ? {} : { net: i },
              ),
              a === void 0 ? {} : { limit: a },
            ),
            s === void 0 ? {} : { isoCurrencyCode: s },
          ),
          c === void 0 ? {} : { unofficialCurrencyCode: c },
        ),
        l === void 0 ? {} : { lastUpdatedDatetime: l },
      );
    }
    function u(e) {
      let t = (0, o.readObject)(e, `Finance account linking session response`),
        n = (0, o.optionalNonBlankString)(t.finance_kit_sync_behavior);
      if (n !== void 0 && n !== `live` && n !== `simulated`)
        throw TypeError(
          `Finance account linking session response.finance_kit_sync_behavior must be live or simulated`,
        );
      return {
        oauthStateId: (0, o.readNonBlankString)(
          t.oauth_state_id,
          `Finance account linking session response.oauth_state_id`,
        ),
        linkToken: (0, o.readNonBlankString)(
          t.token,
          `Finance account linking session response.token`,
        ),
        financeKitSyncBehavior: n,
      };
    }
    e.decodeFinanceAccountLinkingSession = u;
    function h(e) {
      let t = r.decode(e);
      if (t.linkedInstitutions === void 0)
        throw TypeError(
          `Finance account linking state response.linked_institutions is required`,
        );
      return {
        finished: t.finished,
        linkedInstitutions: t.linkedInstitutions.map((e) => {
          if (!Number.isInteger(e.accountCount) || e.accountCount <= 0)
            throw TypeError(
              `Finance linked institution.account_count must be a positive integer`,
            );
          let t = (0, o.optionalNonBlankString)(e.logo);
          return Object.assign(
            Object.assign(
              {
                id: (0, o.readNonBlankString)(
                  e.institutionId,
                  `Finance linked institution.institution_id`,
                ),
                name:
                  (0, o.optionalNonBlankString)(e.name) ??
                  a.default.financeLinkedInstitutionFallbackName(),
              },
              t === void 0 ? {} : { logo: (0, i.resolveInstitutionLogo)(t) },
            ),
            { accountCount: e.accountCount },
          );
        }),
      };
    }
    e.decodeFinanceAccountLinkingStatus = h;
  }),
  v = n((e, t) => {
    ((t.path = `chatgpt_finance/src/FinanceCreditScoreModels`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.decodeFinanceCreditScoreSnapshot = e.FinanceCreditHealthFactorKey =
        void 0));
    var n = p(),
      r;
    (function (e) {
      ((e.PaymentHistory = `payment_history`),
        (e.CreditHistory = `credit_history`),
        (e.CreditUtilization = `credit_utilization`),
        (e.TotalBalances = `total_balances`),
        (e.AvailableCredit = `available_credit`),
        (e.CreditChecks = `credit_checks`));
    })(r || (e.FinanceCreditHealthFactorKey = r = {}));
    function i(e) {
      if (e === null) return;
      let t = `Finance credit score response`,
        r = (0, n.readObject)(e, t);
      return {
        scoreValue: s(r.score_value, `${t}.score_value`),
        disclosure: (0, n.readNonBlankString)(r.disclosure, `${t}.disclosure`),
        disclosureDetails: a(r.disclosure_details, `${t}.disclosure_details`),
        scoreModel: u(r.score_model, `${t}.score_model`),
        scoreDate: d(r.score_date, `${t}.score_date`),
        reportDate: d(r.report_date, `${t}.report_date`),
        creditHealthFactors: o(
          r.credit_health_factors,
          `${t}.credit_health_factors`,
        ),
        utilizationPercent: c(
          r.utilization_percent,
          `${t}.utilization_percent`,
        ),
        totalBalance: c(r.total_balance, `${t}.total_balance`),
        availableCredit: c(r.available_credit, `${t}.available_credit`),
        creditAgeMonths: l(r.credit_age_months, `${t}.credit_age_months`),
        inquiryCount: l(r.inquiry_count, `${t}.inquiry_count`),
      };
    }
    e.decodeFinanceCreditScoreSnapshot = i;
    function a(e, t) {
      if (e == null) return;
      let r = (0, n.readObject)(e, t);
      return {
        body: (0, n.readNonBlankString)(r.body, `${t}.body`),
        linkText: (0, n.readNonBlankString)(r.link_text, `${t}.link_text`),
        linkUrl: (0, n.readNonBlankString)(r.link_url, `${t}.link_url`),
      };
    }
    function o(e, t) {
      if (e === void 0) return [];
      if (!Array.isArray(e)) throw TypeError(`${t} must be an array`);
      return e.map((e, i) => {
        let a = `${t}[${i}]`,
          o = (0, n.readObject)(e, a),
          s = Object.values(r).find((e) => e === o.key);
        if (s === void 0)
          throw TypeError(`${a}.key must be a supported credit-health factor`);
        return { key: s, value: c(o.value, `${a}.value`) };
      });
    }
    function s(e, t) {
      if (
        !(0, n.isFiniteNumber)(e) ||
        !Number.isInteger(e) ||
        e < 300 ||
        e > 850
      )
        throw TypeError(`${t} must be an integer between 300 and 850`);
      return e;
    }
    function c(e, t) {
      if (e != null) {
        if (!(0, n.isFiniteNumber)(e))
          throw TypeError(`${t} must be a finite number`);
        return e;
      }
    }
    function l(e, t) {
      let n = c(e, t);
      if (n !== void 0 && (!Number.isInteger(n) || n < 0))
        throw TypeError(`${t} must be a non-negative integer`);
      return n;
    }
    function u(e, t) {
      return e == null ? void 0 : (0, n.readNonBlankString)(e, t);
    }
    function d(e, t) {
      let n = u(e, t);
      if (n === void 0) return;
      let r = Date.parse(n);
      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(n) ||
        n.startsWith(`0000-`) ||
        !Number.isFinite(r) ||
        new Date(r).toISOString().slice(0, 10) !== n
      )
        throw TypeError(`${t} must be an ISO calendar date`);
      return n;
    }
  }),
  y = n((e, t) => {
    ((t.path = `chatgpt_finance/src/FinanceCreditVerificationModels`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.decodeFinanceCreditVerificationResult =
        e.decodeFinanceCreditVerificationSession =
        e.decodeFinanceCreditVerificationEligibility =
        e.normalizeFinanceCreditVerificationId =
        e.FinanceCreditVerificationStatus =
        e.FinanceCreditReportStatus =
        e.FinanceCreditVerificationConnectionStatus =
        e.FinanceCreditVerificationEnvironment =
          void 0));
    var n = p(),
      r;
    (function (e) {
      ((e.Sandbox = `SANDBOX`), (e.Production = `PRODUCTION`));
    })(r || (e.FinanceCreditVerificationEnvironment = r = {}));
    var i;
    (function (e) {
      ((e.NotConnected = `not_connected`),
        (e.Pending = `pending`),
        (e.Connected = `connected`),
        (e.Unknown = `unknown`));
    })(i || (e.FinanceCreditVerificationConnectionStatus = i = {}));
    var a;
    (function (e) {
      ((e.Failed = `failed`), (e.Unknown = `unknown`));
    })(a || (e.FinanceCreditReportStatus = a = {}));
    var o;
    (function (e) {
      ((e.Connected = `connected`),
        (e.Pending = `pending`),
        (e.Failed = `failed`),
        (e.Expired = `expired`),
        (e.RequiresAction = `requires_action`),
        (e.Unknown = `unknown`));
    })(o || (e.FinanceCreditVerificationStatus = o = {}));
    function s(e) {
      if (typeof e != `string`) return;
      let t = e.trim();
      return t.length > 0 && t.toLowerCase() !== `null` ? t : void 0;
    }
    e.normalizeFinanceCreditVerificationId = s;
    function c(e) {
      let t = (0, n.readObject)(
        e,
        `Finance credit verification eligibility response`,
      );
      if (typeof t.retryable != `boolean`)
        throw TypeError(
          `Finance credit verification eligibility response.retryable must be a boolean`,
        );
      if (
        t.pending_deletion !== void 0 &&
        typeof t.pending_deletion != `boolean`
      )
        throw TypeError(
          `Finance credit verification eligibility response.pending_deletion must be a boolean`,
        );
      if (
        t.requires_bureau_contact !== void 0 &&
        typeof t.requires_bureau_contact != `boolean`
      )
        throw TypeError(
          `Finance credit verification eligibility response.requires_bureau_contact must be a boolean`,
        );
      return Object.assign(
        {
          connectionStatus: (0, n.toEnum)(i, t.connection_status),
          retryable: t.retryable,
          pendingDeletion: t.pending_deletion ?? !1,
          requiresBureauContact: t.requires_bureau_contact === !0,
        },
        d(t.report_status),
      );
    }
    e.decodeFinanceCreditVerificationEligibility = c;
    function l(e) {
      let t = (0, n.readObject)(
          e,
          `Finance credit verification start response`,
        ),
        i = (0, n.readNonBlankString)(
          t.verification_token,
          `Finance credit verification start response.verification_token`,
        ),
        a = Object.values(r).find((e) => e === t.provider_environment);
      if (a === void 0)
        throw TypeError(
          `Finance credit verification start response.provider_environment must be a supported environment`,
        );
      return { verificationToken: i, environment: a };
    }
    e.decodeFinanceCreditVerificationSession = l;
    function u(e) {
      let t = (0, n.readObject)(
          e,
          `Finance credit verification completion response`,
        ),
        r = (0, n.toEnum)(o, t.status);
      if (typeof t.retryable != `boolean`)
        throw TypeError(
          `Finance credit verification completion response.retryable must be a boolean`,
        );
      return Object.assign(
        {
          status: r,
          retryable: t.retryable,
          requiresBureauContact: t.requires_bureau_contact === !0,
        },
        d(t.report_status),
      );
    }
    e.decodeFinanceCreditVerificationResult = u;
    function d(e) {
      return e == null ? {} : { reportStatus: (0, n.toEnum)(a, e) };
    }
  }),
  b = n((e, t) => {
    ((t.path = `chatgpt_finance/src/FinanceProfileModels`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.decodeFinanceUserProfile = void 0));
    var n = d(),
      r = n.createJsonSerializer({
        kind: n.JsonSchemaKind.Object,
        name: `FinanceCapabilities`,
        fields: [
          {
            name: `linked_accounts`,
            jsonName: `linked_accounts`,
            schema: { kind: n.JsonSchemaKind.Boolean },
            optional: !1,
            resilient: !1,
          },
          {
            name: `credit_score`,
            jsonName: `credit_score`,
            schema: { kind: n.JsonSchemaKind.Boolean },
            optional: !1,
            resilient: !1,
          },
          {
            name: `manual_accounts`,
            jsonName: `manual_accounts`,
            schema: { kind: n.JsonSchemaKind.Boolean },
            optional: !1,
            resilient: !1,
          },
          {
            name: `stock_watchlist`,
            jsonName: `stock_watchlist`,
            schema: { kind: n.JsonSchemaKind.Boolean },
            optional: !1,
            resilient: !1,
          },
          {
            name: `taxes`,
            jsonName: `taxes`,
            schema: { kind: n.JsonSchemaKind.Boolean },
            optional: !1,
            resilient: !1,
          },
        ],
      });
    f();
    var i = p();
    function a(e) {
      let t = (0, i.readObject)(e, `Finance profile`),
        n = r.decode(t.capabilities);
      if (!Array.isArray(t.institutions))
        throw TypeError(`Finance profile institutions must be an array`);
      return {
        institutions: t.institutions.map((e, t) => {
          let n = (0, i.readObject)(e, `Finance profile institutions[${t}]`);
          if (!Array.isArray(n.accounts))
            throw TypeError(
              `Finance profile institution accounts must be an array`,
            );
          return Object.assign(Object.assign({}, n), {
            id: (0, i.readNonBlankString)(
              n.id,
              `Finance profile institution id`,
            ),
            provider: (0, i.readNonBlankString)(
              n.provider,
              `Finance profile institution provider`,
            ),
            accounts: n.accounts.map((e) =>
              (0, i.readObject)(e, `Finance profile account`),
            ),
          });
        }),
        capabilities: n,
      };
    }
    e.decodeFinanceUserProfile = a;
  }),
  x = n((e, t) => {
    ((t.path = `chatgpt_finance/src/FinanceModels`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.financeWidgetInitialStateJson =
        e.mergeFinanceDashboardPages =
        e.decodeFinanceDashboardPage =
        e.FinanceStarterActionKind =
        e.FinanceWidgetSpan =
        e.FinanceDashboardPlacement =
          void 0));
    var n = p(),
      r;
    (function (e) {
      ((e.Full = `full`), (e.Half = `half`), (e.Unknown = `unknown`));
    })(r || (e.FinanceDashboardPlacement = r = {}));
    var i;
    (function (e) {
      ((e[(e.Half = 1)] = `Half`), (e[(e.Full = 2)] = `Full`));
    })(i || (e.FinanceWidgetSpan = i = {}));
    var a;
    (function (e) {
      ((e[(e.ConnectAccount = 0)] = `ConnectAccount`),
        (e[(e.StartConversation = 1)] = `StartConversation`));
    })(a || (e.FinanceStarterActionKind = a = {}));
    var o = `ledger_finance_onboarding_widget`,
      s = new Set([
        `finance-onboarding-connect-ledger`,
        `finance-accounts-add-account`,
        `repair-bank-connection`,
      ]);
    function c(e) {
      if (!(0, n.isRecord)(e))
        throw Error(`Finance dashboard response must be an object`);
      let t = e.widgets;
      if (t !== void 0 && !Array.isArray(t))
        throw Error(`Finance dashboard response widgets must be an array`);
      let r = (t ?? []).map((e, t) => d(e, t)).filter(n.isDefined),
        i = [],
        a = [];
      for (let e of r) {
        if (e.id.startsWith(o)) {
          let t = m(e);
          t !== void 0 && a.push(t);
          continue;
        }
        let t = f(e);
        t !== void 0 &&
          i.push({ rank: e.rank, sourceIndex: e.sourceIndex, widget: t });
      }
      return (
        i.sort(
          (e, t) =>
            (e.rank ?? 2 ** 53 - 1) - (t.rank ?? 2 ** 53 - 1) ||
            e.sourceIndex - t.sourceIndex,
        ),
        {
          widgets: i.map((e) => e.widget),
          starterCards: a,
          nextOffset: (0, n.optionalNonNegativeInteger)(
            e.dashboard_next_offset,
          ),
        }
      );
    }
    e.decodeFinanceDashboardPage = c;
    function l(e, t) {
      let n = new Map();
      (e.widgets.forEach((e) => n.set(e.id, e)),
        t.widgets.forEach((e) => n.set(e.id, e)));
      let r = new Map();
      return (
        e.starterCards.forEach((e) => r.set(e.id, e)),
        t.starterCards.forEach((e) => r.set(e.id, e)),
        {
          widgets: Array.from(n.values()),
          starterCards: Array.from(r.values()),
          nextOffset: t.nextOffset,
        }
      );
    }
    e.mergeFinanceDashboardPages = l;
    function u(e, t) {
      return JSON.stringify(
        Object.assign(Object.assign({}, e.initialState), {
          sensitive_values_hidden: t,
        }),
      );
    }
    e.financeWidgetInitialStateJson = u;
    function d(e, t) {
      if (
        (0, n.isRecord)(e) &&
        typeof e.id == `string` &&
        e.id.trim().length !== 0 &&
        (0, n.isRecord)(e.widget)
      )
        return {
          id: e.id,
          widget: e.widget,
          initialState: (0, n.isRecord)(e.initial_state)
            ? e.initial_state
            : void 0,
          placement: (0, n.toEnum)(r, e.dashboard_placement),
          span: (0, n.isFiniteNumber)(e.span) ? e.span : void 0,
          rank: (0, n.isFiniteNumber)(e.dashboard_rank)
            ? e.dashboard_rank
            : void 0,
          sourceIndex: t,
        };
    }
    function f(e) {
      if (typeof e.widget.type == `string` && e.widget.type.trim().length !== 0)
        return {
          id: e.id,
          span: h(e.span, e.placement),
          dil: e.widget,
          initialState: e.initialState,
        };
    }
    function m(e) {
      let t = e.initialState;
      if (t === void 0) return;
      let r = (0, n.optionalNonBlankString)(t.id),
        i = (0, n.optionalNonBlankString)(t.title),
        o = (0, n.stringValue)(t.description),
        c = (0, n.optionalNonBlankString)(t.prompt);
      if (r !== void 0 && i !== void 0 && o !== void 0 && c !== void 0)
        return {
          id: r,
          title: i,
          description: o,
          prompt: c,
          icon: (0, n.optionalNonBlankString)(t.icon),
          ctaLabel: (0, n.optionalNonBlankString)(t.cta_label),
          actionKind: s.has(r) ? a.ConnectAccount : a.StartConversation,
        };
    }
    function h(e, t) {
      if (e !== void 0) return e < i.Full ? i.Half : i.Full;
      switch (t) {
        case r.Half:
          return i.Half;
        case r.Full:
        case r.Unknown:
          return i.Full;
      }
    }
  }),
  S = n((e, t) => {
    ((t.path = `chatgpt_finance/src/generated/FinanceSheepApiClient`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceSheepApiClient =
        e.decodeUserProfileRequest =
        e.decodeListLedgerLinksResponse =
        e.decodeLedgerWidgetResponse =
        e.decodeLedgerWidgetItemResponse =
        e.decodeLedgerUserProfileResponse =
        e.decodeLedgerSubmitPlaidPublicTokenResponse =
        e.decodeLedgerSubmitPlaidPublicTokenRequest =
        e.decodeLedgerStartOAuthFlowResponse =
        e.decodeLedgerStartOAuthFlowRequest =
        e.decodeLedgerProfileLinkResponse =
        e.decodeLedgerProfileInstitutionResponse =
        e.decodeLedgerProfileCapabilitiesResponse =
        e.decodeLedgerProfileBalanceResponse =
        e.decodeLedgerProfileAccountResponse =
        e.decodeLedgerOAuthStateResponse =
        e.decodeLedgerOAuthLinkedInstitutionResponse =
        e.decodeLedgerLinkResponse =
        e.decodeLedgerBalanceResponse =
        e.decodeLedgerAccountResponse =
        e.decodeJsonValue =
        e.decodeDashboardWidgetsRequest =
        e.decodeAccountLinksRequest =
        e.decodeAccountLinkingStateRequest =
        e.ClientApiDecodeError =
        e.ClientApiHTTPTransportError =
        e.ClientApiHTTPError =
          void 0));
    var n = class extends Error {
      constructor(e, t) {
        (super(e + `: HTTP ` + String(t)),
          (this.operation = e),
          (this.statusCode = t),
          (this.message = e + `: HTTP ` + String(t)));
      }
    };
    e.ClientApiHTTPError = n;
    var r = class extends Error {
      constructor(e, t) {
        (super(e + `: HTTP transport failed`),
          (this.operation = e),
          (this.failure = t),
          (this.message = e + `: HTTP transport failed`));
      }
    };
    e.ClientApiHTTPTransportError = r;
    var i = class extends Error {
      constructor(e, t) {
        (super(e + `: ` + t), (this.path = e), (this.message = e + `: ` + t));
      }
    };
    e.ClientApiDecodeError = i;
    function a(e, t) {
      return e + `.` + t;
    }
    function o(e, t) {
      if (typeof e != `object` || !e || Array.isArray(e))
        throw new i(t, `expected object`);
      return e;
    }
    function s(e, t, n) {
      let r = o(e, t),
        i = {};
      for (let e of Object.keys(r)) i[e] = n(r[e], a(t, e));
      return i;
    }
    function c(e, t) {
      if (typeof e != `string`) throw new i(t, `expected string`);
      return e;
    }
    function l(e, t) {
      if (typeof e != `number` || !Number.isFinite(e))
        throw new i(t, `expected finite number`);
      return e;
    }
    function u(e, t) {
      let n = l(e, t);
      if (!Number.isInteger(n)) throw new i(t, `expected integer`);
      return n;
    }
    function d(e, t) {
      if (typeof e != `boolean`) throw new i(t, `expected boolean`);
      return e;
    }
    function f(e, t) {
      if (e !== null) throw new i(t, `expected null`);
      return null;
    }
    function p(e, t, n) {
      if (!Array.isArray(e)) throw new i(t, `expected array`);
      return e.map((e, r) => n(e, t + `[` + String(r) + `]`));
    }
    function m(e, t, n) {
      for (let r of n)
        try {
          return r(e, t);
        } catch (e) {
          if (!(e instanceof i)) throw e;
        }
      throw new i(t, `did not match any supported schema`);
    }
    function h(e, t, n) {
      if (!n.includes(e)) throw new i(t, `expected one of ` + n.join(`, `));
      return e;
    }
    function g(e, t, a, o) {
      let s,
        c = !1;
      return {
        result: new Promise((l, u) => {
          let d = (e) => {
              c || ((c = !0), u(e));
            },
            f = (e) => {
              c || ((c = !0), l(e));
            },
            p;
          try {
            p = t();
          } catch (e) {
            d(e instanceof Error ? e : new i(o, `request failed`));
            return;
          }
          try {
            s = e.send(p, {
              onResponse(e) {
                try {
                  if (
                    !Number.isInteger(e.statusCode) ||
                    e.statusCode < 100 ||
                    e.statusCode > 599
                  )
                    throw new i(o, `response has invalid HTTP status`);
                  if (e.statusCode < 200 || e.statusCode >= 300)
                    throw new n(o, e.statusCode);
                  if (e.bodyText === void 0 || e.bodyText.length === 0)
                    throw new i(o, `response body is empty`);
                  let t;
                  try {
                    t = JSON.parse(e.bodyText);
                  } catch {
                    throw new i(o, `response body is invalid JSON`);
                  }
                  f(a(t, o + `.response`));
                } catch (e) {
                  d(e instanceof Error ? e : new i(o, `response failed`));
                }
              },
              onFailure(e) {
                d(new r(o, e));
              },
            });
          } catch {
            d(new r(o, void 0));
          }
        }),
        cancel() {
          c || s?.cancel();
        },
      };
    }
    function _(e, t) {
      let n = t,
        r = [];
      for (let e of Object.keys(n)) {
        let t = n[e];
        if (t == null) continue;
        let a = Array.isArray(t) ? t : [t];
        for (let t of a) {
          if (
            typeof t != `string` &&
            typeof t != `number` &&
            typeof t != `boolean`
          )
            throw new i(`query.` + e, `expected scalar query value`);
          r.push(encodeURIComponent(e) + `=` + encodeURIComponent(String(t)));
        }
      }
      return r.length === 0 ? e : e + `?` + r.join(`&`);
    }
    function v(e, t = `AccountLinkingStateRequest`) {
      return {
        oauth_state_id: c(o(e, t).oauth_state_id, a(t, `oauth_state_id`)),
      };
    }
    e.decodeAccountLinkingStateRequest = v;
    function y(e, t = `AccountLinksRequest`) {
      return (o(e, t), {});
    }
    e.decodeAccountLinksRequest = y;
    function b(e, t = `DashboardWidgetsRequest`) {
      let n = o(e, t);
      return Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              {},
              n.dashboard_offset === void 0
                ? {}
                : {
                    dashboard_offset: u(
                      n.dashboard_offset,
                      a(t, `dashboard_offset`),
                    ),
                  },
            ),
            n.dashboard_limit === void 0
              ? {}
              : {
                  dashboard_limit: m(
                    n.dashboard_limit,
                    a(t, `dashboard_limit`),
                    [(e, t) => u(e, t), (e, t) => f(e, t)],
                  ),
                },
          ),
          n.include_dashboard === void 0
            ? {}
            : {
                include_dashboard: d(
                  n.include_dashboard,
                  a(t, `include_dashboard`),
                ),
              },
        ),
        n.include_onboarding === void 0
          ? {}
          : {
              include_onboarding: d(
                n.include_onboarding,
                a(t, `include_onboarding`),
              ),
            },
      );
    }
    e.decodeDashboardWidgetsRequest = b;
    function x(e, t = `JsonValue`) {
      return e;
    }
    e.decodeJsonValue = x;
    function S(e, t = `LedgerAccountResponse`) {
      let n = o(e, t);
      return Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(
                    Object.assign(
                      Object.assign(
                        Object.assign(
                          {},
                          n.account_id === void 0
                            ? {}
                            : {
                                account_id: m(
                                  n.account_id,
                                  a(t, `account_id`),
                                  [(e, t) => c(e, t), (e, t) => f(e, t)],
                                ),
                              },
                        ),
                        n.balances === void 0
                          ? {}
                          : {
                              balances: m(n.balances, a(t, `balances`), [
                                (e, t) => C(e, t),
                                (e, t) => f(e, t),
                              ]),
                            },
                      ),
                      {
                        display_account_type: c(
                          n.display_account_type,
                          a(t, `display_account_type`),
                        ),
                      },
                    ),
                    n.institution_id === void 0
                      ? {}
                      : {
                          institution_id: m(
                            n.institution_id,
                            a(t, `institution_id`),
                            [(e, t) => c(e, t), (e, t) => f(e, t)],
                          ),
                        },
                  ),
                  n.item_id === void 0
                    ? {}
                    : {
                        item_id: m(n.item_id, a(t, `item_id`), [
                          (e, t) => c(e, t),
                          (e, t) => f(e, t),
                        ]),
                      },
                ),
                n.mask === void 0
                  ? {}
                  : {
                      mask: m(n.mask, a(t, `mask`), [
                        (e, t) => c(e, t),
                        (e, t) => f(e, t),
                      ]),
                    },
              ),
              { name: c(n.name, a(t, `name`)) },
            ),
            n.official_name === void 0
              ? {}
              : {
                  official_name: m(n.official_name, a(t, `official_name`), [
                    (e, t) => c(e, t),
                    (e, t) => f(e, t),
                  ]),
                },
          ),
          n.subtype === void 0
            ? {}
            : {
                subtype: m(n.subtype, a(t, `subtype`), [
                  (e, t) => c(e, t),
                  (e, t) => f(e, t),
                ]),
              },
        ),
        n.type === void 0
          ? {}
          : {
              type: m(n.type, a(t, `type`), [
                (e, t) => c(e, t),
                (e, t) => f(e, t),
              ]),
            },
      );
    }
    e.decodeLedgerAccountResponse = S;
    function C(e, t = `LedgerBalanceResponse`) {
      let n = o(e, t);
      return Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(
                    Object.assign(
                      {},
                      n.available === void 0
                        ? {}
                        : {
                            available: m(n.available, a(t, `available`), [
                              (e, t) => l(e, t),
                              (e, t) => f(e, t),
                            ]),
                          },
                    ),
                    n.current === void 0
                      ? {}
                      : {
                          current: m(n.current, a(t, `current`), [
                            (e, t) => l(e, t),
                            (e, t) => f(e, t),
                          ]),
                        },
                  ),
                  { display: l(n.display, a(t, `display`)) },
                ),
                n.iso_currency_code === void 0
                  ? {}
                  : {
                      iso_currency_code: m(
                        n.iso_currency_code,
                        a(t, `iso_currency_code`),
                        [(e, t) => c(e, t), (e, t) => f(e, t)],
                      ),
                    },
              ),
              n.last_updated_datetime === void 0
                ? {}
                : {
                    last_updated_datetime: m(
                      n.last_updated_datetime,
                      a(t, `last_updated_datetime`),
                      [(e, t) => c(e, t), (e, t) => f(e, t)],
                    ),
                  },
            ),
            n.limit === void 0
              ? {}
              : {
                  limit: m(n.limit, a(t, `limit`), [
                    (e, t) => l(e, t),
                    (e, t) => f(e, t),
                  ]),
                },
          ),
          n.net === void 0
            ? {}
            : {
                net: m(n.net, a(t, `net`), [
                  (e, t) => l(e, t),
                  (e, t) => f(e, t),
                ]),
              },
        ),
        n.unofficial_currency_code === void 0
          ? {}
          : {
              unofficial_currency_code: m(
                n.unofficial_currency_code,
                a(t, `unofficial_currency_code`),
                [(e, t) => c(e, t), (e, t) => f(e, t)],
              ),
            },
      );
    }
    e.decodeLedgerBalanceResponse = C;
    function w(e, t = `LedgerLinkResponse`) {
      let n = o(e, t);
      return Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                {
                  accounts: p(n.accounts, a(t, `accounts`), (e, t) => S(e, t)),
                  accounts_num: u(n.accounts_num, a(t, `accounts_num`)),
                  id: c(n.id, a(t, `id`)),
                },
                n.institution_logo === void 0
                  ? {}
                  : {
                      institution_logo: m(
                        n.institution_logo,
                        a(t, `institution_logo`),
                        [(e, t) => c(e, t), (e, t) => f(e, t)],
                      ),
                    },
              ),
              n.institution_name === void 0
                ? {}
                : {
                    institution_name: m(
                      n.institution_name,
                      a(t, `institution_name`),
                      [(e, t) => c(e, t), (e, t) => f(e, t)],
                    ),
                  },
            ),
            {
              is_financekit_link: d(
                n.is_financekit_link,
                a(t, `is_financekit_link`),
              ),
            },
          ),
          n.item_id === void 0
            ? {}
            : {
                item_id: m(n.item_id, a(t, `item_id`), [
                  (e, t) => c(e, t),
                  (e, t) => f(e, t),
                ]),
              },
        ),
        {
          last_update: c(n.last_update, a(t, `last_update`)),
          status: c(n.status, a(t, `status`)),
          sync_status: c(n.sync_status, a(t, `sync_status`)),
        },
      );
    }
    e.decodeLedgerLinkResponse = w;
    function T(e, t = `LedgerOAuthLinkedInstitutionResponse`) {
      let n = o(e, t);
      return {
        account_count: u(n.account_count, a(t, `account_count`)),
        institution_id: c(n.institution_id, a(t, `institution_id`)),
        logo: m(n.logo, a(t, `logo`), [(e, t) => c(e, t), (e, t) => f(e, t)]),
        name: m(n.name, a(t, `name`), [(e, t) => c(e, t), (e, t) => f(e, t)]),
      };
    }
    e.decodeLedgerOAuthLinkedInstitutionResponse = T;
    function E(e, t = `LedgerOAuthStateResponse`) {
      let n = o(e, t);
      return Object.assign(
        Object.assign(
          {
            connected_accounts: u(
              n.connected_accounts,
              a(t, `connected_accounts`),
            ),
            finished: d(n.finished, a(t, `finished`)),
            is_prod: d(n.is_prod, a(t, `is_prod`)),
          },
          n.linked_institutions === void 0
            ? {}
            : {
                linked_institutions: p(
                  n.linked_institutions,
                  a(t, `linked_institutions`),
                  (e, t) => T(e, t),
                ),
              },
        ),
        {
          status: h(n.status, a(t, `status`), [
            `initializing`,
            `linked`,
            `error`,
            `disconnected`,
          ]),
        },
      );
    }
    e.decodeLedgerOAuthStateResponse = E;
    function D(e, t = `LedgerProfileAccountResponse`) {
      let n = o(e, t);
      return {
        account_created_at: c(n.account_created_at, a(t, `account_created_at`)),
        account_id: m(n.account_id, a(t, `account_id`), [
          (e, t) => c(e, t),
          (e, t) => f(e, t),
        ]),
        account_updated_at: c(n.account_updated_at, a(t, `account_updated_at`)),
        balances: m(n.balances, a(t, `balances`), [
          (e, t) => O(e, t),
          (e, t) => f(e, t),
        ]),
        balances_updated_at: m(
          n.balances_updated_at,
          a(t, `balances_updated_at`),
          [(e, t) => c(e, t), (e, t) => f(e, t)],
        ),
        holder_category: m(n.holder_category, a(t, `holder_category`), [
          (e, t) => c(e, t),
          (e, t) => f(e, t),
        ]),
        institution_id: m(n.institution_id, a(t, `institution_id`), [
          (e, t) => c(e, t),
          (e, t) => f(e, t),
        ]),
        item_id: m(n.item_id, a(t, `item_id`), [
          (e, t) => c(e, t),
          (e, t) => f(e, t),
        ]),
        last_successful_update: m(
          n.last_successful_update,
          a(t, `last_successful_update`),
          [(e, t) => c(e, t), (e, t) => f(e, t)],
        ),
        mask: m(n.mask, a(t, `mask`), [(e, t) => c(e, t), (e, t) => f(e, t)]),
        name: m(n.name, a(t, `name`), [(e, t) => c(e, t), (e, t) => f(e, t)]),
        official_name: m(n.official_name, a(t, `official_name`), [
          (e, t) => c(e, t),
          (e, t) => f(e, t),
        ]),
        persistent_account_id: m(
          n.persistent_account_id,
          a(t, `persistent_account_id`),
          [(e, t) => c(e, t), (e, t) => f(e, t)],
        ),
        provider: c(n.provider, a(t, `provider`)),
        subtype: m(n.subtype, a(t, `subtype`), [
          (e, t) => c(e, t),
          (e, t) => f(e, t),
        ]),
        type: m(n.type, a(t, `type`), [(e, t) => c(e, t), (e, t) => f(e, t)]),
      };
    }
    e.decodeLedgerProfileAccountResponse = D;
    function O(e, t = `LedgerProfileBalanceResponse`) {
      let n = o(e, t);
      return {
        available: m(n.available, a(t, `available`), [
          (e, t) => l(e, t),
          (e, t) => f(e, t),
        ]),
        current: m(n.current, a(t, `current`), [
          (e, t) => l(e, t),
          (e, t) => f(e, t),
        ]),
        display_balance: m(n.display_balance, a(t, `display_balance`), [
          (e, t) => l(e, t),
          (e, t) => f(e, t),
        ]),
        iso_currency_code: m(n.iso_currency_code, a(t, `iso_currency_code`), [
          (e, t) => c(e, t),
          (e, t) => f(e, t),
        ]),
        last_updated_datetime: m(
          n.last_updated_datetime,
          a(t, `last_updated_datetime`),
          [(e, t) => c(e, t), (e, t) => f(e, t)],
        ),
        limit: m(n.limit, a(t, `limit`), [
          (e, t) => l(e, t),
          (e, t) => f(e, t),
        ]),
        net_balance: m(n.net_balance, a(t, `net_balance`), [
          (e, t) => l(e, t),
          (e, t) => f(e, t),
        ]),
        unofficial_currency_code: m(
          n.unofficial_currency_code,
          a(t, `unofficial_currency_code`),
          [(e, t) => c(e, t), (e, t) => f(e, t)],
        ),
      };
    }
    e.decodeLedgerProfileBalanceResponse = O;
    function k(e, t = `LedgerProfileCapabilitiesResponse`) {
      let n = o(e, t);
      return {
        credit_score: d(n.credit_score, a(t, `credit_score`)),
        linked_accounts: d(n.linked_accounts, a(t, `linked_accounts`)),
        manual_accounts: d(n.manual_accounts, a(t, `manual_accounts`)),
        stock_watchlist: d(n.stock_watchlist, a(t, `stock_watchlist`)),
        taxes: d(n.taxes, a(t, `taxes`)),
      };
    }
    e.decodeLedgerProfileCapabilitiesResponse = k;
    function A(e, t = `LedgerProfileInstitutionResponse`) {
      let n = o(e, t);
      return {
        country_codes: m(n.country_codes, a(t, `country_codes`), [
          (e, t) => p(e, t, (e, t) => c(e, t)),
          (e, t) => f(e, t),
        ]),
        dtc_numbers: m(n.dtc_numbers, a(t, `dtc_numbers`), [
          (e, t) => p(e, t, (e, t) => c(e, t)),
          (e, t) => f(e, t),
        ]),
        has_oauth: m(n.has_oauth, a(t, `has_oauth`), [
          (e, t) => d(e, t),
          (e, t) => f(e, t),
        ]),
        id: c(n.id, a(t, `id`)),
        institution_created_at: c(
          n.institution_created_at,
          a(t, `institution_created_at`),
        ),
        institution_updated_at: c(
          n.institution_updated_at,
          a(t, `institution_updated_at`),
        ),
        logo: m(n.logo, a(t, `logo`), [(e, t) => c(e, t), (e, t) => f(e, t)]),
        name: m(n.name, a(t, `name`), [(e, t) => c(e, t), (e, t) => f(e, t)]),
        primary_color: m(n.primary_color, a(t, `primary_color`), [
          (e, t) => c(e, t),
          (e, t) => f(e, t),
        ]),
        products: m(n.products, a(t, `products`), [
          (e, t) => p(e, t, (e, t) => c(e, t)),
          (e, t) => f(e, t),
        ]),
        provider: c(n.provider, a(t, `provider`)),
        routing_numbers: m(n.routing_numbers, a(t, `routing_numbers`), [
          (e, t) => p(e, t, (e, t) => c(e, t)),
          (e, t) => f(e, t),
        ]),
        url: m(n.url, a(t, `url`), [(e, t) => c(e, t), (e, t) => f(e, t)]),
      };
    }
    e.decodeLedgerProfileInstitutionResponse = A;
    function j(e, t = `LedgerProfileLinkResponse`) {
      let n = o(e, t);
      return {
        accounts: p(n.accounts, a(t, `accounts`), (e, t) => D(e, t)),
        connection_error_code: m(
          n.connection_error_code,
          a(t, `connection_error_code`),
          [(e, t) => c(e, t), (e, t) => f(e, t)],
        ),
        connection_error_detected_at: m(
          n.connection_error_detected_at,
          a(t, `connection_error_detected_at`),
          [(e, t) => c(e, t), (e, t) => f(e, t)],
        ),
        connection_error_type: m(
          n.connection_error_type,
          a(t, `connection_error_type`),
          [(e, t) => c(e, t), (e, t) => f(e, t)],
        ),
        created_at: c(n.created_at, a(t, `created_at`)),
        data_products: p(n.data_products, a(t, `data_products`), (e, t) =>
          c(e, t),
        ),
        id: c(n.id, a(t, `id`)),
        institution: m(n.institution, a(t, `institution`), [
          (e, t) => A(e, t),
          (e, t) => f(e, t),
        ]),
        is_financekit_link: d(n.is_financekit_link, a(t, `is_financekit_link`)),
        item_id: c(n.item_id, a(t, `item_id`)),
        provider: c(n.provider, a(t, `provider`)),
        status: c(n.status, a(t, `status`)),
        sync_status: c(n.sync_status, a(t, `sync_status`)),
        updated_at: c(n.updated_at, a(t, `updated_at`)),
      };
    }
    e.decodeLedgerProfileLinkResponse = j;
    function M(e, t = `LedgerStartOAuthFlowRequest`) {
      let n = o(e, t);
      return Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  {},
                  n.android_package_name === void 0
                    ? {}
                    : {
                        android_package_name: m(
                          n.android_package_name,
                          a(t, `android_package_name`),
                          [(e, t) => c(e, t), (e, t) => f(e, t)],
                        ),
                      },
                ),
                n.flow_id === void 0
                  ? {}
                  : {
                      flow_id: m(n.flow_id, a(t, `flow_id`), [
                        (e, t) => c(e, t),
                        (e, t) => f(e, t),
                      ]),
                    },
              ),
              n.institution_id === void 0
                ? {}
                : {
                    institution_id: m(
                      n.institution_id,
                      a(t, `institution_id`),
                      [(e, t) => c(e, t), (e, t) => f(e, t)],
                    ),
                  },
            ),
            n.link_id === void 0
              ? {}
              : {
                  link_id: m(n.link_id, a(t, `link_id`), [
                    (e, t) => c(e, t),
                    (e, t) => f(e, t),
                  ]),
                },
          ),
          n.native_android === void 0
            ? {}
            : { native_android: d(n.native_android, a(t, `native_android`)) },
        ),
        n.native_ios === void 0
          ? {}
          : { native_ios: d(n.native_ios, a(t, `native_ios`)) },
      );
    }
    e.decodeLedgerStartOAuthFlowRequest = M;
    function N(e, t = `LedgerStartOAuthFlowResponse`) {
      let n = o(e, t);
      return Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                {},
                n.finance_kit_sync_behavior === void 0
                  ? {}
                  : {
                      finance_kit_sync_behavior: m(
                        n.finance_kit_sync_behavior,
                        a(t, `finance_kit_sync_behavior`),
                        [
                          (e, t) => h(e, t, [`live`, `simulated`]),
                          (e, t) => f(e, t),
                        ],
                      ),
                    },
              ),
              { oauth_state_id: c(n.oauth_state_id, a(t, `oauth_state_id`)) },
            ),
            n.plaid_user_id === void 0
              ? {}
              : {
                  plaid_user_id: m(n.plaid_user_id, a(t, `plaid_user_id`), [
                    (e, t) => c(e, t),
                    (e, t) => f(e, t),
                  ]),
                },
          ),
          n.provider === void 0
            ? {}
            : { provider: c(n.provider, a(t, `provider`)) },
        ),
        n.token === void 0
          ? {}
          : {
              token: m(n.token, a(t, `token`), [
                (e, t) => c(e, t),
                (e, t) => f(e, t),
              ]),
            },
      );
    }
    e.decodeLedgerStartOAuthFlowResponse = N;
    function P(e, t = `LedgerSubmitPlaidPublicTokenRequest`) {
      let n = o(e, t);
      return {
        link_token: c(n.link_token, a(t, `link_token`)),
        public_token: c(n.public_token, a(t, `public_token`)),
      };
    }
    e.decodeLedgerSubmitPlaidPublicTokenRequest = P;
    function F(e, t = `LedgerSubmitPlaidPublicTokenResponse`) {
      let n = o(e, t);
      return Object.assign(
        {},
        n.status === void 0 ? {} : { status: c(n.status, a(t, `status`)) },
      );
    }
    e.decodeLedgerSubmitPlaidPublicTokenResponse = F;
    function I(e, t = `LedgerUserProfileResponse`) {
      let n = o(e, t);
      return {
        capabilities: k(n.capabilities, a(t, `capabilities`)),
        institutions: p(n.institutions, a(t, `institutions`), (e, t) =>
          j(e, t),
        ),
      };
    }
    e.decodeLedgerUserProfileResponse = I;
    function L(e, t = `LedgerWidgetItemResponse`) {
      let n = o(e, t);
      return Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  {},
                  n.dashboard_placement === void 0
                    ? {}
                    : {
                        dashboard_placement: m(
                          n.dashboard_placement,
                          a(t, `dashboard_placement`),
                          [
                            (e, t) => h(e, t, [`full`, `half`]),
                            (e, t) => f(e, t),
                          ],
                        ),
                      },
                ),
                n.dashboard_rank === void 0
                  ? {}
                  : {
                      dashboard_rank: m(
                        n.dashboard_rank,
                        a(t, `dashboard_rank`),
                        [(e, t) => u(e, t), (e, t) => f(e, t)],
                      ),
                    },
              ),
              { id: c(n.id, a(t, `id`)) },
            ),
            n.initial_state === void 0
              ? {}
              : {
                  initial_state: m(n.initial_state, a(t, `initial_state`), [
                    (e, t) => s(e, t, (e, t) => x(e, t)),
                    (e, t) => f(e, t),
                  ]),
                },
          ),
          n.span === void 0
            ? {}
            : {
                span: m(n.span, a(t, `span`), [
                  (e, t) => h(e, t, [1, 2]),
                  (e, t) => f(e, t),
                ]),
              },
        ),
        { widget: s(n.widget, a(t, `widget`), (e, t) => x(e, t)) },
      );
    }
    e.decodeLedgerWidgetItemResponse = L;
    function R(e, t = `LedgerWidgetResponse`) {
      let n = o(e, t);
      return Object.assign(
        Object.assign(
          {},
          n.dashboard_next_offset === void 0
            ? {}
            : {
                dashboard_next_offset: m(
                  n.dashboard_next_offset,
                  a(t, `dashboard_next_offset`),
                  [(e, t) => u(e, t), (e, t) => f(e, t)],
                ),
              },
        ),
        { widgets: p(n.widgets, a(t, `widgets`), (e, t) => L(e, t)) },
      );
    }
    e.decodeLedgerWidgetResponse = R;
    function z(e, t = `ListLedgerLinksResponse`) {
      return { links: p(o(e, t).links, a(t, `links`), (e, t) => w(e, t)) };
    }
    e.decodeListLedgerLinksResponse = z;
    function B(e, t = `UserProfileRequest`) {
      return (o(e, t), {});
    }
    ((e.decodeUserProfileRequest = B),
      (e.FinanceSheepApiClient = class {
        constructor(e) {
          this.transport = e;
        }
        userProfile() {
          return g(
            this.transport,
            () => ({ method: `GET`, path: `/backend-api/aip/ledger/profile` }),
            I,
            `userProfile`,
          );
        }
        dashboardWidgets(e) {
          return g(
            this.transport,
            () => ({
              method: `GET`,
              path: _(
                `/backend-api/aip/ledger/widgets`,
                b(e, `dashboardWidgets.request`),
              ),
            }),
            R,
            `dashboardWidgets`,
          );
        }
        accountLinks() {
          return g(
            this.transport,
            () => ({ method: `GET`, path: `/backend-api/aip/ledger/links` }),
            z,
            `accountLinks`,
          );
        }
        startAccountLinking(e) {
          return g(
            this.transport,
            () => {
              let t = M(e, `startAccountLinking.request`);
              return {
                method: `POST`,
                path: `/backend-api/aip/ledger/oauth/start`,
                bodyJson: JSON.stringify(t),
              };
            },
            N,
            `startAccountLinking`,
          );
        }
        submitPlaidPublicToken(e) {
          return g(
            this.transport,
            () => {
              let t = P(e, `submitPlaidPublicToken.request`);
              return {
                method: `POST`,
                path: `/backend-api/aip/ledger/oauth/submit-public-token`,
                bodyJson: JSON.stringify(t),
              };
            },
            F,
            `submitPlaidPublicToken`,
          );
        }
        accountLinkingState(e) {
          return g(
            this.transport,
            () => {
              let t = v(e, `accountLinkingState.request`);
              return {
                method: `GET`,
                path:
                  `/backend-api/aip/ledger/oauth/state/` +
                  encodeURIComponent(String(t.oauth_state_id)),
              };
            },
            E,
            `accountLinkingState`,
          );
        }
      }));
  }),
  C = n((e, t) => {
    ((t.path = `chatgpt_finance/src/FinanceApi`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.AuthenticatedFinanceApi =
        e.FinanceRequestError =
        e.FINANCE_DASHBOARD_PAGE_SIZE =
          void 0));
    var n = s(),
      r = u(),
      i = _(),
      a = v(),
      o = y(),
      c = m(),
      l = b(),
      d = x(),
      f = S();
    e.FINANCE_DASHBOARD_PAGE_SIZE = 4;
    var p = 20,
      h = 100,
      g;
    (function (e) {
      ((e.GetUserProfile = `get_user_profile`),
        (e.ListTransactions = `list_transactions`));
    })((g ||= {}));
    var C = `connectors://connector_693864f100e4819093e6ed9b651239f1`,
      w = class extends Error {
        constructor(e) {
          (super(`Finance request failed: ${r.OAINetworkResultKind[e]}`),
            (this.resultKind = e));
        }
      };
    ((e.FinanceRequestError = w),
      (e.AuthenticatedFinanceApi = class {
        constructor(e) {
          ((this.platformServices = e),
            (this.networkClient = new r.OAINetworkClient(e)),
            (this.sheepClient = new f.FinanceSheepApiClient(
              new T(e?.apiService),
            )));
        }
        userProfile() {
          return this.useSheep()
            ? O(this.sheepClient.userProfile(), l.decodeFinanceUserProfile)
            : k(
                this.networkClient.requestJson({
                  request: {
                    method: `GET`,
                    path: `/backend-api/aip/ledger/profile`,
                  },
                  decode: l.decodeFinanceUserProfile,
                }),
              );
        }
        dashboardWidgets(t, n) {
          return this.useSheep()
            ? O(
                this.sheepClient.dashboardWidgets({
                  dashboard_offset: t,
                  dashboard_limit: e.FINANCE_DASHBOARD_PAGE_SIZE,
                  include_onboarding: n,
                }),
                d.decodeFinanceDashboardPage,
              )
            : k(
                this.networkClient.requestJson({
                  request: {
                    method: `GET`,
                    path: `/backend-api/aip/ledger/widgets`,
                    query: {
                      dashboard_offset: String(t),
                      dashboard_limit: String(e.FINANCE_DASHBOARD_PAGE_SIZE),
                      include_onboarding: String(n),
                    },
                  },
                  decode: d.decodeFinanceDashboardPage,
                }),
              );
        }
        listInstitutions(e) {
          return k(
            this.networkClient.requestJson({
              request: {
                method: `GET`,
                path: `/backend-api/aip/ledger/institutions`,
                query: {
                  query: e.query,
                  offset: String(j(e.offset)),
                  limit: String(A(e.limit)),
                },
              },
              decode: c.decodeFinanceInstitutionsPage,
            }),
          );
        }
        accountLinks() {
          return this.useSheep()
            ? O(this.sheepClient.accountLinks(), i.decodeFinanceAccountLinks)
            : k(
                this.networkClient.requestJson({
                  request: {
                    method: `GET`,
                    path: `/backend-api/aip/ledger/links`,
                  },
                  decode: i.decodeFinanceAccountLinks,
                }),
              );
        }
        creditScore() {
          return k(
            this.networkClient.requestJson({
              request: {
                method: `GET`,
                path: `/backend-api/aip/ledger/credit/score`,
              },
              decode: a.decodeFinanceCreditScoreSnapshot,
            }),
          );
        }
        removeCreditAccount() {
          return k(
            this.networkClient.requestEmpty({
              method: `DELETE`,
              path: `/backend-api/aip/ledger/credit/connection`,
            }),
          );
        }
        startAccountLinking(e) {
          return this.useSheep()
            ? O(
                this.sheepClient.startAccountLinking(M(e)),
                i.decodeFinanceAccountLinkingSession,
              )
            : k(
                this.networkClient.requestJson({
                  request: {
                    method: `POST`,
                    path: `/backend-api/aip/ledger/oauth/start`,
                    jsonBody: M(e),
                  },
                  decode: i.decodeFinanceAccountLinkingSession,
                }),
              );
        }
        recordFunnelEvent(e) {
          return k(
            this.networkClient.requestEmpty({
              method: `POST`,
              path: `/backend-api/aip/ledger/funnel-events`,
              jsonBody: e,
            }),
          );
        }
        submitPlaidPublicToken(e, t) {
          return this.useSheep()
            ? O(
                this.sheepClient.submitPlaidPublicToken({
                  link_token: e,
                  public_token: t,
                }),
                () => void 0,
              )
            : k(
                this.networkClient.requestEmpty({
                  method: `POST`,
                  path: `/backend-api/aip/ledger/oauth/submit-public-token`,
                  jsonBody: { link_token: e, public_token: t },
                }),
              );
        }
        accountLinkingState(e) {
          return this.useSheep()
            ? O(
                this.sheepClient.accountLinkingState({ oauth_state_id: e }),
                i.decodeFinanceAccountLinkingStatus,
              )
            : k(
                this.networkClient.requestJson({
                  request: {
                    method: `GET`,
                    path: `/backend-api/aip/ledger/oauth/state/${encodeURIComponent(e)}`,
                  },
                  decode: i.decodeFinanceAccountLinkingStatus,
                }),
              );
        }
        creditVerificationEligibility() {
          return k(
            this.networkClient.requestJson({
              request: {
                method: `GET`,
                path: `/backend-api/aip/ledger/credit/connection`,
              },
              decode: o.decodeFinanceCreditVerificationEligibility,
            }),
          );
        }
        startCreditVerification() {
          return k(
            this.networkClient.requestJson({
              request: {
                method: `POST`,
                path: `/backend-api/aip/ledger/credit/verification/start`,
              },
              decode: o.decodeFinanceCreditVerificationSession,
            }),
          );
        }
        completeCreditVerification(e, t) {
          let n = (0, o.normalizeFinanceCreditVerificationId)(e);
          if (n === void 0)
            throw TypeError(
              `Finance credit verification requires a valid verification identifier`,
            );
          return k(
            this.networkClient.requestJson({
              request: {
                method: `POST`,
                path: `/backend-api/aip/ledger/credit/verification/complete`,
                jsonBody: Object.assign(
                  { verification_id: n },
                  t === void 0 ? {} : { flow_id: t },
                ),
              },
              decode: o.decodeFinanceCreditVerificationResult,
            }),
          );
        }
        getUserProfile(e) {
          return this.callTransactionsTool(g.GetUserProfile, {}, e);
        }
        listTransactions(e, t) {
          return this.callTransactionsTool(
            g.ListTransactions,
            {
              cursor: e.cursor,
              filters: e.filters.map((e) => ({
                field: e.field,
                operator: e.operator,
                value: e.value,
              })),
              limit: e.limit,
            },
            t,
          );
        }
        callTransactionsTool(e, t, n) {
          let r = Object.assign(
            {
              app_uri: C,
              method: `tools/call`,
              params: { name: e, arguments: t },
              message_id: n.messageId,
            },
            n.conversationId === void 0
              ? {}
              : { conversation_id: n.conversationId },
          );
          return k(
            this.networkClient.requestText({
              method: `POST`,
              path: `/backend-api/ecosystem/call_mcp`,
              jsonBody: r,
            }),
          );
        }
        useSheep() {
          return (0, n.isVersionAtLeast)(117)
            ? this.platformServices?.experimentService?.isFeatureFlagEnabled({
                flagName: `chatgpt-ledger-widgets-sheep-fastapi`,
              }) === !0
            : !1;
        }
      }));
    var T = class {
      constructor(e) {
        this.service = e;
      }
      send(e, t) {
        return (0, n.isVersionAtLeast)(117) && this.service !== void 0
          ? this.service.send(
              Object.assign(
                Object.assign(
                  { method: E(e.method), path: e.path },
                  e.bodyJson === void 0 ? {} : { bodyJson: e.bodyJson },
                ),
                { useSheepGateway: !0 },
              ),
              {
                onResponse: (e) => t.onResponse(e),
                onFailure: (e) => t.onFailure(new w(D(e))),
              },
            )
          : (t.onFailure(new w(r.OAINetworkResultKind.Unavailable)),
            { cancel() {} });
      }
    };
    function E(e) {
      switch (e) {
        case `GET`:
          return `GET`;
        case `POST`:
          return `POST`;
        case `PUT`:
          return `PUT`;
        case `PATCH`:
          return `PATCH`;
        case `DELETE`:
          return `DELETE`;
      }
    }
    function D(e) {
      switch (e.kind) {
        case 0:
          return r.OAINetworkResultKind.NetworkError;
        case 1:
          return r.OAINetworkResultKind.Timeout;
        case 2:
          return r.OAINetworkResultKind.Cancelled;
        case 3:
          return r.OAINetworkResultKind.HostRejected;
        default:
          return r.OAINetworkResultKind.UnknownError;
      }
    }
    function O(e, t) {
      return {
        cancel: () => e.cancel(),
        result: e.result.then(t).catch((e) => {
          throw e instanceof f.ClientApiHTTPTransportError &&
            e.failure instanceof w
            ? e.failure
            : e instanceof f.ClientApiHTTPError
              ? new w(r.OAINetworkResultKind.ServiceError)
              : e instanceof f.ClientApiDecodeError || e instanceof TypeError
                ? new w(r.OAINetworkResultKind.SerializationError)
                : new w(r.OAINetworkResultKind.UnknownError);
        }),
      };
    }
    function k(e) {
      return {
        cancel() {
          e.cancel();
        },
        result: e.result.then((e) => {
          if (e.kind !== r.OAINetworkResultKind.Success) throw new w(e.kind);
          return e.value;
        }),
      };
    }
    function A(e) {
      return e === void 0 || !Number.isFinite(e) || e < 1
        ? p
        : Math.min(Math.floor(e), h);
    }
    function j(e) {
      return e === void 0 || !Number.isFinite(e) || e < 0 ? 0 : Math.floor(e);
    }
    function M(e) {
      if (e.institutionId.trim().length === 0)
        throw TypeError(
          `Finance account linking requires a nonempty institution identifier`,
        );
      switch (e.platform) {
        case i.FinanceAccountLinkingPlatform.IOS:
          return {
            flow_id: e.flowId,
            native_ios: !0,
            institution_id: e.institutionId,
          };
        case i.FinanceAccountLinkingPlatform.Android:
          if (
            e.androidPackageName === void 0 ||
            e.androidPackageName.trim().length === 0
          )
            throw TypeError(
              `Native Android Finance account linking requires the host application package name`,
            );
          return {
            flow_id: e.flowId,
            native_android: !0,
            android_package_name: e.androidPackageName,
            institution_id: e.institutionId,
          };
        case i.FinanceAccountLinkingPlatform.Web:
          return {
            flow_id: e.flowId,
            native_android: !1,
            native_ios: !1,
            web_sdk: !0,
            institution_id: e.institutionId,
          };
      }
    }
  }),
  w = n((e, t) => {
    ((t.path = `valdi_core/src/Asset`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.getLoadedAssetMetadata =
        e.addAssetLoadObserver =
        e.resolveAssetOutputType =
        e.makeThemableAsset =
        e.makePlatformSpecificAsset =
        e.makeDirectionalAsset =
        e.makeAssetFromBytes =
        e.makeAssetFromUrl =
          void 0));
    var n = o(),
      r = c(),
      i = a(),
      s = (0, n.getValdiRuntime)(),
      l = (0, i.getModuleLoader)(t).package;
    function u(e) {
      return s.makeAssetFromUrl(l, e);
    }
    e.makeAssetFromUrl = u;
    function d(e) {
      return s.makeAssetFromBytes(l, e);
    }
    e.makeAssetFromBytes = d;
    function f(e, t) {
      return s.makeDirectionalAsset(l, e, t);
    }
    e.makeDirectionalAsset = f;
    function p(e, t) {
      return s.makePlatformSpecificAsset(l, e, t);
    }
    e.makePlatformSpecificAsset = p;
    function m(e) {
      return s.makeThemableAsset(l, e);
    }
    e.makeThemableAsset = m;
    function h(e, t) {
      switch (t) {
        case 0:
          return 0;
        case 1:
          switch (s.getBackendRenderingTypeForContextId(l, e)) {
            case 2:
              return 2;
            case 1:
              return 1;
            case 3:
              return 3;
          }
          break;
        case 2:
          switch (s.getBackendRenderingTypeForContextId(l, e)) {
            case 2:
              return 5;
            case 1:
              return 4;
            case 3:
              return r.Device.isIOS() ? 4 : r.Device.isAndroid() ? 5 : 7;
          }
          break;
        case 3:
          return 6;
        case 4:
          return 7;
      }
    }
    e.resolveAssetOutputType = h;
    function g(e, t, n, r, i) {
      return { unsubscribe: s.addAssetLoadObserver(l, e, t, n, r, i) };
    }
    e.addAssetLoadObserver = g;
    function _(e) {
      return s.getLoadedAssetMetadata(e);
    }
    e.getLoadedAssetMetadata = _;
  });
function T(e, t) {
  return {
    isFeatureFlagEnabled({ flagName: t }) {
      return e(t);
    },
    getLayer(e) {
      return new D(t(e));
    },
    getLayerBoolean({ layerName: e, parameterName: t }, n) {
      return this.getLayer(e).getBoolean(t, n);
    },
    getLayerInteger({ layerName: e, parameterName: n }, r) {
      if (!E(r)) return r;
      let i = t(e);
      if (!E(i.__value[n])) return r;
      let a = i.get(n, r);
      return a === 0 && r === 0 ? r : a;
    },
    getLayerDouble({ layerName: e, parameterName: t }, n) {
      return this.getLayer(e).getNumber(t, n);
    },
    getLayerString({ layerName: e, parameterName: t }, n) {
      return this.getLayer(e).getString(t, n);
    },
    getLayerStringList({ layerName: e, parameterName: t }, n) {
      return this.getLayer(e).getStringList(t, n);
    },
  };
}
function E(e) {
  return (
    typeof e == `number` &&
    Number.isInteger(e) &&
    e >= -2147483648 &&
    e <= 2147483647
  );
}
var D;
function O() {
  return (O = t(() => {
    D = class {
      layer;
      constructor(e) {
        this.layer = e;
      }
      getBoolean(e, t) {
        return this.layer.get(e, t);
      }
      getNumber(e, t) {
        return Number.isFinite(this.layer.__value[e])
          ? this.layer.get(e, t)
          : t;
      }
      getString(e, t) {
        return this.layer.get(e, t);
      }
      getStringList(e, t) {
        let n = this.layer.__value[e];
        return !Array.isArray(n) || !n.every((e) => typeof e == `string`)
          ? t
          : (this.layer.get(e, t), [...n]);
      }
    };
  }))();
}
function k(e) {
  return T(
    (t) => e.checkGate(t),
    (t) => e.getLayer(t),
  );
}
function A() {
  return (A = t(() => {
    O();
  }))();
}
export { y as a, p as c, C as i, A as n, v as o, w as r, _ as s, k as t };
//# sourceMappingURL=experiment-service-ac280e4df6ad.js.map
