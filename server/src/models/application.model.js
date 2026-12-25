import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: true,
            trim: true
        },
        role: {
            type: String,
            required: true,
            trim: true
        },
        location: {
            type: String,
            trim: true
        },
        status: {
            type: String,
            enum: ["Applied", "Interview", "Selected", "Rejected", "Offer Received"],
            default: "Applied"
        },
        applicationDate: {
            type: Date,
            default: Date.now
        },
        jobLink: {
            type: String,
            trim: true
        },
        notes: {
            type: String,
            trim: true
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;