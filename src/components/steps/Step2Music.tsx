'use client';
import { FormData } from '@/lib/types';
import FormField from '../FormField';
import TextInput from '../TextInput';
import TextArea from '../TextArea';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

export default function Step2Music({ data, update, errors }: Props) {
  return (
    <div className="space-y-1">
      <FormField label="Primary Genres" required error={errors.includes('primaryGenres')} hint="e.g. Hip-Hop, R&B, Pop">
        <TextInput value={data.primaryGenres} onChange={v => update({ primaryGenres: v })} placeholder="Your main genres" />
      </FormField>
      <FormField label="Influences" hint="Artists who inspire your sound">
        <TextInput value={data.influences} onChange={v => update({ influences: v })} placeholder="e.g. Drake, SZA, Tyler the Creator" />
      </FormField>
      <div className="grid grid-cols-2 gap-3">
        <FormField label="Years Active">
          <TextInput value={data.yearsActive} onChange={v => update({ yearsActive: v })} placeholder="e.g. 3" />
        </FormField>
        <FormField label="Songs Released">
          <TextInput value={data.songsReleased} onChange={v => update({ songsReleased: v })} placeholder="e.g. 15" />
        </FormField>
      </div>
      <FormField label="Top 3 Similar Artists" hint="Artists your fans also listen to">
        <TextInput value={data.similarArtists} onChange={v => update({ similarArtists: v })} placeholder="Artist 1, Artist 2, Artist 3" />
      </FormField>
      <FormField label="What Makes You Different?">
        <TextArea value={data.whatMakesYouDifferent} onChange={v => update({ whatMakesYouDifferent: v })} placeholder="What sets you apart from other artists?" maxLength={500} />
      </FormField>
    </div>
  );
}
