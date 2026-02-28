'use client';
import { FormData } from '@/lib/types';
import FormField from '../FormField';
import TextInput from '../TextInput';
import SelectInput from '../SelectInput';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

const yesNo = [{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }];

export default function Step9Live({ data, update }: Props) {
  return (
    <div className="space-y-1">
      <FormField label="Have you performed live?">
        <SelectInput value={data.performedLive} onChange={v => update({ performedLive: v })} options={yesNo} placeholder="Select..." />
      </FormField>
      <FormField label="Biggest show / venue" hint="Name, capacity, location">
        <TextInput value={data.biggestShow} onChange={v => update({ biggestShow: v })} placeholder="e.g. The Fillmore, 500 people" />
      </FormField>
      <FormField label="Are you open to performing live?">
        <SelectInput value={data.openToPerforming} onChange={v => update({ openToPerforming: v })} options={yesNo} placeholder="Select..." />
      </FormField>
      <FormField label="Do you have a setlist ready?">
        <SelectInput value={data.setlistReady} onChange={v => update({ setlistReady: v })} options={yesNo} placeholder="Select..." />
      </FormField>
    </div>
  );
}
