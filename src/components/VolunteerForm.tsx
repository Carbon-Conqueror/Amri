'use client';

import { useState, type FormEvent } from 'react';
import { FormField } from './FormField';
import { Button } from './Button';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const roles = [
  'Field Volunteer',
  'Care Institution Support',
  'Medical Coordination Support',
  'Administrative & Documentation',
  'Skilled Professional (specify below)',
];

export function VolunteerForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/volunteer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const result = await res.json().catch(() => ({}));
        setErrorMessage(result.error || 'Something went wrong. Please try again.');
        setStatus('error');
        return;
      }

      setStatus('success');
      form.reset();
    } catch {
      setErrorMessage('We could not reach our server. Please check your connection and try again.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="border border-border rounded-md p-8 text-center bg-stone">
        <p className="font-serif text-2xl text-ink mb-3">Your application has been received.</p>
        <p className="text-muted leading-relaxed max-w-md mx-auto">
          Our team reviews every application and will be in touch if there is a role that fits.
          Thank you for offering your time.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      {/* Honeypot field — hidden from real users, catches basic bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Full Name" name="fullName" required autoComplete="name" />
        <FormField label="Email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Phone" name="phone" type="tel" autoComplete="tel" />
        <FormField label="City" name="city" required autoComplete="address-level2" />
      </div>

      <div>
        <label htmlFor="preferredRole" className="block text-sm font-semibold text-ink mb-2">
          Preferred Role <span className="text-accent">*</span>
        </label>
        <select
          id="preferredRole"
          name="preferredRole"
          required
          className="w-full border border-border bg-surface px-4 py-3 text-base text-ink focus:border-ink"
        >
          <option value="">Select a role</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      <FormField
        label="Skills"
        name="skills"
        hint="Relevant skills, certifications, or professional background."
      />
      <FormField
        label="Availability"
        name="availability"
        hint="Days, hours, or general availability per week."
      />
      <FormField
        as="textarea"
        label="Why do you want to volunteer with Amrix Forde?"
        name="motivation"
        required
      />

      <p className="text-xs text-muted leading-relaxed">
        By submitting this form, you agree to be contacted by Amrix Forde about your
        application. We do not share your information with third parties. See our{' '}
        <a href="/transparency#privacy" className="link-underline text-ink">
          privacy notice
        </a>
        .
      </p>

      {status === 'error' && (
        <p role="alert" className="text-sm text-state-error font-medium">
          {errorMessage}
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === 'submitting'} className="self-start">
        {status === 'submitting' ? 'Submitting…' : 'Apply to Volunteer'}
      </Button>
    </form>
  );
}
