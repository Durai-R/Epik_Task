import mongoose from "mongoose";

const ParentSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },
  fatherName: { type: String, required: true },
  motherName: { type: String, required: true }
});

export default mongoose.model("Parent", ParentSchema);
