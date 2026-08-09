import { cn } from '@/lib/cn';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

type SharedProps = {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  required?: boolean;
  as?: 'input' | 'textarea';
};

type FormFieldProps = SharedProps &
  Omit<InputHTMLAttributes<HTMLInputElement> & TextareaHTMLAttributes<HTMLTextAreaElement>, keyof SharedProps>;

export function FormField({
  label,
  name,
  error,
  hint,
  required,
  as = 'input',
  className,
  ...rest
}: FormFieldProps) {
  const errorId = error ? `${name}-error` : undefined;
  const hintId = hint ? `${name}-hint` : undefined;

  const fieldClasses = cn(
    'w-full border bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors duration-300',
    error ? 'border-state-error' : 'border-border focus:border-ink',
    className
  );

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-ink mb-2">
        {label}
        {required && (
          <span className="text-accent" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          required={required}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={cn(errorId, hintId) || undefined}
          rows={5}
          className={fieldClasses}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={name}
          name={name}
          required={required}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={cn(errorId, hintId) || undefined}
          className={fieldClasses}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-state-error font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
