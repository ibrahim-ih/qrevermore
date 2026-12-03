import type { ReactNode } from 'react';

interface ChoiceGroupProps<T extends string> {
  legend: string;
  name: string;
  value: T | null;
  options: ReadonlyArray<{ value: T; label: string; visual?: ReactNode }>;
  onChange: (value: T) => void;
  /** Grid of tiles (presets) instead of a row of chips. */
  tiles?: boolean;
  /** Keeps the legend for screen readers only (when a heading already says it). */
  hideLegend?: boolean;
}

/**
 * Radio buttons drawn as chips or tiles: arrow keys move between options and screen readers
 * announce the choice. The input covers its chip, so a click anywhere selects it.
 */
export function ChoiceGroup<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
  tiles = false,
  hideLegend = false,
}: ChoiceGroupProps<T>) {
  return (
    <fieldset>
      <legend className={hideLegend ? 'sr-only' : 'mb-2 text-sm font-medium'}>{legend}</legend>
      <div className={tiles ? 'grid grid-cols-4 gap-2' : 'flex flex-wrap gap-2'}>
        {options.map((option) => (
          <label key={option.value} className="relative">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer absolute inset-0 size-full cursor-pointer appearance-none opacity-0"
            />
            <span
              className={`flex cursor-pointer items-center justify-center gap-2 border border-zinc-300 bg-white text-sm font-medium transition-colors peer-checked:border-accent peer-checked:ring-2 peer-checked:ring-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:peer-checked:border-accent-on-dark dark:peer-checked:ring-accent-on-dark dark:hover:bg-zinc-800 ${
                tiles
                  ? 'flex-col rounded-(--radius-input) p-1.5 pb-1 text-xs'
                  : 'min-h-11 rounded-full px-4'
              }`}
            >
              {option.visual}
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
