'use client';
import { FormData } from '@/lib/types';
import FormField from '../FormField';
import TextInput from '../TextInput';
import TextArea from '../TextArea';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

export default function Step5Team({ data, update }: Props) {
  return (
    <div className="space-y-1">
      <FormField label="Manager">
        <TextInput value={data.manager} onChange={v => update({ manager: v })} placeholder="Name or N/A" />
      </FormField>
      <FormField label="Producers" hint="Who do you work with?">
        <TextInput value={data.producers} onChange={v => update({ producers: v })} placeholder="Names of producers" />
      </FormField>
      <FormField label="Engineer">
        <TextInput value={data.engineer} onChange={v => update({ engineer: v })} placeholder="Recording/mixing engineer" />
      </FormField>
      <div className="grid grid-cols-2 gap-3">
        <FormField label="Photographer">
          <TextInput value={data.photographer} onChange={v => update({ photographer: v })} placeholder="Name or N/A" />
        </FormField>
        <FormField label="Videographer">
          <TextInput value={data.videographer} onChange={v => update({ videographer: v })} placeholder="Name or N/A" />
        </FormField>
      </div>
      <FormField label="Distributor" hint="e.g. DistroKid, TuneCore, UnitedMasters">
        <TextInput value={data.distributor} onChange={v => update({ distributor: v })} placeholder="Current distributor" />
      </FormField>
      <FormField label="PR / Publicist">
        <TextInput value={data.pr} onChange={v => update({ pr: v })} placeholder="Name or N/A" />
      </FormField>
      <FormField label="Current Label">
        <TextInput value={data.currentLabel} onChange={v => update({ currentLabel: v })} placeholder="Label name or Independent" />
      </FormField>
      <FormField label="Contract Status">
        <TextArea value={data.contractStatus} onChange={v => update({ contractStatus: v })} placeholder="Describe any active contracts, deals, or obligations" rows={3} maxLength={500} />
      </FormField>
    </div>
  );
}
