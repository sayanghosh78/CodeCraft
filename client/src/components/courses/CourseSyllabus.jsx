import { useState } from "react";
import { ChevronDown } from "lucide-react";

const courseStats = [
  { id: 1, value: "16", label: "modules" },
  { id: 2, value: "79", label: "lessons" },
  { id: 3, value: "40+", label: "hours" },
  { id: 4, value: "1", label: "app in production" },
];

const courseModules = [
  {
    id: 1,
    number: "01",
    category: "Introduction",
    title: "Course overview",
    description: "You build a demo of the finished app",
    lessonsCount: 4,
    learning:
      "Understand the application, its architecture, and the development journey.",
    topics: [
      "Project demo",
      "Application architecture",
      "Development roadmap",
      "Private Discord community",
    ],
  },
  {
    id: 2,
    number: "02",
    category: "Design",
    title: "Requirements and database design",
    description:
      "You build the requirements, a high-level design and the database schema",
    lessonsCount: 7,
    learning:
      "Learn how to translate business requirements into a scalable backend design.",
    topics: [
      "Functional and non-functional requirements",
      "System architecture",
      "Database schema design",
      "Entity relationships",
      "API planning",
    ],
  },
  {
    id: 3,
    number: "03",
    category: "Go fundamentals",
    title: "Go foundations for backend engineering",
    description: "You build a strong foundation in Go programming",
    lessonsCount: 9,
    learning:
      "Understand Go syntax, types, interfaces, packages and error handling.",
    topics: [
      "Go project structure",
      "Variables and data types",
      "Functions and interfaces",
      "Structs and methods",
      "Error handling",
    ],
  },
  {
    id: 4,
    number: "04",
    category: "Architecture",
    title: "Building a production-ready project structure",
    description: "You organize your backend into maintainable layers",
    lessonsCount: 8,
    learning:
      "Learn how to separate business logic, handlers, services and repositories.",
    topics: [
      "Clean architecture principles",
      "Handler and service layers",
      "Repository pattern",
      "Dependency injection",
      "Configuration management",
    ],
  },
  {
    id: 5,
    number: "05",
    category: "API development",
    title: "Building REST APIs with Go",
    description: "You build the core API endpoints for your application",
    lessonsCount: 9,
    learning:
      "Create structured, maintainable REST APIs with proper request handling.",
    topics: [
      "HTTP fundamentals",
      "Routing and middleware",
      "Request validation",
      "Response formatting",
      "API error handling",
    ],
  },
  {
    id: 6,
    number: "06",
    category: "Database",
    title: "Database engineering with PostgreSQL",
    description: "You build reliable database operations",
    lessonsCount: 8,
    learning:
      "Understand how to design, query and optimize a relational database.",
    topics: [
      "PostgreSQL integration",
      "SQL queries and joins",
      "Transactions",
      "Indexes and optimization",
      "Connection pooling",
    ],
  },
  {
    id: 7,
    number: "07",
    category: "Concurrency",
    title: "Concurrency and background processing",
    description: "You handle concurrent workloads safely",
    lessonsCount: 8,
    learning:
      "Use goroutines, channels and synchronization to build concurrent services.",
    topics: [
      "Goroutines and channels",
      "WaitGroups and Mutexes",
      "Context and cancellation",
      "Worker pools",
      "Race conditions",
    ],
  },
  {
    id: 8,
    number: "08",
    category: "Security",
    title: "Authentication and application security",
    description: "You protect your application and user data",
    lessonsCount: 8,
    learning:
      "Implement secure authentication and protect sensitive application resources.",
    topics: [
      "Password hashing",
      "JWT authentication",
      "Authorization and RBAC",
      "Secure middleware",
      "Security best practices",
    ],
  },
  {
    id: 9,
    number: "09",
    category: "Testing and reliability",
    title: "Testing, logging and observability",
    description: "You make your backend easier to debug and maintain",
    lessonsCount: 8,
    learning:
      "Build confidence in your application through testing and monitoring.",
    topics: [
      "Unit testing",
      "Integration testing",
      "Structured logging",
      "Error tracking",
      "Graceful shutdown",
    ],
  },
  {
    id: 10,
    number: "10",
    category: "Deployment",
    title: "Deploying your production application",
    description: "You take your backend from development to production",
    lessonsCount: 10,
    learning:
      "Deploy, configure and operate your backend in a production environment.",
    topics: [
      "Docker and containerization",
      "Environment configuration",
      "CI/CD pipeline",
      "Cloud deployment",
      "Production monitoring",
    ],
  },
];

const CourseSyllabus = () => {
  const [activeModule, setActiveModule] = useState(1);

  return (
    <section className="w-full">
      {/* Main Container */}
      <div className="mx-auto w-full">
        {/* Heading */}
        <div>
          <span className="inline-flex items-center rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-gray-300">
            The path
          </span>

          <div className="mt-7 grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.8fr_0.8fr] lg:gap-16">
            <h2 className="max-w-4xl text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl">
              One system,
              <span className="block text-[#38A4E7]">built in order.</span>
            </h2>

            <p className="max-w-md text-base leading-7 text-gray-400 lg:ml-auto">
              Every module ends with something running. The pieces you just saw
              in the diagram come online one at a time, and the app is in
              production from module four.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10" />
        </div>

        {/* Course Stats */}
        <div className="mt-10 flex flex-wrap items-center gap-8 sm:gap-12">
          {courseStats.map((item) => (
            <div key={item.id} className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">
                {item.value}
              </span>

              <span className="font-mono text-sm text-gray-500">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Course Module Timeline */}
        <div className="relative mt-18">
          {/* Vertical Connecting Line */}
          <div className="absolute bottom-7 left-[7px] top-7 w-px bg-white/10" />

          {/* Module List */}
          <div className="space-y-4">
            {courseModules.map((module) => {
              const isActive = activeModule === module.id;

              return (
                <div key={module.id} className="relative flex gap-4 sm:gap-8">
                  {/* Timeline Indicator */}
                  <div className="relative z-10 mt-7 flex w-4 shrink-0 justify-center">
                    <span
                      className={`h-3.5 w-3.5 rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? "border-blue-600 bg-blue-600"
                          : "border-[#383D42] bg-[#07090B]"
                      }`}
                    />
                  </div>

                  {/* Module Card */}
                  <div className="min-w-0 flex-1 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#1E2022] via-[#141618] to-[#0F1113]">
                    {/* Module Header */}
                    <button
                      onClick={() =>
                        setActiveModule(isActive ? null : module.id)
                      }
                      aria-expanded={isActive}
                      className="flex w-full items-start gap-4 px-5 py-7 text-left sm:gap-8 sm:px-8 sm:py-5"
                    >
                      {/* Module Number */}
                      <span className="shrink-0 pt-1 font-mono text-sm text-[#76818A]">
                        {module.number}
                      </span>

                      {/* Module Information */}
                      <div className="min-w-0 flex-1">
                        <span className="block font-mono text-sm text-gray-500">
                          {module.category}
                        </span>

                        <h3 className="mt-2 text-lg font-semibold text-gray-300 sm:text-lg">
                          {module.title}
                        </h3>

                        {/* Description with Two Colors */}
                        <p className="mt-3 font-mono text-sm leading-7 sm:text-sm">
                          <span className="text-gray-500">
                            {module.description
                              .split(" ")
                              .slice(0, 2)
                              .join(" ")}{" "}
                          </span>

                          <span className="text-green-600">
                            {module.description.split(" ").slice(2).join(" ")}
                          </span>
                        </p>
                      </div>

                      {/* Lesson Count + Chevron */}
                      <div className="flex shrink-0 items-center gap-2 pt-1 sm:gap-7">
                        <span className="font-mono text-xs text-[#76818A] sm:text-sm">
                          {module.lessonsCount} lessons
                        </span>

                        <ChevronDown
                          size={21}
                          className={`shrink-0 text-[#76818A] transition-transform duration-300 ${
                            isActive ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                    </button>

                    {/* Expanded Content */}
                    {isActive && (
                      <div className="border-t border-white/10 px-5 py-7 sm:px-8 sm:py-8">
                        {/* Learning Heading */}
                        <span className="font-mono text-sm text-[#38A4E7]">
                          What you'll learn
                        </span>

                        {/* Learning Description */}
                        <p className="mt-3 text-sm leading-7 text-gray-300 sm:text-base">
                          {module.learning}
                        </p>

                        {/* Topics */}
                        <div className="mt-8 grid gap-5 border-t border-white/10 pt-7 sm:grid-cols-2">
                          {module.topics.map((topic, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-3"
                            >
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gray-500" />

                              <span className="text-sm text-gray-300 sm:text-base">
                                {topic}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseSyllabus;
