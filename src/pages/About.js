const About = () => {
  return (
    <div className="container my-5">
      {/* Page Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">About Our Library Management System</h1>
        <p className="text-muted">
          Simplifying the way libraries manage, organize, and share knowledge.
        </p>
      </div>

      {/* About Content */}
      <div className="row align-items-center">
        {/* Image Section */}
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGlicmFyeXxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000"
            alt="Library"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Text Section */}
        <div className="col-md-6">
          <h3 className="fw-semibold mb-3">Our Mission</h3>
          <p className="text-secondary">
            Our mission is to make library operations easier, faster, and more efficient.
            The Library Management System is designed to help administrators, librarians, and
            readers manage books, issue records, and user information seamlessly.
          </p>
          <ul className="list-unstyled mt-3">
            <li className="mb-2">
              <i className="bi bi-book-fill text-primary me-2"></i>
              Efficient Book Cataloging and Tracking
            </li>
            <li className="mb-2">
              <i className="bi bi-people-fill text-success me-2"></i>
              Easy Member Management
            </li>
            <li>
              <i className="bi bi-laptop-fill text-warning me-2"></i>
              Modern and User-Friendly Interface
            </li>
          </ul>
        </div>
      </div>

      {/* Values Section */}
      <div className="row text-center mt-5">
        <h3 className="fw-bold mb-4">Our Core Values</h3>
        <div className="col-md-4 mb-4">
          <i className="bi bi-lightbulb-fill text-warning fs-1"></i>
          <h5 className="mt-3">Innovation</h5>
          <p className="text-muted">
            We bring modern solutions to traditional library systems using the latest technology.
          </p>
        </div>
        <div className="col-md-4 mb-4">
          <i className="bi bi-gear-fill text-primary fs-1"></i>
          <h5 className="mt-3">Automation</h5>
          <p className="text-muted">
            Automated processes reduce manual work and enhance productivity.
          </p>
        </div>
        <div className="col-md-4 mb-4">
          <i className="bi bi-people-fill text-success fs-1"></i>
          <h5 className="mt-3">Community</h5>
          <p className="text-muted">
            We aim to build a strong network of readers, librarians, and institutions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
