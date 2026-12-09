// import patternLineLeft from "../assets/images/pattern-curved-line-left.svg"
import manEatingImg from "../assets/images/image-man-eating.webp";
import Tips from "./Tips";

function ResultMeaning() {
  return (
    <section className="">
      <div className="md:wrapper space-y-12">
        <div className="grid gap-12 md:grid-cols-2 items-center">
          {/* img container */}
          <div className="relative">
            {/* decorative only image */}
            <img src={manEatingImg} alt="" className="" />
          </div>
          <div className="px-6 md:px-0">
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
