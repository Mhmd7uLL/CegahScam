import { useId } from "react";

type SelectFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  disabled?: boolean;
  hint?: string;
};

export default function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled = false,
  hint,
}: SelectFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  // Nilai lama yang tidak ada di daftar tetap ditampilkan supaya tidak hilang diam-diam.
  const choices = value && !options.includes(value) ? [value, ...options] : options;

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[#26384A]">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          aria-describedby={hint ? hintId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={`form-input appearance-none bg-white! py-2! pr-10 disabled:cursor-not-allowed disabled:bg-[#F5F7FA]! ${value ? "text-[#26384A]" : "text-[#94A3B8]"}`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {choices.map((option) => (
            <option key={option} value={option} className="text-[#26384A]">
              {option}
            </option>
          ))}
        </select>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E83A5]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
      {hint && (
        <p id={hintId} className="text-xs leading-relaxed text-[#7C8DA0]">
          {hint}
        </p>
      )}
    </div>
  );
}
