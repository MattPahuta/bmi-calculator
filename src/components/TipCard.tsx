import type { InfoItem } from "../types";

function TipCard({ icon, title, description }: InfoItem) {
  return (
    <li className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-10 xl:gap-12 xl:flex-col xl:items-start">
      <img src={icon} alt="" className="size-16" />
      <div className="max-w-prose">
        <h3 className="mb-6 text-preset-4 text-blue-900">{title}</h3>
        <p className="text-preset-6 text-grey-500">{description}</p>
      </div>
    </li>
  );
}

export default TipCard;
