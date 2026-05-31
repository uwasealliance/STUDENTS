import { useEffect, useState } from "react";
import axios from "axios";

function Students() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/students"
    );

    setStudents(res.data);
  };

  return (
    <div>

      <h1 className="text-3xl font-bold mb-5">
        Students
      </h1>

      <table className="w-full bg-white shadow">

        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="p-3">Name</th>
            <th>Email</th>
            <th>Course</th>
          </tr>
        </thead>

        <tbody>

          {students.map((student) => (
            <tr key={student._id}>

              <td className="p-3">
                {student.name}
              </td>

              <td>
                {student.email}
              </td>

              <td>
                {student.course}
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Students;