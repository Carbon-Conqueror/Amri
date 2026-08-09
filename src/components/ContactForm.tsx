'use client';

import { useState, type FormEvent } from 'react';
import { FormField } from './FormField';
import { Button } from './Button';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/contact', {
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
        <p className="font-serif text-2xl text-ink mb-3">Your message has been sent.</p>
        <p className="text-muted leading-relaxed max-w-md mx-auto">
          Thank you for reaching out. Our team reviews every message and will respond as soon
          as possible.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Full Name" name="fullName" required autoComplete="name" />
        <FormField label="Email" name="email" type="email" required autoComplete="email" />
      </div>
      <FormField label="Subject" name="subject" required />
      <FormField as="textarea" label="Message" name="message" required />

      {status === 'error' && (
        <p role="alert" className="text-sm text-state-error font-medium">
          {errorMessage}
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === 'submitting'} className="self-start">
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  );
}
