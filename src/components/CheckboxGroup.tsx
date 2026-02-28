'use client';

interface Props {
  options: string[];
  selected: string[];
  onChange: (v: string[]) => void;
}

export default function CheckboxGroup({ options, selected, onChange }: Props) {
  const toggle = (opt: string) => {
    if (selected.includes(opt)) onChange(selected.filter(s => s !== opt));
    else onChange([...selected, opt]);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {options.map(opt => (
        <button
          key={opt}
          type="button"
          onClick={() => toggle(opt)}
          className={`px-4 py-3 rounded-xl text-left text-sm transition-all
            ${selected.includes(opt)
              ? 'bg-purple-600/30 border border-purple-500/50 text-white'
              : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'}`}
        >
          <span className="mr-2">{selected.includes(opt) ? '✓' : '○'}</span>
          {opt}
        </button>
      ))}
    </div>
  );
}
