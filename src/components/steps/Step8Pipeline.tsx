'use client';
import { FormData } from '@/lib/types';
import FormField from '../FormField';
import TextInput from '../TextInput';
import SelectInput from '../SelectInput';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

const yesNo = [{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }];
const freq = [
  { value: 'Daily', label: 'Daily' }, { value: 'Weekly', label: 'Weekly' },
  { value: 'Bi-weekly', label: 'Bi-weekly' }, { value: 'Monthly', label: 'Monthly' },
  { value: 'Rarely', label: 'Rarely' },
];

export default function Step8Pipeline({ data, update }: Props) {
  return (
    <div className="space-y-1">
      <FormField label="How many unreleased songs do you have?">
        <TextInput value={data.unreleasedSongs} onChange={v => update({ unreleasedSongs: v })} placeholder="e.g. 20" />
      </FormField>
      <FormField label="Songs currently in progress">
        <TextInput value={data.songsInProgress} onChange={v => update({ songsInProgress: v })} placeholder="e.g. 5" />
      </FormField>
      <FormField label="How often do you record?">
        <SelectInput value={data.recordingFrequency} onChange={v => update({ recordingFrequency: v })} options={freq} placeholder="Select..." />
      </FormField>
      <FormField label="Do you write your own music?">
        <SelectInput value={data.writesOwnMusic} onChange={v => update({ writesOwnMusic: v })} options={yesNo} placeholder="Select..." />
      </FormField>
      <FormField label="Do you produce?">
        <SelectInput value={data.produces} onChange={v => update({ produces: v })} options={yesNo} placeholder="Select..." />
      </FormField>
      <FormField label="Do you have your own studio?">
        <SelectInput value={data.hasStudio} onChange={v => update({ hasStudio: v })} options={yesNo} placeholder="Select..." />
      </FormField>
    </div>
  );
}
