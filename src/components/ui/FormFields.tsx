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
  'w-full rounded-[12px] border border-black/[0.08] bg-white px-3.5 py-2.5 text-sm text-[#18181b] placeholder:text-[#a1a1aa] shadow-[inset_0_1px_2px_rgba(0,0,0,0.025)] focus:border-[#4663ff] focus:outline-none'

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
      <label htmlFor={id} className="block text-sm font-medium text-[#18181b]">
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
        <p id={`${id}-hint`} className="text-xs text-[#71717a]">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-[#b91c1c]">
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
      <label htmlFor={id} className="block text-sm font-medium text-[#18181b]">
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
        <p id={`${id}-hint`} className="text-xs text-[#71717a]">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-[#b91c1c]">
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
      <label htmlFor={id} className="block text-sm font-medium text-[#18181b]">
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
        <p id={`${id}-error`} role="alert" className="text-xs text-[#b91c1c]">
          {error}
        </p>
      )}
    </div>
  )
}
