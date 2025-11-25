import { memo, useRef, useState } from "react";

interface TextareaFieldProps {
  id: string;
  label: string;
  name: string;
  placeholder: string;
  rows?: number;
  required?: boolean;
  error?: string;
  defaultValue?: string;
}

const TextareaField = memo(
  ({
    id,
    label,
    name,
    placeholder,
    rows = 4,
    required = false,
    error,
    defaultValue,
  }: TextareaFieldProps) => (
    <fieldset className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-gray-700">
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        className="border transition-all duration-200 rounded-md w-full py-2.5 px-4 text-gray-900 placeholder-gray-400 border-gray-300 focus:border-blue-500 focus:ring-blue-200 resize-y focus:outline-none focus:ring-4 hover:border-gray-400"
        placeholder={placeholder}
        defaultValue={defaultValue}
        required={required}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <span
          id={`${id}-error`}
          className="text-sm text-red-600 flex items-center gap-1"
          role="alert"
        >
          <span aria-hidden="true">⚠</span>
          {error}
        </span>
      )}
    </fieldset>
  )
);

TextareaField.displayName = "TextareaField";

export default memo(TextareaField);
