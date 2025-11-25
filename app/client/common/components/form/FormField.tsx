import { memo } from "react";

// interface FormFieldProps {
//   id: string;
//   label: string;
//   name: string;
//   type?: "text" | "email" | "tel";
//   placeholder: string;
//   required?: boolean;
//   error?: string;
//   defaultValue?: string;
//   autoComplete?: string;
// }

// const FormField = memo<FormFieldProps>(
//   ({
//     id,
//     label,
//     name,
//     type = "text",
//     placeholder,
//     required = false,
//     error,
//     defaultValue,
//     autoComplete = "off",
//   }) => (
//     <fieldset className="flex flex-col gap-2">
//       <label
//         htmlFor={id}
//         className="text-base md:text-lg font-medium text-gray-800"
//       >
//         {label}
//         {!required && (
//           <span className="text-gray-500 text-sm ml-1">(Optional)</span>
//         )}
//       </label>
//       <input
//         id={id}
//         type={type}
//         name={name}
//         className="border border-gray-300 rounded-md w-full py-2.5 px-4 text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
//         placeholder={placeholder}
//         autoComplete={autoComplete}
//         defaultValue={defaultValue}
//         required={required}
//         aria-invalid={error ? "true" : "false"}
//         aria-describedby={error ? `${id}-error` : undefined}
//       />
//       {error && (
//         <span
//           id={`${id}-error`}
//           className="text-sm text-red-600 flex items-center gap-1"
//           role="alert"
//         >
//           <span aria-hidden="true">⚠</span>
//           {error}
//         </span>
//       )}
//     </fieldset>
//   )
// );

// FormField.displayName = "FormField";

// export default memo(FormField);

// interface FormFieldProps {
//   id: string;
//   label: string;
//   name: string;
//   type?: "text" | "email" | "tel";
//   placeholder: string;
//   required?: boolean;
//   error?: string;
//   value?: string;
//   onChange?(e: React.ChangeEvent<HTMLInputElement>): void;
//   defaultValue?: string;
//   icon?: React.ReactNode;
//   prefix?: React.ReactNode; // Add this
// }

// const FormField = memo<FormFieldProps>(
//   ({
//     id,
//     label,
//     name,
//     type = "text",
//     placeholder,
//     required = false,
//     error,
//     defaultValue,
//     icon,
//     prefix, // Add this
//     ...props
//   }) => (
//     <div className="flex flex-col gap-2">
//       <label
//         htmlFor={id}
//         className="text-sm font-semibold text-gray-700 flex items-center gap-1"
//       >
//         {label}
//         {required && <span className="text-red-500">*</span>}
//         {!required && (
//           <span className="text-gray-400 text-xs font-normal ml-1">
//             (Optional)
//           </span>
//         )}
//       </label>
//       <div className="relative">
//         {/* Prefix (Flag with country code) */}
//         {prefix && (
//           <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10">
//             {prefix}
//           </div>
//         )}

//         {/* Icon (if no prefix) */}
//         {!prefix && icon && (
//           <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
//             {icon}
//           </div>
//         )}

//         <input
//           id={id}
//           type={type}
//           name={name}
//           autoComplete="off"
//           className={`
//           w-full py-3 rounded-lg border transition-all duration-200
//           ${prefix ? "pl-28 pr-4" : icon ? "pl-11 pr-4" : "px-4"}
//           ${
//             error
//               ? "border-red-300 focus:border-red-500 focus:ring-red-200"
//               : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
//           }
//           text-gray-900 placeholder-gray-400
//           focus:outline-none focus:ring-4
//           hover:border-gray-400
//         `}
//           placeholder={placeholder}
//           defaultValue={defaultValue}
//           required={required}
//           aria-invalid={error ? "true" : "false"}
//           aria-describedby={error ? `${id}-error` : undefined}
//           onChange={(e) => {}}
//           {...props}
//         />
//       </div>
//       {error && (
//         <span
//           id={`${id}-error`}
//           className="text-sm text-red-600 flex items-center gap-1.5"
//           role="alert"
//         >
//           <svg
//             className="w-4 h-4 flex-shrink-0"
//             fill="currentColor"
//             viewBox="0 0 20 20"
//           >
//             <path
//               fillRule="evenodd"
//               d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
//               clipRule="evenodd"
//             />
//           </svg>
//           {error}
//         </span>
//       )}
//     </div>
//   )
// );

// FormField.displayName = "FormField";

// export default FormField;

interface FormFieldProps {
  id: string;
  label: string;
  name: string;
  type?: "text" | "email" | "tel";
  placeholder: string;
  required?: boolean;
  error?: string;
  value?: string;
  onChange?(e: React.ChangeEvent<HTMLInputElement>): void;
  onClear?(): void; // Add clear handler
  defaultValue?: string;
  icon?: React.ReactNode;
  prefix?: React.ReactNode;
  showClearButton?: boolean; // Add flag to show clear button
}

const FormField = memo<FormFieldProps>(
  ({
    id,
    label,
    name,
    type = "text",
    placeholder,
    required = false,
    error,
    defaultValue,
    icon,
    prefix,
    showClearButton = false,
    onClear,
    value,
    ...props
  }) => {
    const showClear = showClearButton && value && value.length > 0;

    return (
      <div className="flex flex-col gap-2">
        <label
          htmlFor={id}
          className="text-sm font-semibold text-gray-700 flex items-center gap-1"
        >
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
        <div className="relative">
          {/* Prefix (Flag with country code) */}
          {prefix && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10">
              {prefix}
            </div>
          )}

          {/* Icon (if no prefix) */}
          {!prefix && icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
              {icon}
            </div>
          )}

          <input
            id={id}
            type={type}
            name={name}
            autoComplete="off"
            className={`
              w-full py-3 rounded-lg border transition-all duration-200
              ${prefix ? "pl-28" : icon ? "pl-11" : "px-4"}
              ${showClear ? "pr-11" : "pr-4"}
              ${
                error
                  ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
              }
              text-gray-900 placeholder-gray-400
              focus:outline-none focus:ring-4
              hover:border-gray-400
            `}
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            required={required}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${id}-error` : undefined}
            {...props}
          />

          {/* Clear Button */}
          {showClear && (
            <button
              type="button"
              onClick={onClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none focus:text-gray-600 p-1 rounded-full hover:bg-gray-100"
              aria-label="Clear input"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>
        {error && (
          <span
            id={`${id}-error`}
            className="text-sm text-red-600 flex items-center gap-1.5"
            role="alert"
          >
            <svg
              className="w-4 h-4 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </span>
        )}
      </div>
    );
  }
);

FormField.displayName = "FormField";

export default FormField;
