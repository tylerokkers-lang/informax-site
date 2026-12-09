/** Owner-approved final pricing, 2 December 2026. No introductory or promotional price. */
export const CLOUD_PRICING = {
  monthly: 149,
  annual: 1188,
} as const;

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

/** Every price shown on the site, derived from CLOUD_PRICING so no figure can drift from another. */
export const PRICE = (() => {
  const p = CLOUD_PRICING;
  const monthlyYear = p.monthly * 12;
  return {
    annual: gbp(p.annual),
    annualMonthlyEquivalent: gbp(Math.round(p.annual / 12)),
    monthly: gbp(p.monthly),
    monthlyYear: gbp(monthlyYear),
    annualSaving: gbp(monthlyYear - p.annual),
    /** One line per plan, used by signup and the setup request it sends. */
    annualLabel: `Annual: ${gbp(p.annual)} upfront per year (${gbp(Math.round(p.annual / 12))}/month equivalent)`,
    monthlyLabel: `Monthly: ${gbp(p.monthly)}/month`,
  };
})();

export type CloudPlan = "annual" | "monthly";
export const normalisePlan = (value: unknown): CloudPlan => value === "annual" ? "annual" : "monthly";

/** Only a deployment-configured HTTPS destination can receive signup traffic. Never use the old V1 login as a fallback. */
export function cloudSignupDestination(configured: string | undefined, plan: CloudPlan): string | null {
  if (!configured) return null;
  try {
    const target = new URL(configured);
    if (target.protocol !== "https:" || target.username || target.password) return null;
    target.searchParams.set("plan", plan);
    target.hash = "";
    return target.toString();
  } catch {
    return null;
  }
}

/**
 * Whether people can subscribe online yet (CXO audit R1). The one switch on this site is the configured signup address: until it is
 * set, every plan button asks for a demo instead of leading to a page where nothing can be bought.
 */
export function subscriptionsOpen(configured: string | undefined = process.env.CLOUD_SIGNUP_URL): boolean {
  return cloudSignupDestination(configured, "monthly") !== null;
}

/** Where a plan button goes, and what it says. */
export function planAction(plan: CloudPlan, open = subscriptionsOpen()): { href: string; label: string } {
  return open
    ? { href: `/signup?plan=${plan}`, label: plan === "annual" ? "Choose annual" : "Choose monthly" }
    : { href: "/enquire?interest=informax-cloud", label: "Request a demo" };
}
