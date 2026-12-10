// import patternLineLeft from "../assets/images/pattern-curved-line-left.svg"
import manEatingImg from "../assets/images/image-man-eating.webp";
import Tips from "./Tips";

function ResultMeaning() {
  return (
    <section className="">
      <div className="wrapper space-y-12">
        <div className="grid gap-12 items-center md:gap-10 md:grid-cols-[1fr_1fr] xl:gap-20">
          <div className="-mx-6 md:mx-0 md:min-w-[435px] md:-ml-[120px] lg:ml-0">
            {/* decorative only image */}
            <img
              src={manEatingImg}
              alt=""
              className="md:max-w-full md:w-[435px] xl:w-[564px]"
            />
          </div>

          <div className="">
            <h2 className="mb-8 text-preset-3">
              What your BMI result means
            </h2>
            <p className="text-preset-6 text-grey-500">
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
