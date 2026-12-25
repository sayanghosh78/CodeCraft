import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    section: {
      number: {
        type: Number,
        min: 2,
        max: 2,
        required: true,
      },
      label: {
        type: String,
        required: true,
      },
      headingMuted: {
        type: String,
        required: true,
      },
      headingHighlight: {
        type: String,
        required: true,
      },
    },

    category: {
      type: String,
      required: true,
    },
    instructor: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      default: 4.0,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    technologies: [
      {
        name: {
          type: String,
          required: true,
        },
        icon: {
          type: String,
          required: true,
        },
      },
    ],

    community: {
      count: {
        type: Number,
        required: true,
      },
      label: {
        type: String,
        default: "engineers",
      },
      avatars: {
        type: [String],
        default: [],
      },
    },

    price: {
      type: Number,
      required: true,
    },
    includedInPlatform: {
      type: Boolean,
      default: true,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    curriculum: [
      {
        title: {
          type: String,
          required: true,
        },
        lectures: [
          {
            title: String,
            videoUrl: String,
            duration: Number,
            isPreview: {
              type: Boolean,
              default: false,
            },
          },
        ],
      },
    ],
  },
  {
    timestamps: true,
  },
);

const Course = mongoose.model("Course",courseSchema);
export default Course;
