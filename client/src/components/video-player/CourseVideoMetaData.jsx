
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Sparkles,
  MessageCircle,
  FileText,
  Clock3,
  CheckCircle2,
} from "lucide-react";

const CourseVideoMetaData = ({
  title = "Introduction to React JS",
  duration = "12 min",
  hasPrev = true,
  hasNext = true,
  isCompleted = false,
  onPrev,
  onNext,
  onMarkComplete,
  activeTab = "description",
  onTabChange,
  onSettings,
  onAskAI,
}) => {
  return (
    <section className="w-full space-y-5 text-white">

      {/* Video title and information */}
      <div className="space-y-2 flex items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-md  text-[12px] font-semibold uppercase tracking-wider text-violet-400">
            Current Lesson : 
          </span>

          <span className="flex items-center gap-1 text-xs text-gray-200">
            {title}
          </span>
        </div>
      </div>

      {/* Tabs and actions */}
      <div className="flex flex-col gap-4 border-y border-white/10 py-4 lg:flex-row lg:items-center lg:justify-between">

        {/* Description / Comments */}
        <div className="flex w-fit items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1">
          <button
            onClick={() => onTabChange?.("description")}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
              activeTab === "description"
                ? "text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <FileText size={16} />
            Description
          </button>

          <button
            onClick={() => onTabChange?.("comments")}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
              activeTab === "comments"
                ? "bg-violet-500/20 text-violet-300"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <MessageCircle size={16} />
            Comments
          </button>
        </div>

        {/* Lesson actions */}
        <div className="flex flex-wrap items-center gap-2">

          {/* Previous / Next */}
          <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1">
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              title="Previous lesson"
              className="grid h-9 w-9 place-items-center rounded-lg text-gray-400 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft size={20} />
            </button>
            {/* Mark Complete */}
          <button
            onClick={onMarkComplete}
            disabled={isCompleted}
            className={`flex h-10 items-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-all ${
              isCompleted
                ? "border-green-500/20 bg-green-500/10 text-green-400"
                : "border-white/10 bg-white/[0.04] text-gray-300 hover:border-green-500/40 hover:bg-green-500/10 hover:text-green-400"
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 size={17} />
            ) : (
              <BadgeCheck size={17} />
            )}
            <span>{isCompleted ? "Completed" : "Mark Complete"}</span>
          </button>
            <button
              onClick={onNext}
              disabled={!hasNext}
              title="Next lesson"
              className="grid h-9 w-9 place-items-center rounded-lg text-gray-400 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          

          {/* Settings */}
          <button
            onClick={onSettings}
            title="Lesson settings"
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-400 transition hover:bg-white/10 hover:text-white"
          >
            <SlidersHorizontal size={18} />
          </button>

          {/* Ask AI */}
          <button
            onClick={onAskAI}
            className="flex h-10 items-center justify-center gap-2 rounded-xl bg-red-700 px-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/10 hover:bg-red-800 transition-colors"
          >
            <Sparkles size={16} />
            Ask AI
          </button>

        </div>
      </div>
    </section>
  );
};

export default CourseVideoMetaData;