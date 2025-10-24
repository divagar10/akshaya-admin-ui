import { useState } from "react";
import { Plus, Search, Edit, Trash2, FileText, TrendingUp } from "lucide-react";
import { Container, Row, Col, Card, Nav, Form, Button, Table, Badge, ButtonGroup } from 'react-bootstrap';
import { mockSchemes, mockSchemeApplications } from "../data/mockData.js";

export function SchemeManagement() {
  const [activeTab, setActiveTab] = useState("schemes");
  const [schemes, setSchemes] = useState(mockSchemes);
  const [applications, setApplications] = useState(mockSchemeApplications);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredSchemes = schemes.filter((scheme) => {
    const matchesSearch = 
      scheme.schemeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.ministry.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || scheme.type === typeFilter;
    const matchesStatus = statusFilter === "all" || scheme.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const filteredApplications = applications.filter((app) => {
    const matchesSearch = 
      app.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.schemeName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (id) => {
    setApplications(applications.map(app => 
      app.id === id ? { ...app, status: "Approved" } : app
    ));
  };

  const handleReject = (id) => {
    setApplications(applications.map(app => 
      app.id === id ? { ...app, status: "Rejected" } : app
    ));
  };

  return (
    <Container fluid className="p-4">
      <div className="mb-4">
        <h2 className="mb-2">Scheme Management</h2>
        <p className="text-secondary">Manage government and private schemes, track applications and utilization</p>
      </div>

      {/* Summary Cards */}
      <Row className="g-3 mb-4">
        <Col md={3}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="text-muted small">Total Schemes</div>
                  <h4 className="mb-0">{schemes.length}</h4>
                </div>
                <div className="bg-primary bg-opacity-10 p-3 rounded">
                  <FileText className="text-primary" size={24} />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="text-muted small">Active Schemes</div>
                  <h4 className="mb-0">{schemes.filter(s => s.status === "Active").length}</h4>
                </div>
                <div className="bg-success bg-opacity-10 p-3 rounded">
                  <TrendingUp className="text-success" size={24} />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="text-muted small">Total Applications</div>
                  <h4 className="mb-0">{applications.length}</h4>
                </div>
                <div className="bg-warning bg-opacity-10 p-3 rounded">
                  <FileText className="text-warning" size={24} />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="text-muted small">Pending Approvals</div>
                  <h4 className="mb-0">{applications.filter(a => a.status === "Pending").length}</h4>
                </div>
                <div className="bg-danger bg-opacity-10 p-3 rounded">
                  <FileText className="text-danger" size={24} />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white border-bottom p-0">
          <Nav variant="tabs" className="border-0">
            <Nav.Item>
              <Nav.Link active={activeTab === "schemes"} onClick={() => setActiveTab("schemes")}>
                <FileText size={16} className="me-2" />
                Scheme Directory
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link active={activeTab === "applications"} onClick={() => setActiveTab("applications")}>
                <TrendingUp size={16} className="me-2" />
                Application Tracking
              </Nav.Link>
            </Nav.Item>
          </Nav>
        </Card.Header>

        <Card.Body>
          {activeTab === "schemes" ? (
            <>
              <Row className="g-3 mb-4">
                <Col md={4}>
                  <div className="position-relative">
                    <Search className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={16} style={{ pointerEvents: 'none' }} />
                    <Form.Control type="search" placeholder="Search schemes..." className="ps-5"
                      value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  </div>
                </Col>
                <Col md={2}>
                  <Form.Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                    <option value="all">All Types</option>
                    <option value="Central">Central</option>
                    <option value="State">State</option>
                    <option value="CSR">CSR</option>
                  </Form.Select>
                </Col>
                <Col md={2}>
                  <Form.Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="all">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Closed">Closed</option>
                  </Form.Select>
                </Col>
                <Col md={4} className="text-end">
                  <Button variant="success">
                    <Plus size={16} className="me-2" />
                    Add New Scheme
                  </Button>
                </Col>
              </Row>

              <Table hover responsive className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Scheme Name</th>
                    <th>Type</th>
                    <th>Eligibility</th>
                    <th>Domain</th>
                    <th>Funding Amount</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSchemes.map((scheme) => (
                    <tr key={scheme.id}>
                      <td className="fw-semibold">{scheme.schemeName}</td>
                      <td>
                        <Badge bg={
                          scheme.type === "Central" ? "primary" :
                          scheme.type === "State" ? "info" : "warning"
                        }>
                          {scheme.type}
                        </Badge>
                      </td>
                      <td>
                        <div className="d-flex gap-1 flex-wrap">
                          {scheme.eligibility.slice(0, 2).map((e, i) => (
                            <Badge key={i} bg="secondary" className="small">{e}</Badge>
                          ))}
                          {scheme.eligibility.length > 2 && (
                            <Badge bg="secondary" className="small">+{scheme.eligibility.length - 2}</Badge>
                          )}
                        </div>
                      </td>
                      <td>{scheme.domain}</td>
                      <td className="fw-semibold">{scheme.fundingAmount}</td>
                      <td>{scheme.deadline}</td>
                      <td>
                        <Badge bg={scheme.status === "Active" ? "success" : "danger"}>
                          {scheme.status}
                        </Badge>
                      </td>
                      <td className="text-end">
                        <ButtonGroup size="sm">
                          <Button variant="primary"><Edit size={14} /></Button>
                          <Button variant="danger"><Trash2 size={14} /></Button>
                        </ButtonGroup>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </>
          ) : (
            <>
              <Row className="g-3 mb-4">
                <Col md={6}>
                  <div className="position-relative">
                    <Search className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={16} style={{ pointerEvents: 'none' }} />
                    <Form.Control type="search" placeholder="Search applications..." className="ps-5"
                      value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  </div>
                </Col>
                <Col md={3}>
                  <Form.Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="all">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </Form.Select>
                </Col>
              </Row>

              <Table hover responsive className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Applicant Name</th>
                    <th>Scheme Name</th>
                    <th>Applicant Type</th>
                    <th>Application Date</th>
                    <th>Funding Utilized</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((app) => (
                    <tr key={app.id}>
                      <td className="fw-semibold">{app.applicantName}</td>
                      <td>{app.schemeName}</td>
                      <td><Badge bg="info">{app.applicantType}</Badge></td>
                      <td>{app.applicationDate}</td>
                      <td>{app.fundingUtilized || "N/A"}</td>
                      <td>
                        <Badge bg={
                          app.status === "Approved" ? "success" :
                          app.status === "Rejected" ? "danger" : "warning"
                        }>
                          {app.status}
                        </Badge>
                      </td>
                      <td className="text-end">
                        {app.status === "Pending" && (
                          <ButtonGroup size="sm">
                            <Button variant="success" onClick={() => handleApprove(app.id)}>
                              Approve
                            </Button>
                            <Button variant="danger" onClick={() => handleReject(app.id)}>
                              Reject
                            </Button>
                          </ButtonGroup>
                        )}
                        {app.status !== "Pending" && (
                          <Button variant="outline-primary" size="sm">
                            View Details
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}
