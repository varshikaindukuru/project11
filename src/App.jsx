import React, { useState } from "react";

const student = {
  name: "Varshika",
  regNo: "2500032598",
  dept: "CSE",
};

const subjects = [
  { subject: "Mathematics", percent: 82 },
  { subject: "Data Structures", percent: 74 },
  { subject: "Operating Systems", percent: 65 },
  { subject: "Database Systems", percent: 58 },
  { subject: "Computer Networks", percent: 90 },
];

function styleByPercent(p) {
  if (p > 75) {
    return {
      cardBg: "bg-green-100",
      border: "border-l-green-600",
      title: "text-green-800",
      bar: "bg-green-700",
      msg: "Excellent Attendance",
      msgColor: "text-green-700",
    };
  }
  if (p >= 60 && p <= 75) {
    return {
      cardBg: "bg-yellow-100",
      border: "border-l-yellow-500",
      title: "text-yellow-800",
      bar: "bg-yellow-700",
      msg: "Needs Improvement",
      msgColor: "text-yellow-700",
    };
  }
  return {
    cardBg: "bg-red-100",
    border: "border-l-red-600",
    title: "text-red-700",
    bar: "bg-red-700",
    msg: "Low Attendance Warning",
    msgColor: "text-red-700",
  };
}

export default function App() {
  // OPTIONAL: if you still want first profile card then keep this true/false toggle
  const [showDashboard, setShowDashboard] = useState(true);

  if (!showDashboard) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="bg-white p-6 rounded-lg shadow-lg w-80">
          <h1 className="text-xl font-bold text-blue-700 text-center">
            KL University
          </h1>
          <p className="text-center text-gray-600 mt-2">Student Profile</p>

          <div className="mt-4 space-y-2 text-sm">
            <p>
              <span className="font-semibold">Name:</span> {student.name}
            </p>
            <p>
              <span className="font-semibold">Reg No:</span> {student.regNo}
            </p>
            <p>
              <span className="font-semibold">Department:</span> {student.dept}
            </p>
            <p>
              <span className="font-semibold">Year:</span> 1st
            </p>
          </div>

          <button
            onClick={() => setShowDashboard(true)}
            className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            View Details
          </button>
        </div>
      </div>
    );
  }

  // DASHBOARD (like your screenshot)
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <header className="bg-blue-700 text-white shadow">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg sm:text-xl font-bold">
            Student Attendance Dashboard
          </h1>

          <div className="hidden sm:flex items-center gap-6 text-sm font-semibold">
            <span>
              Name:<span className="ml-1 font-normal">{student.name}</span>
            </span>
            <span>
              Reg No:<span className="ml-1 font-normal">{student.regNo}</span>
            </span>
            <span>
              Dept:<span className="ml-1 font-normal">{student.dept}</span>
            </span>
          </div>
        </div>

        {/* mobile student details */}
        <div className="sm:hidden px-4 pb-4 text-sm">
          <div className="flex flex-wrap gap-3">
            <span>
              Name:<span className="ml-1 font-normal">{student.name}</span>
            </span>
            <span>
              Reg No:<span className="ml-1 font-normal">{student.regNo}</span>
            </span>
            <span>
              Dept:<span className="ml-1 font-normal">{student.dept}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">
          Subject-wise Attendance
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((s) => {
            const st = styleByPercent(s.percent);

            return (
              <div
                key={s.subject}
                className={`${st.cardBg} border-l-4 ${st.border} rounded-xl shadow-md p-6`}
              >
                <h3 className={`text-lg font-bold ${st.title}`}>
                  {s.subject}
                </h3>

                <p className="mt-3 text-xl font-bold text-gray-900">
                  {s.percent}%
                </p>

                {/* Progress bar */}
                <div className="mt-4 w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-3 ${st.bar} rounded-full`}
                    style={{ width: `${s.percent}%` }}
                  />
                </div>

                <p className={`mt-3 text-sm font-semibold ${st.msgColor}`}>
                  {st.msg}
                </p>
              </div>
            );
          })}
        </div>

        {/* Optional back button */}
        <div className="mt-10">
          <button
            onClick={() => setShowDashboard(false)}
            className="bg-gray-900 text-white px-4 py-2 rounded hover:bg-black"
          >
            Back
          </button>
        </div>
      </main>
    </div>
  );
}