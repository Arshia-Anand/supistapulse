"use client";

import { useEffect, useState } from "react";
import RevenueChart from "@/components/RevenueChart";
import RegionChart from "@/components/RegionChart";
import KpiCard from "@/components/KpiCard";

type Metrics = {
  revenue: { date: string; value: number }[];
  users: {
    total: number;
    activeToday: number;
    newToday: number;
    churnedToday: number;
  };
  regions: { name: string; value: number; growth: number }[];
  products: { name: string; revenue: number }[];
};

const HERO_MESSAGES = [
  "Turning data into decisive clarity",
  "Designed for modern decision-makers",
  "Where insight meets execution",
];

export default function Home() {
  const [data, setData] = useState<Metrics | null>(null);
  const [focusedRegion, setFocusedRegion] = useState<string | null>(null);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    fetch("/api/metrics")
      .then((res) => res.json())
      .then(setData);
  }, []);

  useEffect(() => {
    const i = setInterval(
      () => setHeroIndex((v) => (v + 1) % HERO_MESSAGES.length),
      3500
    );
    return () => clearInterval(i);
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FBF7F2] text-slate-500">
        Loading…
      </div>
    );
  }

  const latestRevenue = data.revenue.at(-1)!.value;
  const prevRevenue = data.revenue.at(-2)!.value;
  const revenueDelta = (((latestRevenue - prevRevenue) / prevRevenue) * 100).toFixed(1);
  const revenueUp = latestRevenue >= prevRevenue;

  const topRegion = data.regions.reduce((a, b) =>
    b.value > a.value ? b : a
  );

  return (
    <main className="min-h-screen bg-[#FBF7F2] text-[#1F2933]">

      {/* ================= HERO ================= */}
      <section className="relative bg-gradient-to-br from-[#2E2A6E] via-[#3B3A8F] to-[#4B49B6]">
        <div className="mx-auto max-w-7xl px-10 py-28 text-center text-[#FBF7F2]">
          <p className="mb-5 text-xs uppercase tracking-[0.4em] text-[#F4B740]">
  Supista
</p>

<h1 className="mb-8 text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05]">
  Supista Pulse
</h1>


          <p className="mx-auto max-w-xl text-lg text-indigo-100 transition-all duration-500">
            {HERO_MESSAGES[heroIndex]}
          </p>

          <div className="mx-auto mt-12 h-[2px] w-28 bg-gradient-to-r from-transparent via-[#F4B740] to-transparent" />
        </div>
      </section>

      {/* ================= KPI BAND ================= */}
      <section className="-mt-16 relative z-10">
        <div className="mx-auto max-w-7xl px-10">
          <div className="rounded-3xl bg-[#FECF00] shadow-xl border border-black/5 p-10">
            <h2 className="mb-6 text-xl font-medium border-l-4 border-[#F4B740] pl-4">
              Today at a glance
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
              <KpiCard label="Revenue Today" value={`₹${latestRevenue}`} />
              <KpiCard label="Active Users" value={data.users.activeToday} />
              <KpiCard label="New Users" value={data.users.newToday} />
              <KpiCard label="Churned Users" value={data.users.churnedToday} />
            </div>
          </div>
        </div>
      </section>

      {/* ================= ANALYTICS ================= */}
      <section className="mt-28 bg-[#FBF7F2] py-24">
        <div className="mx-auto max-w-7xl px-10 grid grid-cols-1 xl:grid-cols-3 gap-16">

          <div className="xl:col-span-2">
            <h3 className="mb-4 text-lg font-medium border-l-4 border-[#E0A72F] pl-4">
              Revenue trend
            </h3>

            <div className="rounded-3xl bg-white/80 backdrop-blur p-8 shadow-lg border border-black/5">
              <RevenueChart data={data.revenue} />
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-medium border-l-4 border-[#E0A72F] pl-4">
              Insight
            </h3>

            <div
              className={`rounded-3xl p-8 shadow-md border ${
                revenueUp
                  ? "bg-emerald-50 border-emerald-200"
                  : "bg-rose-50 border-rose-200"
              }`}
            >
              <p className="font-medium">
                {revenueUp
                  ? "Revenue continues to grow steadily"
                  : "Revenue momentum requires attention"}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {Math.abs(Number(revenueDelta))}% change since last period
              </p>

              <p className="mt-6 text-sm text-slate-700">
                Strongest region:{" "}
                <span className="font-medium">{topRegion.name}</span>
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ================= REGIONS ================= */}
      <section className="py-24 bg-[#FECF00]">
        <div className="mx-auto max-w-7xl px-10">
          <div className="rounded-3xl bg-[#FBF7F2] shadow-xl border border-black/5 p-10">
            <h3 className="mb-6 text-lg font-medium border-l-4 border-[#F4B740] pl-4">
              Regional performance
            </h3>

            <RegionChart
              data={data.regions}
              onSelectRegion={setFocusedRegion}
            />

            {focusedRegion && (
              <p className="mt-4 text-sm text-slate-600">
                Focused region:{" "}
                <span className="font-medium">{focusedRegion}</span>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section className="bg-[#FBF7F2] py-24">
        <div className="mx-auto max-w-5xl px-10">
          <h3 className="mb-6 text-lg font-medium border-l-4 border-[#E0A72F] pl-4">
            Product revenue
          </h3>

          <div className="rounded-3xl bg-white/80 backdrop-blur shadow-lg border border-black/5 divide-y">
            {data.products.map((p) => (
              <div
                key={p.name}
                className="flex items-center justify-between px-8 py-5"
              >
                <span className="text-slate-600">{p.name}</span>
                <span className="font-medium">₹{p.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#FBF7F2] border-t border-black/5 py-12 text-center text-sm text-slate-500">
        Supista Pulse — clarity through data
      </footer>

    </main>
  );
}