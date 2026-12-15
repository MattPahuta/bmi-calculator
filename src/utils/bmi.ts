import type { Classification, Range } from "../types";

const CENTIMETERS_PER_INCH = 2.54;
const KILOGRAMS_PER_POUND = 0.45359237;
const INCHES_PER_FOOT = 12;
const MIN_IDEAL_BMI = 18.5;
const MAX_IDEAL_BMI = 24.9;
const OBESITY_BMI = 30;

// Feet and inches to centimeters
export function feetInchesToCm(feet: number, inches: number) {
  const totalInches = feet * INCHES_PER_FOOT + inches;
  const cm = totalInches * CENTIMETERS_PER_INCH;
  return cm;
}

// Pounds to kilograms
export function poundsToKg(pounds: number) {
  const kg = pounds * KILOGRAMS_PER_POUND;
  return kg;
}

// Kilograms to pounds
export function kgToPounds(kg: number) {
  const pounds = kg / KILOGRAMS_PER_POUND;
  return pounds;
}

// Calculate BMI
export function calculateBMI(
  weightKg: number,
  heightCm: number,
): number {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
}

// Classify BMI
export function classifyBMI(bmi: number): Classification {
  let classification: Classification;

  if (bmi < MIN_IDEAL_BMI) {
    classification = "underweight";
  } else if (bmi <= MAX_IDEAL_BMI) {
    classification = "healthy";
  } else if (bmi < OBESITY_BMI) {
    classification = "overweight";
  } else {
    classification = "obese";
  }

  return classification;
}

// calculate ideal weight range based on height and healthy BMI range
export function calculateIdealWeightRange(heightCm: number): Range {
  const heightM = heightCm / 100;
  const min = MIN_IDEAL_BMI * (heightM * heightM);
  const max = MAX_IDEAL_BMI * (heightM * heightM);
  return { min, max };
}
