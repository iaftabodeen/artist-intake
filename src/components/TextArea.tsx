'use client';

interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  maxLength?: number;
  rows?: number;
}

export default function TextArea({ value, onChange, placeholder, maxLength = 1000, rows = 4 }: Props) {
  return (
    <div>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={rows}
        className="w-full px-4 py-3 text-base resize-none"
      />
      <p className="text-xs text-white/20 text-right mt-1">{value.length}/{maxLength}</p>
    </div>
  );
}
