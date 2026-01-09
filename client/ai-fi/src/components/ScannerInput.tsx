'use client';

import React, { useState } from 'react';
import { Search, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface ScanResult {
  url: string;
  internal: {
    clarity: number;
    coherence: number;
    resonanceScore: number;
  };
  external: {
    websiteHealthScore: number;
    performanceGrade: string;
    contentQualityGrade: string;
    summary: string;
  };
}

export function ScannerInput() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState('');

  const handleScan = async () => {
    if (!url) return;
    
    // Validate URL
    let scanUrl = url;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      scanUrl = 'https://' + url;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: scanUrl })
      });

      if (!res.ok) {
        throw new Error('Scan failed');
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError('Unable to scan this URL. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'bg-green-100 text-green-700';
    if (grade === 'B') return 'bg-blue-100 text-blue-700';
    if (grade === 'C') return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  };

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted)]" />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleScan()}
            placeholder="Enter your website URL..."
            className="w-full pl-12 pr-4 py-4 rounded-xl border border-[var(--border)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal-1)] text-[var(--text)]"
          />
        </div>
        <button
          onClick={handleScan}
          disabled={loading || !url}
          className="px-8 py-4 bg-[var(--teal-2)] text-white font-medium rounded-xl hover:bg-[var(--teal-1)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Scanning...
            </>
          ) : (
            'Scan Free'
          )}
        </button>
      </div>

      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 max-w-xl mx-auto">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-8 p-6 bg-white rounded-2xl border border-[var(--border)] shadow-lg max-w-2xl mx-auto text-left">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-[var(--muted)] mb-1">Website Health Score</p>
              <p className={`text-5xl font-bold ${getScoreColor(result.external.websiteHealthScore)}`}>
                {result.external.websiteHealthScore}
                <span className="text-2xl text-[var(--muted)]">/100</span>
              </p>
            </div>
            <div className="flex gap-2">
              <div className={`px-3 py-1.5 rounded-lg font-medium text-sm ${getGradeColor(result.external.performanceGrade)}`}>
                Performance: {result.external.performanceGrade}
              </div>
              <div className={`px-3 py-1.5 rounded-lg font-medium text-sm ${getGradeColor(result.external.contentQualityGrade)}`}>
                Content: {result.external.contentQualityGrade}
              </div>
            </div>
          </div>

          <p className="text-[var(--muted)] mb-6">{result.external.summary}</p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="/signup"
              className="flex-1 px-6 py-3 bg-[var(--teal-2)] text-white font-medium rounded-xl text-center hover:bg-[var(--teal-1)] transition-all"
            >
              Get Full Report & Fixes
            </a>
            <a
              href="/meeting-prep"
              className="flex-1 px-6 py-3 border border-[var(--border)] text-[var(--text)] font-medium rounded-xl text-center hover:bg-[var(--surface-2)] transition-all"
            >
              Schedule Strategy Call
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
