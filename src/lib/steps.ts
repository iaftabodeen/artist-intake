import { FormData } from './types';

export interface StepConfig {
  title: string;
  subtitle: string;
  requiredFields?: (keyof FormData)[];
}

export const STEPS: StepConfig[] = [
  { title: 'Personal Info', subtitle: 'Let\'s start with the basics', requiredFields: ['legalName', 'stageName', 'email'] },
  { title: 'Music Profile', subtitle: 'Tell us about your sound', requiredFields: ['primaryGenres'] },
  { title: 'Platforms & Stats', subtitle: 'Where can we find you?', requiredFields: [] },
  { title: 'Discography', subtitle: 'Your released projects', requiredFields: [] },
  { title: 'Current Team', subtitle: 'Who\'s on your team right now?', requiredFields: [] },
  { title: 'Goals & Vision', subtitle: 'Where are you headed?', requiredFields: ['sixMonthGoals'] },
  { title: 'Content & Branding', subtitle: 'Your visual identity', requiredFields: [] },
  { title: 'Music Pipeline', subtitle: 'What\'s in the vault?', requiredFields: [] },
  { title: 'Live Performance', subtitle: 'Stage presence', requiredFields: [] },
  { title: 'Business & Legal', subtitle: 'The business side', requiredFields: [] },
  { title: 'Availability', subtitle: 'Your time & investment', requiredFields: [] },
  { title: 'Additional Notes', subtitle: 'Anything else we should know?', requiredFields: [] },
];

export function validateStep(step: number, data: FormData): string[] {
  const config = STEPS[step];
  const errors: string[] = [];
  if (config.requiredFields) {
    for (const field of config.requiredFields) {
      const val = data[field];
      if (!val || (typeof val === 'string' && val.trim() === '')) {
        errors.push(field);
      }
    }
  }
  // Step 1 email validation
  if (step === 0 && data.email && !/\S+@\S+\.\S+/.test(data.email)) {
    errors.push('email');
  }
  return errors;
}
