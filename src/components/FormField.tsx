'use client';

import { ReactNode } from 'react';

interface Props {
  label: string;
  required?: boolean;
  error?: boolean;
  children: ReactNode;
  hint?: string;
}

export default function FormField({ label, required, error, children, hint }: Props) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-white/70 mb-1.5">
        {label}
        {required && <span className="text-purple-400 ml-1">*</span>}
      </label>
      <div className={error ? 'ring-1 ring-red-500/50 rounded-xl' : ''}>{children}</div>
      {hint && <p className="text-xs text-white/30 mt-1">{hint}</p>}
      {error && <p className="text-xs text-red-400 mt-1">This field is required</p>}
    </div>
  );
}
