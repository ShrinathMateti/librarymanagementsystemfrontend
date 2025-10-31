const Home = () => {
  return (
    <div>
      {/* Hero Carousel */}
      <div
        id="carouselExampleControls"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://cdn.prod.website-files.com/65fabbf8f7f7323a634a308c/6697a8662e63dfe68b424df5_Group%201171275865.png"
              className="d-block w-100"
              alt="library-banner1"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://www.ncub.co.uk/wp-content/uploads/2024/11/AdobeStock_786450896-scaled.jpeg"
              className="d-block w-100"
              alt="library-banner2"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://dreams-technology.com/public/images/library.png"
              className="d-block w-100"
              alt="library-banner3"
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Welcome Section */}
      <section className="container my-5 text-center">
        <h2 className="fw-bold">Welcome to Smart Library Management System</h2>
        <p className="text-muted mt-3">
          Our Library Management System helps you manage books, track borrowing
          and returns, and streamline all library operations efficiently.
          Whether you’re a student, librarian, or admin, our platform provides a
          seamless and user-friendly experience.
        </p>
      </section>

      {/* Features Section */}
      <section className="container my-5">
        <h3 className="fw-bold text-center mb-4">Key Features</h3>
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <i className="bi bi-book-half fs-1 text-primary mb-3"></i>
            <h5>Book Management</h5>
            <p className="text-muted">
              Add, update, or remove books easily from the system with complete
              catalog control.
            </p>
          </div>
          <div className="col-md-4 mb-4">
            <i className="bi bi-people-fill fs-1 text-success mb-3"></i>
            <h5>User Management</h5>
            <p className="text-muted">
              Manage members, track their activities, and monitor borrowing
              history efficiently.
            </p>
          </div>
          <div className="col-md-4 mb-4">
            <i className="bi bi-journal-check fs-1 text-warning mb-3"></i>
            <h5>Issue & Return</h5>
            <p className="text-muted">
              Simplify the process of issuing and returning books with automatic
              status updates.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h3 className="fw-bold mb-4">Why Choose Our System?</h3>
          <div className="row">
            <div className="col-md-4 mb-4">
              <i className="bi bi-speedometer2 fs-1 text-primary mb-3"></i>
              <h5>Fast & Reliable</h5>
              <p className="text-muted">
                Our system ensures quick access to books, members, and records
                with minimal effort.
              </p>
            </div>
            <div className="col-md-4 mb-4">
              <i className="bi bi-lock-fill fs-1 text-danger mb-3"></i>
              <h5>Secure Data</h5>
              <p className="text-muted">
                We prioritize data security with authentication and role-based
                access control.
              </p>
            </div>
            <div className="col-md-4 mb-4">
              <i className="bi bi-bar-chart-line-fill fs-1 text-success mb-3"></i>
              <h5>Detailed Reports</h5>
              <p className="text-muted">
                Generate insightful reports for books issued, overdue, and
                library performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="container text-center my-5">
        <div className="p-5 bg-primary text-light rounded shadow">
          <h3 className="fw-bold mb-3">Manage Your Library with Ease</h3>
          <p className="mb-4">
            Experience a smarter, faster, and more efficient way to handle all
            your library tasks.
          </p>
          <button className="btn btn-light fw-semibold">
            <i className="bi bi-arrow-right-circle me-2"></i>Get Started
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
