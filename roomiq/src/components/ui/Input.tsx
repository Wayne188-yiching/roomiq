import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export function Input({
  label,
  hint,
  error,
  className,
  disabled,
  id,
  ...rest
}: Props) {
  const inputId = id ?? label?.replace(/\s+/g, "-").toLowerCase();
  const errored = Boolean(error);

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            "block text-caption font-semibold mb-2",
            errored
              ? "text-error"
              : disabled
                ? "text-text-tertiary"
                : "text-text-secondary",
          )}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        disabled={disabled}
        className={cn(
          "w-full font-sans rounded-md px-3.5 py-3 text-[15px] outline-none",
          "border-[1.5px] transition-shadow duration-fast ease-out",
          "text-text-primary placeholder:text-text-tertiary",
          errored
            ? "border-error bg-error-bg"
            : disabled
              ? "border-border-subtle bg-bg-surface text-text-tertiary cursor-not-allowed"
              : "border-border-default bg-bg-elevated focus-visible:border-accent-default focus-visible:shadow-focus",
          className,
        )}
        {...rest}
      />
      {error ? (
        <div className="text-label text-error mt-1.5">{error}</div>
      ) : hint ? (
        <div className="text-label text-text-tertiary mt-1.5">{hint}</div>
      ) : null}
    </div>
  );
}

// ── Slider ──
type SliderProps = {
  label?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  format?: (v: number) => string;
  onChange: (value: number) => void;
  disabled?: boolean;
  minLabel?: string;
  maxLabel?: string;
};

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  format,
  onChange,
  disabled,
  minLabel,
  maxLabel,
}: SliderProps) {
  const pct = ((value - min) / (max - min)) * 100;
  const display = format ? format(value) : String(value);

  return (
    <div className="w-full">
      {(label || format) && (
        <div className="flex justify-between items-baseline mb-3.5">
          {label && (
            <label className="text-caption font-semibold text-text-secondary">
              {label}
            </label>
          )}
          <div className="font-mono text-[15px] font-medium text-text-primary">
            {display}
          </div>
        </div>
      )}

      <div className="relative h-1.5">
        {/* Rail */}
        <div className="absolute inset-0 bg-border-subtle rounded-full" />
        {/* Fill */}
        <div
          className={cn(
            "absolute left-0 top-0 h-full rounded-full",
            disabled ? "bg-border-default" : "bg-accent-default",
          )}
          style={{ width: `${pct}%` }}
        />
        {/* Native input for a11y + interactivity */}
        <input
          type="range"
          value={value}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          aria-label={label}
        />
        {/* Thumb */}
        <div
          className={cn(
            "absolute top-1/2 w-5 h-5 -translate-x-1/2 -translate-y-1/2",
            "bg-bg-elevated rounded-full shadow-sm pointer-events-none",
            "border-[2.5px]",
            disabled ? "border-border-default" : "border-accent-default",
          )}
          style={{ left: `${pct}%` }}
        />
      </div>

      {(minLabel || maxLabel) && (
        <div className="flex justify-between mt-2 font-mono text-label text-text-tertiary">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}
    </div>
  );
}
