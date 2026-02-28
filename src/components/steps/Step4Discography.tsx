'use client';
import { FormData, DiscographyEntry } from '@/lib/types';
import { useState } from 'react';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

const emptyEntry: DiscographyEntry = { title: '', type: 'Single', date: '', streams: '' };

export default function Step4Discography({ data, update }: Props) {
  const [draft, setDraft] = useState<DiscographyEntry>({ ...emptyEntry });

  const add = () => {
    if (!draft.title.trim()) return;
    update({ discography: [...data.discography, { ...draft }] });
    setDraft({ ...emptyEntry });
  };

  const remove = (i: number) => {
    update({ discography: data.discography.filter((_, idx) => idx !== i) });
  };

  return (
    <div>
      <p className="text-white/50 text-sm mb-4">Add your released projects below. You can add as many as you want.</p>

      {/* Existing entries */}
      {data.discography.length > 0 && (
        <div className="space-y-2 mb-6">
          {data.discography.map((entry, i) => (
            <div key={i} className="flex items-center gap-3 glass p-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{entry.title}</p>
                <p className="text-xs text-white/40">{entry.type} · {entry.date} · {entry.streams} streams</p>
              </div>
              <button onClick={() => remove(i)} className="text-red-400/60 hover:text-red-400 text-sm shrink-0">✕</button>
            </div>
          ))}
        </div>
      )}

      {/* Add new */}
      <div className="glass p-4 space-y-3">
        <p className="text-sm font-medium text-white/70">Add a project</p>
        <input
          value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })}
          placeholder="Project title" className="w-full px-4 py-3 text-base"
        />
        <div className="grid grid-cols-2 gap-3">
          <select value={draft.type} onChange={e => setDraft({ ...draft, type: e.target.value })} className="w-full px-4 py-3 text-base">
            <option value="Single">Single</option>
            <option value="EP">EP</option>
            <option value="Album">Album</option>
            <option value="Mixtape">Mixtape</option>
          </select>
          <input value={draft.date} onChange={e => setDraft({ ...draft, date: e.target.value })} type="date" className="w-full px-4 py-3 text-base" />
        </div>
        <input
          value={draft.streams} onChange={e => setDraft({ ...draft, streams: e.target.value })}
          placeholder="Total streams (e.g. 50000)" className="w-full px-4 py-3 text-base"
        />
        <button
          onClick={add}
          className="w-full py-3 bg-purple-600/20 border border-purple-500/30 rounded-xl text-purple-300 text-sm font-medium hover:bg-purple-600/30 transition-colors"
        >
          + Add Project
        </button>
      </div>
    </div>
  );
}
