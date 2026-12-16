import {
  feetInchesToCm,
  poundsToKg,
  kgToPounds,
  calculateBMI,
  classifyBMI,
  calculateIdealWeightRange,
} from "./bmi";
import { parseTypedNumber } from "./helpers";

import type {
  BmiInfo,
  MetricUnitValues,
  ImperialUnitValues,
  Unit,
} from "../types";

export default function getResult(
  unitType: Unit,
  metricValues: MetricUnitValues,
  imperialValues: ImperialUnitValues,
): BmiInfo | null {
  let heightCm: number;
  let weightKg: number;

  if (unitType === "metric") {
    const cm = parseTypedNumber(metricValues.height);
    const kg = parseTypedNumber(metricValues.weight);

    if (cm === null || kg === null) return null;
    heightCm = cm;
    weightKg = kg;
  } else {
    const feet = parseTypedNumber(imperialValues.heightFeet);
    const inches = parseTypedNumber(imperialValues.heightInches);
    const pounds = parseTypedNumber(imperialValues.weightPounds);

    if (feet === null || pounds === null || inches === null)
      return null;

    heightCm = feetInchesToCm(feet, inches);
    weightKg = poundsToKg(pounds);
  }

  if (heightCm <= 0 || weightKg <= 0) return null;

  const bmi = calculateBMI(weightKg, heightCm);
  const classification = classifyBMI(bmi);
  const rangeKg = calculateIdealWeightRange(heightCm);

  if (unitType === "imperial") {
    const rangeLbs = {
      min: kgToPounds(rangeKg.min),
      max: kgToPounds(rangeKg.max),
    };
    return { bmi, classification, range: rangeLbs };
  }

  return { bmi, classification, range: rangeKg };
}
