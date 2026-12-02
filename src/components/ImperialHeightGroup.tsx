function ImperialHeightGroup() {
  return (
    <fieldset className="space-y-2">
      <legend className="text-preset-7 text-grey-500">Height</legend>

      <div className="grid gap-4 grid-cols-2">
        {/* feet container */}
        <label
          htmlFor="feet"
          className="p-6 flex items-center gap-1 outline -outline-offset-1 outline-grey-500 rounded-xl focus-within:outline-0 focus-within:ring-2 focus-within:ring-blue-500 hover:outline-blue-500 cursor-pointer">
          <span className="sr-only">Feet</span>
          <input
            type="number"
            inputMode="decimal"
            step="1"
            min="1"
            id="feet"
            placeholder="0"
            className="min-w-0 min-h-7.5 border-0 text-preset-4 placeholder:text-preset-4 placeholder:text-grey-500 outline-0"
          />
          <span className="text-preset-4 text-blue-500">ft</span>
        </label>
        {/* inches container */}
        <label
          htmlFor="inches"
          className="p-6 flex items-center gap-1 outline -outline-offset-1 outline-grey-500 rounded-xl focus-within:outline-0 focus-within:ring-2 focus-within:ring-blue-500 hover:outline-blue-500 cursor-pointer">
          <span className="sr-only">Inches</span>
          <input
            type="number"
            inputMode="decimal"
            step="0.25"
            min="0"
            id="inches"
            placeholder="0"
            className="min-w-0 min-h-7.5 border-0 text-preset-4 placeholder:text-preset-4 placeholder:text-grey-500 outline-0"
          />
          <span className="text-preset-4 text-blue-500">in</span>
        </label>
      </div>
    </fieldset>
  );
}

export default ImperialHeightGroup;
