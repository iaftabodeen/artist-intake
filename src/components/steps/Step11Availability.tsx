'use client';
import { FormData } from '@/lib/types';
import FormField from '../FormField';
import TextInput from '../TextInput';
import SelectInput from '../SelectInput';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

const yesNo = [{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }];

export default function Step11Availability({ data, update }: Props) {
  return (
    <div className="space-y-1">
      <FormField label="Is music your full-time focus?">
        <SelectInput value={data.fullTimeMusic} onChange={v => update({ fullTimeMusic: v })} options={yesNo} placeholder="Select..." />
      </FormField>
      <FormField label="Hours per week dedicated to music">
        <TextInput value={data.hoursPerWeek} onChange={v => update({ hoursPerWeek: v })} placeholder="e.g. 30" />
      </FormField>
      <FormField label="Are you able to invest in your career?">
        <SelectInput value={data.ableToInvest} onChange={v => update({ ableToInvest: v })} options={yesNo} placeholder="Select..." />
      </FormField>
      <FormField label="Monthly budget for music" hint="Rough estimate for marketing, production, etc.">
        <TextInput value={data.monthlyBudget} onChange={v => update({ monthlyBudget: v })} placeholder="e.g. $500" />
      </FormField>
    </div>
  );
}
