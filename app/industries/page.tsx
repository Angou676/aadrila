import React from "react";
import Image from "next/image";
import dotGroupTop from "@/assets/images/dot-group-top.svg";
import dotGroupBottom from "@/assets/images/dot-group-bottom.svg";
import healthCareIcon from "@/assets/images/healthcare_Icon.svg";
import combinedShapeCircle from "@/assets/images/combined-Shape-circle.svg";

const Card: React.FC<{
  title: string;
  description: string;
  icon: string;
  className?: string;
}> = ({ title, description, icon, className = "" }) => (
  <div
    className={
      "bg-white rounded-2xl w-64 p-6 text-center shadow-[0_20px_40px_rgba(13,30,66,0.12)] border border-[rgba(0,0,0,0.03)] " +
      className
    }
  >
    <div className="flex justify-center mb-4">
      <div className="w-14 h-14 flex items-center justify-center">
        <Image src={icon} alt={`${title} icon`} width={56} height={56} />
      </div>
    </div>
    <h3 className="text-lg font-semibold mb-2 text-gray-900">{title}</h3>
    <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
  </div>
);

export default function Industries() {
  return (
    <section className="relative mt-10 min-h-[640px]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative">
          {/* Visual area */}
          <div className="relative w-full h-[640px]">
            {/* RING wrapper:
                - mobile/tablet: centered smaller ring
                - md+: original left offset, larger ring
            */}
            <div
              className="
                absolute
                left-1/2 transform -translate-x-1/2
                md:-left-28 md:transform-none
                top-6
                w-[360px] h-[360px]
                md:w-[660px] md:h-[660px]
              "
            >
              {/* Ring (fills wrapper) */}
              <div className="absolute inset-0 pointer-events-none -z-20">
                <Image
                  src={combinedShapeCircle}
                  alt="decorative ring"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Heading inside top-center of ring (scales responsively) */}
              <div className="  absolute left-1/2 transform -translate-x-1/2 md:top-8 top-6 z-30 w-[300px] md:w-[520px] text-start lg:pl-12  sm:pl-2">
                <p className="bg-gradient-to-r from-[#CD6028] from-[11%] to-[#3E6EB4] to-[100%] bg-clip-text text-transparent font-medium mb-1 text-sm md:text-base">
                  AI-driven innovation for growth.
                </p>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900">
                  Industries We Empower
                </h2>
              </div>

              {/* Insurance: bottom-center of the ring wrapper on md+, flows on small */}
              <div
                className="
                  mt-6
                  md:absolute md:left-1/2 md:transform md:-translate-x-1/2 md:bottom-8 md:mt-0
                  z-30
                "
              >
                <Card
                  title="Insurance"
                  description="Automate claims processing with accurate document validation."
                  icon={healthCareIcon}
                />
              </div>
            </div>

            {/* Lending: centers in visual area on md+, stacks & centers on small */}
            <div
              className="
                mx-auto mt-6
                md:absolute md:left-1/2 md:top-[60%] md:transform md:-translate-x-1/2 md:-translate-y-1/2 md:mt-0
                z-30
              "
            >
              <Card
                title="Lending"
                description="Ensure faster loan approvals with fraud detection and instant verification."
                icon={healthCareIcon}
              />
            </div>

            {/* Healthcare: top-right on md+, stacks on small */}
            <div className="mx-auto mt-6 md:mx-0 md:mt-0 md:absolute md:right-16 md:top-16 z-30">
              <Card
                title="Healthcare"
                description="Streamline patient record management and ensure compliance with HIPAA standards."
                icon={healthCareIcon}
              />
            </div>

            {/* Decorative dots: hide on small/tablet to avoid overlap, show only on md+ */}
            <div className="hidden md:block pointer-events-none absolute z-10 right-[15%] top-[5rem]  -translate-x-1/2">
              <Image
                src={dotGroupTop}
                alt="dots top"
                width={165}
                height={106}
              />
            </div>

            <div className="hidden md:block pointer-events-none absolute z-10 right-[6%] bottom-[0.75rem]">
              <Image
                src={dotGroupBottom}
                alt="dots bottom"
                width={165}
                height={106}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
