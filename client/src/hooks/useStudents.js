import { useEffect, useState, useCallback } from "react";
import { studentService } from "../services/studentService";

export const useStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all student details
  const loadStudents = useCallback(async () => {
    try {
      setLoading(true);

      const data = await studentService.getAllStudents();

      const formatDet = data.map((s) => ({
        id: s.studentId,
        name: s.name,
        class: s.class,
        address: s.address,
        fatherName: s.parentInfo?.fatherName || "",
        motherName: s.parentInfo?.motherName || "",
        parentNames: `${s.parentInfo?.fatherName || ""} & ${
          s.parentInfo?.motherName || ""
        }`
      }));

      setStudents(formatDet);
    } catch (error) {
      console.error("Failed to fetch students:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  return { students, loading, loadStudents };
};
