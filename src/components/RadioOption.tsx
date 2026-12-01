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
    <div className="flex items-center gap-4 group">
      <input
        type="radio"
        name={name}
        id={id}
        value={value}
        checked={checked}
        onChange={onChange}
        className="relative size-7.5 appearance-none bg-clip-content p-1.5 cursor-pointer rounded-full border-2 border-grey-500 group-hover:not-checked:border-blue-500 bg-white checked:border-blue-100 checked:bg-blue-500 checked:shadow-[inset_0_0_0_6px_#e1ecfe] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-grey-500 transition-colors"
      />
      <label
        htmlFor={id}
        className="text-preset-6 font-semibold hover:cursor-pointer">
        {label}
      </label>
    </div>
  );
}

export default RadioOption;
