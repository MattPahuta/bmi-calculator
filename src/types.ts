export type Unit = "metric" | "imperial";

export type UnitSuffix = "cm" | "kg" | "ft" | "in" | "lbs";

export interface InfoItem {
  icon: string;
  title: string;
  description: string;
}

export type Classification = "underweight" | "healthy" | "overweight" | "obese";

export interface Range {
  min: number;
  max: number; 
}

export interface BmiInfo {
  bmi: number;
  classification: Classification;
  range: Range;
}

export interface MetricUnitValues {
  height: string;
  weight: string;
}

export interface ImperialUnitValues {
  heightFeet: string;
  heightInches: string;
  weightPounds: string;
}

