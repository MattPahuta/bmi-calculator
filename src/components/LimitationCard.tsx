import type { InfoItem } from "../types";

function LimitationCard({ icon, title, description }: InfoItem) {
  return (
    <li className="space-y-4 p-6 md:p-8 sm:basis-75 max-w-91.5 sm:grow md:shrink bg-white rounded-2xl shadow-brand">
      <div className="flex gap-4 items-center">
        <img src={icon} alt="" className="size-8" />
        <h3 className="text-preset-5 text-blue-900">{title}</h3>
      </div>
      <p className="text-preset-6 text-grey-500">{description}</p>
    </li>
  );
}

export default LimitationCard;
