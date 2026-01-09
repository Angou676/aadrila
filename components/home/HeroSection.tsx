import Link from "next/link";
import Image from "next/image";
import bgSrc from "@/assets/images/abstract-blue-background.svg";
import heroSrc from "@/assets/images/landing-img.svg";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden  pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Full-bleed abstract background */}
      <div className="absolute inset-0 -z-20 pointer-events-none">
        <div className="relative w-full h-full">
          <Image
            src={bgSrc}
            alt="abstract blue background"
            fill
            className="object-cover opacity-95"
            priority
          />
        </div>
      </div>

      {/* subtle bottom fog */}
      <div className="absolute -bottom-28 left-0 w-96 h-96 rounded-full bg-white/40 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Headline + copy + CTAs */}
          <div className="py-8 lg:py-12">
            <h1 className="relative z-10 text-4xl flex flex-col sm:text-5xl lg:text-6xl lg:w-[650px] font-bold leading-tight tracking-tight text-foreground mb-4">
              <span className="bg-gradient-to-r from-[#CD6028] from-[11%] to-[#3E6EB4] to-[100%] bg-clip-text text-transparent">AI-Powered</span>
              <span className="mt-4 leading-[70px]">
                Document Automation
                <br />& Fraud Detection
              </span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Enhance security, accuracy, and efficiency with our cutting-edge
              AI solutions for seamless document processing and fraud
              prevention.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/demo"
                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-blue-500 text-primary-foreground font-semibold shadow-sm hover:opacity-95 transition"
              >
                Get a Demo
              </Link>

              <Link
                href="/solutions"
                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-blue-500 text-primary-foreground font-semibold shadow-sm hover:opacity-95 transition"
              >
                Explore Solutions
              </Link>
            </div>
          </div>

          {/* Right: Product showcase image positioned to match the design */}
          <div className="relative h-80 lg:h-[420px] flex items-center justify-center">
            {/* center frame for scaling and overlap */}
            <div className="relative w-[360px] sm:w-[420px] lg:w-[520px]">
              <Image
                src={heroSrc}
                alt="product showcase"
                width={520}
                height={420}
                className="block mx-auto drop-shadow-2xl"
                priority
              />

              {/* small left blurred card mimic (decorative) */}
              <div className="hidden md:block absolute -left-14 top-8 w-28 h-36 bg-white/80 rounded-md blur-sm/0 transform -rotate-6 opacity-70" />

              {/* small right blurred card mimic (decorative) */}
              <div className="hidden md:block absolute -right-10 bottom-6 w-24 h-28 bg-white/85 rounded-md blur-sm/0 transform rotate-4 opacity-75" />
            </div>
          </div>
        </div>
      </div>
       <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/90 to-transparent" />
    </section>
  );
}
