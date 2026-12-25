import mongoose from "mongoose"

const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        immutable: true,
    },
    phoneNo: {
        type: String,
        required: true,
        unique: true,
        immutable: true,
    },
    password: {
        type: String,
        required: true,

    },
    role: {
        type: String,
        default: "Instructor",
    }

},{timestamps: true});

export const Admin = mongoose.model("Admin", adminSchema);