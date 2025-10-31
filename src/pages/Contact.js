import { useState } from "react";
import { db } from "../firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "contactMessages"), {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        createdAt: serverTimestamp(),
      });
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Error sending message. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="container my-5">
      {/* Page Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Contact the Library Team</h1>
        <p className="text-muted">
          Have a question or need help with your library? We’re here to assist you.
        </p>
      </div>

      {/* Contact Info & Form Section */}
      <div className="row justify-content-center">
        {/* Contact Information */}
        <div className="col-md-5 mb-4">
          <h4 className="fw-semibold mb-3">Library Information</h4>
          <p className="text-secondary">
            Reach out for assistance with borrowing books, accessing your account, or using
            our digital library services.
          </p>

          <ul className="list-unstyled mt-4">
            <li className="mb-3">
              <i className="bi bi-geo-alt-fill text-danger me-2"></i>
              Central Library, Hyderabad, Telangana
            </li>
            <li className="mb-3">
              <i className="bi bi-envelope-fill text-primary me-2"></i>
              support@librarysystem.com
            </li>
            <li className="mb-3">
              <i className="bi bi-telephone-fill text-success me-2"></i>
              +91 98765 43210
            </li>
          </ul>

          {/* Social Icons */}
          <div className="mt-4">
            <a href="/" className="text-dark me-3 fs-4"><i className="bi bi-facebook"></i></a>
            <a href="/" className="text-dark me-3 fs-4"><i className="bi bi-twitter"></i></a>
            <a href="/" className="text-dark me-3 fs-4"><i className="bi bi-linkedin"></i></a>
            <a href="/" className="text-dark fs-4"><i className="bi bi-instagram"></i></a>
          </div>
        </div>

        {/* Compact Contact Form */}
        <div className="col-md-5">
          <form
            className="p-4 border rounded shadow-sm bg-light"
            onSubmit={handleSubmit}
          >
            <h5 className="fw-semibold mb-4 text-center">Send Us a Message</h5>

            <div className="mb-3">
              <label className="form-label fw-semibold">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control form-control-sm"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control form-control-sm"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-control form-control-sm"
                rows="3"
                placeholder="Write your message..."
                required
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="btn btn-primary btn-sm px-4 w-100 mb-2"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    <i className="bi bi-send-fill me-2"></i>Send
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
