'use client';

interface Props {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export default function SelectInput({ value, onChange, options, placeholder }: Props) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} className="w-full px-4 py-3 text-base">
      {placeholder && <option value="">{placeholder}</option>}
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}
