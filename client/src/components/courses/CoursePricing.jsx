import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const CoursePricing = () => {
  return (
    <section className="relative mt-40">
      {/* Background Glow */}
      <div
        className="
          absolute -top-20 left-1/2
          h-90 w-190 -translate-x-1/2
          rounded-full blur-3xl pointer-events-none
          bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0.035)_40%,transparent_70%)]
        "
      />

      {/* Heading */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-5">
        <span className="inline-flex items-center rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-gray-300">
          Pricing
        </span>

        <div className="flex">
          <h1 className="max-w-4xl text-3xl font-bold leading-[1.15] tracking-normal text-white sm:text-4xl md:text-5xl">
            One course.{" "}
            <span className="inline-flex text-[#38A4E7]">Two ways in.</span>
          </h1>
        </div>

        <p className="text-center max-w-xl text-sm leading-normal tracking-tight text-gray-500 sm:text-sm md:text-lg">
          Both plans are the same 16 modules, billed once. The difference is
          whether you build it alone or with me looking at your code.
        </p>
      </div>

      {/* Price table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
        {/* Standard Plan */}
        <div
          className="
            flex flex-col px-10 py-8
            bg-linear-to-r from-[#191B1D] via-[#111315] to-[#0A0C0E]
            border border-white/10
            rounded-4xl
          "
        >
          {/* Table heading */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#76818A]">
              Standard Plan
            </span>
          </div>
          <div className="mt-5 flex flex-col border-b border-white/10 pb-7">
            <div className="flex items-center gap-4">
              <span className="flex items-baseline text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                <span>₹</span>
                <span>6,990</span>
              </span>
              <span className="inline-flex items-center rounded-full border border-white/10 px-2 py-1.5 text-xs font-medium text-gray-300">
                GST included
              </span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">
                Billed once · single course · 1-year access
              </p>
              <Link
                className="px-6 py-3.5 rounded-full text-[16px]
                            
                            border border-[#45454b] 
                            transition-all duration-300
                            hover:bg-white/5 hover:border-white/80"
              >
                Buy Standard Plan
              </Link>
            </div>
          </div>

          {/* Included section */}
          <div className="mt-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#76818A]">
                included
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 mt-5 space-y-1">
              <div className="flex items-center gap-4">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500">
                  <Check size={8} strokeWidth={3} className="text-black" />
                </span>

                <p className="min-w-0 text-sm leading-7 text-gray-200 sm:text-[15px]">
                  All lessons access
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500">
                  <Check size={8} strokeWidth={3} className="text-black" />
                </span>

                <p className="min-w-0 text-sm leading-7 text-gray-200 sm:text-[15px]">
                  All lessons access
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500">
                  <Check size={8} strokeWidth={3} className="text-black" />
                </span>

                <p className="min-w-0 text-sm leading-7 text-gray-200 sm:text-[15px]">
                  All lessons access
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500">
                  <Check size={8} strokeWidth={3} className="text-black" />
                </span>

                <p className="min-w-0 text-sm leading-7 text-gray-200 sm:text-[15px]">
                  All lessons access
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Elite plan */}
        <div
          className="
            flex flex-col px-10 py-8
            bg-linear-to-r from-[#191B1D] via-[#111315] to-[#0A0C0E]
            border-[0.5px] border-blue-500/90
            rounded-4xl
          "
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#38A4E7]">
              Elite Plan
            </span>
          </div>
          <div className="mt-5 flex flex-col border-b border-white/10 pb-7">
            <div className="flex items-center gap-4">
              <span className="flex items-baseline text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                <span>₹</span>
                <span>9,990</span>
              </span>
              <span className="inline-flex items-center rounded-full border border-white/10 px-2 py-1.5 text-xs font-medium text-gray-300">
                GST included
              </span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">
                Billed once · single course · lifetime access
              </p>
              <Link
                className="px-6 py-3.5 rounded-full text-[16px]
                            bg-blue-700
                            border border-[#45454b] 
                            transition-all duration-300
                            hover:bg-white hover:text-black hover:font-bold"
              >
                Buy Elite Plan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoursePricing;
