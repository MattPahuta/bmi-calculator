import { tips } from "../data/tips";
import TipCard from "./TipCard";

function Tips() {
  return (
    <div className="relative isolate">
      {/* gradient wrapper */}
      <div className="absolute top-0 bottom-0 left-0 right-0 xl:right-10 -z-1 h-full bg-linear-to-r from-gradient-start/0 to-blue-100/50 xl:rounded-brand"></div>

      {/* content wrapper */}
      <div className="wrapper py-12 xl:py-24">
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
