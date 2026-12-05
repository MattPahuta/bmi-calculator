import UnitInput from "./UnitInput";

function ImperialHeightGroup() {
  return (
    <fieldset className="space-y-2 col-span-2">
      <legend className="text-preset-7 text-grey-500">Height</legend>
      <div className="grid gap-4 grid-cols-2">
        <UnitInput
          id="feet"
          label="feet"
          unitSuffix="ft"
          isLabelVisible={false}
        />
        <UnitInput
          id="inches"
          label="inches"
          unitSuffix="in"
          isLabelVisible={false}
        />
      </div>
    </fieldset>
  );
}

export default ImperialHeightGroup;
