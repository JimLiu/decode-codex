import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r, i, a;
function o() {
  return (o = e(() => {
    ((r = `https://openaiassets.blob.core.windows.net/$web/chatgpt/clients/fineng/ConsumerBillingPage/paymen_method_icons_svg`),
      (i = (e) => `${r}/${e}`),
      (a = {
        amex: i(`Logo=Amex.svg`),
        apple_pay: i(`Logo=Apple Pay.svg`),
        blik: i(`Logo=Blik.svg`),
        bizum: ``,
        cash_app: i(`Logo=Cash App.svg`),
        cartes_bancaires: ``,
        diners: ``,
        discover: ``,
        eftpos_au: ``,
        gcash: i(`Logo=GCash.svg`),
        gopay: i(`Logo=GoPay.svg`),
        google_pay: i(`Logo=Google Pay.svg`),
        ideal: ``,
        jcb: ``,
        kakao_pay: i(`Logo=Kakao Pay.svg`),
        klarna: i(`Logo=Klarna.svg`),
        kr_card: ``,
        link: `https://openaiassets.blob.core.windows.net/$web/chatgpt/clients/fineng/ConsumerBillingPage/payment_method_assets/link/link-by-stripe-seeklogo.svg`,
        mastercard: i(`Logo=Mastercard.svg`),
        momo_wallet: i(`Logo=MoMo.svg`),
        naver_pay: i(`Logo=Naver Pay.svg`),
        paypal: i(`PayPal.svg`),
        pix: i(`Logo=Pix.svg`),
        satispay: ``,
        sepa: i(`Logo=SEPA.svg`),
        twint: ``,
        upi: i(`Logo=UPI.svg`),
        unknown: ``,
        unionpay: i(`Logo=Union Pay.svg`),
        visa: i(`Logo=Visa.svg`),
      }));
  }))();
}
var s, c;
function l() {
  return (l = e(() => {
    (n(),
      (s = t({
        amex: {
          id: `cardBrandNames.amex`,
          defaultMessage: `American Express`,
          description: `Name of the American Express card brand`,
        },
        cartes_bancaires: {
          id: `cardBrandNames.cartes_bancaires`,
          defaultMessage: `Cartes Bancaires`,
          description: `Name of the Cartes Bancaires card brand`,
        },
        diners: {
          id: `cardBrandNames.diners`,
          defaultMessage: `Diners Club`,
          description: `Name of the Diners Club card brand`,
        },
        discover: {
          id: `cardBrandNames.discover`,
          defaultMessage: `Discover`,
          description: `Name of the Discover card brand`,
        },
        eftpos_au: {
          id: `cardBrandNames.eftpos_au`,
          defaultMessage: `EFTPOS Australia`,
          description: `Name of the EFTPOS Australia card brand`,
        },
        link: {
          id: `cardBrandNames.link`,
          defaultMessage: `Link`,
          description: `Name of the Link card brand`,
        },
        jcb: {
          id: `cardBrandNames.jcb`,
          defaultMessage: `JCB`,
          description: `Name of the JCB card brand`,
        },
        mastercard: {
          id: `cardBrandNames.mastercard`,
          defaultMessage: `Mastercard`,
          description: `Name of the Mastercard card brand`,
        },
        unionpay: {
          id: `cardBrandNames.unionpay`,
          defaultMessage: `UnionPay`,
          description: `Name of the UnionPay card brand`,
        },
        visa: {
          id: `cardBrandNames.visa`,
          defaultMessage: `Visa`,
          description: `Name of the Visa card brand`,
        },
        unknown: {
          id: `cardBrandNames.unknown`,
          defaultMessage: `Other`,
          description: `Name of an unknown card brand`,
        },
      })),
      (c = t({
        paypal: {
          id: `paymentMethodNames.paypal`,
          defaultMessage: `PayPal`,
          description: `Name of the PayPal payment method`,
        },
        klarna: {
          id: `paymentMethodNames.klarna`,
          defaultMessage: `Klarna`,
          description: `Name of the Klarna payment method`,
        },
        cashapp: {
          id: `paymentMethodNames.cashapp`,
          defaultMessage: `Cash App`,
          description: `Name of the Cash App payment method`,
        },
        pix: {
          id: `paymentMethodNames.pix`,
          defaultMessage: `Pix`,
          description: `Name of the Pix payment method`,
        },
        upi: {
          id: `paymentMethodNames.upi`,
          defaultMessage: `UPI`,
          description: `Name of the UPI payment method`,
        },
        gcash: {
          id: `paymentMethodNames.gcash`,
          defaultMessage: `GCash`,
          description: `Name of the GCash payment method`,
        },
        momo_wallet: {
          id: `paymentMethodNames.momoWallet`,
          defaultMessage: `MoMo`,
          description: `Name of the MoMo payment method`,
        },
        sepa_debit: {
          id: `paymentMethodNames.sepaDebit`,
          defaultMessage: `SEPA Direct Debit`,
          description: `Name of the SEPA Direct Debit payment method`,
        },
        go_pay: {
          id: `paymentMethodNames.goPay`,
          defaultMessage: `GoPay`,
          description: `Name of the GoPay payment method`,
        },
        blik: {
          id: `paymentMethodNames.blik`,
          defaultMessage: `BLIK`,
          description: `Name of the BLIK payment method`,
        },
        bizum: {
          id: `paymentMethodNames.bizum`,
          defaultMessage: `Bizum`,
          description: `Name of the Bizum payment method`,
        },
        kr_card: {
          id: `paymentMethodNames.krCard`,
          defaultMessage: `Korean Card`,
          description: `Name of the Korean card payment method`,
        },
        kakao_pay: {
          id: `paymentMethodNames.kakaoPay`,
          defaultMessage: `Kakao Pay`,
          description: `Name of the Kakao Pay payment method`,
        },
        naver_pay: {
          id: `paymentMethodNames.naverPay`,
          defaultMessage: `Naver Pay`,
          description: `Name of the Naver Pay payment method`,
        },
        ideal: {
          id: `paymentMethodNames.ideal`,
          defaultMessage: `iDEAL`,
          description: `Name of the iDEAL payment method`,
        },
        satispay: {
          id: `paymentMethodNames.satispay`,
          defaultMessage: `Satispay`,
          description: `Name of the Satispay payment method`,
        },
        twint: {
          id: `paymentMethodNames.twint`,
          defaultMessage: `TWINT`,
          description: `Name of the TWINT payment method`,
        },
        link: {
          id: `paymentMethodNames.link`,
          defaultMessage: `Link`,
          description: `Name of the Stripe link payment method`,
        },
      })));
  }))();
}
function u(e, t) {
  switch (e.trim().toLowerCase()) {
    case `american express`:
    case `american_express`:
    case `amex`:
      return { name: t.formatMessage(s.amex), img_url: a.amex };
    case `cartes_bancaires`:
      return {
        name: t.formatMessage(s.cartes_bancaires),
        img_url: a.cartes_bancaires,
      };
    case `diners`:
      return { name: t.formatMessage(s.diners), img_url: a.diners };
    case `discover`:
      return { name: t.formatMessage(s.discover), img_url: a.discover };
    case `eftpos_au`:
      return { name: t.formatMessage(s.eftpos_au), img_url: a.eftpos_au };
    case `link`:
      return { name: t.formatMessage(s.link), img_url: a.link };
    case `jcb`:
      return { name: t.formatMessage(s.jcb), img_url: a.jcb };
    case `mastercard`:
      return { name: t.formatMessage(s.mastercard), img_url: a.mastercard };
    case `unionpay`:
      return { name: t.formatMessage(s.unionpay), img_url: a.unionpay };
    case `visa`:
      return { name: t.formatMessage(s.visa), img_url: a.visa };
    case `unknown`:
      return { name: t.formatMessage(s.unknown), img_url: a.unknown };
    default:
      return { name: t.formatMessage(s.unknown), img_url: a.unknown };
  }
}
function d(e, t = new Date()) {
  if (e.type !== `card` || e.card == null) return !1;
  let n = t.getFullYear(),
    r = t.getMonth() + 1;
  return e.card.exp_year < n || (e.card.exp_year === n && e.card.exp_month < r);
}
function f(e, t) {
  if (e.type === `card` && e.card) return u(e.card.brand, t);
  if (e.type === `custom` && e.custom?.provider === `adyen`) {
    if (e.custom.payment_method_type === `gcash`)
      return { name: t.formatMessage(c.gcash), img_url: a.gcash };
    if (e.custom.payment_method_type === `momo_wallet`)
      return { name: t.formatMessage(c.momo_wallet), img_url: a.momo_wallet };
  }
  switch (e.type) {
    case `link`:
      return { name: t.formatMessage(c.link), img_url: a.link };
    case `paypal`:
      return { name: t.formatMessage(c.paypal), img_url: a.paypal };
    case `klarna`:
      return { name: t.formatMessage(c.klarna), img_url: a.klarna };
    case `cashapp`:
      return { name: t.formatMessage(c.cashapp), img_url: a.cash_app };
    case `pix`:
      return { name: t.formatMessage(c.pix), img_url: a.pix };
    case `upi`:
      return { name: t.formatMessage(c.upi), img_url: a.upi };
    case `sepa_debit`:
      return { name: t.formatMessage(c.sepa_debit), img_url: a.sepa };
    case `go_pay`:
      return { name: t.formatMessage(c.go_pay), img_url: a.gopay };
    case `blik`:
      return { name: t.formatMessage(c.blik), img_url: a.blik };
    case `bizum`:
      return { name: t.formatMessage(c.bizum), img_url: a.bizum };
    case `kr_card`:
      return { name: t.formatMessage(c.kr_card), img_url: a.kr_card };
    case `kakao_pay`:
      return { name: t.formatMessage(c.kakao_pay), img_url: a.kakao_pay };
    case `naver_pay`:
      return { name: t.formatMessage(c.naver_pay), img_url: a.naver_pay };
    case `ideal`:
      return { name: t.formatMessage(c.ideal), img_url: a.ideal };
    case `satispay`:
      return { name: t.formatMessage(c.satispay), img_url: a.satispay };
    case `twint`:
      return { name: t.formatMessage(c.twint), img_url: a.twint };
    default:
      return u(`unknown`, t);
  }
}
function p() {
  return (p = e(() => {
    (o(), l());
  }))();
}
export { p as n, d as r, f as t };
//# sourceMappingURL=payment-method-display-ffff0d3ecb4f.js.map
