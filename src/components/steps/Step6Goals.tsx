'use client';
import { FormData } from '@/lib/types';
import FormField from '../FormField';
import TextInput from '../TextInput';
import TextArea from '../TextArea';
import CheckboxGroup from '../CheckboxGroup';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

const managementNeeds = [
  'Release strategy', 'Playlist pitching', 'Social media management', 'Brand partnerships',
  'Booking & live shows', 'PR & press', 'Music video production', 'Networking & connections',
  'Financial guidance', 'Legal support', 'Creative direction', 'Merchandise',
];

export default function Step6Goals({ data, update, errors }: Props) {
  return (
    <div className="space-y-1">
      <FormField label="6-Month Goals" required error={errors.includes('sixMonthGoals')}>
        <TextArea value={data.sixMonthGoals} onChange={v => update({ sixMonthGoals: v })} placeholder="Where do you want to be in 6 months?" maxLength={500} />
      </FormField>
      <FormField label="2-Year Goals">
        <TextArea value={data.twoYearGoals} onChange={v => update({ twoYearGoals: v })} placeholder="What does success look like in 2 years?" maxLength={500} />
      </FormField>
      <FormField label="Top 3 Priorities" hint="What matters most to you right now?">
        <TextInput value={data.topPriorities} onChange={v => update({ topPriorities: v })} placeholder="e.g. More streams, live shows, brand deals" />
      </FormField>
      <FormField label="Dream Collaboration">
        <TextInput value={data.dreamCollab} onChange={v => update({ dreamCollab: v })} placeholder="Who would you most want to work with?" />
      </FormField>
      <FormField label="What Do You Need From Management?">
        <CheckboxGroup options={managementNeeds} selected={data.needsFromManagement} onChange={v => update({ needsFromManagement: v })} />
      </FormField>
    </div>
  );
}
