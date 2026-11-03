import { Check, X } from "lucide-react";
import beforeMascot from "../../assets/go-mascot-before.png";
import afterMascot from "../../assets/go-mascot-after.png";

const courseData = [
  {
    id: "golang-monolith-mastery",
    comparison: [
      {
        before:
          "You can build APIs, but you're unsure how to structure a larger Go project.",
        after:
          "You can organize a Go service into clear layers and explain why they exist.",
      },
      {
        before:
          "You know goroutines and channels, but concurrency decisions often feel like guesswork.",
        after:
          "You can decide where concurrency helps, where it doesn’t, and how to control it safely.",
      },
      {
        before:
          "Your database code works, but you don’t think much about transactions, indexes, or connection pools.",
        after:
          "You can make deliberate database decisions based on the workload and access patterns.",
      },
      {
        before:
          "You can run the application locally, but deployment usually involves following a tutorial.",
        after:
          "You can build, configure, deploy, and run the service yourself.",
      },
      {
        before:
          "Error handling, logging, configuration, and graceful shutdown are things you add later.",
        after:
          "These become part of how you design the service from the beginning.",
      },
      {
        before:
          "You can implement individual features, but connecting everything into one maintainable system is harder.",
        after:
          "You can take a backend from requirements → design → implementation → deployment.",
      },
    ],
  },
];

const CourseOutcomeComparison = () => {
  const comparison = courseData[0].comparison;

  return (
    <section className="relative isolate overflow-hidden bg-[#07090B] py-20 sm:py-28">
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[5%] top-20 h-72 w-72 rounded-full bg-sky-500/10 blur-[120px]" />
      </div>

      <div>
        {/* Heading Section */}
        <div className="mb-12">
          <span className="inline-flex items-center rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-gray-300">
            The gap
          </span>

          <div className="mt-7 grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.8fr_0.8fr] lg:gap-16">
            <h2 className="max-w-4xl text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl">
              Increase your chance to
              <span className="block text-[#38A4E7]">
                get hired as Backend Engineer.
              </span>
            </h2>

            <p className="max-w-md text-base leading-7 text-gray-400 lg:ml-auto">
              You know the basics. You’ve built APIs. Now learn the engineering
              skills companies actually look for in Backend Engineers.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10" />
        </div>

        {/* Mascots + Comparison Table */}
        <div className="relative lg:pt-32">
          {/* Before Mascot */}
          <img
            src={beforeMascot}
            alt="Developer mascot"
            className="
      pointer-events-none hidden lg:block
      absolute left-[8%] top-0
      w-40 xl:w-67
      object-contain
      z-0
    "
          />

          {/* After Mascot */}
          <img
            src={afterMascot}
            alt="Graduate mascot"
            className="
      pointer-events-none hidden lg:block
      absolute right-[8%] top-0
      w-40 xl:w-67
      object-contain
      z-0
    "
          />

          {/* Comparison Table */}
          <div className="relative z-10 overflow-hidden rounded-3xl border border-white/10 bg-[#080A0C]/95 backdrop-blur-sm">
            {/* Desktop Header */}
            <div className="hidden lg:grid lg:grid-cols-2 bg-[#0B0E10]">
              <div className="px-8 py-5">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#76818A]">
                  Where most developers are
                </span>
              </div>

              <div className="border-l border-white/10 px-8 py-5">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#38A4E7]">
                  Where you’ll be
                </span>
              </div>
            </div>

            {/* Comparison Rows */}
            {comparison.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-1 border-t border-white/10 lg:grid-cols-2"
              >
                {/* BEFORE */}
                <div className="px-5 py-6 sm:px-8 sm:py-7">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-[#76818A] lg:hidden">
                    Now
                  </span>

                  <div className="flex items-start gap-4">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500">
                      <X size={12} strokeWidth={3} className="text-black" />
                    </span>

                    <p className="min-w-0 text-sm leading-7 text-gray-400 sm:text-[15px]">
                      {item.before}
                    </p>
                  </div>
                </div>

                {/* AFTER */}
                <div className="border-t border-white/10 bg-white/[0.04] px-5 py-6 sm:px-8 sm:py-7 lg:border-l lg:border-t-0">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-[#38A4E7] lg:hidden">
                    After
                  </span>

                  <div className="flex items-start gap-4">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500">
                      <Check size={12} strokeWidth={3} className="text-black" />
                    </span>

                    <p className="min-w-0 text-sm leading-7 text-gray-200 sm:text-[15px]">
                      {item.after}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseOutcomeComparison;
