import logo from "../assets/images/logo.svg";
import BmiCalculator from "./BmiCalculator";

/**
 * Dev Notes:
 * - temp mb class for layout clarity
 */

function Hero() {
  return (
    <section className="relative isolate mb-100">
      {/* BG gradient container */}

      <div className="absolute inset-x-0 top-0 -z-1 w-full h-162.5 rounded-b-brand bg-linear-to-r from-gradient-start/0 to-gradient-end xl:w-[66vw] xl:h-185"></div>
      <div className="wrapper">
        {/* intro text */}
        <div className="mb-8 pt-8 text-center">
          <img src={logo} alt="" className="size-9 mb-8 mx-auto" />
          <h1 className="mb-6 text-preset-2 xl:text-preset-1 text-blue-900">
            Body Mass Index Calculator
          </h1>
          <p className="text-grey-500">
            Better understand your weight in relation to your height
            using our body mass index (BMI) calculator. While BMI is
            not the sole determinant of a healthy weight, it offers a
            valuable starting point to evaluate your overall health
            and well-being.
          </p>
        </div>
        {/* form & result wrapper - white bg, rounded */}
        <BmiCalculator />
      </div>
    </section>
  );
}

export default Hero;
