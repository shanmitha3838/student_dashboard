import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Card, Table, Navbar, Nav } from 'react-bootstrap';

function App() {
  return (
    <div style={{ background: '#f0f2f5', minHeight: '100vh' }}>
      {/* Top Navbar - Header */}
      <Navbar bg="dark" variant="dark" className="px-4 shadow-sm">
        <Container>
          <Navbar.Brand href="#" className="fw-bold">Student Dashboard</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link href="#">My Profile</Nav.Link>
            <Nav.Link href="#" className="text-danger">Logout</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-5">
        {/* Welcome Section */}
        <div className="mb-4">
          <h2 className="fw-bold">Welcome Back, Student!</h2>
          <p className="text-secondary">Here is your performance overview for this semester.</p>
        </div>
        
        {/* Summary Stats Cards */}
        <Row className="mb-4">
          <Col md={4}>
            <Card className="shadow-sm border-0 bg-primary text-white p-3 mb-3">
              <h5>Attendance</h5>
              <h3 className="fw-bold">95%</h3>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow-sm border-0 bg-success text-white p-3 mb-3">
              <h5>Overall GPA</h5>
              <h3 className="fw-bold">8.9</h3>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow-sm border-0 bg-warning text-dark p-3 mb-3">
              <h5>Due Tasks</h5>
              <h3 className="fw-bold">3</h3>
            </Card>
          </Col>
        </Row>

        {/* Semester Grades Table */}
        <Card className="shadow-sm border-0 p-4">
          <h4 className="mb-4 text-secondary fw-bold">Current Semester Grades</h4>
          <Table hover responsive striped>
            <thead className="table-dark text-center">
              <tr>
                <th>Subject Name</th>
                <th>Course Code</th>
                <th>Grade</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody className="text-center">
              <tr>
                <td>React Web Development</td>
                <td>CS101</td>
                <td>A+</td>
                <td><span className="badge bg-success px-3">Pass</span></td>
              </tr>
              <tr>
                <td>Database Management</td>
                <td>DB303</td>
                <td>A</td>
                <td><span className="badge bg-success px-3">Pass</span></td>
              </tr>
              <tr>
                <td>UI/UX Principles</td>
                <td>DS202</td>
                <td>B+</td>
                <td><span className="badge bg-success px-3">Pass</span></td>
              </tr>
              <tr>
                <td>Professional Ethics</td>
                <td>HU505</td>
                <td>-</td>
                <td><span className="badge bg-secondary px-3">Upcoming</span></td>
              </tr>
            </tbody>
          </Table>
        </Card>
      </Container>

      {/* Simple Footer */}
      <footer className="text-center py-4 text-muted">
        <small>© 2024 Student Management System</small>
      </footer>
    </div>
  );
}

export default App;