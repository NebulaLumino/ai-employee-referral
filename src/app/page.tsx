"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ jobTitle: "", sellingPoints: "", rewardAmount: "", referralDeadline: "", referrerName: "", cultureSnippet: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const generate = async () => {
    if (!form.jobTitle) { setError("Job title is required."); return; }
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Error"); return; }
      setResult(data.result);
    } catch { setError("Failed to generate."); } finally { setLoading(false); }
  };

  const copy = async () => { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-amber-950 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-3">Employee Referral Generator</h1>
          <p className="text-slate-400">Referral request messages that actually get responses from your team.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Job Title *</label>
              <input name="jobTitle" value={form.jobTitle} onChange={handleChange} placeholder="e.g., Senior Product Manager"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Key Selling Points</label>
              <input name="sellingPoints" value={form.sellingPoints} onChange={handleChange}
                placeholder="e.g., Fully remote, $5K learning budget, strong engineering culture"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Referral Reward</label>
                <input name="rewardAmount" value={form.rewardAmount} onChange={handleChange}
                  placeholder="e.g., $3,000 bonus"
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Referral Deadline</label>
                <input name="referralDeadline" value={form.referralDeadline} onChange={handleChange}
                  placeholder="e.g., End of Q1, March 31"
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Your Name</label>
              <input name="referrerName" value={form.referrerName} onChange={handleChange}
                placeholder="e.g., Sarah"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Team Culture Snippet</label>
              <input name="cultureSnippet" value={form.cultureSnippet} onChange={handleChange}
                placeholder="e.g., Small, fast-moving team, loves async communication"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={generate} disabled={loading}
              className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-amber-900 text-slate-900 font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Generating..." : "Generate Referral Messages"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-amber-300">Referral Messages</h2>
              {result && <button onClick={copy} className="text-sm text-amber-400 hover:text-amber-300 border border-amber-500/40 px-3 py-1 rounded-lg">{copied ? "✓ Copied" : "Copy"}</button>}
            </div>
            <div className="flex-1 bg-slate-800/50 rounded-xl p-5 overflow-y-auto max-h-[600px]">
              {result ? <pre className="whitespace-pre-wrap text-slate-200 text-sm leading-relaxed">{result}</pre> : (
                <div className="flex items-center justify-center h-full text-slate-500"><p>Messages will appear here...</p></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
