"use client";

import { useEffect, useState } from "react";
import { HERO_METRICS_SNAPSHOTS } from "@juneeth/core";
import { colors } from "@juneeth/tokens";

export function LiveMetricsCard() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_METRICS_SNAPSHOTS.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const snapshot = HERO_METRICS_SNAPSHOTS[index];

  const metrics = [
    { label: "Business Agility", value: `${snapshot.businessAgility}%`, bar: snapshot.businessAgility },
    { label: "PI Predictability", value: `${snapshot.piPredictability}%`, bar: snapshot.piPredictability },
    { label: "Team Engagement", value: `${snapshot.teamEngagement}%`, bar: snapshot.teamEngagement },
    { label: "Portfolio Flow", value: `${snapshot.portfolioFlow}%`, bar: snapshot.portfolioFlow },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: colors.emeraldLive }}
          />
          {snapshot.label}
        </span>
        <span
          className="rounded-full px-2.5 py-0.5 text-xs font-bold text-white"
          style={{ backgroundColor: colors.navyPrimary }}
        >
          Time to Market {snapshot.timeToMarket}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-100 bg-slate-50 p-3"
          >
            <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
              <span>{metric.label}</span>
              <span
                className="font-bold"
                style={{ color: colors.navyPrimary }}
              >
                {metric.value}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${metric.bar}%`,
                  backgroundColor: colors.emeraldProgress,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-xs text-white">
        <div>
          <p className="font-semibold text-emerald-300">AI Insights</p>
          <p className="mt-0.5 text-slate-200">{snapshot.aiInsight}</p>
        </div>
        <div className="ml-4 shrink-0 text-right">
          <p className="text-[11px] text-slate-400">PI Progress</p>
          <p className="text-base font-bold text-emerald-400">
            {snapshot.piProgress}%
          </p>
        </div>
      </div>
    </div>
  );
}
