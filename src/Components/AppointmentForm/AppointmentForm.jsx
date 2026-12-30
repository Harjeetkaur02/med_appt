import React, { useState } from "react";

const AppointmentForm = ({ doctorName, doctorSpeciality, onSubmit }) => {
    const [name, setName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [appointmentDate, setAppointmentDate] = useState("");
    const [selectedSlot, setSelectedSlot] = useState("");

    const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
        .toISOString()
        .split("T")[0];

    const timeSlots = [
        "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
        "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
    ];

    const handleFormSubmit = (e) => {
        e.preventDefault();
        onSubmit({ name, phoneNumber, appointmentDate, selectedSlot });
        setName("");
        setPhoneNumber("");
        setAppointmentDate("");
        setSelectedSlot("");
    };

    return (
        <form onSubmit={handleFormSubmit} className="appointment-form">
            <div className="form-group">
                <label htmlFor="name">Name:</label>
                <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number:</label>
                <input
                    type="tel"
                    id="phoneNumber"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                    maxLength="10"
                    pattern="[0-9]{10}"
                    title="Enter exactly 10 digits"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="appointmentDate">Date of Appointment:</label>
                <input type="date" id="appointmentDate" value={appointmentDate} min={today} onChange={(e) => setAppointmentDate(e.target.value)} required />
            </div>

            <div className="form-group">
                <label htmlFor="timeSlot">Book Time Slot:</label>
                <select id="timeSlot" value={selectedSlot} onChange={(e) => setSelectedSlot(e.target.value)} required>
                    <option value="" disabled>Select a time slot</option>
                    {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                    ))}
                </select>
            </div>

            <button type="submit">Book Now</button>
        </form>
    );
};

export default AppointmentForm;