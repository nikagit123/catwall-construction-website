"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, ChevronLeft, Check, AlertCircle, RefreshCw } from "lucide-react";

export interface CategoryOption {
  id: string;
  name: string;
  slug: string;
}

export interface TierOption {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
}

export interface DynamicField {
  id: string;
  label: string;
  fieldKey: string;
  fieldType: string;
  options?: string | null;
  defaultValue?: string | null;
}

export interface WizardProps {
  categories: CategoryOption[];
  tiers: TierOption[];
  fieldsByCategory: Record<string, DynamicField[]>;
}

export interface CalculatorState {
  categoryId: string;
  categoryName: string;
  areaInput: number;
  areaUnit: "sq_ft" | "sq_m";
  tierId: string;
  tierName: string;
  selectedAddons: Record<string, any>;
  step: number;
}

export function Wizard({ categories, tiers, fieldsByCategory }: WizardProps) {
  const router = useRouter();

  // Initialize from sessionStorage if available
  const [state, setState] = useState<CalculatorState>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = window.sessionStorage.getItem("catwall_calculator_state");
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return {
      categoryId: categories[0]?.id || "",
      categoryName: categories[0]?.name || "",
      areaInput: 1500,
      areaUnit: "sq_ft",
      tierId: tiers[0]?.id || "",
      tierName: tiers[0]?.name || "",
      selectedAddons: {},
      step: 1,
    };
  });

  const [loading, setLoading] = useState(false);
  const [calculationResult, setCalculationResult] = useState<any>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  // Sync to sessionStorage
  useEffect(() => {
    try {
      window.sessionStorage.setItem("catwall_calculator_state", JSON.stringify(state));
    } catch {}
  }, [state]);

  const currentCategoryFields = fieldsByCategory[state.categoryId] || [];

  const handleNext = () => {
    if (state.step === 5) {
      triggerCalculation();
    } else {
      setState((prev) => ({ ...prev, step: Math.min(prev.step + 1, 6) }));
    }
  };

  const handleBack = () => {
    setState((prev) => ({ ...prev, step: Math.max(prev.step - 1, 1) }));
  };

  const triggerCalculation = async () => {
    setLoading(true);
    setApiError(null);
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categoryId: state.categoryId,
          areaInput: Number(state.areaInput),
          areaUnit: state.areaUnit,
          tierId: state.tierId,
          selectedAddons: state.selectedAddons,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Estimation calculation failed");
      }

      setCalculationResult(json);
      setState((prev) => ({ ...prev, step: 6 }));
    } catch (err: any) {
      setApiError(err.message || "Failed to calculate estimate");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-background border border-border p-6 sm:p-10 lg:p-12 space-y-10">
      {/* Step Tracker Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-muted uppercase tracking-widest border-b border-border pb-4">
          <span>Step 0{state.step} of 06</span>
          <span>
            {state.step === 1 && "Category Selection"}
            {state.step === 2 && "Floor Area & Unit"}
            {state.step === 3 && "Material & Spec Tier"}
            {state.step === 4 && "Optional Scope & Extras"}
            {state.step === 5 && "Review Summary"}
            {state.step === 6 && "Indicative Estimate"}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-surface overflow-hidden">
          <div
            className="h-full bg-foreground transition-all duration-300"
            style={{ width: `${(state.step / 6) * 100}%` }}
          />
        </div>
      </div>

      {apiError && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-3">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{apiError}</span>
        </div>
      )}

      {/* STEP 1: Category Selection */}
      {state.step === 1 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-light font-heading text-foreground">
              Select Your Project Typology
            </h2>
            <p className="text-sm text-muted font-body">
              Choose the primary construction or architectural interior category.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    categoryId: cat.id,
                    categoryName: cat.name,
                  }))
                }
                className={`p-6 text-left border transition-colors flex items-center justify-between ${
                  state.categoryId === cat.id
                    ? "border-foreground bg-surface text-foreground font-medium"
                    : "border-border hover:border-foreground/50 text-muted"
                }`}
              >
                <span className="text-sm font-heading tracking-wide uppercase">
                  {cat.name}
                </span>
                {state.categoryId === cat.id && <Check className="w-4 h-4 text-foreground" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2: Area and Measurement Unit */}
      {state.step === 2 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-light font-heading text-foreground">
              Project Floor Area
            </h2>
            <p className="text-sm text-muted font-body">
              Specify your estimated built-up area and measurement unit.
            </p>
          </div>

          <div className="space-y-6 max-w-md">
            <div>
              <label htmlFor="area-input" className="block text-xs uppercase font-mono tracking-wider text-muted mb-2">
                Total Built-Up Area
              </label>
              <input
                id="area-input"
                type="number"
                min="100"
                step="50"
                value={state.areaInput}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    areaInput: Math.max(1, Number(e.target.value)),
                  }))
                }
                className="w-full px-4 py-3 bg-white border border-border text-foreground font-mono text-base focus:outline-none focus:border-foreground"
              />
            </div>

            <div>
              <span className="block text-xs uppercase font-mono tracking-wider text-muted mb-2">
                Measurement Unit
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, areaUnit: "sq_ft" }))}
                  className={`py-3 text-xs uppercase tracking-[0.2em] font-medium border text-center transition-colors ${
                    state.areaUnit === "sq_ft"
                      ? "border-foreground bg-foreground text-white"
                      : "border-border text-muted hover:border-foreground/50"
                  }`}
                >
                  Sq Ft (Square Feet)
                </button>
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, areaUnit: "sq_m" }))}
                  className={`py-3 text-xs uppercase tracking-[0.2em] font-medium border text-center transition-colors ${
                    state.areaUnit === "sq_m"
                      ? "border-foreground bg-foreground text-white"
                      : "border-border text-muted hover:border-foreground/50"
                  }`}
                >
                  Sq M (Square Meters)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: Material & Specification Tier */}
      {state.step === 3 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-light font-heading text-foreground">
              Material &amp; Specification Tier
            </h2>
            <p className="text-sm text-muted font-body">
              Select the material grades, structural finishes, and fixture quality level.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    tierId: t.id,
                    tierName: t.name,
                  }))
                }
                className={`p-6 text-left border flex flex-col justify-between space-y-4 transition-colors ${
                  state.tierId === t.id
                    ? "border-foreground bg-surface text-foreground"
                    : "border-border hover:border-foreground/50 text-muted"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-heading font-medium uppercase tracking-wide">
                      {t.name}
                    </h3>
                    {state.tierId === t.id && <Check className="w-4 h-4 text-foreground" />}
                  </div>
                  <p className="text-xs text-muted font-body leading-relaxed">
                    {t.description || "Standard materials adhering to Nepalese engineering codes."}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 4: Optional Scope & Extras */}
      {state.step === 4 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-light font-heading text-foreground">
              Optional Upgrades &amp; Scope Considerations
            </h2>
            <p className="text-sm text-muted font-body">
              Refine your estimate with project-specific structural or interior additions.
            </p>
          </div>

          <div className="space-y-4 max-w-lg">
            <label className="flex items-start space-x-3 p-4 border border-border cursor-pointer hover:bg-surface transition-colors">
              <input
                type="checkbox"
                checked={!!state.selectedAddons["falseCeiling"]}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    selectedAddons: {
                      ...prev.selectedAddons,
                      falseCeiling: e.target.checked,
                    },
                  }))
                }
                className="mt-1 rounded-none border-border"
              />
              <div className="space-y-1">
                <span className="text-sm font-heading font-medium text-foreground block">
                  Architectural False Ceiling &amp; Recessed Lighting
                </span>
                <span className="text-xs text-muted font-body block">
                  Integrated gypsum ceiling profiles and concealed ambient warm LED lighting.
                </span>
              </div>
            </label>

            <label className="flex items-start space-x-3 p-4 border border-border cursor-pointer hover:bg-surface transition-colors">
              <input
                type="checkbox"
                checked={!!state.selectedAddons["customKitchen"]}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    selectedAddons: {
                      ...prev.selectedAddons,
                      customKitchen: e.target.checked,
                    },
                  }))
                }
                className="mt-1 rounded-none border-border"
              />
              <div className="space-y-1">
                <span className="text-sm font-heading font-medium text-foreground block">
                  Bespoke Modular Kitchen &amp; Quartz Tops
                </span>
                <span className="text-xs text-muted font-body block">
                  Heavy-duty soft-close hardware, integrated sink basin, and waterproof cabinetry.
                </span>
              </div>
            </label>

            <label className="flex items-start space-x-3 p-4 border border-border cursor-pointer hover:bg-surface transition-colors">
              <input
                type="checkbox"
                checked={!!state.selectedAddons["smartHome"]}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    selectedAddons: {
                      ...prev.selectedAddons,
                      smartHome: e.target.checked,
                    },
                  }))
                }
                className="mt-1 rounded-none border-border"
              />
              <div className="space-y-1">
                <span className="text-sm font-heading font-medium text-foreground block">
                  Smart Automation &amp; Security Infrastructure
                </span>
                <span className="text-xs text-muted font-body block">
                  Concealed smart relay wiring, access control, and mobile automation provisions.
                </span>
              </div>
            </label>
          </div>
        </div>
      )}

      {/* STEP 5: Input Review & Confirmation */}
      {state.step === 5 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-light font-heading text-foreground">
              Review Project Summary
            </h2>
            <p className="text-sm text-muted font-body">
              Confirm your parameters before calculating the indicative estimate.
            </p>
          </div>

          <div className="border border-border bg-surface p-6 space-y-4 text-xs font-mono">
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted uppercase">Typology:</span>
              <span className="text-foreground font-medium">{state.categoryName}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted uppercase">Built-Up Area:</span>
              <span className="text-foreground font-medium">
                {state.areaInput} {state.areaUnit === "sq_ft" ? "Sq Ft" : "Sq M"}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-border">
              <span className="text-muted uppercase">Specification Tier:</span>
              <span className="text-foreground font-medium">{state.tierName}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-muted uppercase">Selected Upgrades:</span>
              <span className="text-foreground font-medium">
                {Object.values(state.selectedAddons).filter(Boolean).length} Selected
              </span>
            </div>
          </div>
        </div>
      )}

      {/* STEP 6: Calculation Result Presentation */}
      {state.step === 6 && calculationResult && (
        <div className="space-y-8" data-testid="step-6-result">
          {calculationResult.available ? (
            <div className="space-y-8">
              <div className="p-8 bg-surface border border-border text-center space-y-4">
                <span className="text-xs font-mono uppercase tracking-widest text-muted">
                  Indicative Cost Range (NPR)
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-light font-heading text-foreground tracking-tight">
                  {calculationResult.data.range.minFormatted} &ndash; {calculationResult.data.range.maxFormatted}
                </h2>
                <p className="text-xs text-muted font-body">
                  Target Total: {calculationResult.data.totalEstimateFormatted} (Basis: {calculationResult.data.areaSqFt} Sq Ft &bull; {calculationResult.data.tierName} Tier)
                </p>
              </div>

              {/* Itemized Breakdown */}
              {calculationResult.data.breakdown && (
                <div className="space-y-3">
                  <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground">
                    Estimated Cost Breakdown
                  </h3>
                  <div className="border border-border bg-white divide-y divide-border text-xs font-mono">
                    {calculationResult.data.breakdown.map((item: any, i: number) => (
                      <div key={i} className="flex justify-between p-4">
                        <span className="text-muted">{item.item}</span>
                        <span className="text-foreground font-medium">{item.amountFormatted}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Assumptions & Exclusions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-muted font-body">
                <div className="p-6 border border-border space-y-2">
                  <h4 className="font-semibold text-foreground uppercase tracking-wider text-[11px]">
                    Assumptions
                  </h4>
                  <ul className="list-disc list-inside space-y-1">
                    {calculationResult.data.assumptions.map((a: string, i: number) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-6 border border-border space-y-2">
                  <h4 className="font-semibold text-foreground uppercase tracking-wider text-[11px]">
                    Exclusions
                  </h4>
                  <ul className="list-disc list-inside space-y-1">
                    {calculationResult.data.exclusions.map((e: string, i: number) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Official Legal Disclaimer */}
              <div className="p-4 bg-neutral-100 border border-border text-[11px] text-muted font-body leading-relaxed">
                <strong>Disclaimer: </strong> {calculationResult.data.disclaimer}
              </div>

              {/* Action Handoff to Enquiry */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs font-mono text-muted">
                  Ref: {calculationResult.referenceCode}
                </span>
                <Link
                  href={`/contact?from=calculator&ref=${calculationResult.referenceCode}&category=${state.categoryId}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] bg-foreground text-white hover:bg-neutral-800 transition-colors"
                >
                  Get a Detailed Quotation &rarr;
                </Link>
              </div>
            </div>
          ) : (
            /* Unconfigured / Safe Fallback Message */
            <div className="p-8 border border-border bg-surface text-center space-y-6">
              <div className="w-12 h-12 bg-neutral-200 border border-border mx-auto flex items-center justify-center text-foreground">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div className="space-y-2 max-w-lg mx-auto">
                <h3 className="text-xl font-heading font-normal text-foreground">
                  {calculationResult.message}
                </h3>
                <p className="text-xs text-muted font-body leading-relaxed">
                  {calculationResult.disclaimer}
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href={`/contact?from=calculator&category=${state.categoryId}`}
                  className="inline-flex items-center justify-center px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] bg-foreground text-white hover:bg-neutral-800 transition-colors"
                >
                  Request Customized Quotation &rarr;
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Wizard Bottom Navigation Buttons */}
      <div className="flex items-center justify-between pt-6 border-t border-border">
        {state.step > 1 && state.step < 6 ? (
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-foreground border border-border hover:border-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4 mr-2" /> Back
          </button>
        ) : (
          <div />
        )}

        {state.step < 6 ? (
          <button
            type="button"
            onClick={handleNext}
            disabled={loading}
            className="inline-flex items-center px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] bg-foreground text-white hover:bg-neutral-800 transition-colors disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Calculating...
              </>
            ) : state.step === 5 ? (
              "Calculate Indicative Estimate"
            ) : (
              <>
                Next Step <ChevronRight className="w-4 h-4 ml-2" />
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setState((prev) => ({ ...prev, step: 1 }))}
            className="inline-flex items-center px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-foreground border border-border hover:border-foreground transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-2" /> Recalculate Another
          </button>
        )}
      </div>
    </div>
  );
}
