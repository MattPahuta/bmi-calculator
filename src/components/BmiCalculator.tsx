import { useState } from "react";
import BmiResult from "./BmiResult";
import type { Unit, BmiInfo } from "../types";

/**
 * Native radios with fieldset/legend — arrow keys work natively.
 * Tailwind v4 equivalent:
 *
 * <fieldset>
 *   <legend>Size</legend>
 *   <input type="radio" name="size" id="size-s" value="small" checked
 *     class="relative size-[18px] appearance-none cursor-pointer rounded-full border-2 border-[#94a3b8] bg-white checked:border-[#2563eb] checked:after:absolute checked:after:top-[3px] checked:after:left-[3px] checked:after:size-[8px] checked:after:rounded-full checked:after:bg-[#2563eb] checked:after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]" />
 *   <label for="size-s">Small</label>
 *
 *   <input type="radio" name="size" id="size-m" value="medium"
 *     class="relative size-[18px] appearance-none cursor-pointer rounded-full border-2 border-[#94a3b8] bg-white checked:border-[#2563eb] checked:after:absolute checked:after:top-[3px] checked:after:left-[3px] checked:after:size-[8px] checked:after:rounded-full checked:after:bg-[#2563eb] checked:after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]" />
 *   <label for="size-m">Medium</label>
 *
 *   <input type="radio" name="size" id="size-l" value="large"
 *     class="relative size-[18px] appearance-none cursor-pointer rounded-full border-2 border-[#94a3b8] bg-white checked:border-[#2563eb] checked:after:absolute checked:after:top-[3px] checked:after:left-[3px] checked:after:size-[8px] checked:after:rounded-full checked:after:bg-[#2563eb] checked:after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]" />
 *   <label for="size-l">Large</label>
 * </fieldset>
 */

function BmiCalculator() {
  const [selectedUnit, setSelectedUnit] = useState<Unit>("metric");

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
      <form aria-labelledby="formTitle" className="space-y-6">
        <fieldset>
          <legend className="sr-only">
            Select metric or imperial units
          </legend>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <input
                type="radio"
                name="units"
                id="metric"
                value="metric"
                checked={selectedUnit === "metric"}
                onChange={() => setSelectedUnit("metric")}
                className="relative size-7.5 appearance-none cursor-pointer rounded-full border-2 border-grey-500 hover:border-blue-500 bg-white checked:border-blue-100 checked:bg-blue-100 checked:after:absolute checked:after:top-1.5 checked:after:left-1.5 checked:after:size-3.75 checked:after:rounded-full checked:after:bg-blue-500 checked:after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
              />
              <label
                htmlFor="metric"
                className="text-preset-6 font-semibold">
                Metric
              </label>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="radio"
                name="units"
                id="imperial"
                value="imperial"
                checked={selectedUnit === "imperial"}
                onChange={() => setSelectedUnit("imperial")}
                className="relative size-7.5 appearance-none cursor-pointer rounded-full border-2 border-grey-500 hover:border-blue-500 bg-white checked:border-blue-100 checked:bg-blue-100 checked:after:absolute checked:after:top-1.5 checked:after:left-1.5 checked:after:size-3.75 checked:after:rounded-full checked:after:bg-blue-500 checked:after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
              />
              <label
                htmlFor="imperial"
                className="text-preset-6 font-semibold hover:cursor-pointer">
                Imperial
              </label>
            </div>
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
          <div className="">
            <fieldset className="">
              <legend>Height</legend>
              <div className="">
                <label htmlFor="imperialFeet" className="sr-only">
                  Feet
                </label>
                <input
                  type="number"
                  inputMode="decimal"
                  step="1"
                  id="imperialFeet"
                />
                <span className="">ft</span>
              </div>
              <div className="">
                <label htmlFor="imperialInches" className="sr-only">
                  Inches
                </label>
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.25"
                  id="imperialInches"
                />
                <span className="">in</span>
              </div>
            </fieldset>
            <div className="">
              <label htmlFor="imperialLbs" className="">
                Weight
              </label>
              <input
                type="number"
                inputMode="decimal"
                step="0.1"
                id="imperialLbs"
              />
              <span className="">lbs</span>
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
