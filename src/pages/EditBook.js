import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [bookData, setBookData] = useState({
    bookTitle: "",
    studentName: "",
    issueDate: "",
    returnDate: "",
    imageUrl: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Fetch book issue details by ID
  useEffect(() => {
    axios
      .get(`http://localhost:8080/bookissue/${id}`)
      .then((res) => {
        setBookData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching book data:", err);
        setError("Failed to fetch book details. Please try again later.");
        setLoading(false);
      });
  }, [id]);

  // ✅ Handle input change
  const handleChange = (e) => {
    setBookData({ ...bookData, [e.target.name]: e.target.value });
  };

  // ✅ Handle form submission (PUT request)
  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:8080/bookissue/${id}`, bookData)
      .then(() => {
        alert(`✅ Book "${bookData.bookTitle}" updated successfully!`);
        navigate("/dashboard");
      })
      .catch((err) => {
        console.error("Error updating book:", err);
        alert("❌ Failed to update book details. Please try again.");
      });
  };

  if (loading) {
    return (
      <div className="container text-center my-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3 fw-semibold">Loading book details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container text-center my-5">
        <p className="text-danger fw-semibold">{error}</p>
        <Link to="/dashboard" className="btn btn-outline-secondary mt-3">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="container my-5 py-3">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary">
          <i className="bi bi-pencil-square me-2"></i>Edit Book Details
        </h2>
        <Link to="/dashboard" className="btn btn-outline-secondary">
          <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
        </Link>
      </div>

      {/* Form Card */}
      <div className="card shadow-sm border-0 p-4">
        <form onSubmit={handleSubmit}>
          <div className="row g-4">
            {/* Book Image URL */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">Book Image URL</label>
              <input
                type="url"
                name="imageUrl"
                className="form-control"
                placeholder="Enter book image URL"
                value={bookData.imageUrl}
                onChange={handleChange}
                required
              />
            </div>

            {/* Preview */}
            {bookData.imageUrl && (
              <div className="col-md-6 d-flex align-items-center">
                <img
                  src={bookData.imageUrl}
                  alt="Book"
                  className="rounded shadow-sm border"
                  style={{ width: "100px", height: "140px", objectFit: "cover" }}
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/100x140?text=No+Image")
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
                value={bookData.bookTitle}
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
                value={bookData.studentName}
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
                value={bookData.issueDate}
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
                value={bookData.returnDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Submit Button */}
            <div className="col-12 text-end mt-3">
              <button type="submit" className="btn btn-primary px-4">
                <i className="bi bi-save me-2"></i>Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBook;
