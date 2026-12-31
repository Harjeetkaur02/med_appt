import React, { useEffect, useState } from "react";
import "./Notification.css";

const Notification = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [appointmentData, setAppointmentData] = useState(null);
    
    const [showNotification, setShowNotification] = useState(false);

    const loadNotification = () => {
        setIsLoggedIn(Boolean(sessionStorage.getItem("email")));

        let stored = null;
        try {
            stored = JSON.parse(localStorage.getItem("appointmentData"));
        } catch (e) {
            stored = null;
        }

        if (stored) {
            setAppointmentData(stored);
            setShowNotification(true);
        } else {
          
            setAppointmentData(null);
            setShowNotification(false);
        }
    };

    useEffect(() => {
        loadNotification(); 

        window.addEventListener("appointmentChange", loadNotification);
        window.addEventListener("storage", loadNotification);

        return () => {
            window.removeEventListener("appointmentChange", loadNotification);
            window.removeEventListener("storage", loadNotification);
        };
    }, []);

    return (
        <div>
           
            {children}

          
            {isLoggedIn && showNotification && appointmentData && (
                <div className="appointment-card">
                    <div className="appointment-card__content">
                        <h3 className="appointment-card__title">Appointment Details</h3>
                        <p className="appointment-card__message">
                            <strong>Doctor:</strong> {appointmentData.doctorName}
                        </p>
                        <p className="appointment-card__message">
                            <strong>Speciality:</strong> {appointmentData.speciality}
                        </p>
                        <p className="appointment-card__message">
                            <strong>Name:</strong> {appointmentData.name}
                        </p>
                        <p className="appointment-card__message">
                            <strong>Phone Number:</strong> {appointmentData.phoneNumber}
                        </p>
                        <p className="appointment-card__message">
                            <strong>Date of Appointment:</strong> {appointmentData.appointmentDate}
                        </p>
                        <p className="appointment-card__message">
                            <strong>Time Slot:</strong> {appointmentData.selectedSlot}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Notification;