import { useState } from "react";
import { FileText, TrendingUp, Users, Building2, Download, Calendar } from "lucide-react";
import { Container, Row, Col, Card, ListGroup, Form, Button, Table, Badge, ProgressBar } from 'react-bootstrap';
import {
  mockStudents,
  mockWomen,
  mockProfessors,
  mockColleges,
  mockCompanies,
  mockIndividuals,
  mockSchemeApplications,
  mockIncubationCenters,
} from "../data/mockData.js";

export function ReportsAnalytics() {
  const [activeReport, setActiveReport] = useState("registration");
  const [dateRange, setDateRange] = useState("monthly");

  const reportTypes = [
    { id: "registration", label: "Registration Statistics", icon: Users },
    { id: "scheme", label: "Scheme Utilization & Success", icon: TrendingUp },
    { id: "women", label: "Women Entrepreneurship", icon: Users },
    { id: "incubation", label: "Incubation Center Performance", icon: Building2 },
  ];

  const registrationData = [
    { category: "Students", count: mockStudents.length, growth: "+15%", variant: "primary" },
    { category: "Women", count: mockWomen.length, growth: "+22%", variant: "success" },
    { category: "Professors", count: mockProfessors.length, growth: "+8%", variant: "warning" },
    { category: "Colleges", count: mockColleges.length, growth: "+5%", variant: "info" },
    { category: "Companies", count: mockCompanies.length, growth: "+12%", variant: "danger" },
    { category: "Individuals", count: mockIndividuals.length, growth: "+18%", variant: "secondary" },
  ];

  return (
    <Container fluid className="p-4">
      <div className="mb-4">
        <h2 className="mb-2">Reports & Analytics</h2>
        <p className="text-secondary">Generate comprehensive reports for government and funding bodies</p>
      </div>

      <Row className="g-4 mb-4">
        <Col lg={3}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h6 className="mb-0">Report Types</h6>
            </Card.Header>
            <ListGroup variant="flush">
              {reportTypes.map((report) => {
                const Icon = report.icon;
                return (
                  <ListGroup.Item
                    key={report.id}
                    active={activeReport === report.id}
                    onClick={() => setActiveReport(report.id)}
                    action
                    className="d-flex align-items-center gap-2"
                  >
                    <Icon size={18} />
                    <span className="small">{report.label}</span>
                  </ListGroup.Item>
                );
              })}
            </ListGroup>
          </Card>

          <Card className="border-0 shadow-sm mt-3">
            <Card.Header className="bg-white border-bottom">
              <h6 className="mb-0">
                <Calendar size={16} className="me-2" />
                Date Range
              </h6>
            </Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label className="small">Period</Form.Label>
                <Form.Select size="sm" value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                  <option value="yearly">Yearly</option>
                  <option value="custom">Custom Range</option>
                </Form.Select>
              </Form.Group>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={9}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  {reportTypes.find(r => r.id === activeReport)?.label}
                </h5>
                <div className="btn-group">
                  <Button variant="outline-primary" size="sm">
                    <Download size={14} className="me-2" />
                    Download PDF
                  </Button>
                  <Button variant="outline-success" size="sm">
                    <Download size={14} className="me-2" />
                    Download Excel
                  </Button>
                </div>
              </div>
            </Card.Header>

            <Card.Body>
              {activeReport === "registration" && (
                <>
                  <div className="mb-4">
                    <h6 className="mb-3">Registration Overview</h6>
                    <Row className="g-3">
                      {registrationData.map((item) => (
                        <Col key={item.category} md={4}>
                          <Card className={`border-${item.variant} h-100`}>
                            <Card.Body>
                              <div className="d-flex justify-content-between align-items-start mb-2">
                                <div className="small text-muted">{item.category}</div>
                                <Badge bg={item.variant}>{item.growth}</Badge>
                              </div>
                              <h3 className={`text-${item.variant} mb-0`}>{item.count}</h3>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                  </div>

                  <div>
                    <h6 className="mb-3">Detailed Breakdown</h6>
                    <Table responsive size="sm">
                      <thead className="table-light">
                        <tr>
                          <th>Category</th>
                          <th>Total Registered</th>
                          <th>Active</th>
                          <th>Pending Approval</th>
                          <th>Growth Rate</th>
                        </tr>
                      </thead>
                      <tbody>
                        {registrationData.map((item) => (
                          <tr key={item.category}>
                            <td className="fw-semibold">{item.category}</td>
                            <td>{item.count}</td>
                            <td>
                              <Badge bg="success">{Math.floor(item.count * 0.8)}</Badge>
                            </td>
                            <td>
                              <Badge bg="warning">{Math.floor(item.count * 0.2)}</Badge>
                            </td>
                            <td className="text-success">{item.growth}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                </>
              )}

              {activeReport === "scheme" && (
                <>
                  <Row className="g-3 mb-4">
                    <Col md={3}>
                      <Card className="bg-primary bg-opacity-10 border-0">
                        <Card.Body>
                          <div className="small text-muted">Total Applications</div>
                          <h4 className="text-primary mb-0">{mockSchemeApplications.length}</h4>
                        </Card.Body>
                      </Card>
                    </Col>
                    <Col md={3}>
                      <Card className="bg-success bg-opacity-10 border-0">
                        <Card.Body>
                          <div className="small text-muted">Approved</div>
                          <h4 className="text-success mb-0">
                            {mockSchemeApplications.filter(a => a.status === "Approved").length}
                          </h4>
                        </Card.Body>
                      </Card>
                    </Col>
                    <Col md={3}>
                      <Card className="bg-warning bg-opacity-10 border-0">
                        <Card.Body>
                          <div className="small text-muted">Pending</div>
                          <h4 className="text-warning mb-0">
                            {mockSchemeApplications.filter(a => a.status === "Pending").length}
                          </h4>
                        </Card.Body>
                      </Card>
                    </Col>
                    <Col md={3}>
                      <Card className="bg-danger bg-opacity-10 border-0">
                        <Card.Body>
                          <div className="small text-muted">Rejected</div>
                          <h4 className="text-danger mb-0">
                            {mockSchemeApplications.filter(a => a.status === "Rejected").length}
                          </h4>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>
                </>
              )}

              {activeReport === "women" && (
                <>
                  <Row className="g-3 mb-4">
                    <Col md={6}>
                      <Card className="border-0 bg-light">
                        <Card.Body>
                          <div className="d-flex justify-content-between align-items-center">
                            <div>
                              <div className="small text-muted mb-1">Total Women Registered</div>
                              <h3 className="mb-0">{mockWomen.length}</h3>
                            </div>
                            <Users size={32} className="text-primary opacity-25" />
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                    <Col md={6}>
                      <Card className="border-0 bg-light">
                        <Card.Body>
                          <div className="d-flex justify-content-between align-items-center">
                            <div>
                              <div className="small text-muted mb-1">Women Entrepreneurs</div>
                              <h3 className="mb-0">{mockWomen.filter(w => w.category === "Entrepreneur").length}</h3>
                            </div>
                            <Users size={32} className="text-success opacity-25" />
                          </div>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>

                  <h6 className="mb-3">Women Entrepreneurship Details</h6>
                  <Table hover responsive>
                    <thead className="table-light">
                      <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Marital Status</th>
                        <th>Diversity</th>
                        <th>Business Idea</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockWomen.map((woman) => (
                        <tr key={woman.id}>
                          <td className="fw-semibold">{woman.fullName}</td>
                          <td><Badge bg="info">{woman.category}</Badge></td>
                          <td>{woman.maritalStatus}</td>
                          <td>
                            <Badge bg={woman.diversity === "General" ? "secondary" : "warning"}>
                              {woman.diversity}
                            </Badge>
                          </td>
                          <td>{woman.businessIdea || "N/A"}</td>
                          <td>
                            <Badge bg={woman.status === "Active" ? "success" : "warning"}>
                              {woman.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </>
              )}

              {activeReport === "incubation" && (
                <>
                  <Row className="g-3 mb-4">
                    <Col md={4}>
                      <Card className="bg-primary bg-opacity-10 border-0">
                        <Card.Body>
                          <div className="small text-muted">Total Centers</div>
                          <h4 className="text-primary mb-0">{mockIncubationCenters.length}</h4>
                        </Card.Body>
                      </Card>
                    </Col>
                    <Col md={4}>
                      <Card className="bg-success bg-opacity-10 border-0">
                        <Card.Body>
                          <div className="small text-muted">Total Capacity</div>
                          <h4 className="text-success mb-0">
                            {mockIncubationCenters.reduce((sum, c) => sum + c.capacity, 0)}
                          </h4>
                        </Card.Body>
                      </Card>
                    </Col>
                    <Col md={4}>
                      <Card className="bg-warning bg-opacity-10 border-0">
                        <Card.Body>
                          <div className="small text-muted">Mapped Startups</div>
                          <h4 className="text-warning mb-0">
                            {mockIncubationCenters.reduce((sum, c) => sum + c.mappedStartups, 0)}
                          </h4>
                        </Card.Body>
                      </Card>
                    </Col>
                  </Row>

                  <h6 className="mb-3">Center-wise Performance</h6>
                  <Table hover responsive>
                    <thead className="table-light">
                      <tr>
                        <th>Center Name</th>
                        <th>Capacity</th>
                        <th>Mapped Startups</th>
                        <th>Utilization</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockIncubationCenters.map((center) => {
                        const utilization = ((center.mappedStartups / center.capacity) * 100).toFixed(1);
                        return (
                          <tr key={center.id}>
                            <td className="fw-semibold">{center.centerName}</td>
                            <td>{center.capacity}</td>
                            <td>{center.mappedStartups}</td>
                            <td>
                              <div className="d-flex align-items-center gap-2">
                                <ProgressBar now={parseFloat(utilization)} style={{ height: '8px', width: '100px' }} variant="success" />
                                <span className="small fw-semibold">{utilization}%</span>
                              </div>
                            </td>
                            <td>
                              <Badge bg={center.status === "Active" ? "success" : "secondary"}>
                                {center.status}
                              </Badge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
