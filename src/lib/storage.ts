import { Submission, FormData } from './types';

const SUBMISSIONS_KEY = 'intake_submissions';
const DRAFT_KEY = 'intake_draft';
const DRAFT_STEP_KEY = 'intake_draft_step';

export function getSubmissions(): Submission[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(SUBMISSIONS_KEY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

export function saveSubmission(submission: Submission) {
  const subs = getSubmissions();
  subs.push(submission);
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(subs));
  clearDraft();
}

export function deleteSubmission(id: string) {
  const subs = getSubmissions().filter(s => s.id !== id);
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(subs));
}

export function toggleReviewed(id: string) {
  const subs = getSubmissions().map(s => s.id === id ? { ...s, reviewed: !s.reviewed } : s);
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(subs));
}

export function saveDraft(data: FormData) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
}

export function getDraft(): FormData | null {
  if (typeof window === 'undefined') return null;
  try {
    const data = localStorage.getItem(DRAFT_KEY);
    return data ? JSON.parse(data) : null;
  } catch { return null; }
}

export function saveDraftStep(step: number) {
  localStorage.setItem(DRAFT_STEP_KEY, String(step));
}

export function getDraftStep(): number {
  if (typeof window === 'undefined') return 0;
  const s = localStorage.getItem(DRAFT_STEP_KEY);
  return s ? parseInt(s, 10) : 0;
}

export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
  localStorage.removeItem(DRAFT_STEP_KEY);
}

export function exportAsJSON(submissions: Submission[]): string {
  return JSON.stringify(submissions, null, 2);
}

export function exportAsCSV(submissions: Submission[]): string {
  if (submissions.length === 0) return '';
  const flatKeys = new Set<string>();
  const flatRows = submissions.map(s => {
    const flat: Record<string, string> = { id: s.id, timestamp: s.timestamp, reviewed: String(s.reviewed) };
    for (const [k, v] of Object.entries(s.data)) {
      if (Array.isArray(v)) {
        if (k === 'discography') flat[k] = JSON.stringify(v);
        else flat[k] = v.join('; ');
      } else flat[k] = String(v);
      flatKeys.add(k);
    }
    return flat;
  });
  const headers = ['id', 'timestamp', 'reviewed', ...flatKeys];
  const escape = (s: string) => `"${s.replace(/"/g, '""')}"`;
  const lines = [headers.map(escape).join(',')];
  for (const row of flatRows) {
    lines.push(headers.map(h => escape(row[h] || '')).join(','));
  }
  return lines.join('\n');
}
