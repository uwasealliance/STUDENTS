import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaUsers,
} from "react-icons/fa";

function Dashboard() {
  const recentActivities = [
    {
      id: 1,
      name: "Alliance Uwase",
      action: "Registered as Student",
      date: "30 May 2026",
    },
    {
      id: 2,
      name: "John Doe",
      action: "Added New Course",
      date: "30 May 2026",
    },
    {
      id: 3,
      name: "Jane Smith",
      action: "Joined as Teacher",
      date: "29 May 2026",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-600 mt-2">
          Welcome to Student Management System
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-blue-500 text-white p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg">Students</h2>
              <p className="text-4xl font-bold mt-2">120</p>
            </div>

            <FaUserGraduate size={40} />
          </div>
        </div>

        <div className="bg-green-500 text-white p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg">Teachers</h2>
              <p className="text-4xl font-bold mt-2">15</p>
            </div>

            <FaChalkboardTeacher size={40} />
          </div>
        </div>

        <div className="bg-purple-500 text-white p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg">Courses</h2>
              <p className="text-4xl font-bold mt-2">10</p>
            </div>

            <FaBook size={40} />
          </div>
        </div>

        <div className="bg-orange-500 text-white p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-lg">Users</h2>
              <p className="text-4xl font-bold mt-2">145</p>
            </div>

            <FaUsers size={40} />
          </div>
        </div>

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">
            System Overview
          </h2>

          <div className="space-y-4">

            <div>
              <div className="flex justify-between mb-1">
                <span>Students</span>
                <span>80%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-blue-500 h-3 rounded-full w-4/5"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Teachers</span>
                <span>60%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-green-500 h-3 rounded-full w-3/5"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Courses</span>
                <span>70%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-purple-500 h-3 rounded-full w-4/6"></div>
              </div>
            </div>

          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">
            Quick Information
          </h2>

          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-bold">Active Students</h3>
              <p>120 Registered Students</p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-bold">Teaching Staff</h3>
              <p>15 Professional Teachers</p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-bold">Available Courses</h3>
              <p>10 Active Courses</p>
            </div>
          </div>
        </div>

      </div>

      <div className="bg-white mt-8 rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-semibold mb-4">
          Recent Activities
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Activity</th>
                <th className="p-3 text-left">Date</th>
              </tr>
            </thead>

            <tbody>
              {recentActivities.map((activity) => (
                <tr
                  key={activity.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3">{activity.name}</td>
                  <td className="p-3">{activity.action}</td>
                  <td className="p-3">{activity.date}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;