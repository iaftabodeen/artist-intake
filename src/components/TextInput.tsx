'use client';

interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  maxLength?: number;
}

export default function TextInput({ value, onChange, placeholder, type = 'text', maxLength }: Props) {
  return (
    <div>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full px-4 py-3 text-base"
      />
      {maxLength && (
        <p className="text-xs text-white/20 text-right mt-1">{value.length}/{maxLength}</p>
      )}
    </div>
  );
}
