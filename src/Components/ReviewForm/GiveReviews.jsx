import React, { useState } from "react";

// Ek consultation ke feedback ka button, form aur rating
function GiveReviews({ onSubmitReview }) {
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false); // Step 5: ek hi baar feedback
  const [showWarning, setShowWarning] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    review: "",
    rating: 0,
  });

  // Name aur Review ke input badalne par
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Step 6: star par click karne par rating set karo
  const handleRating = (star) => {
    setFormData({ ...formData, rating: star });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Sab fields bhare hone chahiye (rating bhi 1 se 5)
    if (formData.name && formData.review && formData.rating > 0) {
      setShowWarning(false);
      onSubmitReview(formData); // Step 4: review parent ke "Review Given" mein jayega
      setIsSubmitted(true);     // Step 5: button ab disable
      setShowForm(false);
      setFormData({ name: "", review: "", rating: 0 });
    } else {
      setShowWarning(true);
    }
  };

  return (
    <div>
      {/* Button: submit ke baad disabled ho jata hai */}
      <button
        className="review-btn"
        onClick={() => setShowForm(true)}
        disabled={isSubmitted}
      >
        Click Here
      </button>

      {/* Feedback form */}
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