import React, { useState } from "react";

function GiveReviews({ onSubmitReview }) {
    const [showForm, setShowForm] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [showWarning, setShowWarning] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        review: "",
        rating: 0,
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRating = (star) => {
        setFormData({ ...formData, rating: star });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.name && formData.review && formData.rating > 0) {
            setShowWarning(false);
            onSubmitReview(formData);
            setIsSubmitted(true);
            setShowForm(false);
            setFormData({ name: "", review: "", rating: 0 });
        } else {
            setShowWarning(true);
        }
    };

    return (
        <div>

            <button
                className="review-btn"
                onClick={() => setShowForm(true)}
                disabled={isSubmitted}
            >
                Click Here
            </button>

            {showForm && (
                <div className="review-overlay">
                    <form className="review-form" onSubmit={handleSubmit}>
                        <h2>Give Your Review</h2>

                        {showWarning && (
                            <p className="warning">Please fill out all fields and select a rating.</p>
                        )}

                        <label htmlFor="name">Name:</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />

                        <label htmlFor="review">Review:</label>
                        <textarea
                            id="review"
                            name="review"
                            rows="4"
                            value={formData.review}
                            onChange={handleChange}
                        />

                        <label>Rating:</label>
                        <div className="star-rating">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <span
                                    key={star}
                                    className={star <= formData.rating ? "star filled" : "star"}
                                    onClick={() => handleRating(star)}
                                >
                                    ★
                                </span>
                            ))}
                        </div>

                        <button type="submit" className="review-submit-btn">Submit</button>
                        <button type="button" className="review-close-btn" onClick={() => setShowForm(false)}>
                            Close
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default GiveReviews;