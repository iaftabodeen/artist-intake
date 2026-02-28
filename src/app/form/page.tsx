'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import { FormData, defaultFormData, Submission } from '@/lib/types';
import { STEPS, validateStep } from '@/lib/steps';
import { saveDraft, getDraft, saveDraftStep, getDraftStep, saveSubmission } from '@/lib/storage';

import Step1Personal from '@/components/steps/Step1Personal';
import Step2Music from '@/components/steps/Step2Music';
import Step3Platforms from '@/components/steps/Step3Platforms';
import Step4Discography from '@/components/steps/Step4Discography';
import Step5Team from '@/components/steps/Step5Team';
import Step6Goals from '@/components/steps/Step6Goals';
import Step7Content from '@/components/steps/Step7Content';
import Step8Pipeline from '@/components/steps/Step8Pipeline';
import Step9Live from '@/components/steps/Step9Live';
import Step10Business from '@/components/steps/Step10Business';
import Step11Availability from '@/components/steps/Step11Availability';
import Step12Notes from '@/components/steps/Step12Notes';

const stepComponents = [
  Step1Personal, Step2Music, Step3Platforms, Step4Discography,
  Step5Team, Step6Goals, Step7Content, Step8Pipeline,
  Step9Live, Step10Business, Step11Availability, Step12Notes,
];

export default function FormPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(defaultFormData);
  const [errors, setErrors] = useState<string[]>([]);
  const [direction, setDirection] = useState(1);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const draft = getDraft();
    if (draft) setData(draft);
    const draftStep = getDraftStep();
    if (draftStep) setStep(draftStep);
    setLoaded(true);
  }, []);

  const update = useCallback((partial: Partial<FormData>) => {
    setData(prev => {
      const next = { ...prev, ...partial };
      saveDraft(next);
      return next;
    });
    setErrors([]);
  }, []);

  const next = () => {
    const errs = validateStep(step, data);
    if (errs.length > 0) { setErrors(errs); return; }
    setDirection(1);
    const nextStep = step + 1;
    setStep(nextStep);
    saveDraftStep(nextStep);
    setErrors([]);
  };

  const prev = () => {
    setDirection(-1);
    const prevStep = step - 1;
    setStep(prevStep);
    saveDraftStep(prevStep);
    setErrors([]);
  };

  const submit = () => {
    const submission: Submission = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      reviewed: false,
      data,
    };
    saveSubmission(submission);
    router.push('/form/complete');
  };

  if (!loaded) return null;

  const StepComponent = stepComponents[step];
  const isLast = step === STEPS.length - 1;
  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <main className="min-h-screen pb-8">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-white/5">
        <motion.div
          className="h-full bg-gradient-brand"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="max-w-lg mx-auto px-4 pt-8">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs text-white/30 uppercase tracking-widest mb-1">
            Step {step + 1} of {STEPS.length}
          </p>
          <h2 className="text-2xl font-bold text-white">{STEPS[step].title}</h2>
          <p className="text-white/50 text-sm">{STEPS[step].subtitle}</p>
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ x: direction * 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction * -50, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="glass-strong p-6"
          >
            <StepComponent data={data} update={update} errors={errors} />
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-3 mt-6">
          {step > 0 && (
            <button
              onClick={prev}
              className="flex-1 py-4 rounded-xl border border-white/10 text-white/60 font-medium hover:bg-white/5 transition-colors"
            >
              Back
            </button>
          )}
          {isLast ? (
            <button
              onClick={submit}
              className="flex-1 py-4 rounded-xl bg-gradient-brand text-white font-semibold hover:opacity-90 transition-all shadow-lg shadow-purple-500/25"
            >
              Submit
            </button>
          ) : (
            <button
              onClick={next}
              className="flex-1 py-4 rounded-xl bg-gradient-brand text-white font-semibold hover:opacity-90 transition-all shadow-lg shadow-purple-500/25"
            >
              Next
            </button>
          )}
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-1.5 mt-6">
          {STEPS.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === step ? 'bg-purple-500' : i < step ? 'bg-purple-500/40' : 'bg-white/10'}`} />
          ))}
        </div>
      </div>
    </main>
  );
}
