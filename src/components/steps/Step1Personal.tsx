'use client';
import { FormData } from '@/lib/types';
import FormField from '../FormField';
import TextInput from '../TextInput';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

export default function Step1Personal({ data, update, errors }: Props) {
  return (
    <div className="space-y-1">
      <FormField label="Legal Name" required error={errors.includes('legalName')}>
        <TextInput value={data.legalName} onChange={v => update({ legalName: v })} placeholder="Your full legal name" />
      </FormField>
      <FormField label="Stage Name" required error={errors.includes('stageName')}>
        <TextInput value={data.stageName} onChange={v => update({ stageName: v })} placeholder="Your artist / stage name" />
      </FormField>
      <FormField label="Date of Birth">
        <TextInput value={data.dob} onChange={v => update({ dob: v })} type="date" />
      </FormField>
      <FormField label="Phone Number">
        <TextInput value={data.phone} onChange={v => update({ phone: v })} placeholder="(555) 123-4567" type="tel" />
      </FormField>
      <FormField label="Email" required error={errors.includes('email')}>
        <TextInput value={data.email} onChange={v => update({ email: v })} placeholder="you@email.com" type="email" />
      </FormField>
      <div className="grid grid-cols-2 gap-3">
        <FormField label="City">
          <TextInput value={data.city} onChange={v => update({ city: v })} placeholder="City" />
        </FormField>
        <FormField label="State">
          <TextInput value={data.state} onChange={v => update({ state: v })} placeholder="State" />
        </FormField>
      </div>
    </div>
  );
}
