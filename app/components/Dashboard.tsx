"use client";

import styles from "../styles/Dashboard.module.css";

const rooms = [
  { name: "Alpha Room", status: "Available" },
  { name: "Beta Room", status: "In Use" },
  { name: "Delta Room", status: "Maintenance" },
  { name: "Omega Room", status: "Available" },
];

const bookings = [
  { date: "3 May 2022", time: "6:00 - 19:55", room: "Alpha Room", title: "Johna Meeting", status: "At Now" },
  { date: "3 May 2022", time: "15:00 - 17:00", room: "Beta Room", title: "Betat Weeting", status: "NotNow" },
  { date: "1 May 2022", time: "19:00 - 17:00", room: "Delta Room", title: "Abul Massan", status: "In Use" },
  { date: "22 May 2022", time: "8:50 - 10:00", room: "Omega Room", title: "Johnay Meeting", status: "At Now" },
];

function getRoomStatusClass(status: string) {
  switch (status) {
    case "Available": return styles.statusAvailable;
    case "In Use": return styles.statusInUse;
    case "Maintenance": return styles.statusMaintenance;
    default: return "";
  }
}

export default function Dashboard() {
  return (
    <div className={styles.page}>

      <main className={styles.main}>
        <h1 className={styles.welcome}>Welcome</h1>
        <div className={styles.roomCards}>
          {rooms.map((room) => (
            <div key={room.name} className={styles.roomCard}>
              <p className={styles.roomName}>{room.name}</p>
              <button className={`${styles.roomStatus} ${getRoomStatusClass(room.status)}`}>
                {room.status === "Available" && <span className={styles.checkIcon}>&#10003;</span>}
                {room.status === "In Use" && <span className={styles.dotIcon}>&#9632;</span>}
                {room.status === "Maintenance" && <span className={styles.dotIcon}>&#9632;</span>}
                {room.status}
              </button>
            </div>
          ))
          }
        </div>

        <div className={styles.bookingsCard}>
          <h2 className={styles.sectionTitle}>Upcoming Bookings</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Room</th>
                <th>Meeting Title</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, i) => (
                <tr key={i}>
                  <td>{b.date}</td>
                  <td>{b.time}</td>
                  <td>{b.room}</td>
                  <td>{b.title}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
