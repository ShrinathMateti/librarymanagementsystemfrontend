import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Fetch issued books
  useEffect(() => {
    axios
      .get("http://localhost:8080/bookissues")
      .then((res) => {
        setBooks(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load issued books.");
        setLoading(false);
      });
  }, []);

  // Navigate to Edit Page
  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  // Delete Function
  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      axios
        .delete(`http://localhost:8080/bookissue/${id}`)
        .then(() => {
          setBooks(books.filter((book) => book.id !== id));
        })
        .catch((err) => {
          console.error(err);
          alert("Failed to delete the record. Please try again.");
        });
    }
  };

  return (
    <div className="container my-5 py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold text-primary mb-0">
            <i className="bi bi-journal-bookmark-fill me-2"></i>Library
            Dashboard
          </h2>
          <p className="text-muted mb-0">
            Manage issued books and library records.
          </p>
        </div>
        <Link to="/issuebook" className="btn btn-warning">
          <i className="bi bi-journal-plus me-2"></i>Issue Book
        </Link>
      </div>

      {/* Loading / Error States */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-muted">Loading issued books...</p>
        </div>
      )}
      {error && <div className="alert alert-danger text-center">{error}</div>}

      {/* Book Table */}
      {!loading && !error && (
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-striped align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th>Book Image</th>
                <th>Book Title</th>
                <th>Issue Date</th>
                <th>Given To</th>
                <th>Return Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.length > 0 ? (
                books.map((book, index) => (
                  <tr key={book.id}>
                    <td>{index + 1}</td>
                    <td>
                      <img
                        src={
                          book.imageUrl || "https://via.placeholder.com/60x80"
                        }
                        alt={book.title}
                        className="rounded"
                        style={{
                          width: "60px",
                          height: "80px",
                          objectFit: "cover",
                        }}
                      />
                    </td>
                    <td className="fw-semibold">
                      {book.bookTitle || book.title}
                    </td>
                    <td>{book.issueDate}</td>
                    <td>{book.studentName || book.issuedTo}</td>
                    <td>{book.returnDate}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => handleEdit(book.id)}
                      >
                        <i className="bi bi-pencil-square"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() =>
                          handleDelete(book.id, book.bookTitle || book.title)
                        }
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-muted py-4">
                    <i className="bi bi-journal-x fs-4 me-2"></i>No issued books
                    yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
