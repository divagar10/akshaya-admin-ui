import { useState } from "react";
import { Plus, Search, Edit, Trash2, FileText, Users, Globe, Download, Upload } from "lucide-react";
import { Container, Row, Col, Card, Nav, Form, Button, Table, Badge, ButtonGroup } from 'react-bootstrap';
import { mockMoUs, mockPartners, mockExchangePrograms } from "../data/mockData.js";

export function InternationalCollab() {
  const [activeTab, setActiveTab] = useState("mous");
  const [mous, setMous] = useState(mockMoUs);
  const [partners, setPartners] = useState(mockPartners);
  const [programs, setPrograms] = useState(mockExchangePrograms);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMous = mous.filter((mou) =>
    mou.partnerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mou.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mou.areaOfFocus.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPartners = partners.filter((partner) =>
    partner.universityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    partner.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPrograms = programs.filter((program) =>
    program.programName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    program.partnerUniversity.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Container fluid className="p-4">
      <div className="mb-4">
        <h2 className="mb-2">International Collaboration</h2>
        <p className="text-secondary">Manage MoUs, partner directories, and exchange programs</p>
      </div>

      <Row className="g-3 mb-4">
        <Col md={4}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="text-muted small">Active MoUs</div>
                  <h4 className="mb-0">{mous.filter(m => m.status === "Active").length}</h4>
                </div>
                <div className="bg-primary bg-opacity-10 p-3 rounded">
                  <FileText className="text-primary" size={24} />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="text-muted small">Partner Universities</div>
                  <h4 className="mb-0">{partners.length}</h4>
                </div>
                <div className="bg-success bg-opacity-10 p-3 rounded">
                  <Globe className="text-success" size={24} />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="text-muted small">Exchange Programs</div>
                  <h4 className="mb-0">{programs.length}</h4>
                </div>
                <div className="bg-warning bg-opacity-10 p-3 rounded">
                  <Users className="text-warning" size={24} />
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
              <Nav.Link active={activeTab === "mous"} onClick={() => setActiveTab("mous")}>
                <FileText size={16} className="me-2" />
                MoU Management
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link active={activeTab === "partners"} onClick={() => setActiveTab("partners")}>
                <Globe size={16} className="me-2" />
                Partner Directory
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link active={activeTab === "exchange"} onClick={() => setActiveTab("exchange")}>
                <Users size={16} className="me-2" />
                Exchange Programs
              </Nav.Link>
            </Nav.Item>
          </Nav>
        </Card.Header>

        <Card.Body>
          {activeTab === "mous" && (
            <>
              <Row className="g-3 mb-4">
                <Col md={6}>
                  <div className="position-relative">
                    <Search className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={16} style={{ pointerEvents: 'none' }} />
                    <Form.Control type="search" placeholder="Search MoUs..." className="ps-5"
                      value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  </div>
                </Col>
                <Col md={6} className="text-end">
                  <Button variant="success">
                    <Plus size={16} className="me-2" />
                    Add New MoU
                  </Button>
                </Col>
              </Row>

              <Table hover responsive className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Partner Name</th>
                    <th>Country</th>
                    <th>Date Signed</th>
                    <th>Area of Focus</th>
                    <th>Document</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMous.map((mou) => (
                    <tr key={mou.id}>
                      <td className="fw-semibold">{mou.partnerName}</td>
                      <td>{mou.country}</td>
                      <td>{mou.dateSigned}</td>
                      <td>{mou.areaOfFocus}</td>
                      <td>
                        <Button variant="outline-primary" size="sm">
                          <Download size={14} className="me-1" />
                          {mou.document}
                        </Button>
                      </td>
                      <td>
                        <Badge bg={mou.status === "Active" ? "success" : "danger"}>
                          {mou.status}
                        </Badge>
                      </td>
                      <td className="text-end">
                        <ButtonGroup size="sm">
                          <Button variant="primary" title="Edit"><Edit size={14} /></Button>
                          <Button variant="info" title="Upload Document"><Upload size={14} /></Button>
                          <Button variant="danger" title="Delete"><Trash2 size={14} /></Button>
                        </ButtonGroup>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </>
          )}

          {activeTab === "partners" && (
            <>
              <Row className="g-3 mb-4">
                <Col md={6}>
                  <div className="position-relative">
                    <Search className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={16} style={{ pointerEvents: 'none' }} />
                    <Form.Control type="search" placeholder="Search partners..." className="ps-5"
                      value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  </div>
                </Col>
                <Col md={6} className="text-end">
                  <Button variant="success">
                    <Plus size={16} className="me-2" />
                    Add New Partner
                  </Button>
                </Col>
              </Row>

              <Table hover responsive className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>University Name</th>
                    <th>Country</th>
                    <th>Partnership Type</th>
                    <th>Primary Contact</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPartners.map((partner) => (
                    <tr key={partner.id}>
                      <td className="fw-semibold">{partner.universityName}</td>
                      <td>{partner.country}</td>
                      <td><Badge bg="info">{partner.partnershipType}</Badge></td>
                      <td>{partner.primaryContact}</td>
                      <td>{partner.email}</td>
                      <td>
                        <Badge bg={partner.status === "Active" ? "success" : "secondary"}>
                          {partner.status}
                        </Badge>
                      </td>
                      <td className="text-end">
                        <ButtonGroup size="sm">
                          <Button variant="primary" title="Edit"><Edit size={14} /></Button>
                          <Button variant="danger" title="Delete"><Trash2 size={14} /></Button>
                        </ButtonGroup>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </>
          )}

          {activeTab === "exchange" && (
            <>
              <Row className="g-3 mb-4">
                <Col md={6}>
                  <div className="position-relative">
                    <Search className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={16} style={{ pointerEvents: 'none' }} />
                    <Form.Control type="search" placeholder="Search programs..." className="ps-5"
                      value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  </div>
                </Col>
                <Col md={6} className="text-end">
                  <Button variant="success">
                    <Plus size={16} className="me-2" />
                    Add New Program
                  </Button>
                </Col>
              </Row>

              <Table hover responsive className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Program Name</th>
                    <th>Partner University</th>
                    <th>Type</th>
                    <th>Duration</th>
                    <th>Participants</th>
                    <th>Start Date</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPrograms.map((program) => (
                    <tr key={program.id}>
                      <td className="fw-semibold">{program.programName}</td>
                      <td>{program.partnerUniversity}</td>
                      <td>
                        <Badge bg={
                          program.type === "Student Exchange" ? "primary" :
                          program.type === "Faculty Exchange" ? "success" :
                          program.type === "Research" ? "info" : "warning"
                        }>
                          {program.type}
                        </Badge>
                      </td>
                      <td>{program.duration}</td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <Users size={16} className="text-muted" />
                          <span>{program.participants}</span>
                        </div>
                      </td>
                      <td>{program.startDate}</td>
                      <td>
                        <Badge bg={
                          program.status === "Upcoming" ? "warning" :
                          program.status === "Ongoing" ? "success" : "secondary"
                        }>
                          {program.status}
                        </Badge>
                      </td>
                      <td className="text-end">
                        <ButtonGroup size="sm">
                          <Button variant="primary" title="Edit"><Edit size={14} /></Button>
                          <Button variant="info" title="View Participants"><Users size={14} /></Button>
                          <Button variant="danger" title="Delete"><Trash2 size={14} /></Button>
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
    </Container>
  );
}
