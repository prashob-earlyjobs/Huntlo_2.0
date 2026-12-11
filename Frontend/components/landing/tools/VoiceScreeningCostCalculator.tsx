"use client";

import { useMemo, useState } from "react";

import { MaterialIcon } from "@/components/landing/MaterialIcon";
import {
  currencySymbol,
  formatMoney,
  formatNumber,
  toNumber,
  type CurrencyCode,
} from "@/lib/recruitmentCalculators";

import {
  CalculatorToolbar,
  CopyResultButton,
  CurrencySelect,
  FieldGroup,
  NumberField,
} from "./CalculatorFields";

const EXAMPLE = {
  candidates: "200",
  minutes: "12",
  hourly: "25",
  aiCost: "2",
};

export function VoiceScreeningCostCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [candidates, setCandidates] = useState("");
  const [minutes, setMinutes] = useState("");
  const [hourly, setHourly] = useState("");
  const [aiCost, setAiCost] = useState("");
  const [exampleActive, setExampleActive] = useState(false);

  const symbol = currencySymbol(currency);
  const money = (value: number) => formatMoney(value, currency);

  const result = useMemo(() => {
    const volume = Math.floor(toNumber(candidates));
    const recruiterMinutes = toNumber(minutes);
    const hourlyCost = toNumber(hourly);
    const aiPerScreen = toNumber(aiCost);
    const recruiterHours = (volume * recruiterMinutes) / 60;
    const recruiterTotal = recruiterHours * hourlyCost;
    const aiTotal = volume * aiPerScreen;
    const ready = volume > 0 && recruiterMinutes > 0 && hourlyCost > 0 && aiCost.trim() !== "";
    return {
      volume,
      recruiterHours,
      recruiterTotal,
      aiTotal,
      recruiterPer: volume > 0 ? recruiterTotal / volume : null,
      aiPer: volume > 0 ? aiTotal / volume : null,
      difference: recruiterTotal - aiTotal,
      ready,
    };
  }, [candidates, minutes, hourly, aiCost]);

  const markEdited = () => setExampleActive(false);

  const loadExample = () => {
    setCandidates(EXAMPLE.candidates);
    setMinutes(EXAMPLE.minutes);
    setHourly(EXAMPLE.hourly);
    setAiCost(EXAMPLE.aiCost);
    setExampleActive(true);
  };

  const clearAll = () => {
    setCandidates("");
    setMinutes("");
    setHourly("");
    setAiCost("");
    setExampleActive(false);
  };

  const summary = result.ready
    ? `For ${formatNumber(result.volume, 0)} candidates, recruiter screens cost about ${money(result.recruiterTotal)} (${money(result.recruiterPer ?? 0)} per screened candidate). AI voice screens cost about ${money(result.aiTotal)} (${money(result.aiPer ?? 0)} per screened candidate), using the AI cost you entered. Difference: ${money(result.difference)}.`
    : "Enter candidate volume, recruiter minutes, recruiter hourly cost and your AI voice cost per screen to compare costs.";

  const copyText = [
    "Voice screening cost estimate (Huntlo calculator)",
    summary,
    "Formulas: recruiter hours = (candidates × minutes per screen) ÷ 60; recruiter cost = hours × hourly cost; AI cost = candidates × AI cost per screen.",
    "Figures use only the values you entered. This is not a Huntlo quote or a market benchmark.",
  ].join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start lg:gap-10">
      <form className="space-y-6" onSubmit={(event) => event.preventDefault()} aria-label="Voice screening cost inputs">
        <CalculatorToolbar onExample={loadExample} onClear={clearAll} exampleActive={exampleActive} />

        <FieldGroup
          legend="Screening volume"
          description="Enter the number of candidates you expect to screen in the period you are measuring."
        >
          <NumberField
            id="vsc-candidates"
            label="Candidates to screen"
            value={candidates}
            onChange={(value) => {
              setCandidates(value);
              markEdited();
            }}
            step="1"
          />
          <CurrencySelect id="vsc-currency" value={currency} onChange={setCurrency} />
        </FieldGroup>

        <FieldGroup
          legend="Recruiter phone screens"
          description="Use your own time and cost assumptions. These are not market benchmarks."
        >
          <NumberField
            id="vsc-minutes"
            label="Recruiter minutes per screen"
            hint="Include only the recruiter time you want counted for one screen."
            suffix="min"
            value={minutes}
            onChange={(value) => {
              setMinutes(value);
              markEdited();
            }}
          />
          <NumberField
            id="vsc-hourly"
            label="Recruiter hourly cost"
            hint="Use a fully loaded hourly figure if that is how your team measures cost."
            prefix={symbol}
            value={hourly}
            onChange={(value) => {
              setHourly(value);
              markEdited();
            }}
          />
        </FieldGroup>

        <FieldGroup
          legend="AI voice screens"
          description="Enter the AI voice cost per screen from your quote or internal estimate. This page does not supply a Huntlo price."
        >
          <NumberField
            id="vsc-ai-cost"
            label="AI voice cost per screen"
            hint="A figure you supply. Leave blank until you have a quote or internal estimate."
            prefix={symbol}
            value={aiCost}
            onChange={(value) => {
              setAiCost(value);
              markEdited();
            }}
          />
        </FieldGroup>
      </form>

      <section
        aria-labelledby="vsc-results-title"
        className="rounded-2xl border border-[#0050cb]/20 bg-[#070d1a] p-6 text-white shadow-[0_24px_80px_rgba(0,80,203,0.18)] md:p-8 lg:sticky lg:top-24"
      >
        <h3 id="vsc-results-title" className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#8eb0ff]">
          Your estimate
        </h3>
        <p className="mt-4 text-sm text-white/60">Difference (recruiter cost minus AI cost)</p>
        <p className="mt-1 text-[2.25rem] font-bold leading-none tracking-tight tabular-nums md:text-[2.75rem]">
          {result.ready ? money(result.difference) : "-"}
        </p>
        <p aria-live="polite" className="mt-4 text-sm leading-relaxed text-white/75">
          {summary}
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 text-sm">
          <div>
            <dt className="text-white/55">Recruiter screening cost</dt>
            <dd className="mt-1 font-semibold tabular-nums">{result.ready ? money(result.recruiterTotal) : "-"}</dd>
          </div>
          <div>
            <dt className="text-white/55">AI voice screening cost</dt>
            <dd className="mt-1 font-semibold tabular-nums">{result.ready ? money(result.aiTotal) : "-"}</dd>
          </div>
          <div>
            <dt className="text-white/55">Recruiter cost per candidate</dt>
            <dd className="mt-1 font-semibold tabular-nums">
              {result.ready && result.recruiterPer !== null ? money(result.recruiterPer) : "-"}
            </dd>
          </div>
          <div>
            <dt className="text-white/55">AI cost per candidate</dt>
            <dd className="mt-1 font-semibold tabular-nums">
              {result.ready && result.aiPer !== null ? money(result.aiPer) : "-"}
            </dd>
          </div>
        </dl>

        <p className="mt-6 flex items-start gap-2 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/55">
          <MaterialIcon name="info" className="mt-0.5 shrink-0 text-[16px]! text-[#8eb0ff]" />
          An estimate based on your inputs, not a quote or benchmark. The calculation runs in your browser.
        </p>
        {result.ready ? <CopyResultButton text={copyText} /> : null}
      </section>
    </div>
  );
}
