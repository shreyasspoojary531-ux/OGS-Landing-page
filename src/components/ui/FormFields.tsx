import React from 'react'

type FieldBaseProps = {
  id: string
  name: string
  label: string
  error?: string
  hint?: string
  required?: boolean
}

type TextFieldProps = FieldBaseProps & {
  type?: 'text' | 'email' | 'tel' | 'url'
  placeholder?: string
  defaultValue?: string
  autoComplete?: string
}

const inputBase =
  'w-full rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-accent)] focus:outline-none'

export function TextField({
  id,
  name,
  label,
  error,
  hint,
  required,
  type = 'text',
  placeholder,
  defaultValue,
  autoComplete,
}: TextFieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--color-ink)]">
        {label}
        {required ? ' *' : ''}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={inputBase}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-[var(--color-ink-muted)]">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-[#f3a6a6]">
          {error}
        </p>
      )}
    </div>
  )
}

type TextAreaFieldProps = FieldBaseProps & {
  rows?: number
  placeholder?: string
  defaultValue?: string
}

export function TextAreaField({
  id,
  name,
  label,
  error,
  hint,
  required,
  rows = 4,
  placeholder,
  defaultValue,
}: TextAreaFieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--color-ink)]">
        {label}
        {required ? ' *' : ''}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={inputBase}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-[var(--color-ink-muted)]">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-[#f3a6a6]">
          {error}
        </p>
      )}
    </div>
  )
}

type SelectOption = { label: string; value: string }

type SelectFieldProps = FieldBaseProps & {
  options: ReadonlyArray<SelectOption>
  defaultValue?: string
}

export function SelectField({
  id,
  name,
  label,
  error,
  required,
  options,
  defaultValue,
}: SelectFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--color-ink)]">
        {label}
        {required ? ' *' : ''}
      </label>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputBase}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-[#f3a6a6]">
          {error}
        </p>
      )}
    </div>
  )
}

type CheckboxFieldProps = {
  id: string
  name: string
  label: string
  required?: boolean
  error?: string
  defaultChecked?: boolean
}

export function CheckboxField({
  id,
  name,
  label,
  required,
  error,
  defaultChecked,
}: CheckboxFieldProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="flex items-start gap-2.5 text-sm text-[var(--color-ink)]">
        <input
          id={id}
          name={name}
          type="checkbox"
          required={required}
          defaultChecked={defaultChecked}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-4 w-4 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] accent-[var(--color-accent)]"
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-[#f3a6a6]">
          {error}
        </p>
      )}
    </div>
  )
}
