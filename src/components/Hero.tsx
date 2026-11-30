import logo from "../assets/images/logo.svg";
import BmiCalculator from "./BmiCalculator";

/**
 * Dev Notes:
 * - temp mb class for layout clarity
 * - xl:w-[clamp(0px, calc(50vw_+_200px), 100vw)]
 * - xl:w-[clamp(0px, calc(50vw + 200px), 100vw)]
 */

function Hero() {
  return (
    <section className="relative isolate mb-100">
      {/* BG gradient container */}

      <div className="absolute left-0 top-0 -z-1 w-full h-162.5 rounded-b-brand bg-linear-to-r from-gradient-start/0 to-gradient-end xl:w-[calc(50vw+225px)] xl:h-185"></div>
      <div className="wrapper pt-8 xl:pt-22">
        {/* intro text */}
        <img
          src={logo}
          alt=""
          className="size-9 mx-auto xl:mx-0 xl:size-16 mb-8 xl:mb-6"
        />
        {/* grid container for intro text box, form box */}
        <div className="grid gap-8 md:gap-10 xl:grid-cols-2 xl:gap-8">
          <div className="pt-8 xl:py-18 text-center xl:text-left flex flex-col items-center xl:items-start">
            <h1 className="mb-6 xl:mb-8 max-w-[11ch] text-preset-2 xl:text-preset-1 text-blue-900">
              Body Mass Index Calculator
            </h1>
            <p className="max-w-prose xl:max-w-116.5 text-grey-500">
              Better understand your weight in relation to your height
              using our body mass index (BMI) calculator. While BMI is
              not the sole determinant of a healthy weight, it offers
              a valuable starting point to evaluate your overall
              health and well-being.
            </p>
          </div>
          {/* form & result wrapper - white bg, rounded */}
          <BmiCalculator />
        </div>
      </div>
    </section>
  );
}

export default Hero;
