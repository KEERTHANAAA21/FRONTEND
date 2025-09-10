import React from "react";
import styles from "../assets/styles/dashboard.module.css";

const Dashboard = () => {
  return (
    <div className={styles.dashboard}>
      <h1 className={styles.heading}>🎓 Student Dashboard</h1>

      <div className={styles.cards}>
        {/* Attendance */}
        <div className={styles.card}>
          <h2>📊 Attendance</h2>
          <p>Present: 85%</p>
        </div>

        {/* Resource Analytics */}
        <div className={styles.card}>
          <h2>📂 Resource Analytics</h2>
          <p>Projector used: 12 hrs/week</p>
          <p>Library hours: 8 hrs/week</p>
        </div>

        {/* Alerts */}
        <div className={styles.card}>
          <h2>🚨 Alerts</h2>
          <p>No pending alerts</p>
        </div>

        {/* Results */}
        <div className={styles.card}>
          <h2>📑 Results</h2>
          <p>CGPA: 7.8</p>
          <p>Last Semester: 75%</p>
        </div>

        {/* Timetable */}
        <div className={styles.card}>
          <h2>🗓️ Timetable</h2>
          <ul>
            <li>Mon: DS - 9:00 AM</li>
            <li>Tue: ML - 10:00 AM</li>
            <li>Wed: OS - 11:00 AM</li>
            <li>Thu: CN - 2:00 PM</li>
            <li>Fri: Project Lab - 3:00 PM</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
