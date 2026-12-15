import type { UnitSuffix } from "../types";

interface UnitInputProps {
  id: string;
  label: string;
  labelDescriptor?: string;
  unitSuffix: UnitSuffix;
  isLabelVisible?: boolean;
  value?: string;
  onChange?: (value: string) => void;
}

function UnitInput({
  id,
  label,
  labelDescriptor,
  unitSuffix,
  isLabelVisible = true,
  value = "",
  onChange
}: UnitInputProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      {/* this span text is either visible (cm,kg,lbs) or hidden (ft, in) */}
      <span
        className={`text-preset-7 text-grey-500 ${!isLabelVisible ? "sr-only" : ""}`}>
        {label}
      </span>{" "}
      <span className="sr-only">{labelDescriptor}</span>
      <div className="p-6 flex items-center justify-between gap-1 outline -outline-offset-1 outline-grey-500 rounded-xl focus-within:outline-2 focus-within:outline-blue-500 hover:outline-blue-500">
        <input
          type="text"
          inputMode="decimal"
          id={id}
          placeholder="0"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className="min-w-0 min-h-7.5 border-0 text-preset-4 placeholder:text-grey-500 outline-0"
        />
        <span
          aria-hidden="true"
          className="text-preset-4 text-blue-500">
          {unitSuffix}
        </span>
      </div>
    </label>
  );
}

export default UnitInput;
