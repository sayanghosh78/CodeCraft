import CourseOutcomeComparison from "../components/courses/CourseOutcomeComparison";
import CoursePricing from "../components/courses/CoursePricing";
import CourseSyllabus from "../components/courses/CourseSyllabus";

const CourseDetails = () => {
  

  return (
    <section className="min-h-screen w-full bg-[#07090B] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Course Comparison */}
        <div>
          <CourseOutcomeComparison/>
        </div>
        <div>
          <CourseSyllabus/>
        </div>
        <div>
          <CoursePricing/>
        </div>
      </div>
    </section>
  );
};

export default CourseDetails;
