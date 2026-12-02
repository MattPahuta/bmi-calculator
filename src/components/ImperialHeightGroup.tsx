function ImperialHeightGroup() {
  return (
    <fieldset className="space-y-2">
      <legend className="text-preset-7 text-grey-500">Height</legend>

      <div className="grid gap-4 grid-cols-2">
        {/* feet container */}
        <div className="p-6 flex items-center gap-1 outline -outline-offset-1 outline-grey-500 rounded-xl">
          <label htmlFor="feet" className="sr-only">
            Feet
          </label>
          <input
            type="number"
            inputMode="decimal"
            step="1"
            min="1"
            id="feet"
            placeholder="0"
            className="w-full min-h-7.5 border-0 text-preset-4 placeholder:text-preset-4 placeholder:text-grey-500 outline-0"
          />
          <span className="text-preset-4 text-blue-500">ft</span>
        </div>
        {/* inches container */}
        <div className="p-6 flex items-center gap-1 outline -outline-offset-1 outline-grey-500 rounded-xl">
          <label htmlFor="inches" className="sr-only">
            Inches
          </label>
          <input
            type="number"
            inputMode="decimal"
            step="0.25"
            min="0"
            id="inches"
            placeholder="0"
            className="w-full min-h-7.5 border-0 text-preset-4 placeholder:text-preset-4 placeholder:text-grey-500 outline-0"
          />
          <span className="text-preset-4 text-blue-500">in</span>
        </div>
      </div>
    </fieldset>
  );
}

export default ImperialHeightGroup;
