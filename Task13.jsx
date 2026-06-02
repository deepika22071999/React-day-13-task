import { useSearchParams } from "react-router-dom";

function Task13() {

  const users = [
    { id: 1, name: "Reshma", email: "reshma@gmail.com", role: "Developer", location: "Chennai" },
    { id: 2, name: "Derin", email: "derin@gmail.com", role: "Tester", location: "Mumbai" },
    { id: 3, name: "Gokul", email: "gokul@gmail.com", role: "Designer", location: "Delhi" },
    { id: 4, name: "Yoga", email: "yoga@gmail.com", role: "Manager", location: "Bangalore" },
    { id: 5, name: "Kevin", email: "kevin@gmail.com", role: "Developer", location: "Hyderabad" },
    { id: 6, name: "Ravi", email: "ravi@gmail.com", role: "Tester", location: "Chennai" },
    { id: 7, name: "Arun", email: "arun@gmail.com", role: "Designer", location: "Coimbatore" },
    { id: 8, name: "Vijay", email: "vijay@gmail.com", role: "Manager", location: "Madurai" },
    { id: 9, name: "Ajay", email: "ajay@gmail.com", role: "Developer", location: "Trichy" },
    { id: 10, name: "Madhan", email: "madhan@gmail.com", role: "Tester", location: "Salem" },
    { id: 11, name: "Jo", email: "jo@gmail.com", role: "Developer", location: "Erode" },
    { id: 12, name: "Hem", email: "hem@gmail.com", role: "Manager", location: "Vellore" },
    { id: 13, name: "Raja", email: "raja@gmail.com", role: "Designer", location: "Pondicherry" },
    { id: 14, name: "Surya", email: "surya@gmail.com", role: "Developer", location: "Chennai" },
    { id: 15, name: "Sharmi", email: "sharmi@gmail.com", role: "Designer", location: "Delhi" },
    { id: 16, name: "Deepak", email: "deepak@gmail.com", role: "Tester", location: "Madurai" },
    { id: 17, name: "Deepika", email: "deepika@gmail.com", role: "developer", location: "Salem" },
    { id: 18, name: "Ramesh", email: "ramesh@gmail.com", role: "Developer", location: "Bangalore" },
    { id: 19, name: "Vignesh", email: "vignesh@gmail.com", role: "Tester", location: "Hyderabad" },
    { id: 20, name: "Hari", email: "hari@gmail.com", role: "Manager", location: "Chennai" },
  ];

  const [searchParams, setSearchParams] = useSearchParams();

  const currentPage =
    Number(searchParams.get("page")) || 1;

  const recordsPerPage = 5;

  const startIndex =
    (currentPage - 1) * recordsPerPage;

  const currentUsers =
    users.slice(
      startIndex,
      startIndex + recordsPerPage
    );

  const totalPages =
    Math.ceil(users.length / recordsPerPage);

  const handlePrevious = () => {
    if (currentPage > 1) {
      setSearchParams({
        page: currentPage - 1,
      });
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setSearchParams({
        page: currentPage + 1,
      });
    }
  };

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          User Pagination
        </h1>

        <table style={styles.table}>

          <thead>

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Location</th>
            </tr>

          </thead>

          <tbody>

            {currentUsers.map((user) => (

              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.location}</td>
              </tr>

            ))}

          </tbody>

        </table>

        <div style={styles.pagination}>

          <button
            onClick={handlePrevious}
            disabled={currentPage === 1}
            style={styles.button}
          >
            Previous
          </button>

          <span style={styles.page}>
            Page {currentPage}
          </span>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            style={styles.button}
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
}

const styles = {

  container: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg,#667eea,#764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  card: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "20px",
    width: "95%",
    maxWidth: "1000px",
    boxShadow:
      "0 5px 15px rgba(0,0,0,0.3)",
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "center",
  },

  pagination: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
  },

  button: {
    padding: "10px 20px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
  },

  page: {
    fontSize: "18px",
    fontWeight: "bold",
  },
};

export default Task13;