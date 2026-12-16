import type { Unit } from "../types";

interface RadioOptionProps {
  id: string;
  name: string;
  value: Unit;
  label: string;
  checked: boolean;
  onSelect: (unit: Unit) => void;
}

function RadioOption({
  id,
  name,
  value,
  label,
  checked,
  onSelect,
}: RadioOptionProps) {
  return (
    <label
      htmlFor={id}
      className="group flex items-center gap-4 text-preset-6 font-semibold cursor-pointer">
      <input
        type="radio"
        name={name}
        id={id}
        value={value}
        checked={checked}
        onChange={() => onSelect(value)}
        className="size-7.5 appearance-none rounded-full outline-2 outline-grey-500 group-hover:not-checked:outline-blue-500 bg-white checked:outline-blue-100 checked:bg-blue-500 checked:inset-ring-6 inset-ring-blue-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-grey-500 transition-colors cursor-pointer"
      />
      {label}
    </label>
  );
}

export default RadioOption;
