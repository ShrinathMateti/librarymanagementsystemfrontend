import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const IssueBook = () => {
  const [formData, setFormData] = useState({
    imageUrl: "",
    bookTitle: "",
    studentName: "",
    issueDate: "",
    returnDate: "",
    remarks: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (
      !formData.imageUrl ||
      !formData.bookTitle ||
      !formData.studentName ||
      !formData.issueDate ||
      !formData.returnDate
    ) {
      setMessage("⚠️ Please fill in all the required fields.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      // API call to backend
      const response = await axios.post("http://localhost:8080/bookissue", {
        image: formData.imageUrl,
        bookTitle: formData.bookTitle,
        studentName: formData.studentName,
        issueDate: formData.issueDate,
        returnDate: formData.returnDate,
        remarks: formData.remarks,
      });

      if (response.status === 200 || response.status === 201) {
        setMessage(
          `✅ "${formData.bookTitle}" issued to ${formData.studentName} successfully!`
        );

        // Reset form
        setFormData({
          imageUrl: "",
          bookTitle: "",
          studentName: "",
          issueDate: "",
          returnDate: "",
          remarks: "",
        });

        // Redirect after short delay
        setTimeout(() => navigate("/dashboard"), 1500);
      } else {
        setMessage("❌ Failed to issue the book. Please try again.");
      }
    } catch (error) {
      console.error("Error issuing book:", error);
      setMessage("❌ Server error. Please check backend or try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5 py-2">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-primary mb-0">
            <i className="bi bi-journal-plus me-2"></i>Issue Book
          </h2>
          <p className="text-muted mb-0">
            Assign a book to a student from the library records.
          </p>
        </div>
        <Link to="/dashboard" className="btn btn-outline-secondary">
          <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
        </Link>
      </div>

      {/* Message */}
      {message && (
        <div
          className={`alert ${
            message.startsWith("⚠️")
              ? "alert-warning"
              : message.startsWith("✅")
              ? "alert-success"
              : "alert-danger"
          } d-flex align-items-center`}
          role="alert"
        >
          {message}
        </div>
      )}

      {/* Issue Book Form */}
      <div className="card shadow-sm border-0">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              {/* Book Image URL */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Book Image URL</label>
                <input
                  type="url"
                  name="imageUrl"
                  className="form-control"
                  placeholder="Enter book image URL"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Preview */}
              {formData.imageUrl && (
                <div className="col-md-6 d-flex align-items-center">
                  <img
                    src={formData.imageUrl}
                    alt="Book Preview"
                    className="img-thumbnail rounded shadow-sm"
                    style={{
                      width: "150px",
                      height: "200px",
                      objectFit: "cover",
                    }}
                    onError={(e) =>
                      (e.target.src =
                        "https://via.placeholder.com/150x200?text=No+Image")
                    }
                  />
                </div>
              )}

              {/* Book Title */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Book Title</label>
                <input
                  type="text"
                  name="bookTitle"
                  className="form-control"
                  placeholder="Enter book title"
                  value={formData.bookTitle}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Student Name */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Student Name</label>
                <input
                  type="text"
                  name="studentName"
                  className="form-control"
                  placeholder="Enter student name"
                  value={formData.studentName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Issue Date */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Issue Date</label>
                <input
                  type="date"
                  name="issueDate"
                  className="form-control"
                  value={formData.issueDate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Return Date */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Return Date</label>
                <input
                  type="date"
                  name="returnDate"
                  className="form-control"
                  value={formData.returnDate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Remarks */}
              <div className="col-12">
                <label className="form-label fw-semibold">Remarks</label>
                <textarea
                  name="remarks"
                  className="form-control"
                  rows="3"
                  placeholder="Note..."
                  value={formData.remarks}
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="col-12 text-end mt-3">
                <button
                  type="submit"
                  className="btn btn-primary px-4"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                      ></span>
                      Issuing...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check2-circle me-2"></i>Issue Book
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default IssueBook;
