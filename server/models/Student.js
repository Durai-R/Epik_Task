import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
  studentId: { type: String, required: true },
  name: { type: String, required: true },
  class: { type: String, required: true },
  address: { type: String, required: true }
});

export default mongoose.model("Student", StudentSchema);
