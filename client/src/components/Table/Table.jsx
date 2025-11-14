import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react";
import "./table.css";

export const StudentTable = ({ students }) => {
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState(null);

  const sortedStudents = useMemo(() => {
    if (!sortField || !sortOrder) return students;

    return [...students].sort((a, b) => {
      const aValue = a[sortField]?.toString().toLowerCase() || "";
      const bValue = b[sortField]?.toString().toLowerCase() || "";

      if (sortOrder === "asc") return aValue.localeCompare(bValue);
      return bValue.localeCompare(aValue);
    });
  }, [students, sortField, sortOrder]);

  const handleSort = (field) => {
    if (sortField === field) {
      if (sortOrder === "asc") setSortOrder("desc");
      else if (sortOrder === "desc") {
        setSortField(null);
        setSortOrder(null);
      }
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const columns = [
    { key: "id", label: "Student ID" },
    { key: "name", label: "Student Name" },
    { key: "class", label: "Class" },
    { key: "address", label: "Address" },
    { key: "parentNames", label: "Parent Names" }
  ];

  const getSortIcon = (field) => {
    if (sortField !== field) return <ChevronsUpDown className="sort-icon" />;

    if (sortOrder === "asc") return <ChevronUp className="sort-icon" />;

    return <ChevronDown className="sort-icon" />;
  };

  return (
    <div className="table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} onClick={() => handleSort(col.key)}>
                <div style={{ display: "flex", alignItems: "center" }}>
                  {col.label}
                  {getSortIcon(col.key)}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {sortedStudents.map((student) => (
            <tr key={student.id} className="student-row">
              <td className="student-row-id">{student.id}</td>
              <td className="student-row-name">{student.name}</td>
              <td>{student.class}</td>
              <td>{student.address}</td>
              <td>{student.parentNames}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {sortedStudents.length === 0 && (
        <div className="no-data">No students found matching your search.</div>
      )}
    </div>
  );
};
