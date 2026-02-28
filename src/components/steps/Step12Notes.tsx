'use client';
import { FormData } from '@/lib/types';
import FormField from '../FormField';
import TextArea from '../TextArea';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

export default function Step12Notes({ data, update }: Props) {
  return (
    <div className="space-y-1">
      <p className="text-white/50 text-sm mb-4">
        This is your chance to tell us anything else. What should we know about you that wasn&apos;t covered above?
      </p>
      <FormField label="Additional Notes">
        <TextArea
          value={data.additionalNotes}
          onChange={v => update({ additionalNotes: v })}
          placeholder="Anything else you want us to know..."
          maxLength={2000}
          rows={8}
        />
      </FormField>
    </div>
  );
}
