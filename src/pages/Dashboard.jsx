
import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserCheck,
  UserX,
  BriefcaseBusiness,
  ArrowUpRight,
  TrendingUp,
  AlertTriangle,
  CalendarDays,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

import { useAppSelector } from "../app/hooks";
import StatCard from "../components/StatCard";

const STATUS_COLORS = {
  Present: "#4C9676",
  Absent: "#D87845",
  Placed: "#D4AD68",
  Engagement: "#7895AD",
};

function normalizeStatus(status = "") {
  const value = status.toLowerCase().trim();

  if (value === "present") return "Present";
  if (value === "absent") return "Absent";

  if (
    value === "placed" ||
    value === "internship placed" ||
    value === "internship"
  ) {
    return "Placed";
  }

  if (
    value === "official engagement" ||
    value === "engagement" ||
    value === "e"
  ) {
    return "Engagement";
  }

  return status;
}

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
    }
  );
}

function Dashboard() {
  const students = useAppSelector(
    (state) => state.students.students || []
  );

  const attendance = useAppSelector(
    (state) => state.attendance.records || []
  );

  const threshold = useAppSelector(
    (state) =>
      state.settings?.attendanceThreshold ??
      state.settings?.threshold ??
      45
  );

  const stats = useMemo(() => {
    const counts = {
      Present: 0,
      Absent: 0,
      Placed: 0,
      Engagement: 0,
    };

    attendance.forEach((record) => {
      const status = normalizeStatus(record.status);

      if (counts[status] !== undefined) {
        counts[status] += 1;
      }
    });

    const attended =
      counts.Present + counts.Placed + counts.Engagement;

    const percentage = attendance.length
      ? Math.round((attended / attendance.length) * 100)
      : 0;

    return {
      ...counts,
      attended,
      percentage,
      totalRecords: attendance.length,
    };
  }, [attendance]);

  const pieData = useMemo(
    () =>
      [
        { name: "Present", value: stats.Present },
        { name: "Absent", value: stats.Absent },
        { name: "Internship Placed", value: stats.Placed },
        { name: "Official Engagement", value: stats.Engagement },
      ].filter((item) => item.value > 0),
    [stats]
  );

  const dailyData = useMemo(() => {
    const grouped = {};

    attendance.forEach((record) => {
      if (!record.date) return;

      if (!grouped[record.date]) {
        grouped[record.date] = {
          date: record.date,
          present: 0,
          absent: 0,
          excused: 0,
        };
      }

      const status = normalizeStatus(record.status);

      if (status === "Present") grouped[record.date].present += 1;
      if (status === "Absent") grouped[record.date].absent += 1;

      if (
        status === "Placed" ||
        status === "Engagement"
      ) {
        grouped[record.date].excused += 1;
      }
    });

    return Object.values(grouped)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-7)
      .map((item) => ({
        ...item,
        day: formatDate(item.date),
      }));
  }, [attendance]);

  const subjectData = useMemo(() => {
    const grouped = {};

    attendance.forEach((record) => {
      const subject = record.subject || "Other";
      const status = normalizeStatus(record.status);

      if (!grouped[subject]) {
        grouped[subject] = {
          subject,
          total: 0,
          attended: 0,
        };
      }

      grouped[subject].total += 1;

      if (
        status === "Present" ||
        status === "Placed" ||
        status === "Engagement"
      ) {
        grouped[subject].attended += 1;
      }
    });

    return Object.values(grouped)
      .map((item) => ({
        ...item,
        percentage: Math.round(
          (item.attended / item.total) * 100
        ),
      }))
      .sort((a, b) => b.percentage - a.percentage);
  }, [attendance]);

  const studentPerformance = useMemo(() => {
    return students
      .map((student) => {
        const records = attendance.filter(
          (record) => record.studentId === student.id
        );

        if (!records.length) return null;

        const attended = records.filter((record) => {
          const status = normalizeStatus(record.status);

          return (
            status === "Present" ||
            status === "Placed" ||
            status === "Engagement"
          );
        }).length;

        const percentage = Math.round(
          (attended / records.length) * 100
        );

        return {
          ...student,
          percentage,
          totalClasses: records.length,
        };
      })
      .filter(
        (student) =>
          student && student.percentage < Number(threshold)
      )
      .sort((a, b) => a.percentage - b.percentage)
      .slice(0, 5);
  }, [students, attendance, threshold]);

  const recentStudents = students.slice(-5).reverse();

  const recentActivity = useMemo(() => {
    return [...attendance]
      .sort((a, b) => {
        return (b.date || "").localeCompare(a.date || "");
      })
      .slice(0, 5)
      .map((record) => {
        const student = students.find(
          (item) => item.id === record.studentId
        );

        return {
          ...record,
          studentName: student?.name || "Unknown student",
          displayStatus: normalizeStatus(record.status),
        };
      });
  }, [attendance, students]);

  const pieColors = [
    STATUS_COLORS.Present,
    STATUS_COLORS.Absent,
    STATUS_COLORS.Placed,
    STATUS_COLORS.Engagement,
  ];

  return (
    <div className="dashboard-page">
      {/* Welcome section */}
      <section className="welcome-banner premium-welcome">
        <div className="welcome-content">
          <div className="welcome-label">
            <span className="welcome-dot" />
            ACADEMIC MANAGEMENT SYSTEM
          </div>

          <h2>Welcome to CampusTrack</h2>

          <p>
            Your academic command centre. Monitor attendance,
            understand student performance and stay on top of
            everything happening across your campus.
          </p>

          <div className="welcome-actions">
            <Link to="/attendance" className="welcome-button">
              <CalendarDays size={16} />
              Manage Attendance
              <ArrowUpRight size={15} />
            </Link>

            <Link to="/students" className="welcome-secondary">
              Explore Students
            </Link>
          </div>
        </div>

        <div className="welcome-visual">
          <div className="welcome-orbit orbit-one" />
          <div className="welcome-orbit orbit-two" />

          <div className="welcome-visual-icon">
            <BookOpen size={55} strokeWidth={1.3} />
          </div>

          <div className="welcome-floating-card">
            <TrendingUp size={17} />
            <div>
              <strong>{stats.percentage}%</strong>
              <span>Attendance rate</span>
            </div>
          </div>
        </div>

        <div className="welcome-bottom-line" />
      </section>

      {/* Statistics */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">AT A GLANCE</span>
            <h3>Campus overview</h3>
          </div>

          <span className="live-indicator">
            <span /> Live data
          </span>
        </div>

        <div className="stats-grid premium-stats">
          <StatCard
            title="Total Students"
            value={students.length}
            subtitle="Registered students"
            icon={Users}
            color="green"
          />

          <StatCard
            title="Present Records"
            value={stats.Present}
            subtitle="Marked present"
            icon={UserCheck}
            color="gold"
          />

          <StatCard
            title="Absent Records"
            value={stats.Absent}
            subtitle="Marked absent"
            icon={UserX}
            color="orange"
          />

          <StatCard
            title="Attendance Rate"
            value={`${stats.percentage}%`}
            subtitle="Including placed & engagement"
            icon={TrendingUp}
            color="blue"
          />
        </div>
      </section>

      {/* Charts */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">PERFORMANCE INSIGHTS</span>
            <h3>Attendance analytics</h3>
          </div>
        </div>

        <div className="dashboard-grid premium-chart-grid">
          <section className="panel premium-panel">
            <div className="panel-heading">
              <div>
                <h3>Attendance activity</h3>
                <p>Attendance records across available dates</p>
              </div>

              <span className="chart-period-tag">
                <CalendarDays size={13} />
                Recent dates
              </span>
            </div>

            <div className="chart-container premium-area-chart">
              {dailyData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={dailyData}
                    margin={{
                      top: 10,
                      right: 8,
                      left: -18,
                      bottom: 0,
                    }}
                  >
                    <defs>
                      <linearGradient
                        id="campusPresentGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#4C9676"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#4C9676"
                          stopOpacity={0.01}
                        />
                      </linearGradient>

                      <linearGradient
                        id="campusAbsentGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#D87845"
                          stopOpacity={0.18}
                        />
                        <stop
                          offset="95%"
                          stopColor="#D87845"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="var(--chart-grid)"
                      strokeDasharray="4 5"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: "var(--chart-text)",
                        fontSize: 11,
                      }}
                      dy={10}
                    />

                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: "var(--chart-text)",
                        fontSize: 11,
                      }}
                    />

                    <Tooltip
                      contentStyle={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        borderRadius: "12px",
                        color: "var(--text)",
                        boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="present"
                      name="Present"
                      stroke="#4C9676"
                      fill="url(#campusPresentGradient)"
                      strokeWidth={3}
                      activeDot={{ r: 5 }}
                    />

                    <Area
                      type="monotone"
                      dataKey="absent"
                      name="Absent"
                      stroke="#D87845"
                      fill="url(#campusAbsentGradient)"
                      strokeWidth={2.5}
                      activeDot={{ r: 4 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="chart-empty">
                  <CalendarDays size={32} />
                  <p>No attendance records available yet.</p>
                </div>
              )}
            </div>

            <div className="chart-legend">
              <span>
                <i className="legend-present" /> Present
              </span>
              <span>
                <i className="legend-absent" /> Absent
              </span>
            </div>
          </section>

          <section className="panel premium-panel">
            <div className="panel-heading">
              <div>
                <h3>Attendance distribution</h3>
                <p>Breakdown by attendance status</p>
              </div>
            </div>

            <div className="chart-container premium-pie-chart">
              {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={59}
                      outerRadius={87}
                      paddingAngle={4}
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={pieColors[index]}
                        />
                      ))}
                    </Pie>

                    <Tooltip
                      contentStyle={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        borderRadius: "12px",
                        color: "var(--text)",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="chart-empty">
                  <Users size={32} />
                  <p>No attendance records yet.</p>
                </div>
              )}
            </div>

            <div className="distribution-summary">
              <div>
                <strong>{stats.percentage}%</strong>
                <span>Attendance rate</span>
              </div>

              <div className="distribution-details">
                <span>
                  <i style={{ background: STATUS_COLORS.Present }} />
                  Present <strong>{stats.Present}</strong>
                </span>

                <span>
                  <i style={{ background: STATUS_COLORS.Absent }} />
                  Absent <strong>{stats.Absent}</strong>
                </span>

                <span>
                  <i style={{ background: STATUS_COLORS.Placed }} />
                  Placed <strong>{stats.Placed}</strong>
                </span>

                <span>
                  <i style={{ background: STATUS_COLORS.Engagement }} />
                  Engagement <strong>{stats.Engagement}</strong>
                </span>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* Subject performance */}
      <section className="panel premium-panel subject-performance">
        <div className="panel-heading">
          <div>
            <span className="section-eyebrow">ACADEMIC BREAKDOWN</span>
            <h3>Subject-wise performance</h3>
            <p>Attendance rate by subject</p>
          </div>

          <BookOpen size={21} className="subtle-heading-icon" />
        </div>

        {subjectData.length > 0 ? (
          <div className="subject-chart">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={subjectData}
                layout="vertical"
                margin={{
                  top: 5,
                  right: 20,
                  left: 10,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  stroke="var(--chart-grid)"
                  horizontal={false}
                />

                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tickFormatter={(value) => `${value}%`}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "var(--chart-text)",
                    fontSize: 10,
                  }}
                />

                <YAxis
                  type="category"
                  dataKey="subject"
                  width={135}
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "var(--chart-text)",
                    fontSize: 10,
                  }}
                />

                <Tooltip
                  formatter={(value) => [`${value}%`, "Attendance"]}
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    color: "var(--text)",
                  }}
                />

                <Bar
                  dataKey="percentage"
                  name="Attendance"
                  fill="#4C9676"
                  radius={[0, 7, 7, 0]}
                  barSize={17}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="chart-empty">
            <BookOpen size={32} />
            <p>Subject statistics will appear here.</p>
          </div>
        )}
      </section>

      {/* Lower dashboard */}
      <div className="dashboard-grid premium-lower-grid">
        <section className="panel premium-panel">
          <div className="panel-heading">
            <div>
              <h3>Recently added students</h3>
              <p>Your latest student registrations</p>
            </div>

            <Link to="/students" className="view-all">
              View all <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="table-wrapper">
            <table className="data-table premium-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Student ID</th>
                  <th>Semester</th>
                </tr>
              </thead>

              <tbody>
                {recentStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-cell">
                        <div className="table-avatar">
                          {student.name?.charAt(0)}
                        </div>

                        <div>
                          <strong>{student.name}</strong>
                          <span>{student.department}</span>
                        </div>
                      </div>
                    </td>

                    <td>{student.studentId}</td>
                    <td>
                      <span className="semester-pill">
                        Sem {student.semester}
                      </span>
                    </td>
                  </tr>
                ))}

                {recentStudents.length === 0 && (
                  <tr>
                    <td colSpan="3" className="empty-table">
                      No students available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel premium-panel">
          <div className="panel-heading">
            <div>
              <h3>Low attendance alerts</h3>
              <p>Students below {threshold}% attendance</p>
            </div>

            <div className="alert-heading-icon">
              <AlertTriangle size={18} />
            </div>
          </div>

          {studentPerformance.length > 0 ? (
            <div className="low-attendance-list">
              {studentPerformance.map((student) => (
                <div
                  className="low-attendance-item"
                  key={student.id}
                >
                  <div className="low-student-avatar">
                    {student.name?.charAt(0)}
                  </div>

                  <div className="low-student-info">
                    <strong>{student.name}</strong>
                    <span>
                      {student.studentId} · {student.totalClasses} records
                    </span>

                    <div className="attendance-progress">
                      <span
                        style={{
                          width: `${student.percentage}%`,
                        }}
                      />
                    </div>
                  </div>

                  <strong className="low-percentage">
                    {student.percentage}%
                  </strong>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-alerts">
              <CheckCircle2 size={35} />
              <strong>All looking good!</strong>
              <p>
                No students are currently below the attendance
                threshold.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Recent activity */}
      <section className="panel premium-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent attendance activity</h3>
            <p>Latest attendance records in your system</p>
          </div>

          <Link to="/attendance" className="view-all">
            Manage attendance <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="table-wrapper">
          <table className="data-table premium-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentActivity.map((record) => {
                const status = record.displayStatus;

                const statusClass =
                  status === "Present"
                    ? "status-present"
                    : status === "Absent"
                    ? "status-absent"
                    : status === "Placed"
                    ? "status-internship"
                    : "status-engagement";

                return (
                  <tr key={record.id}>
                    <td>
                      <strong>{record.studentName}</strong>
                    </td>
                    <td>{record.subject || "—"}</td>
                    <td>
                      {record.date ? formatDate(record.date) : "—"}
                    </td>
                    <td>
                      <span className={`status-badge ${statusClass}`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}

              {recentActivity.length === 0 && (
                <tr>
                  <td colSpan="4" className="empty-table">
                    No attendance activity available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="dashboard-footnote">
        <BriefcaseBusiness size={14} />
        <span>
          CampusTrack · Academic insights powered by your attendance
          records.
        </span>
      </div>
    </div>
  );
}

export default Dashboard;
