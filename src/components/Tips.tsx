import { tips } from "../data/tips";
import TipCard from "./TipCard";

function Tips() {
  return (
    <div className="py-12 px-6 bg-linear-to-r from-gradient-start/0 to-blue-100/50">
      <ul className="grid gap-10 xl:gap-8">
        {tips.map((tip) => (
          <TipCard key={tip.title} {...tip} />
        ))}
      </ul>
    </div>
  );
}

export default Tips;
