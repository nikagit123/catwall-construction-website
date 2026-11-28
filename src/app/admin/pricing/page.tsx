import { Metadata } from "next";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "Pricing Matrices | CATWALL Operations",
};

export const revalidate = 0;

export default async function AdminPricingPage() {
  const [categories, tiers, rates, additionalCharges] = await Promise.all([
    db.pricingCategory.findMany({ orderBy: { sortOrder: "asc" } }),
    db.pricingTier.findMany({ orderBy: { sortOrder: "asc" } }),
    db.pricingRate.findMany({
      include: { category: true, tier: true },
    }),
    db.additionalCharge.findMany(),
  ]);

  return (
    <div className="p-8 lg:p-12 space-y-10">
      <div className="border-b border-border pb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-muted">
            Estimator Governance
          </span>
          <h1 className="text-3xl font-light font-heading text-foreground tracking-tight mt-1">
            Pricing Categories &amp; Base Rates
          </h1>
        </div>
        <div className="p-2 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono">
          Safe Fallback Active: All rates flagged needsReview
        </div>
      </div>

      {/* Rates Table */}
      <div className="space-y-4">
        <h2 className="text-lg font-heading font-medium text-foreground">
          Base Rates per Sq Ft by Tier
        </h2>
        <div className="border border-border bg-background overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-surface border-b border-border text-muted uppercase">
              <tr>
                <th className="p-4">Category</th>
                <th className="p-4">Tier</th>
                <th className="p-4">Rate (NPR/Sq Ft)</th>
                <th className="p-4">Spread (+/-)</th>
                <th className="p-4">Safety Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rates.map((r) => (
                <tr key={r.id} className="hover:bg-surface/50">
                  <td className="p-4 font-semibold text-foreground">{r.category.name}</td>
                  <td className="p-4 uppercase">{r.tier.name}</td>
                  <td className="p-4">NPR {r.ratePerSqFt}</td>
                  <td className="p-4">{(r.spread * 100).toFixed(0)}%</td>
                  <td className="p-4">
                    {r.needsReview ? (
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-900 border border-amber-300 text-[10px] uppercase font-bold">
                        Zero-Rate Safe Fallback
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] uppercase font-bold">
                        Live Rate
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Additional Options */}
      <div className="space-y-4">
        <h2 className="text-lg font-heading font-medium text-foreground">
          Dynamic Additional Scope Charges
        </h2>
        <div className="border border-border bg-background overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-surface border-b border-border text-muted uppercase">
              <tr>
                <th className="p-4">Charge Name</th>
                <th className="p-4">Code</th>
                <th className="p-4">Type</th>
                <th className="p-4">Value</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {additionalCharges.map((chg) => (
                <tr key={chg.id} className="hover:bg-surface/50">
                  <td className="p-4 font-semibold text-foreground">{chg.name}</td>
                  <td className="p-4 text-muted">{chg.code}</td>
                  <td className="p-4">{chg.chargeType}</td>
                  <td className="p-4">{chg.value}</td>
                  <td className="p-4">
                    {chg.isActive ? (
                      <span className="text-emerald-700 font-semibold">Active</span>
                    ) : (
                      <span className="text-muted">Inactive</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
