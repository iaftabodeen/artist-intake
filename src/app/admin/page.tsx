'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Submission } from '@/lib/types';
import { getSubmissions, deleteSubmission, toggleReviewed, exportAsJSON, exportAsCSV } from '@/lib/storage';

const ADMIN_PASSWORD = 'ynsta2026';

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [pwError, setPwError] = useState(false);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [selected, setSelected] = useState<Submission | null>(null);

  useEffect(() => {
    if (authenticated) setSubmissions(getSubmissions());
  }, [authenticated]);

  const login = () => {
    if (password === ADMIN_PASSWORD) { setAuthenticated(true); setPwError(false); }
    else setPwError(true);
  };

  const refresh = () => setSubmissions(getSubmissions());

  const handleDelete = (id: string) => {
    if (!confirm('Delete this submission?')) return;
    deleteSubmission(id);
    if (selected?.id === id) setSelected(null);
    refresh();
  };

  const handleToggleReviewed = (id: string) => {
    toggleReviewed(id);
    refresh();
    if (selected?.id === id) {
      setSelected(prev => prev ? { ...prev, reviewed: !prev.reviewed } : null);
    }
  };

  const download = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  };

  const exportAll = (format: 'json' | 'csv') => {
    if (format === 'json') download(exportAsJSON(submissions), 'intake-submissions.json', 'application/json');
    else download(exportAsCSV(submissions), 'intake-submissions.csv', 'text/csv');
  };

  const exportOne = (sub: Submission, format: 'json' | 'csv') => {
    if (format === 'json') download(exportAsJSON([sub]), `intake-${sub.data.stageName || sub.id}.json`, 'application/json');
    else download(exportAsCSV([sub]), `intake-${sub.data.stageName || sub.id}.csv`, 'text/csv');
  };

  if (!authenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-strong p-8 max-w-sm w-full">
          <h1 className="text-xl font-bold text-white mb-1">Admin Access</h1>
          <p className="text-white/40 text-sm mb-6">Enter password to continue</p>
          <input
            type="password"
            value={password}
            onChange={e => { setPassword(e.target.value); setPwError(false); }}
            onKeyDown={e => e.key === 'Enter' && login()}
            placeholder="Password"
            className="w-full px-4 py-3 mb-3 text-base"
          />
          {pwError && <p className="text-red-400 text-xs mb-3">Incorrect password</p>}
          <button onClick={login} className="w-full py-3 bg-gradient-brand rounded-xl text-white font-semibold">
            Login
          </button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Submissions</h1>
            <p className="text-white/40 text-sm">{submissions.length} total</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => exportAll('json')} className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 transition-colors">
              Export All JSON
            </button>
            <button onClick={() => exportAll('csv')} className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 transition-colors">
              Export All CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* List */}
          <div className="lg:col-span-1 space-y-2">
            {submissions.length === 0 && (
              <div className="glass p-6 text-center text-white/40 text-sm">No submissions yet</div>
            )}
            {submissions.map(sub => (
              <button
                key={sub.id}
                onClick={() => setSelected(sub)}
                className={`w-full text-left p-4 rounded-xl transition-all ${
                  selected?.id === sub.id ? 'glass-strong ring-1 ring-purple-500/30' : 'glass hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium text-white text-sm">{sub.data.stageName || sub.data.legalName || 'Unknown'}</p>
                  {sub.reviewed && <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">Reviewed</span>}
                </div>
                <p className="text-xs text-white/30 mt-1">{new Date(sub.timestamp).toLocaleString()}</p>
              </button>
            ))}
          </div>

          {/* Detail */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-strong p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
                    <div>
                      <h2 className="text-xl font-bold text-white">{selected.data.stageName || 'Submission'}</h2>
                      <p className="text-xs text-white/30">{selected.id}</p>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <button onClick={() => handleToggleReviewed(selected.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          selected.reviewed ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-white/40 hover:bg-white/10'
                        }`}
                      >
                        {selected.reviewed ? '✓ Reviewed' : 'Mark Reviewed'}
                      </button>
                      <button onClick={() => exportOne(selected, 'json')} className="px-3 py-1.5 rounded-lg bg-white/5 text-white/40 text-xs hover:bg-white/10 transition-colors">JSON</button>
                      <button onClick={() => exportOne(selected, 'csv')} className="px-3 py-1.5 rounded-lg bg-white/5 text-white/40 text-xs hover:bg-white/10 transition-colors">CSV</button>
                      <button onClick={() => handleDelete(selected.id)} className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400/60 text-xs hover:bg-red-500/20 hover:text-red-400 transition-colors">Delete</button>
                    </div>
                  </div>

                  <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    {Object.entries(selected.data).map(([key, value]) => {
                      if (!value || (typeof value === 'string' && !value.trim()) || (Array.isArray(value) && value.length === 0)) return null;
                      const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
                      let display: string;
                      if (key === 'discography' && Array.isArray(value)) {
                        display = value.map((d: { title: string; type: string; date: string; streams: string }) => `${d.title} (${d.type}, ${d.date}) — ${d.streams} streams`).join('\n');
                      } else if (Array.isArray(value)) {
                        display = value.join(', ');
                      } else {
                        display = String(value);
                      }
                      return (
                        <div key={key}>
                          <p className="text-xs text-white/30 uppercase tracking-wide mb-0.5">{label}</p>
                          <p className="text-sm text-white/80 whitespace-pre-wrap">{display}</p>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <div className="glass p-12 text-center text-white/30 text-sm">
                  Select a submission to view details
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
