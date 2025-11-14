import { useState, useMemo } from "react";
import "./App.css";
import { StudentTable } from "./components/Table/Table";
import AddStudentModal from "./components/AddStudentModal/AddStudentModal";
import { GraduationCap, Search } from "lucide-react";
import { useStudents } from "./hooks/useStudents";
import { studentService } from "./services/studentService";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const { students, loading, loadStudents } = useStudents();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filtering logic remains same
  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return students;

    const query = searchQuery.toLowerCase();
    return students.filter(
      (s) =>
        s.id.toLowerCase().includes(query) ||
        s.name.toLowerCase().includes(query) ||
        s.class.toLowerCase().includes(query) ||
        s.address.toLowerCase().includes(query) ||
        s.parentNames.toLowerCase().includes(query)
    );
  }, [searchQuery, students]);

  const handleAddStudent = async (newStudent) => {
    try {
      await studentService.createStudent(newStudent);
      await loadStudents();
    } catch (err) {
      console.error("Failed to add:", err);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="header">
        <div className="header-icon">
          <GraduationCap className="header-cap" />
        </div>
        <div>
          <h1 className="main-title">
            Epik Task Assessment – Student Management Panel
          </h1>
          <p className="sub-text">
            Search, filter, and view student details with parent information
          </p>
        </div>
      </div>
      <div className="search-section">
        <div className="search-box-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, ID, class, address, or parent..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>
      {loading ? (
        <p className="count-text">Loading student data...</p>
      ) : (
        <>
          <div className="add-btn-wrapper">
            <button className="add-btn" onClick={() => setIsModalOpen(true)}>
              + Add Student
            </button>
          </div>
          <StudentTable students={filteredStudents} />
          <p className="count-text">
            Showing {filteredStudents.length} of {students.length} students
          </p>
        </>
      )}
      /
      <AddStudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddStudent}
      />
    </div>
  );
}

export default App;
