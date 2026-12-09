import { tips } from "../data/tips";
import TipCard from "./TipCard";

function Tips() {
  return (
    <div className="bg-linear-to-r from-gradient-start/0 to-blue-100/50 lg:rounded-brand xl:py-20">
      <div className="wrapper py-12 px-6 md:px-10 ">
        <ul className="grid gap-10 xl:gap-8 xl:grid-cols-3">
          {tips.map((tip) => (
            <TipCard key={tip.title} {...tip} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Tips;
