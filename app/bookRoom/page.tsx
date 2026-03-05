"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "../styles/bookRoom.module.css";

export default function BookRoom() {
    const router = useRouter();
    const [form, setForm] = useState({
        date: "",
        startTime: "",
        endTime: "",
        room: "",
        title: "",
        description: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Booking submitted:", form);
        router.push("/bookings");
    };

    return (
        <div className={styles.pageWrapper}>
            <div className={styles.card}>
                <div className={styles.cardHeader}>
                    <h2 className={styles.cardTitle}>Book a Meeting Room</h2>
                    <button className={styles.closeButton} onClick={() => router.back()}>✕</button>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label className={styles.label}>Date</label>
                            <input type="date" name="date" value={form.date} onChange={handleChange} className={styles.input} required />
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>Start Time</label>
                            <input type="time" name="startTime" value={form.startTime} onChange={handleChange} className={styles.input} required />
                        </div>
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label className={styles.label}>Stat Time</label>
                            <input type="time" name="statTime" value={form.startTime} onChange={handleChange} className={styles.input} />
                        </div>
                        <div className={styles.field}>
                            <label className={styles.label}>End Time</label>
                            <input type="time" name="endTime" value={form.endTime} onChange={handleChange} className={styles.input} required />
                        </div>
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Room</label>
                        <input type="text" name="room" value={form.room} onChange={handleChange} placeholder="Enter room name" className={styles.input} required />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Meeting Title</label>
                        <input type="text" name="title" value={form.title} onChange={handleChange} className={styles.input} required />
                    </div>

                    <div className={styles.field}>
                        <label className={styles.label}>Description</label>
                        <textarea name="description" value={form.description} onChange={handleChange} className={styles.textarea} rows={3} />
                    </div>
                    
                    <div className={styles.actions}>
                        <button type="button" className={styles.cancelButton} onClick={() => router.back()}>Cancel</button>
                        <button type="submit" className={styles.submitButton}>Book Now</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
