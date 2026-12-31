import React, { useState } from "react";
import GiveReviews from "./GiveReviews";
import "./ReviewForm.css";

// Consultations ki list (lab ke sample jaisi)
const consultations = [
    { serialNumber: 1, doctorName: "Dr. John Doe", doctorSpeciality: "Cardiology" },
    { serialNumber: 2, doctorName: "Dr. Jane Smith", doctorSpeciality: "Dermatology" },
];

const ReviewForm = () => {
    // Har consultation ka review yahan jama hota hai: { serialNumber: {name, review, rating} }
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