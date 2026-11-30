// Pure helpers shared by the /pay pages, the admin payments page, and tests.
// Nothing here touches Stripe or the database.

export const ZERO_DECIMAL_CURRENCIES = new Set([
  "bif", "clp", "djf", "gnf", "jpy", "kmf", "krw", "mga", "pyg", "rwf", "ugx",
  "vnd", "vuv", "xaf", "xof", "xpf",
]);

export const SUPPORTED_CURRENCIES: { code: string; label: string }[] = [
  { code: "usd", label: "US dollar (USD)" },
  { code: "eur", label: "Euro (EUR)" },
  { code: "gbp", label: "British pound (GBP)" },
  { code: "jpy", label: "Japanese yen (JPY)" },
  { code: "thb", label: "Thai baht (THB)" },
  { code: "brl", label: "Brazilian real (BRL)" },
  { code: "sgd", label: "Singapore dollar (SGD)" },
  { code: "aud", label: "Australian dollar (AUD)" },
  { code: "cad", label: "Canadian dollar (CAD)" },
];

/** Format a Stripe minor-unit amount ("15000", "usd") as "$150.00". */
export function formatMinorAmount(amount: number, currency: string, locale = "en-US"): string {
  const code = currency.toLowerCase();
  const major = ZERO_DECIMAL_CURRENCIES.has(code) ? amount : amount / 100;
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: code.toUpperCase(),
    }).format(major);
  } catch {
    return `${major.toFixed(ZERO_DECIMAL_CURRENCIES.has(code) ? 0 : 2)} ${code.toUpperCase()}`;
  }
}

/** Parse an admin-entered amount ("150", "150.50", "1,250") into Stripe minor units. */
export function toMinorUnits(input: string, currency: string): number | null {
  // Strip thousands separators and a leading currency symbol, but keep a minus so it is rejected below.
  const cleaned = input.replace(/[,\s]/g, "").replace(/^[^\d.\-]+/, "");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) {
    return null;
  }
  const major = Number(cleaned);
  if (!Number.isFinite(major) || major <= 0 || major > 1_000_000) {
    return null;
  }
  const minor = ZERO_DECIMAL_CURRENCIES.has(currency.toLowerCase())
    ? Math.round(major)
    : Math.round(major * 100);
  return minor > 0 ? minor : null;
}

/** Preset donation amounts in minor units (cents): $10, $25, $50, $75, $100, $200. */
export const DONATION_PRESETS_MINOR = [1000, 2500, 5000, 7500, 10000, 20000];
export const DONATION_MIN_MINOR = 100;
export const DONATION_MAX_MINOR = 5_000_000;
export const DONATION_COMMENT_MAX = 500;

/**
 * The funds a donor can give a self-chosen amount to. `source` marks both the
 * Stripe Product (`metadata.wial_purpose`) and the Checkout Session
 * (`metadata.source`), so each fund's gifts can be reported separately.
 */
export type DonationFund = {
  id: "better-world" | "marquardt-legacy";
  source: string;
  name: string;
  /** Short line for the donation card on /pay. */
  summary: string;
  /** Intro under the heading on the fund's donate page. */
  intro: string;
  productName: string;
  productDescription: string;
  donatePath: string;
  backHref: string;
  backLabel: string;
  /**
   * Giving levels shown in the donation form with what each one funds. When
   * set they replace `DONATION_PRESETS_MINOR` as this fund's preset amounts.
   */
  tiers?: DonationTier[];
};

export type DonationTier = { amountMinor: number; title: string; body: string };

/** The preset amounts a fund's donation form offers. */
export function donationPresets(fund: DonationFund): number[] {
  return fund.tiers?.map((tier) => tier.amountMinor) ?? DONATION_PRESETS_MINOR;
}

export const DONATION_FUNDS: DonationFund[] = [
  {
    id: "better-world",
    source: "better-world-donation",
    name: "Better World Fund",
    summary:
      "Give directly to the fund that brings Action Learning to community organizations.",
    intro:
      "Every dollar contributed to the Better World Fund is multiplied 100-fold through the impact of Action Learning itself, the reduced fees and pro bono services contributed by WIAL coaches, and the in-kind contributions of participating organizations.",
    productName: "WIAL Better World Fund donation",
    productDescription:
      "Donation to the WIAL Better World Fund, bringing Action Learning to community organizations.",
    donatePath: "/better-world/donate",
    backHref: "/better-world",
    backLabel: "Back to the Better World Fund",
    // Moved here from the tier grid on /better-world (#177).
    tiers: [
      { amountMinor: 2500, title: "Coach learning package", body: "Provides the learning package for training one Action Learning coach." },
      { amountMinor: 5000, title: "Two coach learning packages", body: "Provides learning packages for training two Action Learning coaches." },
      { amountMinor: 10000, title: "Partial training scholarship", body: "A partial scholarship toward four days of Action Learning training." },
      { amountMinor: 25000, title: "Conference scholarship", body: "Sends one community leader to the WIAL Global Conference." },
      { amountMinor: 50000, title: "Full training scholarship", body: "A full scholarship covering four days of Action Learning training." },
      { amountMinor: 100000, title: "Team scholarship", body: "A full scholarship for training an entire Action Learning team." },
      { amountMinor: 200000, title: "Named four-day program", body: "Funds a four-day Action Learning program designated in the donor's name." },
      { amountMinor: 500000, title: "Community or national program", body: "Funds an Action Learning program serving an entire community or national organization." },
    ],
  },
  {
    id: "marquardt-legacy",
    source: "marquardt-legacy-donation",
    name: "Marquardt Legacy Fund",
    summary:
      "Honor WIAL co-founder Michael Marquardt and the model of Action Learning he helped create.",
    intro:
      "In 1995, WIAL co-founder Michael Marquardt met Reg Revans, widely recognized as the father of Action Learning. Their dialogue led to the WIAL model of Action Learning and its six components and two ground rules. The Marquardt Legacy Fund honors that work.",
    productName: "WIAL Marquardt Legacy Fund donation",
    productDescription: "Donation to the WIAL Marquardt Legacy Fund.",
    donatePath: "/pay/marquardt-legacy-fund",
    backHref: "/pay",
    backLabel: "Back to payments",
  },
];

/** Look a fund up by id; anything unknown falls back to the Better World Fund. */
export function getDonationFund(id: string | null | undefined): DonationFund {
  return DONATION_FUNDS.find((fund) => fund.id === id) ?? DONATION_FUNDS[0];
}

/** The fund a recorded payment's `source` belongs to, or null for ordinary payments. */
export function donationFundBySource(source: string | null | undefined): DonationFund | null {
  return DONATION_FUNDS.find((fund) => fund.source === source) ?? null;
}

/**
 * Resolve a donor-chosen amount into minor units. `preset` is either one of
 * `presets` (as a string; pass `donationPresets(fund)`) or `"other"`, in which case `custom`
 * is parsed as a free-entry USD amount. Returns null when the selection is
 * missing, unparsable, or outside the donation bounds.
 */
export function parseDonationAmount(
  preset: string,
  custom: string,
  presets: number[] = DONATION_PRESETS_MINOR,
): number | null {
  const presetMinor = presets.find((minor) => String(minor) === preset);
  if (presetMinor !== undefined) {
    return presetMinor;
  }
  if (preset !== "other") {
    return null;
  }
  const minor = toMinorUnits(custom, "usd");
  if (minor === null || minor < DONATION_MIN_MINOR || minor > DONATION_MAX_MINOR) {
    return null;
  }
  return minor;
}

/** Validate the shape of a Stripe secret/restricted key without revealing it. */
export function describeStripeKey(key: string | null | undefined): {
  valid: boolean;
  mode: "test" | "live" | null;
  lastFour: string | null;
} {
  const trimmed = key?.trim() ?? "";
  const match = trimmed.match(/^(?:sk|rk)_(test|live)_[A-Za-z0-9]{16,}$/);
  if (!match) {
    return { valid: false, mode: null, lastFour: null };
  }
  return { valid: true, mode: match[1] as "test" | "live", lastFour: trimmed.slice(-4) };
}
