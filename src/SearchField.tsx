"use client";

import type { ComponentProps } from "react";

export type SearchFieldProps = Omit<ComponentProps<"input">, "type"> & {
  /** Nome acessível do campo. */
  label?: string;
  onValueChange?: (value: string) => void;
};

export function SearchField({
  label = "Buscar",
  onValueChange,
  onChange,
  placeholder = label,
  className = "",
  ...props
}: SearchFieldProps) {
  return (
    <input
      {...props}
      type="search"
      aria-label={label}
      placeholder={placeholder}
      onChange={(event) => {
        onChange?.(event);
        onValueChange?.(event.target.value);
      }}
      className={`w-full rounded-card border border-line bg-surface px-4 py-2 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-focus ${className}`}
    />
  );
}
