'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { getSubmissions } from '@/lib/storage';
import { Submission } from '@/lib/types';
import { STEPS } from '@/lib/steps';

export default function CompletePage() {
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const subs = getSubmissions();
    if (subs.length > 0) setSubmission(subs[subs.length - 1]);
  }, []);

  const fieldLabels: Record<string, string> = {
    legalName: 'Legal Name', stageName: 'Stage Name', dob: 'Date of Birth', phone: 'Phone',
    email: 'Email', city: 'City', state: 'State', primaryGenres: 'Genres',
    influences: 'Influences', yearsActive: 'Years Active', songsReleased: 'Songs Released',
    similarArtists: 'Similar Artists', whatMakesYouDifferent: 'What Makes You Different',
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-strong p-8 md:p-12 max-w-lg w-full text-center"
      >
        {/* Animated checkmark */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2, stiffness: 200 }}
          className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-brand flex items-center justify-center"
        >
          <motion.svg
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="w-10 h-10 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              d="M5 13l4 4L19 7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            />
          </motion.svg>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-white mb-2"
        >
          Submission Complete
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-white/50 mb-8"
        >
          Your responses have been submitted. We&apos;ll review your intake form and be in touch.
        </motion.p>

        {/* Collapsible summary */}
        {submission && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-sm text-purple-400 hover:text-purple-300 transition-colors mb-4"
            >
              {expanded ? 'Hide' : 'View'} your responses {expanded ? '▲' : '▼'}
            </button>

            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="text-left glass p-4 max-h-96 overflow-y-auto"
              >
                {Object.entries(submission.data).map(([key, value]) => {
                  if (!value || (typeof value === 'string' && !value.trim()) || (Array.isArray(value) && value.length === 0)) return null;
                  const label = fieldLabels[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
                  const display = Array.isArray(value)
                    ? (key === 'discography' ? JSON.stringify(value) : value.join(', '))
                    : String(value);
                  return (
                    <div key={key} className="mb-3">
                      <p className="text-xs text-white/40 uppercase tracking-wide">{label}</p>
                      <p className="text-sm text-white/80">{display}</p>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </motion.div>
        )}

        <Link
          href="/"
          className="inline-block mt-6 px-6 py-3 rounded-xl border border-white/10 text-white/60 hover:bg-white/5 transition-colors text-sm"
        >
          Back to Home
        </Link>
      </motion.div>
    </main>
  );
}
