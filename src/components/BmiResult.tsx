import type { BmiInfo, Classification, Unit } from "../types";

interface BmiResultProps {
  selectedUnit: Unit;
  result: BmiInfo | null;
}

const bmiStatement: Record<Classification, string> = {
  underweight: "you're underweight",
  healthy: "you're a healthy weight",
  overweight: "you're overweight",
  obese: "you're obese",
};

function BmiResult({ selectedUnit, result }: BmiResultProps) {
  const displayedUnit = selectedUnit === "imperial" ? "lbs" : "kg";

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="p-8 min-h-37.5 bg-blue-500 text-white rounded-2xl md:rounded-r-[4.688rem]">
      {!result ? (
        <>
          <h3 className="mb-6 md:mb-4 text-preset-4">Welcome!</h3>
          <p className="text-preset-7">
            Enter your height and weight and you'll see your BMI
            result here
          </p>
        </>
      ) : (
        <div className="grid gap-6 items-center md:grid-cols-2 md:gap-0">
          <div>
            <h3 className="text-preset-6 font-semibold">
              Your BMI is...
            </h3>
            <output className="text-preset-2">
              {result.bmi.toFixed(1)}
            </output>
          </div>
          <div>
            <p>
              Your BMI suggests {bmiStatement[result.classification]}.
              Your ideal weight is between{" "}
              <strong>
                {result.range.min.toFixed(1)}
                {displayedUnit}
              </strong>{" "}
              and{" "}
              <strong>
                {result.range.max.toFixed(1)}
                {displayedUnit}
              </strong>
              .
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default BmiResult;
