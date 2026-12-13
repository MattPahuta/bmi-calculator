import { limitations } from "../data/limitations";
import LimitationCard from "./LimitationCard";
// import patternLineRight from "../assets/images/pattern-curved-line-right.svg";

function Limitations() {
  return (
    <section className="pb-10">
      <div className="wrapper">
        {/* grid container */}
        <div className="grid gap-14">
          <div className="space-y-8 text-center xl:text-left">
            <h2 className="text-preset-3 text-blue-900">Limitations of BMI</h2>
            <p className="text-preset-6 text-gray-500">
              Although BMI is often a practical indicator of healthy
              weight, it is not suited for every person. Specific
              groups should carefully consider their BMI outcomes, and
              in certain cases, the measurement may not be beneficial
              to use.
            </p>
          </div>
          {/* limitations list sub grid */}
          <ul className="flex gap-4 flex-wrap justify-center">
            {limitations.map((limitation) => (
              <LimitationCard
                key={limitation.title}
                {...limitation}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Limitations;
