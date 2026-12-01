import type { ChangeEvent } from "react";
import type { Unit } from "../types";

interface RadioOptionProps {
  id: string;
  name: string;
  value: Unit;
  label: string;
  checked: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

function RadioOption({
  id,
  name,
  value,
  label,
  checked,
  onChange,
}: RadioOptionProps) {
  return (
    <label
      htmlFor={id}
      className="flex items-center gap-4 text-preset-6 font-semibold cursor-pointer">
      <input
        type="radio"
        name={name}
        id={id}
        value={value}
        checked={checked}
        onChange={onChange}
        className="size-7.5 appearance-none bg-clip-content rounded-full border-2 border-grey-500 group-hover:not-checked:border-blue-500 bg-white checked:border-blue-100 checked:bg-blue-500 checked:inset-ring-6 inset-ring-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grey-500 transition-colors cursor-pointer"
      />
      {label}
    </label>
  );
}

export default RadioOption;
