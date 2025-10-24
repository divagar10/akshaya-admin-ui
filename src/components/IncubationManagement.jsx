import { useState } from "react";
import { Plus, Search, Edit, Trash2, Building2, TrendingUp, Link as LinkIcon } from "lucide-react";
import { Container, Row, Col, Card, Nav, Form, Button, Table, Badge, ButtonGroup, ProgressBar, Modal } from 'react-bootstrap';
import { mockIncubationCenters, mockStartups } from "../data/mockData.js";

export function IncubationManagement() {
  const [centers, setCenters] = useState(mockIncubationCenters);
  const [startups, setStartups] = useState(mockStartups);
  const [activeTab, setActiveTab] = useState("centers");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCenter, setSelectedCenter] = useState(null);

  const filteredCenters = centers.filter((center) =>
    center.centerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    center.domainFocus.toLowerCase().includes(searchQuery.toLowerCase()) ||
    center.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredStartups = startups.filter((startup) =>
    startup.startupName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    startup.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
    startup.teamLead.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalCapacity = centers.reduce((sum, c) => sum + c.capacity, 0);
  const totalMapped = centers.reduce((sum, c) => sum + c.mappedStartups, 0);
  const utilizationRate = totalCapacity > 0 ? ((totalMapped / totalCapacity) * 100).toFixed(1) : 0;

  return (
    <Container fluid className="p-4">
      <div className="mb-4">
        <h2 className="mb-2">Incubation Centers</h2>
        <p className="text-secondary">Map, onboard, and manage incubation centers and their startups</p>
      </div>

      <Row className="g-3 mb-4">
        <Col md={3}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="text-muted small">Total Centers</div>
                  <h4 className="mb-0">{centers.length}</h4>
                </div>
                <div className="bg-primary bg-opacity-10 p-3 rounded">
                  <Building2 className="text-primary" size={24} />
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
                  <div className="text-muted small">Total Capacity</div>
                  <h4 className="mb-0">{totalCapacity}</h4>
                </div>
                <div className="bg-info bg-opacity-10 p-3 rounded">
                  <Building2 className="text-info" size={24} />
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
                  <div className="text-muted small">Mapped Startups</div>
                  <h4 className="mb-0">{totalMapped}</h4>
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
                  <div className="text-muted small">Utilization Rate</div>
                  <h4 className="mb-0">{utilizationRate}%</h4>
                </div>
                <div className="bg-warning bg-opacity-10 p-3 rounded">
                  <TrendingUp className="text-warning" size={24} />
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
              <Nav.Link active={activeTab === "centers"} onClick={() => setActiveTab("centers")}>
                <Building2 size={16} className="me-2" />
                Incubation Centers
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link active={activeTab === "startups"} onClick={() => setActiveTab("startups")}>
                <TrendingUp size={16} className="me-2" />
                Mapped Startups
              </Nav.Link>
            </Nav.Item>
          </Nav>
        </Card.Header>

        <Card.Body>
          {activeTab === "centers" ? (
            <>
              <Row className="g-3 mb-4">
                <Col md={6}>
                  <div className="position-relative">
                    <Search className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={16} style={{ pointerEvents: 'none' }} />
                    <Form.Control type="search" placeholder="Search centers..." className="ps-5"
                      value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  </div>
                </Col>
                <Col md={6} className="text-end">
                  <Button variant="success">
                    <Plus size={16} className="me-2" />
                    Onboard New Center
                  </Button>
                </Col>
              </Row>

              <Table hover responsive className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Center Name</th>
                    <th>Domain Focus</th>
                    <th>Location</th>
                    <th>Capacity</th>
                    <th>Mapped Startups</th>
                    <th>Contact</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCenters.map((center) => (
                    <tr key={center.id}>
                      <td className="fw-semibold">{center.centerName}</td>
                      <td>{center.domainFocus}</td>
                      <td>{center.location}</td>
                      <td>{center.capacity}</td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <span className="fw-semibold">{center.mappedStartups}</span>
                          <ProgressBar now={(center.mappedStartups / center.capacity) * 100} 
                            style={{ height: '6px', width: '60px' }} variant="success" />
                        </div>
                      </td>
                      <td>
                        <div className="small">
                          <div>{center.primaryContact}</div>
                          <div className="text-muted">{center.email}</div>
                        </div>
                      </td>
                      <td>
                        <Badge bg={center.status === "Active" ? "success" : "secondary"}>
                          {center.status}
                        </Badge>
                      </td>
                      <td className="text-end">
                        <ButtonGroup size="sm">
                          <Button variant="primary" title="Edit"><Edit size={14} /></Button>
                          <Button variant="info" onClick={() => setSelectedCenter(center)} title="View Details">
                            <Building2 size={14} />
                          </Button>
                          <Button variant="success" title="Map Startup"><LinkIcon size={14} /></Button>
                          <Button variant="danger" title="Delete"><Trash2 size={14} /></Button>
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
                    <Form.Control type="search" placeholder="Search startups..." className="ps-5"
                      value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  </div>
                </Col>
              </Row>

              <Table hover responsive className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Startup Name</th>
                    <th>Center</th>
                    <th>Domain</th>
                    <th>Team Lead</th>
                    <th>Funding</th>
                    <th>Stage</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStartups.map((startup) => (
                    <tr key={startup.id}>
                      <td className="fw-semibold">{startup.startupName}</td>
                      <td>{startup.centerName}</td>
                      <td>{startup.domain}</td>
                      <td>{startup.teamLead}</td>
                      <td className="fw-semibold text-success">{startup.fundingReceived}</td>
                      <td>
                        <Badge bg={
                          startup.stage === "Ideation" ? "secondary" :
                          startup.stage === "Development" ? "info" :
                          startup.stage === "Launch" ? "warning" : "success"
                        }>
                          {startup.stage}
                        </Badge>
                      </td>
                      <td>
                        <Badge bg={startup.status === "Active" ? "success" : "primary"}>
                          {startup.status}
                        </Badge>
                      </td>
                      <td className="text-end">
                        <ButtonGroup size="sm">
                          <Button variant="primary" title="Edit"><Edit size={14} /></Button>
                          <Button variant="info" title="View Progress"><TrendingUp size={14} /></Button>
                        </ButtonGroup>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </>
          )}
        </Card.Body>
      </Card>

      {/* Center Details Modal */}
      <Modal show={!!selectedCenter} onHide={() => setSelectedCenter(null)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedCenter?.centerName} - Dashboard</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedCenter && (
            <>
              <Row className="g-3 mb-4">
                <Col md={6}>
                  <label className="small text-muted">Domain Focus</label>
                  <p className="fw-semibold">{selectedCenter.domainFocus}</p>
                </Col>
                <Col md={6}>
                  <label className="small text-muted">Location</label>
                  <p className="fw-semibold">{selectedCenter.location}</p>
                </Col>
                <Col md={6}>
                  <label className="small text-muted">Capacity</label>
                  <p className="fw-semibold">{selectedCenter.capacity} startups</p>
                </Col>
                <Col md={6}>
                  <label className="small text-muted">Currently Mapped</label>
                  <p className="fw-semibold">{selectedCenter.mappedStartups} startups</p>
                </Col>
              </Row>

              <h6 className="mb-3">Mapped Startups</h6>
              <div className="list-group">
                {startups.filter(s => s.centerId === selectedCenter.id).map(startup => (
                  <div key={startup.id} className="list-group-item">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <div className="fw-semibold">{startup.startupName}</div>
                        <small className="text-muted">{startup.domain} • Led by {startup.teamLead}</small>
                      </div>
                      <div className="text-end">
                        <Badge bg={
                          startup.stage === "Ideation" ? "secondary" :
                          startup.stage === "Development" ? "info" :
                          startup.stage === "Launch" ? "warning" : "success"
                        }>
                          {startup.stage}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedCenter(null)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
