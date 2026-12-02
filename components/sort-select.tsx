"use client";

export function SortSelect({
  value,
  options,
  label,
}: {
  value: string;
  options: Array<{ value: string; label: string }>;
  label: string;
}) {
  return (
    <select
      className="select"
      name="sort"
      defaultValue={value}
      aria-label={label}
      onChange={(event) => event.currentTarget.form?.requestSubmit()}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
