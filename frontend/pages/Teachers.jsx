import { useState } from "react";

function Teachers() {
  const [teachers, setTeachers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      subject: "Web Development",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      subject: "Database Systems",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTeacher = {
      id: Date.now(),
      ...formData,
    };

    setTeachers([...teachers, newTeacher]);

    setFormData({
      name: "",
      email: "",
      subject: "",
    });
  };

  const deleteTeacher = (id) => {
    setTeachers(
      teachers.filter((teacher) => teacher.id !== id)
    );
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Teachers Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">
          Add New Teacher
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-3 gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Teacher Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Teacher Email"
            value={formData.email}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <button
            type="submit"
            className="bg-green-600 text-white p-3 rounded-lg hover:bg-green-700"
          >
            Add Teacher
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Subject</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {teachers.map((teacher) => (
              <tr
                key={teacher.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4">{teacher.name}</td>
                <td className="p-4">{teacher.email}</td>
                <td className="p-4">{teacher.subject}</td>

                <td className="p-4">
                  <button
                    onClick={() => deleteTeacher(teacher.id)}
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

export default Teachers;