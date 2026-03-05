
"use client";
import Link from "next/link";
import styles from "../styles/Navbar.module.css";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleBookNow = () => {
        router.push("/bookRoom")
    }

    return (
        <nav style={{
            display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "1.7rem", gap: "2rem", backgroundColor: "#0f172a",
            color: "#f1f5f9", position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, borderBottom: "1px solid #334155",
        }}>
            <h2 className={styles.appTitle}>SLOTBASE</h2>
            <Link href="/" className={pathname === "/" ? styles.active : styles.link}>Dashboard</Link>
            <Link href="/bookings" className={pathname === "/bookings" ? styles.active : styles.link}>Bookings</Link>
            <button onClick={handleBookNow} className={styles.bookButton}>Book Now</button>
        </nav>
    )
}