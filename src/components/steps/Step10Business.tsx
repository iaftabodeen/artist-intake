'use client';
import { FormData } from '@/lib/types';
import FormField from '../FormField';
import TextInput from '../TextInput';
import TextArea from '../TextArea';
import SelectInput from '../SelectInput';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

const yesNo = [{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }];
const pro = [
  { value: 'ASCAP', label: 'ASCAP' }, { value: 'BMI', label: 'BMI' },
  { value: 'SESAC', label: 'SESAC' }, { value: 'None', label: 'None / Not sure' },
];

export default function Step10Business({ data, update }: Props) {
  return (
    <div className="space-y-1">
      <FormField label="Do you have an LLC?">
        <SelectInput value={data.hasLLC} onChange={v => update({ hasLLC: v })} options={yesNo} placeholder="Select..." />
      </FormField>
      <FormField label="PRO Registration">
        <SelectInput value={data.proRegistration} onChange={v => update({ proRegistration: v })} options={pro} placeholder="Select..." />
      </FormField>
      <FormField label="IPI Number" hint="Found on your PRO account">
        <TextInput value={data.ipiNumber} onChange={v => update({ ipiNumber: v })} placeholder="Your IPI number" />
      </FormField>
      <FormField label="Do you own your masters?">
        <SelectInput value={data.ownsMasters} onChange={v => update({ ownsMasters: v })} options={yesNo} placeholder="Select..." />
      </FormField>
      <FormField label="Any pending legal issues?" hint="Contracts, disputes, clearances">
        <TextArea value={data.pendingLegal} onChange={v => update({ pendingLegal: v })} placeholder="Describe any pending legal matters or type N/A" rows={3} maxLength={500} />
      </FormField>
    </div>
  );
}
