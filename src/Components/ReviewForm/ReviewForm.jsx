import React, { useState } from "react";
import GiveReviews from "./GiveReviews";
import "./ReviewForm.css";

// Consultations ki list (lab ke sample jaisi)
// Sample consultations (lab ke sample jaisi)
const sampleConsultations = [
    { serialNumber: 1, doctorName: "Dr. John Doe", doctorSpeciality: "Cardiology" },
    { serialNumber: 2, doctorName: "Dr. Jane Smith", doctorSpeciality: "Dermatology" },
  ];
  
  // Agar user ne appointment book ki hai, toh wo doctor bhi list mein jode
  const getConsultations = () => {
    const list = [...sampleConsultations];
    try {
      const booked = JSON.parse(localStorage.getItem("appointmentData"));
      if (booked && booked.doctorName) {
        list.push({
          serialNumber: list.length + 1,
          doctorName: booked.doctorName,
          doctorSpeciality: booked.speciality,
        });
      }
    } catch (e) {
      // kuch nahi, sirf sample list dikhegi
    }
    return list;
  };

const ReviewForm = () => {
    // Har consultation ka review yahan jama hota hai: { serialNumber: {name, review, rating} }
    const consultations = getConsultations();
    const [reviews, setReviews] = useState({});

    const handleReviewSubmit = (serialNumber, reviewData) => {
        setReviews((prev) => ({ ...prev, [serialNumber]: reviewData }));
    };

    return (
        <div className="review-page">
            <h1>Reviews</h1>
            <table className="review-table">
                <thead>
                    <tr>
                        <th>Serial Number</th>
                        <th>Doctor Name</th>
                        <th>Doctor Speciality</th>
                        <th>Provide feedback</th>
                        <th>Review Given</th>
                    </tr>
                </thead>
                <tbody>
                    {consultations.map((item) => {
                        const given = reviews[item.serialNumber];
                        return (
                            <tr key={item.serialNumber}>
                                <td>{item.serialNumber}</td>
                                <td>{item.doctorName}</td>
                                <td>{item.doctorSpeciality}</td>
                                <td>
                                <GiveReviews
                    onSubmitReview={(review) => handleReviewSubmit(item.serialNumber, review)}
                  />
                                </td>
                                <td>
                                    {given && (
                                        <div className="review-given">
                                            <div className="review-stars">
                                                {"★".repeat(given.rating)}
                                                {"☆".repeat(5 - given.rating)}
                                            </div>
                                            <div>{given.review}</div>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default ReviewForm;