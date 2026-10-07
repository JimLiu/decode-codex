const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./account-detail-a4286108e32c.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./chatgpt-ecosystem-widget-3680ccf27680.js",
      "./mcp-sandbox-rpc-19a7a68f39a9.js",
      "./load-account-linking-6b9be3190a5b.js",
      "./chatgpt_finance-6f5d98dfb009.js",
      "./widget-94a87e9874c1.js",
      "./mcp-app-host-styles-c4dc136c9e91.js",
      "./sandbox-origin-9d63362e01e9.js",
      "./resource-27ea7383abad.js",
      "./mcp-sandbox-element-c1a8ef489f77.js",
      "./mcp-app-follow-up-confirmation-dialog-e1b5ad0e23a5.js",
      "./observe-layout-motion-676fc3410cc0.js",
      "./back-forward-navigation-buttons-6ab07ab47367.js",
      "./inline-height-de22080375ee.js",
      "./widget-e4bfe9e3f201.css",
      "./frame-container-4dec2f67b6d3.js",
      "./open-button-5f6968470a3a.js",
      "./chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js",
      "./chatgpt-ecosystem-widget-resource-60da0e38a037.js",
      "./detail-panel-a85deea48bc1.js",
      "./preferences-ed0326185e61.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  BPt as r,
  D$ as i,
  FE as a,
  HMt as o,
  IE as s,
  Oin as c,
  P$ as l,
  Qun as u,
  Rin as d,
  TE as f,
  UPt as p,
  X5t as m,
  Y5t as h,
  YPt as ee,
  _7t as te,
  cE as g,
  cfn as _,
  ckt as v,
  dbt as y,
  eln as b,
  f7t as x,
  lE as ne,
  lbt as S,
  m7t as re,
  mkt as C,
  pbt as w,
  qMt as ie,
  sfn as T,
  wE as E,
  y7t as D,
  zPt as O,
} from "./app-shared-122c56612a72.js";
import {
  ALt as k,
  BAn as A,
  Ebt as ae,
  Ian as oe,
  Lan as se,
  Pbt as ce,
  e1t as le,
  gan as ue,
  jLt as de,
  n1t as fe,
  t1t as pe,
  van as me,
  zAn as he,
} from "./app-initial-69cd8dbddec5.js";
import { n as ge, t as _e } from "./CompilerIntrinsics-6c455d02932c.js";
import { r as ve } from "./LocaleResolver-18772a29cc05.js";
import { n as ye, t as be } from "./preferences-ed0326185e61.js";
import {
  C as xe,
  D as Se,
  E as Ce,
  S as we,
  T as Te,
  _ as Ee,
  a as De,
  b as Oe,
  d as ke,
  g as Ae,
  i as je,
  k as Me,
  m as Ne,
  n as Pe,
  p as Fe,
  s as Ie,
  t as Le,
  w as Re,
} from "./src-6fce1607dcba.js";
import {
  i as ze,
  n as Be,
  o as Ve,
  r as He,
  t as j,
} from "./experiment-service-ac280e4df6ad.js";
import {
  a as M,
  i as Ue,
  n as We,
  o as Ge,
  r as Ke,
  s as qe,
  t as N,
} from "./valdi-locale-27295dfc111c.js";
import { t as Je } from "./DateUtils-5d6508de5c82.js";
var Ye = t((e, t) => {
    ((t.path = `chatgpt_finance_accounts/src/FinanceAccountListModels`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceAccountStatus = e.FinanceAccountSectionId = void 0));
    var n;
    (function (e) {
      ((e.Cash = `cash`),
        (e.Investments = `investments`),
        (e.RealEstate = `real_estate`),
        (e.OtherAssets = `other_assets`),
        (e.CreditCards = `credit_cards`),
        (e.Loans = `loans`),
        (e.Payroll = `payroll`));
    })(n || (e.FinanceAccountSectionId = n = {}));
    var r;
    (function (e) {
      ((e[(e.RepairNeeded = 0)] = `RepairNeeded`),
        (e[(e.SyncFailed = 1)] = `SyncFailed`),
        (e[(e.Analyzing = 2)] = `Analyzing`),
        (e[(e.Syncing = 3)] = `Syncing`),
        (e[(e.Updated = 4)] = `Updated`));
    })(r || (e.FinanceAccountStatus = r = {}));
  }),
  Xe = t((e, t) => {
    ((t.path = `chatgpt_finance_accounts/src/FinanceAccountListUtils`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.formatFinanceBalance =
        e.formatFinanceAccountSharePercentage =
        e.accountStatusColor =
        e.normalizeInstitutionLogo =
        e.isActivelySyncing =
        e.expandSectionsWithNewAccounts =
        e.getFinanceAccountUpdatedLabel =
        e.getFinanceAccountStatus =
        e.isFinanceAccountLinkPending =
        e.isFinanceAccountLinkBroken =
        e.getFinanceAccountCurrency =
        e.getFinanceAccountDisplayBalance =
        e.getFinanceAccountSubtitle =
        e.getFinanceAccountRowTitle =
        e.getFinanceAccountSectionTitle =
        e.getFinanceAccountSectionId =
        e.buildFinanceAccountSections =
          void 0));
    var n = xe(),
      r = Me(),
      i = Ye(),
      a = Ke(),
      o = [
        i.FinanceAccountSectionId.Cash,
        i.FinanceAccountSectionId.Investments,
        i.FinanceAccountSectionId.RealEstate,
        i.FinanceAccountSectionId.OtherAssets,
        i.FinanceAccountSectionId.CreditCards,
        i.FinanceAccountSectionId.Loans,
        i.FinanceAccountSectionId.Payroll,
      ],
      s = new Set([
        i.FinanceAccountSectionId.CreditCards,
        i.FinanceAccountSectionId.Loans,
      ]),
      c = new Set([`syncing`, `synced_30d`]),
      l = { cd: `CD`, hsa: `HSA`, ira: `IRA` },
      u = `••••`,
      d = 0.1,
      f = 99.9;
    function p(e) {
      let t = e.flatMap((e) =>
          e.accounts.map((t) => ({ account: t, link: e })),
        ),
        n = new Map();
      for (let e of t) {
        let t = m(e.account),
          r = n.get(t) ?? [];
        (r.push(e), n.set(t, r));
      }
      let r = E(t),
        i = [];
      for (let e of o) {
        let t = n.get(e);
        t !== void 0 && t.length > 0 && i.push(T(e, t, r));
      }
      return i;
    }
    e.buildFinanceAccountSections = p;
    function m(e) {
      switch (e.type) {
        case `depository`:
          return i.FinanceAccountSectionId.Cash;
        case `investment`:
          return i.FinanceAccountSectionId.Investments;
        case `asset`:
          return e.subtype?.startsWith(`real_estate_`) === !0
            ? i.FinanceAccountSectionId.RealEstate
            : i.FinanceAccountSectionId.OtherAssets;
        case `credit`:
          return i.FinanceAccountSectionId.CreditCards;
        case `loan`:
          return i.FinanceAccountSectionId.Loans;
        case `payroll`:
          return i.FinanceAccountSectionId.Payroll;
        default:
          return i.FinanceAccountSectionId.OtherAssets;
      }
    }
    e.getFinanceAccountSectionId = m;
    function h(e) {
      switch (e) {
        case i.FinanceAccountSectionId.Cash:
          return a.default.financeAccountsSectionCash();
        case i.FinanceAccountSectionId.Investments:
          return a.default.financeAccountsSectionInvestments();
        case i.FinanceAccountSectionId.RealEstate:
          return a.default.financeAccountsSectionRealEstate();
        case i.FinanceAccountSectionId.OtherAssets:
          return a.default.financeAccountsSectionOtherAssets();
        case i.FinanceAccountSectionId.CreditCards:
          return a.default.financeAccountsSectionCreditCards();
        case i.FinanceAccountSectionId.Loans:
          return a.default.financeAccountsSectionLoans();
        case i.FinanceAccountSectionId.Payroll:
          return a.default.financeAccountsSectionPayroll();
      }
    }
    e.getFinanceAccountSectionTitle = h;
    function ee(e) {
      let { account: t, link: n } = e;
      return (
        t.name?.trim() ||
        t.officialName?.trim() ||
        (n.itemId === void 0
          ? k(t)
          : n.institutionName?.trim() ||
            a.default.financeAccountsFinancialInstitution())
      );
    }
    e.getFinanceAccountRowTitle = ee;
    function te(e) {
      return [k(e), e.mask?.replace(/[^0-9A-Za-z]/g, ``).slice(-4) ?? ``]
        .filter((e) => e.length > 0)
        .join(` · `);
    }
    e.getFinanceAccountSubtitle = te;
    function g(e) {
      let t = e.balances?.net;
      if (t !== void 0) return t;
      let n = e.balances?.display ?? e.balances?.current;
      if (n !== void 0)
        return e.type === `credit` || e.type === `loan`
          ? n === 0
            ? 0
            : -n
          : n;
    }
    e.getFinanceAccountDisplayBalance = g;
    function _(e) {
      let t = e.balances;
      return t === void 0
        ? void 0
        : (t.isoCurrencyCode ?? t.unofficialCurrencyCode ?? `USD`);
    }
    e.getFinanceAccountCurrency = _;
    function v(e) {
      return (
        e.itemId !== void 0 &&
        (e.status === `error` || e.status === `disconnected`)
      );
    }
    e.isFinanceAccountLinkBroken = v;
    function y(e) {
      return (
        e.itemId !== void 0 &&
        (e.status === `linked` || e.status === `initializing`) &&
        e.accounts.length === 0 &&
        (e.syncStatus === `idle` ||
          (e.syncStatus !== void 0 && c.has(e.syncStatus)))
      );
    }
    e.isFinanceAccountLinkPending = y;
    function b(e) {
      return v(e)
        ? i.FinanceAccountStatus.RepairNeeded
        : e.syncStatus === `failed`
          ? i.FinanceAccountStatus.SyncFailed
          : e.syncStatus === `synced_30d`
            ? i.FinanceAccountStatus.Analyzing
            : e.syncStatus === `syncing` || y(e)
              ? i.FinanceAccountStatus.Syncing
              : i.FinanceAccountStatus.Updated;
    }
    e.getFinanceAccountStatus = b;
    function x(e, t) {
      switch (b(e)) {
        case i.FinanceAccountStatus.RepairNeeded:
          return a.default.financeAccountsStatusRepairNeeded();
        case i.FinanceAccountStatus.SyncFailed:
          return a.default.financeAccountsStatusSyncFailed();
        case i.FinanceAccountStatus.Analyzing:
          return a.default.financeAccountsStatusAnalyzing();
        case i.FinanceAccountStatus.Syncing:
          return a.default.financeAccountsStatusSyncing();
        case i.FinanceAccountStatus.Updated:
          return A(e.lastUpdate, t);
      }
    }
    e.getFinanceAccountUpdatedLabel = x;
    function ne(e, t, n) {
      let r = new Set(
          t.flatMap((e) => e.selections.map(({ account: e }) => e.id)),
        ),
        i = n.filter((e) =>
          e.selections.some(({ account: e }) => !r.has(e.id)),
        );
      if (i.length === 0) return e;
      let a = n[0],
        o = new Set(e ?? (a === void 0 ? [] : [a.id]));
      for (let e of i) o.add(e.id);
      return o;
    }
    e.expandSectionsWithNewAccounts = ne;
    function S(e) {
      return v(e)
        ? !1
        : e.syncStatus === `syncing` || e.syncStatus === `synced_30d`;
    }
    e.isActivelySyncing = S;
    function re(e) {
      return e.startsWith(`http`) || e.startsWith(`data:`)
        ? e
        : `data:image/png;base64,${e}`;
    }
    e.normalizeInstitutionLogo = re;
    function C(e) {
      return e === i.FinanceAccountStatus.RepairNeeded
        ? n.OAIColor.TextStatusError
        : e === i.FinanceAccountStatus.SyncFailed
          ? n.OAIColor.TextStatusWarning
          : n.OAIColor.TextTertiary;
    }
    e.accountStatusColor = C;
    function w(e, t) {
      let n = e * 100;
      if (n > 0 && n < d)
        return a.default.financeAccountsShareLessThan(
          (0, r.formatNumber)(d, 1, t),
        );
      if (n > f && n < 100)
        return a.default.financeAccountsShareGreaterThan(
          (0, r.formatNumber)(f, 1, t),
        );
      let i = +((n > 0 && n < 1) || (n > 99 && n < 100));
      return (0, r.formatNumber)(n, i, t);
    }
    e.formatFinanceAccountSharePercentage = w;
    function ie(e, t, n, i, a) {
      if (n && (t === void 0 || a)) return u;
      if (t === void 0 || a) {
        let n = (0, r.formatNumber)(Math.round(e), 0, i);
        return a ? `${n} ${t}` : n;
      }
      let o = {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
          localeIdentifier: i,
        },
        s = (0, r.formatNumberWithCurrency)(n ? 0 : e, t, o);
      return n ? ae(s, (0, r.formatNumberWithCurrency)(1, t, o)) : s;
    }
    e.formatFinanceBalance = ie;
    function T(e, t, n) {
      let r = D(t, !1),
        i = s.has(e),
        a =
          !i &&
          n.assets.amount !== void 0 &&
          n.assets.amount > 0 &&
          r.amount !== void 0 &&
          r.amount > 0
            ? r.amount / n.assets.amount
            : void 0,
        o =
          i &&
          n.liabilities.amount !== void 0 &&
          n.liabilities.amount > 0 &&
          r.amount !== void 0 &&
          r.currency === n.liabilities.currency
            ? Math.abs(r.amount) / n.liabilities.amount
            : void 0;
      return {
        id: e,
        selections: [...t].sort(O),
        total: r.amount,
        currency: r.currency,
        assetShare: a,
        liabilityShare: o,
      };
    }
    function E(e) {
      let t = e.every((e) => e.account.balances?.net !== void 0),
        n = e.filter((e) => {
          let t = e.account.balances?.net;
          return !s.has(m(e.account)) && t !== void 0 && t > 0;
        }),
        r = e.filter((e) => s.has(m(e.account))),
        i = D(n, !1);
      return {
        assets: t ? i : Object.assign(Object.assign({}, i), { amount: void 0 }),
        liabilities: D(r, !0),
      };
    }
    function D(e, t) {
      let n = new Set(e.map((e) => _(e.account))),
        r = n.size === 1 ? n.values().next().value : void 0;
      return r === void 0 || e.some((e) => e.account.balances?.net === void 0)
        ? { amount: void 0, currency: r }
        : {
            amount: e.reduce((e, n) => {
              let r = n.account.balances?.net ?? 0;
              return e + (t ? Math.abs(r) : r);
            }, 0),
            currency: r,
          };
    }
    function O(e, t) {
      let n =
          e.account.balances?.display ??
          e.account.balances?.current ??
          e.account.balances?.net,
        r =
          t.account.balances?.display ??
          t.account.balances?.current ??
          t.account.balances?.net;
      return n === void 0 ? (r === void 0 ? 0 : 1) : r === void 0 ? -1 : r - n;
    }
    function k(e) {
      let t = e.displayAccountType ?? e.subtype ?? e.type;
      if (t === void 0) return a.default.financeAccountsAccountTypeFallback();
      let n = l[t.toLowerCase()];
      return n === void 0
        ? t
            .split(/[_\s-]+/)
            .filter((e) => e.length > 0)
            .map((e) => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase())
            .join(` `)
        : n;
    }
    function A(e, t) {
      if (e === void 0) return a.default.financeAccountsUpdatedRecently();
      let n = Date.parse(e);
      if (Number.isNaN(n)) return a.default.financeAccountsUpdatedRecently();
      let r = Math.max(0, Math.floor((t - n) / 1e3));
      if (r < 60) return a.default.financeAccountsUpdatedJustNow();
      if (r < 3600) {
        let e = Math.floor(r / 60);
        return e === 1
          ? a.default.financeAccountsUpdatedOneMinuteAgo(e)
          : a.default.financeAccountsUpdatedMultipleMinutesAgo(e);
      }
      if (r < 86400) {
        let e = Math.floor(r / 3600);
        return e === 1
          ? a.default.financeAccountsUpdatedOneHourAgo(e)
          : a.default.financeAccountsUpdatedMultipleHoursAgo(e);
      }
      let i = Math.floor(r / 86400);
      return i === 1
        ? a.default.financeAccountsUpdatedOneDayAgo(i)
        : a.default.financeAccountsUpdatedMultipleDaysAgo(i);
    }
    function ae(e, t) {
      let n = 0;
      for (; n < e.length && n < t.length && e[n] === t[n]; ) n += 1;
      if (n === e.length || n === t.length) return u;
      let r = 0;
      for (
        ;
        r < e.length - n &&
        r < t.length - n &&
        e[e.length - 1 - r] === t[t.length - 1 - r];

      )
        r += 1;
      return `${e.slice(0, n)}${u}${e.slice(e.length - r)}`;
    }
  }),
  Ze = t((e, t) => {
    ((t.path = `oai_ui/src/components/Dialog`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.Dialog = e.DialogPlacement = void 0));
    var n = Ce().jsx,
      r = n.makeNodePrototype(`view`, void 0, `_I-tiAvcmFFhQJER`),
      i = n.makeNodePrototype(`view`, void 0, `LLvo0PAUxlEJt_Fv`),
      a = n.makeNodePrototype(`view`, void 0, `T2bGqnfV_BwFDqUe`),
      o = xe(),
      s = Te(),
      c = Se(),
      l;
    ((function (e) {
      ((e[(e.Center = 0)] = `Center`), (e[(e.Bottom = 1)] = `Bottom`));
    })(l || (e.DialogPlacement = l = {})),
      (e.Dialog = class extends s.Component {
        constructor() {
          (super(...arguments),
            (this.handleBackdropPress = () => {
              this.viewModel.dismissible !== !1 && this.viewModel.onDismiss();
            }));
        }
        onRender() {
          if (!this.viewModel.isOpen) return;
          let e = this.viewModel.accessibilityId,
            t = this.viewModel.dismissible !== !1;
          (n.beginRender(r, void 0),
            n.setAttributeString(`accessibilityId`, e),
            n.setAttributeString(
              `justifyContent`,
              this.viewModel.placement === l.Bottom ? `flex-end` : `center`,
            ),
            n.setAttributeStyle(`style`, u.overlay),
            n.beginRender(i, void 0),
            n.setAttributeString(
              `accessibilityCategory`,
              t ? `button` : `view`,
            ),
            n.setAttributeString(
              `accessibilityId`,
              e === void 0 ? void 0 : `${e}.backdrop`,
            ),
            n.setAttributeString(
              `accessibilityLabel`,
              t ? `Dismiss dialog` : void 0,
            ),
            n.setAttributeString(
              `accessibilityNavigation`,
              t ? `leaf` : `ignored`,
            ),
            n.setAttributeFunction(`onTap`, this.handleBackdropPress),
            n.setAttributeStyle(`style`, u.backdrop),
            n.endRender(),
            n.beginRender(a, void 0),
            n.setAttributeString(
              `accessibilityId`,
              e === void 0 ? void 0 : `${e}.content`,
            ),
            n.setAttributeString(
              `accessibilityLabel`,
              this.viewModel.accessibilityLabel,
            ),
            n.setAttributeNumber(`marginBottom`, this.viewModel.bottomInset),
            n.setAttributeStyle(`style`, u.content),
            n.renderUnnamedSlot(this),
            n.endRender(),
            n.endRender());
        }
      }));
    var u = {
      overlay: new c.Style({
        accessibilityNavigation: `passthrough`,
        alignItems: `center`,
        bottom: 0,
        left: 0,
        padding: o.OAISpacing.Two,
        position: `absolute`,
        right: 0,
        top: 0,
        zIndex: 100,
      }),
      backdrop: new c.Style({
        backgroundColor: o.OAIColor.BgScrim,
        bottom: 0,
        left: 0,
        position: `absolute`,
        right: 0,
        top: 0,
      }),
      content: new c.Style({
        accessibilityCategory: `view`,
        accessibilityNavigation: `group`,
        backgroundColor: o.OAIColor.BgElevatedPrimary,
        borderColor: o.OAIColor.BorderDefault,
        borderRadius: o.OAIRadius.Xl,
        borderWidth: 1,
        flexDirection: `column`,
        maxHeight: `90%`,
        maxWidth: 560,
        padding: o.OAISpacing.One,
        width: `100%`,
      }),
    };
  }),
  Qe = t((e, t) => {
    ((t.path = `chatgpt_finance_accounts/src/FinanceCreditAccountUtils`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.buildFinanceCreditAccountMetrics =
        e.formatFinanceCreditReportedDate =
        e.formatFinanceCreditDate =
        e.formatFinanceCreditScore =
        e.isFinanceCreditDataEnabled =
          void 0));
    var n = ge().getValdiRuntime(),
      r = Ve(),
      i = Je(),
      a = Me(),
      o = Ke(),
      s = { flagName: `3788389430` },
      c = 864e5,
      l = `••••`;
    function u(e) {
      let t = e?.experimentService;
      if (t === void 0) return !1;
      try {
        return t.isFeatureFlagEnabled(s) === !0;
      } catch (e) {
        return (
          n.isLoggingEnabled &&
            console.warn(
              `Unable to evaluate the Finance credit-data gate: ` + String(e),
            ),
          !1
        );
      }
    }
    e.isFinanceCreditDataEnabled = u;
    function d(e, t, n) {
      return t ? l : (0, a.formatNumber)(e, 0, n);
    }
    e.formatFinanceCreditScore = d;
    function f(e, t) {
      return (0, i.formatDate)(new Date(e + `T12:00:00`), `MEDIUM`, {
        localeIdentifier: t,
      });
    }
    e.formatFinanceCreditDate = f;
    function p(e, t) {
      let n = e.reportDate ?? e.scoreDate,
        r = n === void 0 ? NaN : Date.parse(n);
      if (Number.isNaN(r))
        return o.default.financeAccountsCreditReportDateUnavailable();
      let i = new Date(t),
        a = Date.UTC(i.getFullYear(), i.getMonth(), i.getDate()),
        s = Math.max(0, Math.floor((a - r) / c));
      return s === 0
        ? o.default.financeAccountsCreditReportedToday()
        : s === 1
          ? o.default.financeAccountsCreditReportedYesterday()
          : o.default.financeAccountsCreditReportedRelativeDate(
              o.default.financeAccountsUpdatedMultipleDaysAgo(s),
            );
    }
    e.formatFinanceCreditReportedDate = p;
    function m(e, t, n) {
      let i = new Map(e.creditHealthFactors.map((e) => [e.key, e.value])),
        s = [],
        c = (e, n, r, i, a) => {
          n !== void 0 &&
            s.push({
              key: e,
              label: r,
              detailLabel: i,
              valueLabel: t ? l : a(n),
            });
        },
        u = (e) =>
          o.default.financeAccountsCreditPercentage(
            (0, a.formatNumber)(Math.round(e * 100) / 100, -1, n),
          ),
        d = (e) =>
          (0, a.formatNumberWithCurrency)(e, `USD`, {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
            localeIdentifier: n,
          });
      return (
        c(
          r.FinanceCreditHealthFactorKey.PaymentHistory,
          i.get(r.FinanceCreditHealthFactorKey.PaymentHistory),
          o.default.financeAccountsCreditMetricPaymentHistory(),
          o.default.financeAccountsCreditMetricOnTime(),
          u,
        ),
        c(
          r.FinanceCreditHealthFactorKey.CreditHistory,
          e.creditAgeMonths ??
            i.get(r.FinanceCreditHealthFactorKey.CreditHistory),
          o.default.financeAccountsCreditMetricCreditHistory(),
          o.default.financeAccountsCreditMetricOldestAccount(),
          (e) => h(e, n),
        ),
        c(
          r.FinanceCreditHealthFactorKey.CreditUtilization,
          i.get(r.FinanceCreditHealthFactorKey.CreditUtilization) ??
            e.utilizationPercent,
          o.default.financeAccountsCreditMetricCreditUsage(),
          o.default.financeAccountsCreditMetricUtilization(),
          u,
        ),
        c(
          r.FinanceCreditHealthFactorKey.TotalBalances,
          i.get(r.FinanceCreditHealthFactorKey.TotalBalances) ?? e.totalBalance,
          o.default.financeAccountsCreditMetricTotalBalances(),
          o.default.financeAccountsCreditMetricAllAccounts(),
          d,
        ),
        c(
          r.FinanceCreditHealthFactorKey.AvailableCredit,
          i.get(r.FinanceCreditHealthFactorKey.AvailableCredit) ??
            e.availableCredit,
          o.default.financeAccountsCreditMetricAvailableCredit(),
          o.default.financeAccountsCreditMetricAllAccounts(),
          d,
        ),
        c(
          r.FinanceCreditHealthFactorKey.CreditChecks,
          i.get(r.FinanceCreditHealthFactorKey.CreditChecks) ?? e.inquiryCount,
          o.default.financeAccountsCreditMetricCreditChecks(),
          o.default.financeAccountsCreditMetricReportedInquiries(),
          (e) =>
            e === 1
              ? o.default.financeAccountsCreditOneInquiry()
              : o.default.financeAccountsCreditMultipleInquiries(
                  (0, a.formatNumber)(e, 0, n),
                ),
        ),
        s
      );
    }
    e.buildFinanceCreditAccountMetrics = m;
    function h(e, t) {
      let n = Math.floor(e / 12),
        r = e % 12;
      return n === 0
        ? e === 1
          ? o.default.financeAccountsCreditOneMonth()
          : o.default.financeAccountsCreditMultipleMonths(
              (0, a.formatNumber)(e, 0, t),
            )
        : r === 0
          ? n === 1
            ? o.default.financeAccountsCreditOneYear()
            : o.default.financeAccountsCreditMultipleYears(
                (0, a.formatNumber)(n, 0, t),
              )
          : o.default.financeAccountsCreditYearsAndMonths(
              (0, a.formatNumber)(n, 0, t),
              (0, a.formatNumber)(r, 0, t),
            );
    }
  }),
  $e = t((e, t) => {
    ((t.path = `chatgpt_finance_accounts/src/FinanceCreditAccountDetailComponent`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceCreditAccountDetailScreen =
        e.FinanceCreditAccountDetailComponent =
          void 0));
    var n = ge().getValdiRuntime(),
      r = Ce().jsx,
      i = r.makeComponentPrototype(void 0, `TlROXx2lzKudvz4L`),
      a = r.makeComponentPrototype(void 0, `txn3T34VkCndTJPM`),
      o = r.makeNodePrototype(`view`, void 0, `ZRwwkW2erVd6BbZA`),
      s = r.makeNodePrototype(`scroll`, void 0, `hs9UwqieG4uVlWX4`),
      c = r.makeNodePrototype(`view`, void 0, `nlXALjn168nKocB4`),
      l = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-follow-up`],
        `jEx9CaNmz2v0a5fU`,
      ),
      u = r.makeNodePrototype(`view`, void 0, `Po8loySeM9uHyF27`),
      d = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-back`],
        `WlZL74KPf8E7nIj0`,
      ),
      f = r.makeNodePrototype(`label`, void 0, `iv9BWiSd1N3XTVN2`),
      p = r.makeNodePrototype(`view`, void 0, `0aiFOAh0hDFFFbRM`),
      m = r.makeComponentPrototype(void 0, `JS3XD1SO_cIC0Zaf`),
      h = r.makeNodePrototype(`label`, void 0, `td6Mc8AjYFpsAFkh`),
      ee = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-retry`],
        `CljhRm5Zz_AAJvE3`,
      ),
      te = r.makeNodePrototype(`view`, void 0, `f97RryvfmzrAzAKl`),
      g = r.makeNodePrototype(`view`, void 0, `kDqjF4ctVoUzLKk9`),
      _ = r.makeNodePrototype(`view`, void 0, `X0cEZDO11qmdbwmZ`),
      v = r.makeNodePrototype(`view`, void 0, `cRjeP7xPB95ML4zL`),
      y = r.makeComponentPrototype(void 0, `FxaACWe0BB_nC9DF`),
      b = r.makeNodePrototype(`view`, void 0, `seAoFqwOOobRW1QL`),
      x = r.makeNodePrototype(`label`, void 0, `pIQUMfWaKBjh9IhO`),
      ne = r.makeNodePrototype(`label`, void 0, `CHCElj0uVzfdwIe3`),
      S = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-remove`],
        `i8spiKiOaD2MRkUy`,
      ),
      re = r.makeNodePrototype(`view`, void 0, `sSOp4GUmxGoRKTKs`),
      C = r.makeComponentPrototype(void 0, `AiKVXFakiXvjq2BY`),
      w = r.makeNodePrototype(`view`, void 0, `sWfnPHS8QQbi_Rr4`),
      ie = r.makeNodePrototype(`view`, void 0, `AT6HAxhDX2JMYD7a`),
      T = r.makeNodePrototype(`label`, void 0, `2bik7GPq6VUwsyph`),
      E = r.makeNodePrototype(`view`, void 0, `_96c3wSGt3urkK_z`),
      D = r.makeNodePrototype(`view`, void 0, `5eJEhreX3QNoUPqr`),
      O = r.makeNodePrototype(`label`, void 0, `8tkm-A2FmoqpzOPV`),
      k = r.makeNodePrototype(
        `label`,
        [
          `accessibilityCategory`,
          `text`,
          `accessibilityId`,
          `finance-credit-disclosure-paragraph`,
          `accessibilityNavigation`,
          `cover`,
        ],
        `4WC1oDKTeepi2DQz`,
      ),
      A = r.makeNodePrototype(
        `label`,
        [`accessibilityId`, `finance-credit-disclosure`],
        `CMfxIO9BuIDZZuFd`,
      ),
      ae = r.makeNodePrototype(`view`, void 0, `7jb98OIOISnY7SE8`),
      oe = r.makeComponentPrototype(void 0, `Mbba_Yg1SqF_PNic`),
      se = r.makeNodePrototype(`view`, void 0, `Mqpneyv4TPlM3CaC`),
      ce = r.makeNodePrototype(`label`, void 0, `4phtUd5Y_2HYFpJp`),
      le = r.makeNodePrototype(`label`, void 0, `YebeGB2uHXjwG0ns`),
      ue = r.makeNodePrototype(`view`, void 0, `Inoskx1L1EqLe-xL`),
      de = r.makeComponentPrototype(void 0, `rsmyaWHlak2LqE3R`),
      fe = r.makeNodePrototype(`view`, void 0, `x9xNn9-5hT3xKLUs`),
      pe = r.makeNodePrototype(`label`, void 0, `YQcFnnYBORtc_vlR`),
      me = r.makeNodePrototype(`view`, void 0, `E28hQcDD_udvfRsG`),
      he = r.makeNodePrototype(`label`, void 0, `HYRKHWBQ02hOmVII`),
      ve = r.makeNodePrototype(`label`, void 0, `WDokV7iV6Dww0Y-Z`),
      ye = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-remove-dialog`],
        `fFyuP-0rF49jxWjS`,
      ),
      be = r.makeNodePrototype(`view`, void 0, `HzKkDjw2Bj_pJ2Ua`),
      Ae = r.makeNodePrototype(`label`, void 0, `EW1CybR82xsf7Puf`),
      Me = r.makeNodePrototype(`label`, void 0, `N8jc8NwyQrzkHTdx`),
      Pe = r.makeNodePrototype(`label`, void 0, `_1FMJd01-a6Zb-po`),
      Fe = r.makeNodePrototype(`view`, void 0, `h7PySoDXCPbvFFKX`),
      Le = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-remove-cancel`],
        `AfMoRfb6WXRQCuY5`,
      ),
      Be = r.makeComponentPrototype(
        [`accessibilityId`, `finance-credit-remove-confirm`],
        `3s6FD5lDwYKna147`,
      ),
      Ve = ze(),
      He = Oe(),
      j = we(),
      M = xe(),
      Ue = De(),
      We = Ee(),
      N = Ne(),
      Je = Ze(),
      Ye = Ge(),
      Xe = je(),
      $e = Te(),
      P = _e(),
      F = Se(),
      I = Re(),
      et = Ie(),
      tt = ke(),
      L = Qe(),
      nt = qe(),
      R = Ke();
    e.FinanceCreditAccountDetailComponent = class extends $e.Component {
      constructor() {
        (super(...arguments),
          (this.dismiss = () => {
            var e;
            (0, P.isVersionAtLeast)(67) &&
              ((e = this.context?.host) == null || e.dismiss());
          }),
          (this.handleRemoved = () => {
            var e;
            (0, P.isVersionAtLeast)(67) &&
              ((e = this.context?.host) == null || e.onCreditAccountRemoved());
          }),
          (this.followUp = () => {
            var e, t;
            (0, P.isVersionAtLeast)(67) &&
              ((t = (e = this.context?.host)?.followUp) == null || t.call(e));
          }));
      }
      onRender() {
        (r.beginComponent(rt, i, void 0, void 0),
          r.setViewModelProperty(
            `hideHeader`,
            this.viewModel.hideHeader === !0,
          ),
          r.setViewModelProperty(`initialScore`, void 0),
          r.setViewModelProperty(`isDarkMode`, this.viewModel.isDarkMode),
          r.setViewModelProperty(`locale`, this.viewModel.locale),
          r.setViewModelProperty(`onDismiss`, this.dismiss),
          r.setViewModelProperty(
            `onFollowUp`,
            this.hasFollowUp ? this.followUp : void 0,
          ),
          r.setViewModelProperty(`onRemoved`, this.handleRemoved),
          r.setViewModelProperty(
            `platformServices`,
            this.context?.platformServices,
          ),
          r.setViewModelProperty(`refreshKey`, this.viewModel.refreshKey),
          r.setViewModelProperty(
            `sensitiveValuesHidden`,
            this.viewModel.sensitiveValuesHidden === !0,
          ),
          r.endComponent());
      }
      get hasFollowUp() {
        return (0, P.isVersionAtLeast)(67)
          ? this.context?.host?.followUp !== void 0
          : !1;
      }
    };
    var z;
    (function (e) {
      ((e[(e.Loading = 0)] = `Loading`),
        (e[(e.Loaded = 1)] = `Loaded`),
        (e[(e.Failed = 2)] = `Failed`));
    })((z ||= {}));
    var B;
    (function (e) {
      ((e.Loaded = `credit_detail_loaded`),
        (e.Empty = `credit_detail_empty`),
        (e.Error = `credit_detail_error`),
        (e.DisconnectIntent = `credit_disconnect_intent`),
        (e.DisconnectCancelled = `credit_disconnect_cancelled`),
        (e.DisconnectSucceeded = `credit_disconnect_succeeded`),
        (e.DisconnectFailed = `credit_disconnect_failed`));
    })((B ||= {}));
    var V = {
        [B.Loaded]: `Credit Detail Loaded`,
        [B.Empty]: `Credit Detail Empty`,
        [B.Error]: `Credit Detail Error`,
        [B.DisconnectIntent]: `Credit Disconnect Intent`,
        [B.DisconnectCancelled]: `Credit Disconnect Cancelled`,
        [B.DisconnectSucceeded]: `Credit Disconnect Succeeded`,
        [B.DisconnectFailed]: `Credit Disconnect Failed`,
      },
      rt = class extends $e.StatefulComponent {
        constructor() {
          (super(...arguments),
            (this.state = {
              score: void 0,
              status: z.Loading,
              confirmingRemoval: !1,
              isRemoving: !1,
              hasRemoveError: !1,
            }),
            (this.readGeneration = 0),
            (this.removalGeneration = 0),
            (this.creditEnabled = !1),
            (this.analyticsDismissed = !1),
            (this.retryLoading = () => {
              this.loadScore();
            }),
            (this.dismiss = () => {
              ((this.analyticsDismissed = !0), this.viewModel.onDismiss());
            }),
            (this.requestRemoval = () => {
              this.state.score !== void 0 &&
                !this.state.confirmingRemoval &&
                !this.state.isRemoving &&
                (this.setState({ confirmingRemoval: !0, hasRemoveError: !1 }),
                this.track(B.DisconnectIntent));
            }),
            (this.cancelRemoval = () => {
              this.state.confirmingRemoval &&
                !this.state.isRemoving &&
                (this.setState({ confirmingRemoval: !1, hasRemoveError: !1 }),
                this.track(B.DisconnectCancelled));
            }),
            (this.removeAccount = () => {
              var e;
              let t = this.api;
              if (
                t === void 0 ||
                !this.state.confirmingRemoval ||
                this.state.isRemoving ||
                !(0, L.isFinanceCreditDataEnabled)(
                  this.viewModel.platformServices,
                )
              )
                return;
              ((this.readGeneration += 1),
                (e = this.activeRead) == null || e.cancel(),
                (this.activeRead = void 0));
              let r = ++this.removalGeneration;
              this.setState({ isRemoving: !0, hasRemoveError: !1 });
              let i = t.removeCreditAccount();
              ((this.activeRemoval = i),
                i.result.then(
                  () => {
                    r === this.removalGeneration &&
                      ((this.activeRemoval = void 0),
                      this.setState({
                        score: void 0,
                        status: z.Loaded,
                        confirmingRemoval: !1,
                        isRemoving: !1,
                        hasRemoveError: !1,
                      }),
                      this.track(B.DisconnectSucceeded),
                      this.viewModel.onRemoved(),
                      this.dismiss());
                  },
                  (e) => {
                    r === this.removalGeneration &&
                      (n.isLoggingEnabled &&
                        console.warn(
                          `Unable to remove authenticated Finance credit account: ` +
                            String(e),
                        ),
                      (this.activeRemoval = void 0),
                      this.setState({ isRemoving: !1, hasRemoveError: !0 }),
                      this.track(B.DisconnectFailed));
                  },
                ));
            }));
        }
        onCreate() {
          this.initializeOwner(this.viewModel.initialScore);
        }
        onViewModelUpdate() {
          if (this.viewModel.platformServices?.apiService !== this.apiService) {
            this.initializeOwner(void 0);
            return;
          }
          let e = (0, L.isFinanceCreditDataEnabled)(
              this.viewModel.platformServices,
            ),
            t = this.viewModel.refreshKey;
          (e !== this.creditEnabled || t !== this.observedRefreshKey) &&
            ((this.creditEnabled = e),
            (this.observedRefreshKey = t),
            e
              ? this.state.isRemoving || this.loadScore()
              : (this.cancelRequests(),
                this.setState({
                  score: void 0,
                  status: z.Loaded,
                  confirmingRemoval: !1,
                  isRemoving: !1,
                  hasRemoveError: !1,
                })));
        }
        onDestroy() {
          ((this.analyticsDismissed = !0), this.cancelRequests());
        }
        onRender() {
          let e = this.state.score,
            t =
              this.viewModel.isDarkMode === void 0
                ? j.OAIThemeMode.System
                : this.viewModel.isDarkMode
                  ? j.OAIThemeMode.Dark
                  : j.OAIThemeMode.Light;
          (r.beginComponent(j.OAITheme, a, void 0, void 0),
            r.setViewModelProperty(`fill`, !0),
            r.setViewModelProperty(`mode`, t),
            r.setUnnamedSlot(() => {
              (r.beginRender(o, void 0),
                r.setAttributeStyle(`style`, G.root),
                !this.viewModel.hideHeader && this.renderHeader(),
                r.beginRender(s, void 0),
                r.setAttributeStyle(`style`, G.scroll),
                e === void 0
                  ? this.renderUnavailableState()
                  : this.renderReport(e),
                r.endRender(),
                e !== void 0 &&
                  this.viewModel.onFollowUp !== void 0 &&
                  (r.beginRender(c, void 0),
                  r.setAttributeStyle(`style`, G.footer),
                  r.beginComponent(N.Button, l, void 0, void 0),
                  r.setViewModelProperty(`disabled`, this.state.isRemoving),
                  r.setViewModelProperty(
                    `label`,
                    R.default.financeAccountsCreditFollowUp(),
                  ),
                  r.setViewModelProperty(`onPress`, this.viewModel.onFollowUp),
                  r.setViewModelProperty(`size`, M.OAIControlSize.Md),
                  r.setViewModelProperty(`variant`, N.ButtonVariant.Secondary),
                  r.endComponent(),
                  r.endRender()),
                this.renderRemovalDialog(),
                r.endRender());
            }),
            r.endComponent());
        }
        renderHeader() {
          (r.beginRender(u, void 0),
            r.setAttributeStyle(`style`, G.header),
            r.beginComponent(Xe.IconButton, d, void 0, void 0),
            r.setViewModelProperty(
              `accessibilityLabel`,
              R.default.financeAccountsCreditBack(),
            ),
            r.setViewModelProperty(`onPress`, this.dismiss),
            r.setViewModelProperty(`size`, M.OAIControlSize.Md),
            r.setViewModelProperty(`src`, He.default.chevronLeftMd),
            r.endComponent(),
            r.beginRender(f, void 0),
            r.setAttributeStyle(`style`, G.headerTitle),
            r.setAttributeString(
              `value`,
              R.default.financeAccountsSectionCreditScore(),
            ),
            r.endRender(),
            r.endRender());
        }
        renderUnavailableState() {
          let e = this.state.status === z.Loading,
            t = this.state.status === z.Failed;
          (r.beginRender(p, void 0),
            r.setAttributeStyle(`style`, G.messageContainer),
            e
              ? (r.beginComponent(We.ActivityIndicator, m, void 0, void 0),
                r.setViewModelProperty(
                  `accessibilityLabel`,
                  R.default.financeAccountsCreditLoading(),
                ),
                r.setViewModelProperty(`size`, We.ActivityIndicatorSize.Small),
                r.endComponent())
              : (r.beginRender(h, void 0),
                r.setAttributeStyle(`style`, G.message),
                r.setAttributeString(
                  `value`,
                  t
                    ? R.default.financeAccountsCreditLoadError()
                    : R.default.financeAccountsCreditUnavailable(),
                ),
                r.endRender()),
            t &&
              this.creditEnabled &&
              (r.beginComponent(N.Button, ee, void 0, void 0),
              r.setViewModelProperty(`label`, R.default.financeAccountsRetry()),
              r.setViewModelProperty(`onPress`, this.retryLoading),
              r.setViewModelProperty(`size`, M.OAIControlSize.Sm),
              r.setViewModelProperty(`variant`, N.ButtonVariant.Secondary),
              r.endComponent()),
            r.endRender());
        }
        renderReport(e) {
          let t = (0, L.formatFinanceCreditScore)(
              e.scoreValue,
              this.viewModel.sensitiveValuesHidden,
              this.viewModel.locale,
            ),
            n = (0, L.buildFinanceCreditAccountMetrics)(
              e,
              this.viewModel.sensitiveValuesHidden,
              this.viewModel.locale,
            );
          (r.beginRender(te, void 0),
            r.setAttributeStyle(`style`, G.report),
            r.beginRender(g, void 0),
            r.setAttributeStyle(`style`, G.summary),
            r.beginRender(_, void 0),
            r.setAttributeStyle(`style`, G.summaryIdentity),
            r.beginRender(v, void 0),
            r.setAttributeStyle(`style`, G.institutionIcon),
            r.beginComponent(
              nt.FinanceCreditInstitutionLogo,
              y,
              void 0,
              void 0,
            ),
            r.endComponent(),
            r.endRender(),
            r.beginRender(b, void 0),
            r.setAttributeStyle(`style`, G.summaryCopy),
            r.beginRender(x, void 0),
            r.setAttributeStyle(`style`, G.institutionTitle),
            r.setAttributeString(
              `value`,
              R.default.financeAccountsCreditInstitutionName(),
            ),
            r.endRender(),
            r.beginRender(ne, void 0),
            r.setAttributeStyle(`style`, G.summarySubtitle),
            r.setAttributeString(
              `value`,
              R.default.financeAccountsCreditSummary(t),
            ),
            r.endRender(),
            r.endRender(),
            r.endRender(),
            r.beginComponent(N.Button, S, void 0, void 0),
            r.setViewModelProperty(`block`, !0),
            r.setViewModelProperty(`disabled`, this.state.isRemoving),
            r.setViewModelProperty(
              `label`,
              R.default.financeAccountsCreditRemove(),
            ),
            r.setViewModelProperty(`labelStyle`, G.removeButtonLabel),
            r.setViewModelProperty(`onPress`, this.requestRemoval),
            r.setViewModelProperty(`style`, G.removeButton),
            r.setViewModelProperty(`variant`, N.ButtonVariant.Secondary),
            r.endComponent(),
            r.endRender(),
            r.beginRender(re, void 0),
            r.setAttributeStyle(`style`, G.metadata),
            this.renderMetadataRow(
              `institution`,
              R.default.financeAccountsCreditInstitution(),
              R.default.financeAccountsCreditInstitutionName(),
            ),
            e.scoreModel !== void 0 &&
              this.renderMetadataRow(
                `score-model`,
                R.default.financeAccountsCreditScoreModel(),
                e.scoreModel,
              ),
            e.scoreDate !== void 0 &&
              this.renderMetadataRow(
                `score-date`,
                R.default.financeAccountsCreditScoreDate(),
                (0, L.formatFinanceCreditDate)(
                  e.scoreDate,
                  this.viewModel.locale,
                ),
              ),
            e.reportDate !== void 0 &&
              this.renderMetadataRow(
                `report-date`,
                R.default.financeAccountsCreditReportDate(),
                (0, L.formatFinanceCreditDate)(
                  e.reportDate,
                  this.viewModel.locale,
                ),
              ),
            this.renderMetadataRow(
              `account-type`,
              R.default.financeAccountsCreditAccountType(),
              R.default.financeAccountsCreditBureau(),
            ),
            r.beginComponent(Ye.Divider, C, void 0, void 0),
            r.setViewModelProperty(`color`, M.OAIColor.BorderLight),
            r.endComponent(),
            r.endRender(),
            n.length > 0 &&
              (r.beginRender(w, void 0),
              r.setAttributeStyle(`style`, G.metricSection),
              r.beginRender(ie, void 0),
              r.setAttributeStyle(`style`, G.sectionHeading),
              r.beginRender(T, void 0),
              r.setAttributeStyle(`style`, G.sectionTitle),
              r.setAttributeString(
                `value`,
                R.default.financeAccountsCreditInformation(),
              ),
              r.endRender(),
              r.endRender(),
              r.beginRender(E, void 0),
              r.setAttributeStyle(`style`, G.metricList),
              n.map((e, t) => this.renderMetric(e, t)),
              r.endRender(),
              r.endRender()),
            r.beginRender(D, void 0),
            r.setAttributeStyle(`style`, G.disclosureContainer),
            this.renderDisclosure(e),
            r.endRender(),
            r.endRender());
        }
        renderDisclosure(e) {
          let t = e.disclosureDetails;
          if (t === void 0) {
            (r.beginRender(O, void 0),
              r.setAttributeStyle(`style`, G.disclosure),
              r.setAttributeString(`value`, e.disclosure),
              r.endRender());
            return;
          }
          let n = new et.AttributedTextBuilder()
            .append(t.body + ` `)
            .appendInlineView(0, 0)
            .build();
          (r.beginRender(k, void 0),
            r.setAttributeStyle(`style`, G.disclosure),
            r.setAttributeString(`accessibilityLabel`, t.body),
            r.setAttribute(`value`, n),
            r.beginRender(A, void 0),
            r.setAttributeStyle(`style`, G.disclosureLink),
            r.setAttributeFunction(`onTap`, () =>
              this.openCreditDisclosure(t.linkUrl),
            ),
            r.setAttributeString(`value`, t.linkText),
            r.endRender(),
            r.endRender());
        }
        openCreditDisclosure(e) {
          try {
            tt.platformBrowser.openURL(e);
          } catch {
            n.isLoggingEnabled &&
              console.warn(`Finance credit could not open its disclosure URL`);
          }
        }
        renderMetadataRow(e, t, n) {
          (r.beginRender(ae, e),
            r.setAttributeStyle(`style`, G.rowContainer),
            r.setAttributeString(
              `accessibilityId`,
              `finance-credit-metadata-` + e,
            ),
            r.beginComponent(Ye.Divider, oe, void 0, void 0),
            r.setViewModelProperty(`color`, M.OAIColor.BorderLight),
            r.endComponent(),
            r.beginRender(se, void 0),
            r.setAttributeStyle(`style`, G.metadataRow),
            r.beginRender(ce, void 0),
            r.setAttributeStyle(`style`, G.metadataLabel),
            r.setAttributeString(`value`, t),
            r.endRender(),
            r.beginRender(le, void 0),
            r.setAttributeStyle(`style`, G.metadataValue),
            r.setAttributeString(`value`, n),
            r.endRender(),
            r.endRender(),
            r.endRender());
        }
        renderMetric(e, t) {
          (r.beginRender(ue, e.key),
            r.setAttributeStyle(`style`, G.rowContainer),
            r.setAttributeString(
              `accessibilityId`,
              `finance-credit-metric-` + e.key,
            ),
            t > 0 &&
              (r.beginComponent(Ye.Divider, de, void 0, void 0),
              r.setViewModelProperty(`color`, M.OAIColor.BorderLight),
              r.endComponent()),
            r.beginRender(fe, void 0),
            r.setAttributeStyle(`style`, G.metricRow),
            r.beginRender(pe, void 0),
            r.setAttributeStyle(`style`, G.metricLabel),
            r.setAttributeString(`value`, e.label),
            r.endRender(),
            r.beginRender(me, void 0),
            r.setAttributeStyle(`style`, G.metricValues),
            r.beginRender(he, void 0),
            r.setAttributeStyle(`style`, G.metricValue),
            r.setAttributeString(`value`, e.valueLabel),
            r.endRender(),
            r.beginRender(ve, void 0),
            r.setAttributeStyle(`style`, G.metricDetail),
            r.setAttributeString(`value`, e.detailLabel),
            r.endRender(),
            r.endRender(),
            r.endRender(),
            r.endRender());
        }
        renderRemovalDialog() {
          (r.beginComponent(Je.Dialog, ye, void 0, void 0),
            r.setViewModelProperty(
              `accessibilityLabel`,
              R.default.financeAccountsCreditRemoveTitle(),
            ),
            r.setViewModelProperty(`dismissible`, !this.state.isRemoving),
            r.setViewModelProperty(`isOpen`, this.state.confirmingRemoval),
            r.setViewModelProperty(`onDismiss`, this.cancelRemoval),
            r.setUnnamedSlot(() => {
              (r.beginRender(be, void 0),
                r.setAttributeStyle(`style`, G.dialogContent),
                r.beginRender(Ae, void 0),
                r.setAttributeStyle(`style`, G.dialogTitle),
                r.setAttributeString(
                  `value`,
                  R.default.financeAccountsCreditRemoveTitle(),
                ),
                r.endRender(),
                r.beginRender(Me, void 0),
                r.setAttributeStyle(`style`, G.dialogDescription),
                r.setAttributeString(
                  `value`,
                  R.default.financeAccountsCreditRemoveDescription(),
                ),
                r.endRender(),
                this.state.hasRemoveError &&
                  (r.beginRender(Pe, void 0),
                  r.setAttributeStyle(`style`, G.removeError),
                  r.setAttributeString(
                    `value`,
                    R.default.financeAccountsCreditRemoveError(),
                  ),
                  r.endRender()),
                r.beginRender(Fe, void 0),
                r.setAttributeStyle(`style`, G.dialogActions),
                r.beginComponent(N.Button, Le, void 0, void 0),
                r.setViewModelProperty(`disabled`, this.state.isRemoving),
                r.setViewModelProperty(
                  `label`,
                  R.default.financeAccountsCreditRemoveCancel(),
                ),
                r.setViewModelProperty(`onPress`, this.cancelRemoval),
                r.setViewModelProperty(`size`, M.OAIControlSize.Sm),
                r.setViewModelProperty(`variant`, N.ButtonVariant.Secondary),
                r.endComponent(),
                r.beginComponent(N.Button, Be, void 0, void 0),
                r.setViewModelProperty(`disabled`, this.state.isRemoving),
                r.setViewModelProperty(
                  `label`,
                  R.default.financeAccountsCreditRemoveConfirm(),
                ),
                r.setViewModelProperty(`loading`, this.state.isRemoving),
                r.setViewModelProperty(`onPress`, this.removeAccount),
                r.setViewModelProperty(`size`, M.OAIControlSize.Sm),
                r.setViewModelProperty(`variant`, N.ButtonVariant.Danger),
                r.endComponent(),
                r.endRender(),
                r.endRender());
            }),
            r.endComponent());
        }
        initializeOwner(e) {
          this.cancelRequests();
          let t = this.viewModel.platformServices;
          ((this.apiService = t?.apiService),
            (this.api =
              t?.apiService === void 0
                ? void 0
                : new Ve.AuthenticatedFinanceApi(t)),
            (this.creditEnabled = (0, L.isFinanceCreditDataEnabled)(t)),
            (this.observedRefreshKey = this.viewModel.refreshKey));
          let n = this.creditEnabled ? e : void 0;
          (this.setState({
            score: n,
            status: z.Loaded,
            confirmingRemoval: !1,
            isRemoving: !1,
            hasRemoveError: !1,
          }),
            n === void 0 && this.creditEnabled && this.loadScore());
        }
        loadScore() {
          var e;
          let t = ++this.readGeneration;
          ((e = this.activeRead) == null || e.cancel(),
            (this.activeRead = void 0));
          let r = this.api;
          if (!this.creditEnabled || r === void 0) {
            this.setState({ score: void 0, status: z.Loaded });
            return;
          }
          this.setState({ status: z.Loading });
          let i = r.creditScore();
          ((this.activeRead = i),
            i.result.then(
              (e) => {
                t === this.readGeneration &&
                  ((this.activeRead = void 0),
                  this.setState({ score: e, status: z.Loaded }),
                  this.track(e === void 0 ? B.Empty : B.Loaded));
              },
              (e) => {
                t === this.readGeneration &&
                  (n.isLoggingEnabled &&
                    console.warn(
                      `Unable to load authenticated Finance credit details: ` +
                        String(e),
                    ),
                  (this.activeRead = void 0),
                  this.setState({
                    score: void 0,
                    status: z.Failed,
                    confirmingRemoval: !1,
                    hasRemoveError: !1,
                  }),
                  this.track(B.Error));
              },
            ));
        }
        cancelRequests() {
          var e, t;
          ((this.readGeneration += 1),
            (this.removalGeneration += 1),
            (e = this.activeRead) == null || e.cancel(),
            (t = this.activeRemoval) == null || t.cancel(),
            (this.activeRead = void 0),
            (this.activeRemoval = void 0));
        }
        track(e) {
          this.analyticsDismissed ||
            (0, Ue.trackAnalyticsEvent)(this.viewModel.platformServices, {
              category: `Finance`,
              name: V[e],
              key: e,
            });
        }
      };
    e.FinanceCreditAccountDetailScreen = rt;
    var H = (0, M.resolveOAITextStyle)(M.OAITextSize.BodyLarge),
      U = (0, M.resolveOAITextStyle)(M.OAITextSize.BodyMedium),
      W = (0, M.resolveOAITextStyle)(M.OAITextSize.BodySmall),
      it = (0, M.resolveOAITextStyle)(M.OAITextSize.TitleSmall),
      at = (0, M.resolveOAITextStyle)(M.OAITextSize.HeadlineSmall),
      G = {
        root: new F.Style({
          accessibilityId: `finance-credit-account-detail`,
          backgroundColor: M.OAIColor.BgPrimary,
          flexDirection: `column`,
          height: `100%`,
          width: `100%`,
        }),
        header: new F.Style({
          alignItems: `center`,
          flexDirection: `row`,
          flexShrink: 0,
          gap: M.OAISpacing.One,
          height: M.OAISpacing.Seven,
          paddingLeft: M.OAISpacing.One,
          paddingRight: M.OAISpacing.Two,
          width: `100%`,
        }),
        headerTitle: new F.Style({
          accessibilityCategory: `header`,
          color: M.OAIColor.TextPrimary,
          flexGrow: 1,
          flexShrink: 1,
          font: it.font,
          lineHeight: it.lineHeight,
          numberOfLines: 1,
        }),
        scroll: new F.Style({
          flexGrow: 1,
          flexShrink: 1,
          height: 1,
          width: `100%`,
        }),
        report: new F.Style({
          flexDirection: `column`,
          gap: M.OAISpacing.TwoPointFive,
          paddingBottom: M.OAISpacing.Three,
          paddingLeft: M.OAISpacing.Three,
          paddingRight: M.OAISpacing.Three,
          width: `100%`,
        }),
        summary: new F.Style({
          flexDirection: `column`,
          gap: M.OAISpacing.Two,
          paddingTop: M.OAISpacing.Two,
          width: `100%`,
        }),
        summaryIdentity: new F.Style({
          alignItems: `center`,
          flexDirection: `row`,
          gap: M.OAISpacing.OnePointTwentyFive,
          width: `100%`,
        }),
        institutionIcon: new F.Style({
          alignItems: `center`,
          backgroundColor: M.OAIColor.BgPrimary,
          borderRadius: M.OAIRadius.Pill,
          colorPaletteName: j.OAI_LIGHT_THEME,
          flexShrink: 0,
          height: M.OAISpacing.Four,
          justifyContent: `center`,
          width: M.OAISpacing.Four,
        }),
        summaryCopy: new F.Style({
          flexDirection: `column`,
          flexGrow: 1,
          flexShrink: 1,
          minWidth: 0,
        }),
        institutionTitle: new F.Style({
          accessibilityCategory: `header`,
          color: M.OAIColor.TextPrimary,
          font: (0, I.systemBoldFont)(20),
          lineHeight: 26,
          numberOfLines: 1,
        }),
        summarySubtitle: new F.Style({
          color: M.OAIColor.TextPrimary,
          font: H.font,
          lineHeight: H.lineHeight,
          numberOfLines: 1,
        }),
        removeButton: new F.Style({
          borderColor: M.OAIColor.BorderDefault,
          height: 36,
        }),
        removeButtonLabel: new F.Style({
          font: (0, I.systemMediumFont)(15),
          lineHeight: 24,
        }),
        metadata: new F.Style({ flexDirection: `column`, width: `100%` }),
        metadataRow: new F.Style({
          alignItems: `flex-start`,
          flexDirection: `row`,
          gap: M.OAISpacing.Two,
          justifyContent: `space-between`,
          paddingBottom: M.OAISpacing.OneAndHalf,
          paddingTop: M.OAISpacing.OneAndHalf,
          width: `100%`,
        }),
        metadataLabel: new F.Style({
          color: M.OAIColor.TextSecondary,
          flexGrow: 1,
          flexShrink: 1,
          font: U.font,
          lineHeight: U.lineHeight,
          numberOfLines: 0,
        }),
        metadataValue: new F.Style({
          color: M.OAIColor.TextPrimary,
          flexShrink: 1,
          font: (0, I.systemMediumFont)(14),
          lineHeight: U.lineHeight,
          maxWidth: `60%`,
          numberOfLines: 0,
          textAlign: `right`,
        }),
        metricSection: new F.Style({
          flexDirection: `column`,
          gap: M.OAISpacing.One,
          marginTop: M.OAISpacing.OneAndHalf,
          width: `100%`,
        }),
        sectionTitle: new F.Style({
          accessibilityCategory: `header`,
          color: M.OAIColor.TextPrimary,
          font: (0, I.systemMediumFont)(20),
          lineHeight: 25,
          numberOfLines: 0,
        }),
        sectionHeading: new F.Style({ width: `100%` }),
        metricList: new F.Style({ flexDirection: `column`, width: `100%` }),
        metricRow: new F.Style({
          alignItems: `center`,
          flexDirection: `row`,
          gap: M.OAISpacing.Two,
          justifyContent: `space-between`,
          minHeight: 60,
          paddingBottom: M.OAISpacing.OneAndHalf,
          paddingTop: M.OAISpacing.OneAndHalf,
          width: `100%`,
        }),
        metricLabel: new F.Style({
          color: M.OAIColor.TextPrimary,
          flexGrow: 1,
          flexShrink: 1,
          font: U.font,
          lineHeight: U.lineHeight,
          numberOfLines: 0,
        }),
        metricValues: new F.Style({
          alignItems: `flex-end`,
          flexDirection: `column`,
          flexShrink: 1,
          gap: M.OAISpacing.Quarter,
        }),
        metricValue: new F.Style({
          color: M.OAIColor.TextPrimary,
          font: U.font,
          lineHeight: U.lineHeight,
          numberOfLines: 1,
          textAlign: `right`,
        }),
        metricDetail: new F.Style({
          color: M.OAIColor.TextSecondary,
          font: W.font,
          lineHeight: W.lineHeight,
          numberOfLines: 0,
          textAlign: `right`,
        }),
        rowContainer: new F.Style({ flexDirection: `column`, width: `100%` }),
        disclosure: new F.Style({
          color: M.OAIColor.TextSecondary,
          font: W.font,
          lineHeight: W.lineHeight,
          numberOfLines: 0,
        }),
        disclosureLink: new F.Style({
          accessibilityCategory: `link`,
          accessibilityNavigation: `leaf`,
          color: M.OAIColor.TextAccent,
          font: W.font,
          lineHeight: W.lineHeight,
          maxWidth: `100%`,
          numberOfLines: 0,
        }),
        disclosureContainer: new F.Style({
          flexDirection: `column`,
          width: `100%`,
        }),
        messageContainer: new F.Style({
          alignItems: `center`,
          flexDirection: `column`,
          gap: M.OAISpacing.OneAndHalf,
          justifyContent: `center`,
          minHeight: 200,
          padding: M.OAISpacing.Three,
          width: `100%`,
        }),
        message: new F.Style({
          color: M.OAIColor.TextSecondary,
          font: H.font,
          lineHeight: H.lineHeight,
          numberOfLines: 0,
          textAlign: `center`,
        }),
        footer: new F.Style({
          alignItems: `flex-end`,
          flexDirection: `column`,
          flexShrink: 0,
          padding: M.OAISpacing.TwoPointFive,
          width: `100%`,
        }),
        dialogContent: new F.Style({
          flexDirection: `column`,
          gap: M.OAISpacing.OneAndHalf,
          padding: M.OAISpacing.OneAndHalf,
          width: `100%`,
        }),
        dialogTitle: new F.Style({
          accessibilityCategory: `header`,
          color: M.OAIColor.TextPrimary,
          font: at.font,
          lineHeight: at.lineHeight,
          numberOfLines: 0,
        }),
        dialogDescription: new F.Style({
          color: M.OAIColor.TextSecondary,
          font: H.font,
          lineHeight: H.lineHeight,
          numberOfLines: 0,
        }),
        dialogActions: new F.Style({
          alignItems: `center`,
          flexDirection: `row`,
          gap: M.OAISpacing.One,
          justifyContent: `flex-end`,
          width: `100%`,
        }),
        removeError: new F.Style({
          accessibilityId: `finance-credit-remove-error`,
          color: M.OAIColor.TextStatusError,
          font: U.font,
          lineHeight: U.lineHeight,
          numberOfLines: 0,
        }),
      };
  }),
  P = t((e, t) => {
    ((t.path = `chatgpt_finance_accounts/src/FinanceAccountListComponent`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.FinanceAccountListComponent = void 0));
    var n = ge().getValdiRuntime(),
      r = Ce().jsx,
      i = r.makeComponentPrototype(void 0, `QC3j3zEQHltjKKdt`),
      a = r.makeComponentPrototype(void 0, `sO5CXp70elA4TRP2`),
      o = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-accounts`],
        `Jf4liY9yrETRgbnH`,
      ),
      s = r.makeNodePrototype(`scroll`, void 0, `5h2chNp6FrpHpcdc`),
      c = r.makeNodePrototype(`view`, void 0, `7y4gljF5LCR7MUXK`),
      l = r.makeNodePrototype(`view`, void 0, `OZUSVF-nocTK8Dat`),
      u = r.makeNodePrototype(`scroll`, void 0, `_P2eNpjf6VVKeLgG`),
      d = r.makeNodePrototype(`view`, void 0, `48on_CQ2t906LOAM`),
      f = r.makeNodePrototype(`view`, void 0, `6Q1KIy8FFu0LNzm2`),
      p = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-accounts-loading`],
        `4JlVru_9jhHA_MVe`,
      ),
      m = r.makeNodePrototype(`view`, void 0, `0a3-CS-Qo-yrcxnP`),
      h = r.makeNodePrototype(`view`, void 0, `23VuE7woYAKmj3Of`),
      ee = r.makeNodePrototype(`view`, void 0, `Q4t4qmm0Ex2y7pmP`),
      te = r.makeNodePrototype(`view`, void 0, `mdMZzbjo-2LXj6X3`),
      g = r.makeNodePrototype(`view`, void 0, `xFQOkyGlIAVQncU1`),
      _ = r.makeNodePrototype(`view`, void 0, `i_p0smPY7GIysxCM`),
      v = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-accounts-error`],
        `WIfbV2gp3aUQavlj`,
      ),
      y = r.makeNodePrototype(`label`, void 0, `bzDyNUIN9U7LSUur`),
      b = r.makeComponentPrototype(
        [`accessibilityId`, `finance-accounts-retry`],
        `CDNiPt7Uimr80-rc`,
      ),
      x = r.makeNodePrototype(
        `view`,
        [`accessibilityId`, `finance-accounts-empty`],
        `wcEN2-NXNo_wV0fk`,
      ),
      ne = r.makeNodePrototype(`label`, void 0, `G7q_vQeVJcXqQC6l`),
      S = r.makeComponentPrototype(
        [`accessibilityId`, `finance-accounts-add`],
        `V19bmAtZW0coL_l9`,
      ),
      re = r.makeNodePrototype(`view`, void 0, `JwhsA9dwN6HpWjgk`),
      C = r.makeNodePrototype(`view`, void 0, `gXqelh-b03_JLAHO`),
      w = r.makeComponentPrototype(void 0, `pCCHOpYt-Q8Rhky1`),
      ie = r.makeNodePrototype(`view`, void 0, `P0Zn_m1D30LmzXhI`),
      T = r.makeNodePrototype(`label`, void 0, `FaRwBqB7EHC31617`),
      E = r.makeNodePrototype(`view`, void 0, `mOWvhw119GrDmb2d`),
      D = r.makeNodePrototype(`label`, void 0, `Adav67AXuxMbiESY`),
      O = r.makeNodePrototype(`layout`, void 0, `DbPlPrqfyUlxY9C0`),
      k = r.makeComponentPrototype(void 0, `Nqtdhl9WmvNsRjJV`),
      A = r.makeNodePrototype(`view`, void 0, `yPH0bRgQ7g52uSvH`),
      ae = r.makeComponentPrototype(void 0, `riOXrNCr7QXjbSGy`),
      oe = r.makeNodePrototype(`view`, void 0, `_SVHbgP5MfUCOK7b`),
      se = r.makeComponentPrototype(void 0, `wsTh2LZbkrrGDC6i`),
      ce = r.makeNodePrototype(`view`, void 0, `ZKpXBm6WQeaxfAMf`),
      le = r.makeNodePrototype(`label`, void 0, `pJwSZmqiCDG9PdYr`),
      ue = r.makeNodePrototype(`layout`, void 0, `8-ZhJziBIDpJ-ngp`),
      de = r.makeNodePrototype(`view`, void 0, `vCLKZZvWZ686bGDb`),
      fe = r.makeNodePrototype(`label`, void 0, `KqLsCe9MXHZyqePu`),
      pe = r.makeNodePrototype(`label`, void 0, `mWEgrWg0JpAPA5Ye`),
      me = r.makeNodePrototype(`layout`, void 0, `0m_R7lXxWvI-UiAa`),
      he = r.makeNodePrototype(`view`, void 0, `leRgPMY7CZ5yMmCf`),
      ye = r.makeNodePrototype(`view`, void 0, `2tWbC2ScIwlLh5vB`),
      be = r.makeComponentPrototype(
        [
          `accessibilityCategory`,
          `button`,
          `accessibilityId`,
          `finance-accounts-add`,
        ],
        `kO-xjq0lpv0Zjbgu`,
      ),
      De = r.makeNodePrototype(`view`, void 0, `LWyZMm3Arja8jalO`),
      ke = r.makeComponentPrototype([`size`, 20], `vIZMwcSqqovq4JIK`),
      je = r.makeNodePrototype(`label`, void 0, `DgghI25OAKK0sjtQ`),
      Me = r.makeNodePrototype(`view`, void 0, `DcA3wUdBhSzcXN8M`),
      Pe = r.makeNodePrototype(`view`, void 0, `37d9xgSUkuOBL7pD`),
      Ie = r.makeComponentPrototype(
        [`accessibilityCategory`, `view`],
        `SOsc4hOWgk_bCEmb`,
      ),
      Le = r.makeComponentPrototype(void 0, `533b86w36V-10r8_`),
      Re = r.makeNodePrototype(`view`, void 0, `JaMNTnnIu4DrEFb8`),
      Be = r.makeNodePrototype(`label`, void 0, `WMJPbUO7X_9INMqC`),
      Ve = r.makeNodePrototype(`view`, void 0, `DyH-1pHeGlYpK6eD`),
      j = r.makeComponentPrototype(void 0, `Y-VbRjESenmIjUtn`),
      M = r.makeNodePrototype(`label`, void 0, `olaR-Bhtz79yp137`),
      Ue = r.makeNodePrototype(`view`, void 0, `RIFJpGN5zHPZMAzF`),
      We = r.makeNodePrototype(`view`, void 0, `OJ4XXcy4H6PKsZd7`),
      Ge = r.makeNodePrototype(`view`, void 0, `mV0qFfCNlzJzqcG9`),
      N = r.makeNodePrototype(`label`, void 0, `hhJrTn-zcGMxjkYa`),
      Je = r.makeNodePrototype(`label`, void 0, `TFg5rQ2rno-Ri64j`),
      Ze = r.makeComponentPrototype(void 0, `p6wNQjsV9_yzOeGH`),
      P = r.makeNodePrototype(`view`, void 0, `OFUc_s07C-WPrpcW`),
      F = r.makeComponentPrototype(
        [`accessibilityCategory`, `button`],
        `WQ3YOjUNFst0Prpr`,
      ),
      I = r.makeNodePrototype(`view`, void 0, `H_2nPy25V4b-63zq`),
      et = r.makeNodePrototype(`label`, void 0, `lYKXcYtlUkCoJAM2`),
      tt = r.makeNodePrototype(`label`, void 0, `TD_ytuoY87XkYd8s`),
      L = r.makeNodePrototype(`view`, void 0, `DSiIyATBWASarO2N`),
      nt = r.makeNodePrototype(`label`, void 0, `KQTscbjEMl0HOBmM`),
      R = r.makeNodePrototype(`layout`, void 0, `YCheGqjvhfPIcvWE`),
      z = r.makeComponentPrototype(void 0, `t05ZvCLqg3qIGNRK`),
      B = r.makeNodePrototype(`view`, void 0, `fhjDZHbufeiFg4rW`),
      V = r.makeNodePrototype(`view`, void 0, `gVBKdZv5pv_721GB`),
      rt = r.makeNodePrototype(`view`, void 0, `Lb4Pi_xK1YcbRLXq`),
      H = r.makeComponentPrototype(void 0, `KhdOduKnMaWh4gBe`),
      U = r.makeComponentPrototype(void 0, `6Rv36eyX7duD852d`),
      W = r.makeNodePrototype(`view`, void 0, `loQblJvnEaqcAyl6`),
      it = r.makeNodePrototype(`label`, void 0, `H4bt707550xjuhHx`),
      at = r.makeNodePrototype(`label`, void 0, `mXkrRG-3VyVTXMNB`),
      G = r.makeNodePrototype(`view`, void 0, `7D2Dc3ZgBnEbYEC8`),
      ot = r.makeNodePrototype(`view`, void 0, `CsohpWq4HdPfLMyi`),
      st = r.makeNodePrototype(`label`, void 0, `lpZJdYIWhibFbWJs`),
      ct = r.makeNodePrototype(`label`, void 0, `qHq12jQi5AT6DFV8`),
      lt = r.makeNodePrototype(`layout`, void 0, `q9cRDndTgK3pDbgU`),
      ut = r.makeNodePrototype(`view`, void 0, `upMEaNBwJPfDwvkB`),
      dt = r.makeNodePrototype(`view`, void 0, `WDukca25AI1XKn0b`),
      ft = r.makeComponentPrototype([`size`, 20], `h0T8noEMmMRx6ymA`),
      pt = r.makeNodePrototype(`image`, void 0, `eio3oQ3L1eHuTyAA`),
      mt = ze(),
      ht = Oe(),
      gt = we(),
      K = xe(),
      _t = Ee(),
      vt = Ne(),
      yt = Fe(),
      bt = Ae(),
      xt = He(),
      St = Te(),
      Ct = _e(),
      wt = ve(),
      q = Se(),
      Tt = Ye(),
      J = Xe(),
      Et = $e(),
      Dt = Qe(),
      Ot = qe(),
      Y = Ke(),
      kt = 3e4,
      At = K.OAISpacing.Three,
      jt = 0.5,
      Mt = 48,
      X;
    ((function (e) {
      ((e[(e.Loading = 0)] = `Loading`),
        (e[(e.Loaded = 1)] = `Loaded`),
        (e[(e.Failed = 2)] = `Failed`));
    })((X ||= {})),
      (e.FinanceAccountListComponent = class extends St.StatefulComponent {
        constructor() {
          (super(...arguments),
            (this.state = {
              creditScore: void 0,
              isCreditExpanded: !1,
              isCreditLoading: !1,
              showingCreditDetail: !1,
              links: [],
              sections: [],
              status: X.Loading,
            }),
            (this.requestGeneration = 0),
            (this.creditRequestGeneration = 0),
            (this.creditEnabled = !1),
            (this.contentBottomPadding = 0),
            (this.hasLoadedAccounts = !1),
            (this.toggleSection = (e) => {
              let t = this.state.sections[0],
                n = new Set(
                  this.state.expandedSectionIds ?? (t === void 0 ? [] : [t.id]),
                );
              (n.has(e) ? n.delete(e) : n.add(e),
                this.setState({ expandedSectionIds: n }));
            }),
            (this.retryLoading = () => {
              (this.loadAccounts(!0), this.loadCreditScore());
            }),
            (this.toggleCreditSection = () => {
              this.setState({ isCreditExpanded: !this.state.isCreditExpanded });
            }),
            (this.openCreditAccountDetail = () => {
              if (this.state.creditScore !== void 0 && this.creditEnabled) {
                if ((0, Ct.isVersionAtLeast)(67)) {
                  let e = this.context?.openCreditAccountDetail;
                  if (e !== void 0) {
                    e();
                    return;
                  }
                }
                this.setState({ showingCreditDetail: !0 });
              }
            }),
            (this.closeCreditDetail = () => {
              this.setState({ showingCreditDetail: !1 });
            }),
            (this.handleCreditAccountRemoved = () => {
              (this.cancelCreditRequest(),
                this.setState({
                  creditScore: void 0,
                  isCreditLoading: !1,
                  showingCreditDetail: !1,
                }));
            }),
            (this.openAccountLinking = () => {
              var e;
              (0, Ct.isVersionAtLeast)(32) &&
                ((e = this.context?.host) == null || e.openAccountLinking());
            }),
            (this.refreshAccounts = () => {
              ((this.refreshTimer = void 0), this.loadAccounts(!1));
            }));
        }
        onCreate() {
          let e = this.context?.platformServices;
          if (e?.apiService === void 0)
            throw Error(
              `Finance Accounts requires authenticated account-scoped platform services`,
            );
          ((this.api = new mt.AuthenticatedFinanceApi(e)),
            (this.creditEnabled = (0, Dt.isFinanceCreditDataEnabled)(e)),
            wt.Device.isAndroid() &&
              e.experimentService?.isFeatureFlagEnabled({
                flagName: `1982759911`,
              }) &&
              (this.contentBottomPadding = Mt),
            (this.observedRefreshKey = this.viewModel.refreshKey),
            this.loadAccounts(!0),
            this.loadCreditScore());
        }
        onViewModelUpdate() {
          let e = this.viewModel.refreshKey,
            t = e !== this.observedRefreshKey,
            n = (0, Dt.isFinanceCreditDataEnabled)(
              this.context?.platformServices,
            );
          (t && ((this.observedRefreshKey = e), this.loadAccounts(!1)),
            (t || n !== this.creditEnabled) &&
              ((this.creditEnabled = n), this.loadCreditScore()));
        }
        onDestroy() {
          var e;
          ((this.requestGeneration += 1),
            this.cancelScheduledRefresh(),
            (e = this.activeTask) == null || e.cancel(),
            (this.activeTask = void 0),
            this.cancelCreditRequest());
        }
        onRender() {
          let e = Date.now(),
            t = this.state.creditScore;
          if (
            this.state.showingCreditDetail &&
            t !== void 0 &&
            this.creditEnabled
          ) {
            (r.beginComponent(
              Et.FinanceCreditAccountDetailScreen,
              i,
              void 0,
              void 0,
            ),
              r.setViewModelProperty(`hideHeader`, !1),
              r.setViewModelProperty(`initialScore`, t),
              r.setViewModelProperty(`isDarkMode`, this.viewModel.isDarkMode),
              r.setViewModelProperty(`locale`, this.viewModel.locale),
              r.setViewModelProperty(`onDismiss`, this.closeCreditDetail),
              r.setViewModelProperty(`onFollowUp`, void 0),
              r.setViewModelProperty(
                `onRemoved`,
                this.handleCreditAccountRemoved,
              ),
              r.setViewModelProperty(
                `platformServices`,
                this.context?.platformServices,
              ),
              r.setViewModelProperty(`refreshKey`, this.viewModel.refreshKey),
              r.setViewModelProperty(
                `sensitiveValuesHidden`,
                this.viewModel.sensitiveValuesHidden === !0,
              ),
              r.endComponent());
            return;
          }
          (r.beginComponent(gt.OAITheme, a, void 0, void 0),
            r.setViewModelProperty(`fill`, !0),
            r.setViewModelProperty(`mode`, this.themeMode),
            r.setUnnamedSlot(() => {
              (r.beginRender(o, void 0),
                r.setAttributeStyle(`style`, $.root),
                this.renderContent(e),
                r.endRender());
            }),
            r.endComponent());
        }
        get themeMode() {
          return this.viewModel.isDarkMode === void 0
            ? gt.OAIThemeMode.System
            : this.viewModel.isDarkMode
              ? gt.OAIThemeMode.Dark
              : gt.OAIThemeMode.Light;
        }
        renderContent(e) {
          let t = this.state.status,
            n = !wt.Device.isAndroid();
          if (t !== X.Loaded) {
            let i = this.creditEnabled ? this.state.creditScore : void 0;
            i === void 0
              ? t === X.Loading
                ? this.renderLoadingState()
                : this.renderErrorState()
              : (r.beginRender(s, void 0),
                r.setAttributeStyle(`style`, $.scroll),
                r.setAttribute(`bouncesFromDragAtStart`, n),
                r.setAttribute(`bouncesFromDragAtEnd`, n),
                r.beginRender(c, void 0),
                r.setAttributeStyle(`style`, $.content),
                r.setAttributeNumber(
                  `paddingBottom`,
                  this.contentBottomPadding,
                ),
                r.beginRender(l, void 0),
                r.setAttributeStyle(`style`, $.list),
                this.renderCreditSection(i, e),
                t === X.Loading
                  ? this.renderLoadingState()
                  : this.renderErrorState(),
                r.endRender(),
                r.endRender(),
                r.endRender());
            return;
          }
          let i = this.state.links.filter(J.isFinanceAccountLinkBroken),
            a = this.state.links.filter(J.isFinanceAccountLinkPending);
          (r.beginRender(u, void 0),
            r.setAttributeStyle(`style`, $.scroll),
            r.setAttribute(`bouncesFromDragAtStart`, n),
            r.setAttribute(`bouncesFromDragAtEnd`, n),
            r.beginRender(d, void 0),
            r.setAttributeStyle(`style`, $.content),
            r.setAttributeNumber(`paddingBottom`, this.contentBottomPadding),
            i.length > 0 &&
              (r.beginRender(f, void 0),
              r.setAttributeStyle(`style`, $.repairNotices),
              i.map((e) => this.renderRepairNotice(e)),
              r.endRender()),
            this.state.sections.length === 0 &&
            a.length === 0 &&
            this.state.creditScore === void 0
              ? this.state.isCreditLoading
                ? this.renderLoadingState()
                : this.renderEmptyState()
              : this.renderAccountList(a, e),
            r.endRender(),
            r.endRender());
        }
        renderLoadingState() {
          (r.beginRender(p, void 0),
            r.setAttributeStyle(`style`, $.loadingList),
            r.setAttributeString(
              `accessibilityLabel`,
              Y.default.financeAccountsLoadingAccessibilityLabel(),
            ),
            [0, 1, 2].map((e) => {
              (r.beginRender(m, `finance-account-skeleton-${e}`),
                r.setAttributeStyle(`style`, $.loadingRow),
                r.beginRender(h, void 0),
                r.setAttributeStyle(`style`, $.loadingIcon),
                r.endRender(),
                r.beginRender(ee, void 0),
                r.setAttributeStyle(`style`, $.loadingCopy),
                r.beginRender(te, void 0),
                r.setAttributeStyle(`style`, $.loadingTitle),
                r.endRender(),
                r.beginRender(g, void 0),
                r.setAttributeStyle(`style`, $.loadingSubtitle),
                r.endRender(),
                r.endRender(),
                r.beginRender(_, void 0),
                r.setAttributeStyle(`style`, $.loadingBalance),
                r.endRender(),
                r.endRender());
            }),
            r.endRender());
        }
        renderErrorState() {
          (r.beginRender(v, void 0),
            r.setAttributeStyle(`style`, $.messageContainer),
            r.beginRender(y, void 0),
            r.setAttributeStyle(`style`, $.messageLabel),
            r.setAttributeString(`value`, Y.default.financeAccountsLoadError()),
            r.endRender(),
            r.beginComponent(vt.Button, b, void 0, void 0),
            r.setViewModelProperty(`label`, Y.default.financeAccountsRetry()),
            r.setViewModelProperty(`onPress`, this.retryLoading),
            r.setViewModelProperty(`size`, K.OAIControlSize.Sm),
            r.setViewModelProperty(`variant`, vt.ButtonVariant.Secondary),
            r.endComponent(),
            r.endRender());
        }
        renderEmptyState() {
          (r.beginRender(x, void 0),
            r.setAttributeStyle(`style`, $.messageContainer),
            r.beginRender(ne, void 0),
            r.setAttributeStyle(`style`, $.messageLabel),
            r.setAttributeString(`value`, Y.default.financeAccountsEmpty()),
            r.endRender(),
            r.beginComponent(vt.Button, S, void 0, void 0),
            r.setViewModelProperty(`disabled`, this.context?.host === void 0),
            r.setViewModelProperty(
              `label`,
              Y.default.financeAccountsAddAccount(),
            ),
            r.setViewModelProperty(`onPress`, this.openAccountLinking),
            r.setViewModelProperty(`size`, K.OAIControlSize.Sm),
            r.setViewModelProperty(`variant`, vt.ButtonVariant.Secondary),
            r.endComponent(),
            r.endRender());
        }
        renderAccountList(e, t) {
          (r.beginRender(re, void 0),
            r.setAttributeStyle(`style`, $.list),
            this.renderAddAccountRow(),
            e.map((e) => this.renderPendingLink(e)),
            this.state.sections.map((e) => this.renderSection(e, t)),
            this.state.creditScore !== void 0 &&
              this.renderCreditSection(this.state.creditScore, t),
            r.endRender());
        }
        renderCreditSection(e, t) {
          let n = this.state.isCreditExpanded,
            i = Y.default.financeAccountsSectionCreditScore(),
            a = (0, Dt.formatFinanceCreditScore)(
              e.scoreValue,
              this.viewModel.sensitiveValuesHidden === !0,
              this.viewModel.locale,
            ),
            o = (0, Dt.formatFinanceCreditReportedDate)(e, t);
          (r.beginRender(C, void 0),
            r.setAttributeStyle(`style`, $.section),
            r.beginComponent(bt.Pressable, w, void 0, void 0),
            r.setViewModelProperty(`style`, zt),
            r.setViewModelProperty(`hoveredStyle`, $.rowHovered),
            r.setViewModelProperty(`pressedStyle`, $.rowPressed),
            r.setViewModelProperty(
              `accessibilityLabel`,
              n
                ? Y.default.financeAccountsSectionExpandedAccessibilityLabel(i)
                : Y.default.financeAccountsSectionCollapsedAccessibilityLabel(
                    i,
                  ),
            ),
            r.setViewModelProperty(`accessibilityStateSelected`, n),
            r.setViewModelProperty(`onPress`, this.toggleCreditSection),
            r.setUnnamedSlot(() => {
              (r.beginRender(ie, void 0),
                r.setAttributeStyle(`style`, $.sectionCopy),
                r.beginRender(T, void 0),
                r.setAttributeStyle(`style`, $.sectionTitle),
                r.setAttributeString(`value`, i),
                r.endRender(),
                r.endRender(),
                r.beginRender(E, void 0),
                r.setAttributeStyle(`style`, $.accessory),
                r.beginRender(D, void 0),
                r.setAttributeStyle(`style`, $.sectionBalance),
                r.setAttributeString(`value`, a),
                r.endRender(),
                r.beginRender(O, void 0),
                r.setAttributeStyle(`style`, $.trailingAccessory),
                r.beginComponent(yt.Icon, k, void 0, void 0),
                r.setViewModelProperty(
                  `src`,
                  n ? ht.default.chevronUpMd : ht.default.chevronDownMd,
                ),
                r.setViewModelProperty(`color`, K.OAIColor.IconSecondary),
                r.setViewModelProperty(`size`, At),
                r.endComponent(),
                r.endRender(),
                r.endRender());
            }),
            r.endComponent(),
            n &&
              (r.beginRender(A, void 0),
              r.setAttributeStyle(`style`, $.rowContainer),
              r.beginComponent(bt.Pressable, ae, void 0, void 0),
              r.setViewModelProperty(`style`, Bt),
              r.setViewModelProperty(`hoveredStyle`, $.rowHovered),
              r.setViewModelProperty(`pressedStyle`, $.rowPressed),
              r.setViewModelProperty(
                `accessibilityLabel`,
                Y.default.financeAccountsCreditRowAccessibilityLabel(a),
              ),
              r.setViewModelProperty(`onPress`, this.openCreditAccountDetail),
              r.setUnnamedSlot(() => {
                (r.beginRender(oe, void 0),
                  r.setAttributeStyle(`style`, Rt),
                  r.beginComponent(
                    Ot.FinanceCreditInstitutionLogo,
                    se,
                    void 0,
                    void 0,
                  ),
                  r.endComponent(),
                  r.endRender(),
                  r.beginRender(ce, void 0),
                  r.setAttributeStyle(`style`, $.accountCopy),
                  r.beginRender(le, void 0),
                  r.setAttributeStyle(`style`, $.accountTitle),
                  r.setAttributeString(
                    `value`,
                    Y.default.financeAccountsCreditInstitutionName(),
                  ),
                  r.endRender(),
                  r.endRender(),
                  r.beginRender(ue, void 0),
                  r.setAttributeStyle(`style`, $.accessory),
                  r.beginRender(de, void 0),
                  r.setAttributeStyle(`style`, $.accountValues),
                  r.beginRender(fe, void 0),
                  r.setAttributeStyle(`style`, $.balance),
                  r.setAttributeString(`value`, a),
                  r.endRender(),
                  r.beginRender(pe, void 0),
                  r.setAttributeStyle(`style`, $.accountStatus),
                  r.setAttributeString(`value`, o),
                  r.endRender(),
                  r.endRender(),
                  r.beginRender(me, void 0),
                  r.setAttributeStyle(`style`, $.trailingAccessory),
                  r.endRender(),
                  r.endRender());
              }),
              r.endComponent(),
              r.endRender()),
            r.beginRender(he, void 0),
            r.setAttributeStyle(`style`, $.divider),
            r.endRender(),
            r.endRender());
        }
        renderAddAccountRow() {
          let e = this.context?.host === void 0;
          (r.beginRender(ye, void 0),
            r.setAttributeStyle(`style`, $.rowContainer),
            r.beginComponent(bt.Pressable, be, void 0, void 0),
            r.setViewModelProperty(`style`, $.accountRow),
            r.setViewModelProperty(`hoveredStyle`, $.rowHovered),
            r.setViewModelProperty(`pressedStyle`, $.rowPressed),
            r.setViewModelProperty(
              `accessibilityLabel`,
              Y.default.financeAccountsAddAccount(),
            ),
            r.setViewModelProperty(`disabled`, e),
            r.setViewModelProperty(
              `onPress`,
              e ? void 0 : this.openAccountLinking,
            ),
            r.setUnnamedSlot(() => {
              (r.beginRender(De, void 0),
                r.setAttributeStyle(`style`, $.iconBackground),
                r.beginComponent(yt.Icon, ke, void 0, void 0),
                r.setViewModelProperty(`src`, ht.default.plus),
                r.setViewModelProperty(`color`, K.OAIColor.IconSecondary),
                r.endComponent(),
                r.endRender(),
                r.beginRender(je, void 0),
                r.setAttributeStyle(`style`, $.addAccountTitle),
                r.setAttributeString(
                  `value`,
                  Y.default.financeAccountsAddAccount(),
                ),
                r.endRender());
            }),
            r.endComponent(),
            r.beginRender(Me, void 0),
            r.setAttributeStyle(`style`, $.divider),
            r.endRender(),
            r.endRender());
        }
        renderPendingLink(e) {
          let t =
              e.institutionName ??
              Y.default.financeAccountsFinancialInstitution(),
            n = (0, J.getFinanceAccountUpdatedLabel)(e, Date.now());
          (r.beginRender(Pe, `pending-${e.id}`),
            r.setAttributeStyle(`style`, $.rowContainer),
            r.beginComponent(bt.Pressable, Ie, void 0, void 0),
            r.setViewModelProperty(`style`, $.accountRow),
            r.setViewModelProperty(`hoveredStyle`, $.rowHovered),
            r.setViewModelProperty(`showsPressedFeedback`, !1),
            r.setViewModelProperty(
              `accessibilityId`,
              `finance-pending-link-${e.id}`,
            ),
            r.setViewModelProperty(
              `accessibilityLabel`,
              Y.default.financeAccountsPendingInstitutionAccessibilityLabel(
                t,
                n,
              ),
            ),
            r.setUnnamedSlot(() => {
              (r.beginComponent(Nt, Le, void 0, void 0),
                r.setViewModelProperty(`link`, e),
                r.endComponent(),
                e.institutionName === void 0
                  ? (r.beginRender(Re, void 0),
                    r.setAttributeStyle(
                      `style`,
                      $.pendingInstitutionPlaceholder,
                    ),
                    r.endRender())
                  : (r.beginRender(Be, void 0),
                    r.setAttributeStyle(`style`, $.accountTitle),
                    r.setAttributeString(`value`, e.institutionName),
                    r.endRender()),
                r.beginRender(Ve, void 0),
                r.setAttributeStyle(`style`, $.pendingStatus),
                r.beginComponent(_t.ActivityIndicator, j, void 0, void 0),
                r.setViewModelProperty(`size`, _t.ActivityIndicatorSize.Small),
                r.endComponent(),
                r.beginRender(M, void 0),
                r.setAttributeStyle(`style`, $.accountStatus),
                r.setAttributeString(`value`, n),
                r.endRender(),
                r.endRender());
            }),
            r.endComponent(),
            r.beginRender(Ue, void 0),
            r.setAttributeStyle(`style`, $.divider),
            r.endRender(),
            r.endRender());
        }
        renderRepairNotice(e) {
          let t = e.institutionName?.trim(),
            n =
              t === void 0 || t.length === 0
                ? Y.default.financeAccountsRepairDescriptionWithoutInstitution()
                : Y.default.financeAccountsRepairDescriptionWithInstitution(t);
          (r.beginRender(We, `repair-${e.id}`),
            r.setAttributeStyle(`style`, $.repairNotice),
            r.setAttributeString(
              `accessibilityId`,
              `finance-repair-link-${e.id}`,
            ),
            r.beginRender(Ge, void 0),
            r.setAttributeStyle(`style`, $.repairCopy),
            r.beginRender(N, void 0),
            r.setAttributeStyle(`style`, $.repairTitle),
            r.setAttributeString(
              `value`,
              Y.default.financeAccountsRepairTitle(),
            ),
            r.endRender(),
            r.beginRender(Je, void 0),
            r.setAttributeStyle(`style`, $.repairDescription),
            r.setAttributeString(`value`, n),
            r.endRender(),
            r.endRender(),
            r.beginComponent(vt.Button, Ze, void 0, void 0),
            r.setViewModelProperty(
              `accessibilityId`,
              `finance-repair-action-${e.id}`,
            ),
            r.setViewModelProperty(`disabled`, this.context?.host === void 0),
            r.setViewModelProperty(`label`, Y.default.financeAccountsRepair()),
            r.setViewModelProperty(`onPress`, () =>
              this.repairAccountLink(e.id),
            ),
            r.setViewModelProperty(`size`, K.OAIControlSize.Sm),
            r.endComponent(),
            r.endRender());
        }
        renderSection(e, t) {
          let n = this.isSectionExpanded(e.id),
            i = this.viewModel.sensitiveValuesHidden === !0,
            a = e.liabilityShare ?? e.assetShare,
            o =
              a === void 0 || i
                ? void 0
                : (0, J.formatFinanceAccountSharePercentage)(
                    a,
                    this.viewModel.locale,
                  ),
            s = (0, J.getFinanceAccountSectionTitle)(e.id);
          (r.beginRender(P, e.id),
            r.setAttributeStyle(`style`, $.section),
            r.beginComponent(bt.Pressable, F, void 0, void 0),
            r.setViewModelProperty(`style`, $.sectionHeader),
            r.setViewModelProperty(`hoveredStyle`, $.rowHovered),
            r.setViewModelProperty(`pressedStyle`, $.rowPressed),
            r.setViewModelProperty(
              `accessibilityId`,
              `finance-accounts-section-${e.id}`,
            ),
            r.setViewModelProperty(
              `accessibilityLabel`,
              n
                ? Y.default.financeAccountsSectionExpandedAccessibilityLabel(s)
                : Y.default.financeAccountsSectionCollapsedAccessibilityLabel(
                    s,
                  ),
            ),
            r.setViewModelProperty(`accessibilityStateSelected`, n),
            r.setViewModelProperty(`onPress`, () => this.toggleSection(e.id)),
            r.setUnnamedSlot(() => {
              (r.beginRender(I, void 0),
                r.setAttributeStyle(`style`, $.sectionCopy),
                r.beginRender(et, void 0),
                r.setAttributeStyle(`style`, $.sectionTitle),
                r.setAttributeString(`value`, s),
                r.endRender(),
                o !== void 0 &&
                  (r.beginRender(tt, void 0),
                  r.setAttributeStyle(`style`, $.accountSubtitle),
                  r.setAttributeString(
                    `value`,
                    e.liabilityShare === void 0
                      ? Y.default.financeAccountsSectionAssetShare(o)
                      : Y.default.financeAccountsSectionLiabilityShare(o),
                  ),
                  r.endRender()),
                r.endRender(),
                r.beginRender(L, void 0),
                r.setAttributeStyle(`style`, $.accessory),
                r.beginRender(nt, void 0),
                r.setAttributeStyle(`style`, $.sectionBalance),
                r.setAttributeString(`value`, this.formatSectionBalance(e)),
                r.endRender(),
                r.beginRender(R, void 0),
                r.setAttributeStyle(`style`, $.trailingAccessory),
                r.beginComponent(yt.Icon, z, void 0, void 0),
                r.setViewModelProperty(
                  `src`,
                  n ? ht.default.chevronUpMd : ht.default.chevronDownMd,
                ),
                r.setViewModelProperty(`color`, K.OAIColor.IconSecondary),
                r.setViewModelProperty(`size`, At),
                r.endComponent(),
                r.endRender(),
                r.endRender());
            }),
            r.endComponent(),
            n &&
              (r.beginRender(B, void 0),
              r.setAttributeStyle(`style`, $.sectionAccounts),
              e.selections.map((e) => this.renderAccount(e, t)),
              r.endRender()),
            r.beginRender(V, void 0),
            r.setAttributeStyle(`style`, $.divider),
            r.endRender(),
            r.endRender());
        }
        renderAccount(e, t) {
          let { account: n, link: i } = e,
            a = (0, J.getFinanceAccountStatus)(i),
            o =
              this.context?.host !== void 0 &&
              i.itemId !== void 0 &&
              (n.itemId ?? i.itemId) !== void 0,
            s =
              a === Tt.FinanceAccountStatus.RepairNeeded ||
              a === Tt.FinanceAccountStatus.SyncFailed;
          (r.beginRender(rt, `${i.id}-${n.id}`),
            r.setAttributeStyle(`style`, $.rowContainer),
            r.beginComponent(bt.Pressable, H, void 0, void 0),
            r.setViewModelProperty(`style`, $.accountRow),
            r.setViewModelProperty(`hoveredStyle`, $.rowHovered),
            r.setViewModelProperty(`pressedStyle`, $.rowPressed),
            r.setViewModelProperty(`showsPressedFeedback`, o),
            r.setViewModelProperty(
              `accessibilityCategory`,
              o ? `button` : `view`,
            ),
            r.setViewModelProperty(
              `accessibilityId`,
              `finance-account-${n.id}`,
            ),
            r.setViewModelProperty(
              `accessibilityLabel`,
              (0, J.getFinanceAccountRowTitle)(e),
            ),
            r.setViewModelProperty(
              `onPress`,
              o ? () => this.openAccountDetail(n.id, i.id) : void 0,
            ),
            r.setUnnamedSlot(() => {
              (r.beginComponent(Nt, U, void 0, void 0),
                r.setViewModelProperty(`link`, i),
                r.endComponent(),
                r.beginRender(W, void 0),
                r.setAttributeStyle(`style`, $.accountCopy),
                r.beginRender(it, void 0),
                r.setAttributeStyle(`style`, $.accountTitle),
                r.setAttributeString(
                  `value`,
                  (0, J.getFinanceAccountRowTitle)(e),
                ),
                r.endRender(),
                r.beginRender(at, void 0),
                r.setAttributeStyle(`style`, $.accountSubtitle),
                r.setAttributeString(
                  `value`,
                  (0, J.getFinanceAccountSubtitle)(n),
                ),
                r.endRender(),
                r.endRender(),
                r.beginRender(G, void 0),
                r.setAttributeStyle(`style`, $.accessory),
                r.beginRender(ot, void 0),
                r.setAttributeStyle(`style`, $.accountValues),
                r.beginRender(st, void 0),
                r.setAttributeStyle(`style`, $.balance),
                r.setAttributeString(`value`, this.formatAccountBalance(n)),
                r.endRender(),
                r.beginRender(ct, void 0),
                r.setAttributeStyle(`style`, $.accountStatus),
                r.setAttributeString(`color`, (0, J.accountStatusColor)(a)),
                r.setAttributeString(
                  `value`,
                  (0, J.getFinanceAccountUpdatedLabel)(i, t),
                ),
                r.endRender(),
                r.endRender(),
                r.beginRender(lt, void 0),
                r.setAttributeStyle(`style`, $.trailingAccessory),
                s &&
                  (r.beginRender(ut, void 0),
                  r.setAttributeStyle(`style`, $.statusIndicator),
                  r.setAttributeString(
                    `accessibilityLabel`,
                    a === Tt.FinanceAccountStatus.RepairNeeded
                      ? Y.default.financeAccountsStatusRepairNeeded()
                      : Y.default.financeAccountsStatusSyncFailed(),
                  ),
                  r.setAttributeString(
                    `backgroundColor`,
                    (0, J.accountStatusColor)(a),
                  ),
                  r.endRender()),
                r.endRender(),
                r.endRender());
            }),
            r.endComponent(),
            r.endRender());
        }
        formatSectionBalance(e) {
          return e.total === void 0 || e.currency === void 0
            ? `-`
            : (0, J.formatFinanceBalance)(
                e.total,
                e.currency,
                this.viewModel.sensitiveValuesHidden === !0,
                this.viewModel.locale,
                e.selections.some(
                  ({ account: t }) =>
                    t.balances?.isoCurrencyCode === void 0 &&
                    t.balances?.unofficialCurrencyCode === e.currency,
                ),
              );
        }
        formatAccountBalance(e) {
          let t = (0, J.getFinanceAccountDisplayBalance)(e);
          if (t === void 0) return `-`;
          let n =
            e.balances?.isoCurrencyCode ?? e.balances?.unofficialCurrencyCode;
          return (0, J.formatFinanceBalance)(
            t,
            n,
            this.viewModel.sensitiveValuesHidden === !0,
            this.viewModel.locale,
            e.balances?.isoCurrencyCode === void 0 &&
              e.balances?.unofficialCurrencyCode !== void 0,
          );
        }
        isSectionExpanded(e) {
          return this.state.expandedSectionIds === void 0
            ? this.state.sections[0]?.id === e
            : this.state.expandedSectionIds.has(e);
        }
        repairAccountLink(e) {
          var t;
          (0, Ct.isVersionAtLeast)(32) &&
            ((t = this.context?.host) == null || t.repairAccountLink(e));
        }
        openAccountDetail(e, t) {
          var n;
          (0, Ct.isVersionAtLeast)(32) &&
            ((n = this.context?.host) == null || n.openAccountDetail(e, t));
        }
        loadAccounts(e) {
          var t;
          let n = this.api;
          if (n === void 0)
            throw Error(
              `Finance Accounts was loaded before its authenticated API was initialized`,
            );
          let r = ++this.requestGeneration;
          (this.cancelScheduledRefresh(),
            (t = this.activeTask) == null || t.cancel(),
            e &&
              this.state.status !== X.Loading &&
              this.setState({ status: X.Loading }));
          let i = n.accountLinks();
          ((this.activeTask = i),
            i.result.then(
              (e) => this.handleLoadedAccounts(e, r),
              (e) => this.handleAccountLoadFailure(e, r),
            ));
        }
        handleLoadedAccounts(e, t) {
          if (t !== this.requestGeneration) return;
          this.activeTask = void 0;
          let n = (0, J.buildFinanceAccountSections)(e),
            r = this.hasLoadedAccounts
              ? (0, J.expandSectionsWithNewAccounts)(
                  this.state.expandedSectionIds,
                  this.state.sections,
                  n,
                )
              : this.state.expandedSectionIds;
          ((this.hasLoadedAccounts = !0),
            this.setState({
              expandedSectionIds: r,
              links: e,
              sections: n,
              status: X.Loaded,
            }),
            e.some(
              (e) =>
                (0, J.isFinanceAccountLinkPending)(e) ||
                (0, J.isActivelySyncing)(e),
            ) && (this.refreshTimer = setTimeout(this.refreshAccounts, kt)));
        }
        handleAccountLoadFailure(e, t) {
          t === this.requestGeneration &&
            (n.isLoggingEnabled &&
              console.warn(
                `Unable to load authenticated Finance accounts: ${String(e)}`,
              ),
            (this.activeTask = void 0),
            this.setState({ status: X.Failed }));
        }
        loadCreditScore() {
          this.cancelCreditRequest();
          let e = this.api;
          if (!this.creditEnabled || e === void 0) {
            this.setState({
              creditScore: void 0,
              isCreditLoading: !1,
              showingCreditDetail: !1,
            });
            return;
          }
          let t = this.creditRequestGeneration;
          this.setState({ isCreditLoading: !0 });
          let r = e.creditScore();
          ((this.activeCreditTask = r),
            r.result.then(
              (e) => {
                t === this.creditRequestGeneration &&
                  ((this.activeCreditTask = void 0),
                  this.setState({
                    creditScore: e,
                    isCreditLoading: !1,
                    showingCreditDetail:
                      e !== void 0 && this.state.showingCreditDetail,
                  }));
              },
              (e) => {
                t === this.creditRequestGeneration &&
                  (n.isLoggingEnabled &&
                    console.warn(
                      `Unable to load authenticated Finance credit score: ` +
                        String(e),
                    ),
                  (this.activeCreditTask = void 0),
                  this.setState({
                    creditScore: void 0,
                    isCreditLoading: !1,
                    showingCreditDetail: !1,
                  }));
              },
            ));
        }
        cancelCreditRequest() {
          var e;
          ((this.creditRequestGeneration += 1),
            (e = this.activeCreditTask) == null || e.cancel(),
            (this.activeCreditTask = void 0));
        }
        cancelScheduledRefresh() {
          this.refreshTimer !== void 0 &&
            (clearTimeout(this.refreshTimer), (this.refreshTimer = void 0));
        }
      }));
    var Nt = class extends St.StatefulComponent {
        constructor() {
          (super(...arguments),
            (this.state = {}),
            (this.handleAssetLoad = (e, t) => {
              let r = this.viewModel.link.institutionLogo;
              e ||
                r === void 0 ||
                r === this.state.failedLogo ||
                (n.isLoggingEnabled &&
                  console.warn(
                    `Unable to load Finance institution logo ${this.viewModel.link.id}: ${t ?? `unknown error`}`,
                  ),
                this.setState({ failedLogo: r }));
            }));
        }
        onRender() {
          let { link: e } = this.viewModel,
            t = e.institutionLogo;
          (r.beginRender(dt, void 0),
            r.setAttributeStyle(`style`, Lt),
            t === void 0 || t === this.state.failedLogo
              ? (r.beginComponent(yt.Icon, ft, void 0, void 0),
                r.setViewModelProperty(`src`, ht.default.building),
                r.setViewModelProperty(`color`, K.OAIColor.IconSecondary),
                r.endComponent())
              : (r.beginRender(pt, void 0),
                r.setAttributeStyle(`style`, $.institutionLogo),
                r.setAttributeString(
                  `accessibilityId`,
                  `finance-institution-${e.id}-logo`,
                ),
                r.setAttributeFunction(`onAssetLoad`, this.handleAssetLoad),
                r.setAttribute(
                  `src`,
                  (0, xt.makeAssetFromUrl)((0, J.normalizeInstitutionLogo)(t)),
                ),
                r.endRender()),
            r.endRender());
        }
      },
      Pt = (0, K.resolveOAITextStyle)(K.OAITextSize.BodyLarge),
      Z = (0, K.resolveOAITextStyle)(K.OAITextSize.BodyMedium),
      Ft = (0, K.resolveOAITextStyle)(K.OAITextSize.TitleSmall),
      Q = (0, K.resolveOAITextStyle)(K.OAITextSize.LabelLarge),
      It = (0, K.resolveOAITextStyle)(K.OAITextSize.BodySmall),
      $ = {
        root: new q.Style({
          backgroundColor: K.OAIColor.Transparent,
          flexDirection: `column`,
          height: `100%`,
          width: `100%`,
        }),
        scroll: new q.Style({ flexGrow: 1, flexShrink: 1, width: `100%` }),
        content: new q.Style({
          flexDirection: `column`,
          gap: K.OAISpacing.OneAndHalf,
          width: `100%`,
        }),
        list: new q.Style({ flexDirection: `column`, width: `100%` }),
        messageContainer: new q.Style({
          alignItems: `center`,
          flexDirection: `column`,
          gap: K.OAISpacing.OneAndHalf,
          justifyContent: `center`,
          paddingBottom: K.OAISpacing.Five,
          paddingLeft: K.OAISpacing.Three,
          paddingRight: K.OAISpacing.Three,
          paddingTop: K.OAISpacing.Five,
          width: `100%`,
        }),
        messageLabel: new q.Style({
          color: K.OAIColor.TextTertiary,
          font: Pt.font,
          lineHeight: Pt.lineHeight,
          numberOfLines: 0,
          textAlign: `center`,
        }),
        loadingList: new q.Style({ flexDirection: `column`, width: `100%` }),
        loadingRow: new q.Style({
          alignItems: `center`,
          flexDirection: `row`,
          gap: K.OAISpacing.OneAndHalf,
          padding: K.OAISpacing.OneAndHalf,
          width: `100%`,
        }),
        loadingIcon: new q.Style({
          backgroundColor: K.OAIColor.BgTertiary,
          borderRadius: K.OAIRadius.Pill,
          height: K.OAISpacing.Five,
          width: K.OAISpacing.Five,
        }),
        loadingCopy: new q.Style({
          flexDirection: `column`,
          flexGrow: 1,
          gap: K.OAISpacing.One,
        }),
        loadingTitle: new q.Style({
          backgroundColor: K.OAIColor.BgTertiary,
          borderRadius: K.OAIRadius.Sm,
          height: K.OAISpacing.Two,
          width: 128,
        }),
        loadingSubtitle: new q.Style({
          backgroundColor: K.OAIColor.BgTertiary,
          borderRadius: K.OAIRadius.Sm,
          height: K.OAISpacing.OneAndHalf,
          width: 96,
        }),
        loadingBalance: new q.Style({
          backgroundColor: K.OAIColor.BgTertiary,
          borderRadius: K.OAIRadius.Sm,
          height: K.OAISpacing.Two,
          width: K.OAISpacing.Seven,
        }),
        rowContainer: new q.Style({ flexDirection: `column`, width: `100%` }),
        accountRow: new q.Style({
          alignItems: `center`,
          alignSelf: `stretch`,
          backgroundColor: K.OAIColor.Transparent,
          borderRadius: K.OAIRadius.Md,
          flexDirection: `row`,
          gap: K.OAISpacing.Two,
          marginLeft: K.OAISpacing.One,
          marginRight: K.OAISpacing.One,
          minHeight: K.OAISpacing.Ten,
          paddingBottom: K.OAISpacing.Two,
          paddingLeft: K.OAISpacing.One,
          paddingRight: K.OAISpacing.One,
          paddingTop: K.OAISpacing.Two,
        }),
        rowHovered: new q.Style({
          backgroundColor: K.OAIColor.InteractiveBgRowHover,
        }),
        rowPressed: new q.Style({
          backgroundColor: K.OAIColor.InteractiveBgRowPress,
        }),
        iconBackground: new q.Style({
          alignItems: `center`,
          backgroundColor: K.OAIColor.BgTertiary,
          borderRadius: K.OAIRadius.Pill,
          flexShrink: 0,
          height: K.OAISpacing.Five,
          justifyContent: `center`,
          width: K.OAISpacing.Five,
        }),
        institutionLogo: new q.Style({
          accessibilityNavigation: `ignored`,
          borderRadius: K.OAIRadius.Pill,
          height: `100%`,
          objectFit: `cover`,
          width: `100%`,
        }),
        accountCopy: new q.Style({
          flexDirection: `column`,
          flexGrow: 1,
          flexShrink: 1,
          gap: K.OAISpacing.Quarter,
          minWidth: 0,
        }),
        accountTitle: new q.Style({
          color: K.OAIColor.TextPrimary,
          flexGrow: 1,
          flexShrink: 1,
          font: Z.font,
          lineHeight: Z.lineHeight,
          numberOfLines: 1,
        }),
        addAccountTitle: new q.Style({
          color: K.OAIColor.TextPrimary,
          flexGrow: 1,
          flexShrink: 1,
          font: Q.font,
          lineHeight: Q.lineHeight,
          numberOfLines: 1,
        }),
        accountSubtitle: new q.Style({
          color: K.OAIColor.TextTertiary,
          font: It.font,
          lineHeight: It.lineHeight,
          numberOfLines: 1,
        }),
        accessory: new q.Style({
          alignItems: `center`,
          flexDirection: `row`,
          flexShrink: 0,
          gap: K.OAISpacing.One,
        }),
        accountValues: new q.Style({
          alignItems: `flex-end`,
          flexDirection: `column`,
        }),
        balance: new q.Style({
          color: K.OAIColor.TextPrimary,
          font: Z.font,
          lineHeight: Z.lineHeight,
          numberOfLines: 1,
          textAlign: `right`,
        }),
        accountStatus: new q.Style({
          color: K.OAIColor.TextTertiary,
          font: It.font,
          lineHeight: It.lineHeight,
          numberOfLines: 1,
          textAlign: `right`,
        }),
        trailingAccessory: new q.Style({
          alignItems: `center`,
          flexShrink: 0,
          height: At,
          justifyContent: `center`,
          width: At,
        }),
        statusIndicator: new q.Style({
          borderRadius: K.OAIRadius.Pill,
          height: K.OAISpacing.One,
          width: K.OAISpacing.One,
        }),
        pendingStatus: new q.Style({
          alignItems: `center`,
          flexDirection: `row`,
          flexShrink: 0,
          gap: K.OAISpacing.One,
        }),
        pendingInstitutionPlaceholder: new q.Style({
          backgroundColor: K.OAIColor.BgTertiary,
          borderRadius: K.OAIRadius.Sm,
          flexGrow: 1,
          height: K.OAISpacing.Two,
          maxWidth: 128,
        }),
        section: new q.Style({ flexDirection: `column`, width: `100%` }),
        divider: new q.Style({
          backgroundColor: K.OAIColor.BorderDefault,
          height: K.OAISpacing.Px,
          marginLeft: K.OAISpacing.Two,
          marginRight: K.OAISpacing.Two,
        }),
        sectionHeader: new q.Style({
          alignItems: `center`,
          alignSelf: `stretch`,
          backgroundColor: K.OAIColor.Transparent,
          borderRadius: K.OAIRadius.Md,
          flexDirection: `row`,
          justifyContent: `space-between`,
          marginLeft: K.OAISpacing.One,
          marginRight: K.OAISpacing.One,
          minHeight:
            Q.lineHeight +
            It.lineHeight +
            K.OAISpacing.Quarter +
            K.OAISpacing.Two * 2,
          paddingBottom: K.OAISpacing.Two,
          paddingLeft: K.OAISpacing.One,
          paddingRight: K.OAISpacing.One,
          paddingTop: K.OAISpacing.Two,
        }),
        sectionCopy: new q.Style({
          flexDirection: `column`,
          flexGrow: 1,
          flexShrink: 1,
          gap: K.OAISpacing.Quarter,
          minWidth: 0,
        }),
        sectionAccounts: new q.Style({
          flexDirection: `column`,
          width: `100%`,
        }),
        sectionTitle: new q.Style({
          color: K.OAIColor.TextPrimary,
          font: Q.font,
          lineHeight: Q.lineHeight,
          numberOfLines: 1,
        }),
        sectionBalance: new q.Style({
          color: K.OAIColor.TextPrimary,
          font: Q.font,
          lineHeight: Q.lineHeight,
          numberOfLines: 1,
          textAlign: `right`,
        }),
        repairNotices: new q.Style({
          flexDirection: `column`,
          gap: K.OAISpacing.One,
          paddingLeft: K.OAISpacing.Three,
          paddingRight: K.OAISpacing.Three,
          paddingTop: K.OAISpacing.One,
          width: `100%`,
        }),
        repairNotice: new q.Style({
          alignItems: `flex-start`,
          backgroundColor: K.OAIColor.BgSecondary,
          borderColor: K.OAIColor.BorderDefault,
          borderRadius: K.OAIRadius.Xxl,
          borderWidth: 1,
          flexDirection: `column`,
          gap: K.OAISpacing.OneAndHalf,
          padding: K.OAISpacing.Two,
          width: `100%`,
        }),
        repairCopy: new q.Style({
          flexDirection: `column`,
          gap: K.OAISpacing.Half,
          width: `100%`,
        }),
        repairTitle: new q.Style({
          color: K.OAIColor.TextPrimary,
          font: Ft.font,
          lineHeight: Ft.lineHeight,
          numberOfLines: 1,
        }),
        repairDescription: new q.Style({
          color: K.OAIColor.TextSecondary,
          font: Z.font,
          lineHeight: Z.lineHeight,
          numberOfLines: 0,
        }),
      },
      Lt = $.iconBackground.extend({
        borderColor: K.OAIColor.BorderLight,
        borderWidth: jt,
        padding: jt,
      }),
      Rt = Lt.extend({
        backgroundColor: K.OAIColor.BgPrimary,
        colorPaletteName: gt.OAI_LIGHT_THEME,
        height: K.OAISpacing.Five,
        width: K.OAISpacing.Five,
      }),
      zt = $.sectionHeader.extend({
        accessibilityCategory: `button`,
        accessibilityId: `finance-accounts-section-credit_score`,
      }),
      Bt = $.accountRow.extend({
        accessibilityCategory: `button`,
        accessibilityId: `finance-account-credit-experian`,
      });
  });
async function F(e, t, n, i) {
  let { links: a } = await e.queryClient.fetchQuery(e.query.getOptions(ce, t)),
    o = a.find((e) => e.id === i),
    s = o?.accounts.find((e) => e.account_id === n);
  if (o?.item_id == null || s == null || !(s.item_id ?? o.item_id)) return;
  e.get(he).count(`ecosystem`, `ledger.account_detail.host_opened`, {
    surface: `mattress_accounts_tab`,
  });
  let c = s.name?.trim() || s.official_name?.trim() || o.institution_name || ``;
  me(e, tt, {
    revealAndFocus: !0,
    id: `personal-finance-account`,
    icon: o.institution_logo
      ? (0, I.createElement)(k, {
          alt: ``,
          className: `size-full`,
          src:
            o.institution_logo.startsWith(`http`) ||
            o.institution_logo.startsWith(`data:`)
              ? o.institution_logo
              : `data:image/png;base64,${o.institution_logo}`,
          fallback: (0, I.createElement)(`span`),
        })
      : void 0,
    title: c,
    props: {
      accountId: t,
      followUpLabel: s.mask
        ? e.get(r).formatMessage(
            {
              id: `personalFinance.accountDetail.followUpLabel`,
              defaultMessage: `{accountName} ending in {mask}`,
              description: `Label attached to the Finances composer after following up on a bank account. accountName is the account's display name; mask is its last few account-number digits, such as 1234.`,
            },
            { accountName: c, mask: s.mask },
          )
        : c,
      accountSection:
        s.type === `loan` && s.subtype === `mortgage`
          ? `real_estate`
          : (et[s.type ?? ``] ?? `other`),
      accountSelection: new URLSearchParams({
        accountId: n,
        linkId: i,
      }).toString(),
    },
  });
}
var I, et, tt;
function L() {
  return (L = e(() => {
    ((I = _()),
      h(),
      A(),
      ue(),
      oe(),
      E(),
      de(),
      O(),
      w(),
      ae(),
      n(),
      (et = {
        investment: `investments`,
        credit: `credit_cards`,
        loan: `loans`,
        payroll: `payroll`,
        depository: `banking`,
      }),
      (tt = se(
        `personal-finance-account`,
        f(
          async () =>
            (
              await u(
                async () => {
                  let { PersonalFinanceAccountDetail: e } = await import(
                    `./account-detail-a4286108e32c.js`
                  );
                  return { PersonalFinanceAccountDetail: e };
                },
                __vite__mapDeps([
                  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                  18, 19, 20, 21, 22, 23, 24, 25, 26, 27,
                ]),
                import.meta.url,
              )
            ).PersonalFinanceAccountDetail,
        ),
        {
          paneWidth: () => S,
          isAvailable: (e) => m({ path: y, end: !1 }, e.value.pathname) != null,
          open: F,
        },
      )));
  }))();
}
function nt(e) {
  let t = (0, z.c)(38),
    { accountId: n, connectionStarting: r, onConnectAccount: o } = e,
    s = re(i),
    c = D(v),
    l = d(),
    u = ie(),
    { isPending: f } = te(N, l.locale),
    p = pe(),
    m = fe(p),
    h = te(ye, n),
    { dataUpdatedAt: g } = te(ce, n),
    _ = ne(o),
    y;
  t[0] !== n || t[1] !== l || t[2] !== s
    ? ((y = (e, t) => {
        F(s, n, e, t).catch(() => {
          s.get(ee).danger(
            l.formatMessage({
              id: `personalFinance.accountDetail.openError`,
              defaultMessage: `Your account details couldn’t be opened`,
              description: `Error toast after selecting a financial account when its current connection data cannot be loaded`,
            }),
            {
              errorAnalytics: {
                toastId: `personalFinance.accountDetail.openError`,
              },
            },
          );
        });
      }),
      (t[0] = n),
      (t[1] = l),
      (t[2] = s),
      (t[3] = y))
    : (y = t[3]);
  let b = ne(y),
    x;
  bb0: {
    if (c == null) {
      x = null;
      break bb0;
    }
    let e;
    t[4] === _ ? (e = t[5]) : ((e = () => _()), (t[4] = _), (t[5] = e));
    let r;
    t[6] !== _ || t[7] !== b || t[8] !== e
      ? ((r = {
          openAccountLinking: e,
          repairAccountLink: _,
          openAccountDetail: b,
        }),
        (t[6] = _),
        (t[7] = b),
        (t[8] = e),
        (t[9] = r))
      : (r = t[9]);
    let i;
    t[10] !== n || t[11] !== c
      ? ((i = Ue({ accountId: n, userId: c, isRequestAllowed: R })),
        (t[10] = n),
        (t[11] = c),
        (t[12] = i))
      : (i = t[12]);
    let a;
    t[13] === u ? (a = t[14]) : ((a = j(u)), (t[13] = u), (t[14] = a));
    let o;
    t[15] !== i || t[16] !== a
      ? ((o = { apiService: i, experimentService: a }),
        (t[15] = i),
        (t[16] = a),
        (t[17] = o))
      : (o = t[17]);
    let s;
    (t[18] !== r || t[19] !== o
      ? ((s = { host: r, platformServices: o }),
        (t[18] = r),
        (t[19] = o),
        (t[20] = s))
      : (s = t[20]),
      (x = s));
  }
  let S = x;
  if (f || S == null) {
    let e;
    return (
      t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, V.jsx)(`div`, {
            className: `flex min-h-32 items-center justify-center`,
            children: (0, V.jsx)(a, { className: `icon-sm` }),
          })),
          (t[21] = e))
        : (e = t[21]),
      e
    );
  }
  let C = m === `dark`,
    w = r || void 0,
    T;
  t[22] !== r || t[23] !== w
    ? ((T = { "aria-busy": w, className: `min-h-96 w-full`, inert: r }),
      (t[22] = r),
      (t[23] = w),
      (t[24] = T))
    : (T = t[24]);
  let E = m === `dark`,
    O;
  t[25] !== S ||
  t[26] !== g ||
  t[27] !== l.locale ||
  t[28] !== h ||
  t[29] !== C ||
  t[30] !== T ||
  t[31] !== E
    ? ((O = (0, V.jsx)(rt, {
        context: S,
        darkModeOverride: C,
        hostProps: T,
        isDarkMode: E,
        locale: l.locale,
        refreshKey: g,
        sensitiveValuesHidden: h,
      })),
      (t[25] = S),
      (t[26] = g),
      (t[27] = l.locale),
      (t[28] = h),
      (t[29] = C),
      (t[30] = T),
      (t[31] = E),
      (t[32] = O))
    : (O = t[32]);
  let k;
  t[33] === r
    ? (k = t[34])
    : ((k = r
        ? (0, V.jsx)(`div`, {
            className: `absolute inset-0 z-10 flex items-center justify-center bg-surface/80`,
            children: (0, V.jsx)(a, { className: `icon-md text-secondary` }),
          })
        : null),
      (t[33] = r),
      (t[34] = k));
  let A;
  return (
    t[35] !== O || t[36] !== k
      ? ((A = (0, V.jsxs)(`div`, { className: `relative`, children: [O, k] })),
        (t[35] = O),
        (t[36] = k),
        (t[37] = A))
      : (A = t[37]),
    A
  );
}
function R(e) {
  return e.method === `GET` && e.path === `/backend-api/aip/ledger/links`;
}
var z, B, V, rt;
function H() {
  return (H = e(() => {
    ((z = T()),
      (B = P()),
      Le(),
      x(),
      c(),
      C(),
      s(),
      p(),
      l(),
      o(),
      le(),
      g(),
      M(),
      Be(),
      L(),
      be(),
      ae(),
      We(),
      (V = b()),
      (rt = Pe(B.FinanceAccountListComponent)));
  }))();
}
H();
export { nt as PersonalFinanceAccountsValdi };
//# sourceMappingURL=accounts-valdi-56f84ce002f7.js.map
