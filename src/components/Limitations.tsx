import { limitations } from "../data/limitations";
import LimitationCard from "./LimitationCard";
import patternLineRight from "../assets/images/pattern-curved-line-right.svg";

function Limitations() {
  return (
    <section className="pb-10">
      <div className="wrapper">
        <div className="grid gap-14 xl:gap-8 xl:grid-cols-12">
          <div className="space-y-8 text-center xl:text-left xl:col-span-6 xl:col-start-1 xl:row-start-1 xl:z-10">
            <h2 className="text-preset-3 text-blue-900">
              Limitations of BMI
            </h2>
            <p className="max-w-prose mx-auto text-preset-6 text-grey-500">
              Although BMI is often a practical indicator of healthy
              weight, it is not suited for every person. Specific
              groups should carefully consider their BMI outcomes, and
              in certain cases, the measurement may not be beneficial
              to use.
            </p>
          </div>
          <img
            src={patternLineRight}
            alt=""
            className="hidden xl:block xl:col-start-2 xl:col-span-2 xl:row-start-2 justify-self-end"
          />
          <ul className="flex gap-4 md:gap-y-6 flex-wrap justify-center xl:grid xl:gap-8  xl:grid-cols-subgrid xl:grid-rows-subgrid xl:col-span-12 xl:row-span-3 xl:col-start-1 xl:row-start-1 xl:*:col-span-4 xl:*:nth-1:col-start-8 xl:*:nth-2:col-start-5 xl:*:nth-4:col-start-3">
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
