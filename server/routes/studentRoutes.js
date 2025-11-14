import express from "express";
import Student from "../models/Student.js";
import Parent from "../models/Parent.js";

const router = express.Router();

// Get all students
router.get("/list", async (req, res) => {
  try {
    const students = await Student.aggregate([
      {
        $lookup: {
          from: "parents",
          localField: "_id",
          foreignField: "studentId",
          as: "parentInfo"
        }
      },
      {
        $unwind: { path: "$parentInfo", preserveNullAndEmptyArrays: true }
      }
    ]);

    res.json(students);
  } catch (error) {
    console.error("Error fetching students:", error);
    res.status(500).json({ error: "Server Error" });
  }
});

// Add new student
router.post("/add", async (req, res) => {
  try {
    const {
      id: studentId,
      name,
      class: className,
      address,
      fatherName,
      motherName
    } = req.body;

    // Save student
    const student = await Student.create({
      studentId,
      name,
      class: className,
      address
    });

    // Save parents details
    await Parent.create({
      studentId: student._id,
      fatherName,
      motherName
    });

    res.json({
      studentId,
      name,
      class: className,
      address,
      fatherName,
      motherName
    });
  } catch (error) {
    console.error("Error adding student:", error);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
