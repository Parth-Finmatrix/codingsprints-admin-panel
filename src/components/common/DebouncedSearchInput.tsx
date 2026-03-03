"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";

interface DebouncedSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  delay?: number;
  placeholder?: string;
  setPage?: React.Dispatch<React.SetStateAction<number>>;
}

export const DebouncedSearchInput = ({
  value,
  onChange,
  delay = 1000,
  placeholder = "Search...",
  setPage,
}: DebouncedSearchInputProps) => {
  const [localValue, setLocalValue] = React.useState(value);

  React.useEffect(() => {
    setLocalValue(value);
  }, [value]);

  React.useEffect(() => {
    const handler = setTimeout(() => {
      onChange(localValue);
      setPage?.(1);
    }, delay);

    return () => clearTimeout(handler);
  }, [localValue, delay]);

  return (
    <Input
      placeholder={placeholder}
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}
    />
  );
};
