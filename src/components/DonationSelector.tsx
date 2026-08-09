'use client';

import { useState } from 'react';
import { donationAmounts, donationPrograms } from '@/lib/content';
import { Button } from './Button';
import { cn } from '@/lib/cn';

export function DonationSelector() {
  const [amount, setAmount] = useState<number | null>(1000);
  const [customAmount, setCustomAmount] = useState('');
  const [program, setProgram] = useState(donationPrograms[0]!.id);
  const [submitted, setSubmitted] = useState(false);

  const effectiveAmount = customAmount ? Number(customAmount) : amount;
  const isValid = !!effectiveAmount && effectiveAmount > 0;

  if (submitted) {
    return (
      <div className="border border-border rounded-md p-8 text-center bg-stone">
        <p className="font-serif text-2xl text-ink mb-3">Thank you for choosing to give.</p>
        <p className="text-muted leading-relaxed max-w-md mx-auto mb-6">
          Secure online payment processing is currently being finalized with a licensed payment
          provider. In the meantime, our team will contact you directly to complete your
          contribution of &#8377;{effectiveAmount?.toLocaleString()} toward{' '}
          {donationPrograms.find((p) => p.id === program)?.label.toLowerCase()}.
        </p>
        <Button href="/contact" variant="secondary">
          Contact Us Directly
        </Button>
      </div>
    );
  }

  return (
    <form
      className="border border-border rounded-md p-6 md:p-8 bg-surface"
      onSubmit={(e) => {
        e.preventDefault();
        if (isValid) setSubmitted(true);
      }}
    >
      <fieldset className="mb-7">
        <legend className="text-sm font-semibold text-ink mb-3">Select an amount</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {donationAmounts.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setAmount(value);
                setCustomAmount('');
              }}
              aria-pressed={amount === value && !customAmount}
              className={cn(
                'border rounded-md py-3 text-sm font-semibold transition-colors duration-300',
                amount === value && !customAmount
                  ? 'border-ink bg-ink text-surface'
                  : 'border-border text-ink hover:border-ink'
              )}
            >
              &#8377;{value.toLocaleString()}
            </button>
          ))}
        </div>
        <div className="mt-3">
          <label htmlFor="custom-amount" className="sr-only">
            Custom amount
          </label>
          <input
            id="custom-amount"
            type="number"
            min={1}
            inputMode="numeric"
            placeholder="Custom amount (&#8377;)"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setAmount(null);
            }}
            className="w-full border border-border bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-ink"
          />
        </div>
      </fieldset>

      <fieldset className="mb-8">
        <legend className="text-sm font-semibold text-ink mb-3">Direct your support</legend>
        <div className="flex flex-col gap-2.5">
          {donationPrograms.map((p) => (
            <label
              key={p.id}
              className={cn(
                'flex items-center gap-3 border rounded-md px-4 py-3 cursor-pointer transition-colors duration-300',
                program === p.id ? 'border-ink' : 'border-border hover:border-ink/50'
              )}
            >
              <input
                type="radio"
                name="program"
                value={p.id}
                checked={program === p.id}
                onChange={() => setProgram(p.id)}
                className="accent-accent w-4 h-4"
              />
              <span className="text-sm font-medium text-ink">{p.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Button type="submit" size="lg" className="w-full justify-center" disabled={!isValid}>
        Continue to Secure Payment
      </Button>
      <p className="mt-4 text-xs text-muted leading-relaxed">
        Payments are processed by a licensed third-party payment provider. Amrix Forde never
        stores your card or bank details. You will receive a receipt by email upon confirmation.
      </p>
    </form>
  );
}
