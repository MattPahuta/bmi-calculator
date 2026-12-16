import { useState } from "react";
import RadioOption from "./RadioOption";
import UnitInput from "./UnitInput";
import BmiResult from "./BmiResult";
import type {
  Unit,
  MetricUnitValues,
  ImperialUnitValues,
} from "../types";
import getResult from "../utils/getResult";

function BmiCalculator() {
  const [selectedUnit, setSelectedUnit] = useState<Unit>("imperial");
  const [metricValues, setMetricValues] = useState<MetricUnitValues>({
    height: "",
    weight: "",
  });
  const [imperialValues, setImperialValues] =
    useState<ImperialUnitValues>({
      heightFeet: "",
      heightInches: "",
      weightPounds: "",
    });

  // const sampleBmiInfo: BmiInfo = {
  //   bmi: 22.0,
  //   classification: "healthy",
  //   range: {
  //     min: 132,
  //     max: 178,
  //   },
  // };

  const result = getResult(
    selectedUnit,
    metricValues,
    imperialValues,
  );

  console.log(result);

  return (
    <div className="max-w-172 mx-auto p-6 md:p-8 bg-white rounded-2xl shadow-brand">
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
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
            <UnitInput
              id="metricHeight"
              label="Height"
              labelDescriptor="(centimeters)"
              unitSuffix="cm"
              value={metricValues.height}
              onChange={(value) =>
                setMetricValues({ ...metricValues, height: value })
              }
            />
            <UnitInput
              id="metricWeight"
              label="Weight"
              labelDescriptor="(kilograms)"
              unitSuffix="kg"
              value={metricValues.weight}
              onChange={(value) =>
                setMetricValues({ ...metricValues, weight: value })
              }
            />
          </div>
        )}
        {/* imperial units */}
        {selectedUnit === "imperial" && (
          <div className="grid gap-4 grid-cols-2">
            <fieldset className="space-y-2 col-span-2">
              <legend className="text-preset-7 text-grey-500">
                Height
              </legend>
              <div className="grid gap-4 grid-cols-2">
                <UnitInput
                  id="feet"
                  label="feet"
                  unitSuffix="ft"
                  isLabelVisible={false}
                  value={imperialValues.heightFeet}
                  onChange={(value) =>
                    setImperialValues({
                      ...imperialValues,
                      heightFeet: value,
                    })
                  }
                />
                <UnitInput
                  id="inches"
                  label="inches"
                  unitSuffix="in"
                  isLabelVisible={false}
                  value={imperialValues.heightInches}
                  onChange={(value) =>
                    setImperialValues({
                      ...imperialValues,
                      heightInches: value,
                    })
                  }
                />
              </div>
            </fieldset>
            {/* imperial weight */}
            <div className="col-span-2 md:col-span-1">
              <UnitInput
                id="imperialWeight"
                label="Weight"
                labelDescriptor="(pounds)"
                unitSuffix="lbs"
                value={imperialValues.weightPounds}
                onChange={(value) =>
                  setImperialValues({
                    ...imperialValues,
                    weightPounds: value,
                  })
                }
              />
            </div>
          </div>
        )}
      </form>
      {/* Result */}
      <BmiResult selectedUnit={selectedUnit} result={null} />
    </div>
  );
}

export default BmiCalculator;
