'use client';
import { FormData } from '@/lib/types';
import FormField from '../FormField';
import TextInput from '../TextInput';
import SelectInput from '../SelectInput';
import CheckboxGroup from '../CheckboxGroup';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

const contentTypes = [
  'Behind the scenes', 'Studio sessions', 'Vlogs', 'Lyric videos', 'Music videos',
  'TikTok trends', 'IG Reels', 'Live streams', 'Interviews', 'Podcasts', 'Photo shoots',
];

const yesNo = [{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }];
const frequency = [
  { value: 'Daily', label: 'Daily' }, { value: 'Few times a week', label: 'Few times a week' },
  { value: 'Weekly', label: 'Weekly' }, { value: 'Rarely', label: 'Rarely' }, { value: 'Never', label: 'Never' },
];
const comfort = [
  { value: 'Very comfortable', label: 'Very comfortable' }, { value: 'Somewhat comfortable', label: 'Somewhat comfortable' },
  { value: 'Not comfortable', label: 'Not comfortable' }, { value: 'Working on it', label: 'Working on it' },
];

export default function Step7Content({ data, update }: Props) {
  return (
    <div className="space-y-1">
      <FormField label="Do you have professional photos?">
        <SelectInput value={data.hasProfessionalPhotos} onChange={v => update({ hasProfessionalPhotos: v })} options={yesNo} placeholder="Select..." />
      </FormField>
      <FormField label="Do you have a logo?">
        <SelectInput value={data.hasLogo} onChange={v => update({ hasLogo: v })} options={yesNo} placeholder="Select..." />
      </FormField>
      <FormField label="How many music videos have you released?">
        <TextInput value={data.musicVideosCount} onChange={v => update({ musicVideosCount: v })} placeholder="e.g. 3" />
      </FormField>
      <FormField label="How often do you post on social media?">
        <SelectInput value={data.socialMediaFrequency} onChange={v => update({ socialMediaFrequency: v })} options={frequency} placeholder="Select..." />
      </FormField>
      <FormField label="Comfort level on camera">
        <SelectInput value={data.comfortOnCamera} onChange={v => update({ comfortOnCamera: v })} options={comfort} placeholder="Select..." />
      </FormField>
      <FormField label="Content types you're willing to do">
        <CheckboxGroup options={contentTypes} selected={data.contentTypesWilling} onChange={v => update({ contentTypesWilling: v })} />
      </FormField>
    </div>
  );
}
