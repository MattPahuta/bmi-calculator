import patternLineLeft from "../assets/images/pattern-curved-line-left.svg";
import manEatingImg from "../assets/images/image-man-eating.webp";
import Tips from "./Tips";

function ResultMeaning() {
  return (
    <section className="space-y-12 md:space-y-20">
      <div className="wrapper">
        <div className="grid gap-12 items-center justify-items-center md:gap-10 md:grid-cols-[1fr_1fr] xl:grid-cols-[564px_1fr] xl:gap-32">
          <div className="-mx-6 md:mx-0 md:min-w-108.75 md:-ml-30 xl:w-141 xl:ml-0">
            <img
              src={manEatingImg}
              alt=""
              width={1128}
              height={1066}
              className="w-full"
            />
          </div>

          <div className="xl:pb-14">
            <img
              src={patternLineLeft}
              alt=""
              className="hidden xl:block ml-auto mr-8 mb-6"
            />
            <h2 className="mb-8 text-preset-3 xl:text-preset-2 text-blue-900">
              What your BMI result means
            </h2>
            <p className="max-w-prose text-preset-6 text-grey-500">
              A BMI range of 18.5 to 24.9 is considered a 'healthy
              weight.' Maintaining a healthy weight may lower your
              chances of experiencing health issues later on, such as
              obesity and type 2 diabetes. Aim for a nutritious diet
              with reduced fat and sugar content, incorporating ample
              fruits and vegetables. Additionally, strive for regular
              physical activity, ideally about 30 minutes daily for
              five days a week.
            </p>
          </div>
        </div>
      </div>
      <Tips />
    </section>
  );
}

export default ResultMeaning;
