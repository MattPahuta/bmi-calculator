import { useState } from "react";
import RadioOption from "./RadioOption";
import ImperialHeightGroup from "./ImperialHeightGroup";
import UnitInput from "./UnitInput";
import UnitInput2 from "./UnitInput2";
import BmiResult from "./BmiResult";
import type { Unit, BmiInfo } from "../types";

function BmiCalculator() {
  const [selectedUnit, setSelectedUnit] = useState<Unit>("imperial");

  const sampleBmiInfo: BmiInfo = {
    bmi: 22.0,
    classification: "healthy",
    range: {
      min: 132,
      max: 178,
    },
  };

  return (
    <div className="max-w-172 mx-auto p-6 bg-white rounded-2xl shadow-brand">
      <h2 id="formTitle" className="mb-6 text-preset-4">
        Enter your details below
      </h2>
      <form
        aria-labelledby="formTitle"
        className="space-y-6 mb-6 md:mb-8">
        <fieldset>
          <legend className="sr-only">
            Select metric or imperial units
          </legend>
          <div className="flex flex-wrap items-center gap-6">
            <RadioOption
              id="metric"
              name="units"
              value="metric"
              label="Metric"
              checked={selectedUnit === "metric"}
              onSelect={setSelectedUnit}
            />
            <RadioOption
              id="imperial"
              name="units"
              value="imperial"
              label="Imperial"
              checked={selectedUnit === "imperial"}
              onSelect={setSelectedUnit}
            />
          </div>
        </fieldset>
        {/* metric units */}
        {selectedUnit === "metric" && (
          <div className="">
            <div className="">
              <label htmlFor="metricCm">Height</label>
              <input
                type="number"
                inputMode="decimal"
                step="0.25"
                id="metricCm"
              />
              <span className="">cm</span>
            </div>
            <div className="">
              <label htmlFor="metricKg">Weight</label>
              <input
                type="number"
                inputMode="decimal"
                step="any"
                id="metricKg"
              />
              <span className="">kg</span>
            </div>
          </div>
        )}
        {/* imperial units */}
        {selectedUnit === "imperial" && (
          <div className="grid gap-4 grid-cols-2">
            <ImperialHeightGroup />
            {/* imperial weight */}
            <div className="col-span-2 md:col-span-1">
              <UnitInput2
                id="weight"
                label="Weight"
                unitSuffix="lbs"
                isLabelVisible={true}
              />
            </div>
          </div>
        )}
      </form>
      {/* Result */}
      <BmiResult result={sampleBmiInfo} />
    </div>
  );
}

export default BmiCalculator;
