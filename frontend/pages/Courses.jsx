import { useState } from "react";

function Courses() {
  const [courses, setCourses] = useState([
    {
      id: 1,
      name: "Web Development",
      code: "WD101",
      teacher: "John Doe",
    },
    {
      id: 2,
      name: "Database Systems",
      code: "DB202",
      teacher: "Jane Smith",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    teacher: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newCourse = {
      id: Date.now(),
      ...formData,
    };

    setCourses([...courses, newCourse]);

    setFormData({
      name: "",
      code: "",
      teacher: "",
    });
  };

  const deleteCourse = (id) => {
    setCourses(courses.filter((course) => course.id !== id));
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Courses Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">
          Add New Course
        </h2>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4">

          <input
            type="text"
            name="name"
            placeholder="Course Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="code"
            placeholder="Course Code"
            value={formData.code}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="teacher"
            placeholder="Teacher Name"
            value={formData.teacher}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
          >
            Add Course
          </button>

        </form>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Course Name</th>
              <th className="p-4 text-left">Course Code</th>
              <th className="p-4 text-left">Teacher</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {courses.map((course) => (
              <tr
                key={course.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4">{course.name}</td>
                <td className="p-4">{course.code}</td>
                <td className="p-4">{course.teacher}</td>

                <td className="p-4">
                  <button
                    onClick={() => deleteCourse(course.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Courses;