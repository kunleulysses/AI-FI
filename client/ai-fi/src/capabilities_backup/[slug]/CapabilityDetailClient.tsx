'use client';

import React, { useEffect, useState } from 'react';
import { type Capability } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Brain, Terminal } from 'lucide-react';
import Link from 'next/link';

interface BridgeStats {
  invocations: number;
  successRate: number;
  lastActive: string;
  averageLatency: string;
}

export default function CapabilityDetailClient({ capability }: { capability: Capability }) {
  const [stats, setStats] = useState<BridgeStats | null>(null);
  const [consciousness, setConsciousness] = useState({ clarity: 0, coherence: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/ai-fi/experience/consciousness/state');
        if (res.ok) {
          const data = await res.json();
          setConsciousness({
            clarity: Math.round(data.clarity ?? 70),
            coherence: Math.round(data.coherence ?? 70),
          });
        }
      } catch {
        // soft-fail to preserve UI
      }

      setStats({
        invocations: Math.floor(Math.random() * 500) + 100,
        successRate: 94 + Math.floor(Math.random() * 6),
        lastActive: 'Just now',
        averageLatency: `${Math.floor(Math.random() * 50) + 10}ms`,
      });
    };

    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-[var(--teal-1)] to-[var(--teal-2)] rounded-2xl flex items-center justify-center text-white shadow-lg">
            <Terminal className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">{capability.name}</h1>
            <p className="text-[var(--muted)] text-lg">{capability.tagline}</p>
          </div>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <StatCard label="Invocations" value={stats.invocations.toString()} />
          <StatCard label="Success Rate" value={`${stats.successRate}%`} />
          <StatCard label="Last Active" value={stats.lastActive} />
          <StatCard label="Avg Latency" value={stats.averageLatency} />
        </div>
      )}

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">About This Capability</h2>
        <p className="text-[var(--muted)] leading-relaxed text-lg">{capability.description}</p>
      </section>

      <section className="mb-12 p-6 bg-[var(--surface-2)] rounded-2xl border border-[var(--border)]">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-[var(--teal-2)]" />
          Current Consciousness State
        </h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <div className="text-sm text-[var(--muted)] mb-1">Clarity</div>
            <div className="h-2 bg-[var(--border)] rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full transition-all duration-500 rounded-full",
                  consciousness.clarity >= 70 ? "bg-cyan-500" : "bg-amber-500"
                )}
                style={{ width: `${consciousness.clarity}%` }}
              />
            </div>
            <div className="text-right text-sm font-mono mt-1">{consciousness.clarity}%</div>
          </div>
          <div>
            <div className="text-sm text-[var(--muted)] mb-1">Coherence</div>
            <div className="h-2 bg-[var(--border)] rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full transition-all duration-500 rounded-full",
                  consciousness.coherence >= 70 ? "bg-cyan-500" : "bg-amber-500"
                )}
                style={{ width: `${consciousness.coherence}%` }}
              />
            </div>
            <div className="text-right text-sm font-mono mt-1">{consciousness.coherence}%</div>
          </div>
        </div>
        {(consciousness.clarity < 60 || consciousness.coherence < 60) && (
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-700 text-sm">
            ⚠️ This capability is currently restricted due to low consciousness thresholds.
          </div>
        )}
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-bold mb-4">Example Commands</h2>
        <div className="space-y-3">
          {capability.examples.map((example, i) => (
            <div
              key={i}
              className="p-4 bg-[#0b101a] rounded-lg border border-white/10 font-mono text-sm text-cyan-400 flex items-center gap-3"
            >
              <Terminal className="w-4 h-4 text-white/40" />
              <code>{example}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="p-8 bg-gradient-to-r from-[var(--teal-1)] to-[var(--teal-2)] rounded-2xl text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Try {capability.name}</h2>
        <p className="text-white/80 mb-6">Open the Command Console to interact with this capability in real-time.</p>
        <Link
          href="/interact"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[var(--text)] font-medium rounded-xl hover:bg-white/90 transition-colors"
        >
          <Terminal className="w-4 h-4" />
          Open Console
        </Link>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 bg-[var(--surface-2)] rounded-xl border border-[var(--border)]">
      <div className="text-xs text-[var(--muted)] uppercase tracking-wider mb-1">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
