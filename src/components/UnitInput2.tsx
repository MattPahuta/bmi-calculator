interface UnitInputProps {
  id: string;
  label: string;
  unitSuffix: "cm" | "kg" | "ft" | "in" | "lbs";
  isLabelVisible: boolean;
}

function UnitInput({ id, label, unitSuffix, isLabelVisible }: UnitInputProps) {
  return (
    <label
      htmlFor={id}
      className="group flex flex-col gap-2 cursor-pointer">
      {/* this span is either visible (cm,kg,lbs) or hidden (ft, in) */}
      <span className={`text-preset-7 text-grey-500 ${!isLabelVisible && 'sr-only'}`}>{label}</span>
      <div className="p-6 flex items-center justify-between gap-1 outline -outline-offset-1 outline-grey-500 rounded-xl focus-within:outline-0 focus-within:ring-2 focus-within:ring-blue-500 hover:outline-blue-500">
        <input
          type="text"
          inputMode="decimal"
          pattern="[0-9]*[.,]?[0-9]+"
          id={id}
          placeholder="0"
          className="min-w-0 min-h-7.5 border-0 text-preset-4 placeholder:text-grey-500 outline-0 group-hover:cursor-pointer"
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
