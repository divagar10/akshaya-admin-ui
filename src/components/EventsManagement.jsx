import { useState } from "react";
import { Plus, Search, Edit, Trash2, Calendar, Users, Award, Upload } from "lucide-react";
import { Container, Row, Col, Card, Form, Button, Table, Badge, ButtonGroup, Modal } from 'react-bootstrap';
import { mockEvents } from "../data/mockData.js";

export function EventsManagement() {
  const [events, setEvents] = useState(mockEvents);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modeFilter, setModeFilter] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = events.filter((event) => {
    const matchesSearch = 
      event.eventName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.theme.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || event.status === statusFilter;
    const matchesMode = modeFilter === "all" || event.mode === modeFilter;
    return matchesSearch && matchesStatus && matchesMode;
  });

  const totalRegistrations = events.reduce((sum, e) => sum + e.registrations, 0);
  const upcomingEvents = events.filter(e => e.status === "Upcoming").length;
  const liveEvents = events.filter(e => e.status === "Live").length;

  return (
    <Container fluid className="p-4">
      <div className="mb-4">
        <h2 className="mb-2">Events & Hackathons</h2>
        <p className="text-secondary">Organize and manage all platform events, hackathons, and competitions</p>
      </div>

      {/* Summary Cards */}
      <Row className="g-3 mb-4">
        <Col md={3}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="text-muted small">Total Events</div>
                  <h4 className="mb-0">{events.length}</h4>
                </div>
                <div className="bg-primary bg-opacity-10 p-3 rounded">
                  <Calendar className="text-primary" size={24} />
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
                  <div className="text-muted small">Upcoming Events</div>
                  <h4 className="mb-0">{upcomingEvents}</h4>
                </div>
                <div className="bg-warning bg-opacity-10 p-3 rounded">
                  <Calendar className="text-warning" size={24} />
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
                  <div className="text-muted small">Live Events</div>
                  <h4 className="mb-0">{liveEvents}</h4>
                </div>
                <div className="bg-success bg-opacity-10 p-3 rounded">
                  <Calendar className="text-success" size={24} />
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
                  <div className="text-muted small">Total Registrations</div>
                  <h4 className="mb-0">{totalRegistrations}</h4>
                </div>
                <div className="bg-purple bg-opacity-10 p-3 rounded">
                  <Users className="text-purple" size={24} />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="border-0 shadow-sm">
        <Card.Body>
          <Row className="g-3 mb-4">
            <Col md={4}>
              <div className="position-relative">
                <Search className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={16} style={{ pointerEvents: 'none' }} />
                <Form.Control type="search" placeholder="Search events..." className="ps-5"
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              </div>
            </Col>
            <Col md={2}>
              <Form.Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All Status</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Live">Live</option>
                <option value="Completed">Completed</option>
              </Form.Select>
            </Col>
            <Col md={2}>
              <Form.Select value={modeFilter} onChange={(e) => setModeFilter(e.target.value)}>
                <option value="all">All Modes</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Hybrid">Hybrid</option>
              </Form.Select>
            </Col>
            <Col md={4} className="text-end">
              <Button variant="success">
                <Plus size={16} className="me-2" />
                Create New Event
              </Button>
            </Col>
          </Row>

          <Table hover responsive className="align-middle">
            <thead className="table-light">
              <tr>
                <th>Event Name</th>
                <th>Theme</th>
                <th>Date</th>
                <th>Mode</th>
                <th>Registrations</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEvents.map((event) => (
                <tr key={event.id}>
                  <td className="fw-semibold">{event.eventName}</td>
                  <td>{event.theme}</td>
                  <td>{event.date}</td>
                  <td>
                    <Badge bg={
                      event.mode === "Online" ? "info" :
                      event.mode === "Offline" ? "secondary" : "primary"
                    }>
                      {event.mode}
                    </Badge>
                  </td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <Users size={16} className="text-muted" />
                      <span className="fw-semibold">{event.registrations}</span>
                    </div>
                  </td>
                  <td>
                    <Badge bg={
                      event.status === "Upcoming" ? "warning" :
                      event.status === "Live" ? "success" : "secondary"
                    }>
                      {event.status}
                    </Badge>
                  </td>
                  <td className="text-end">
                    <ButtonGroup size="sm">
                      <Button variant="primary" title="Edit"><Edit size={14} /></Button>
                      <Button variant="info" onClick={() => setSelectedEvent(event)} title="View Registrants">
                        <Users size={14} />
                      </Button>
                      {event.status === "Completed" && (
                        <Button variant="success" title="Post Report"><Award size={14} /></Button>
                      )}
                      <Button variant="danger" title="Delete"><Trash2 size={14} /></Button>
                    </ButtonGroup>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {filteredEvents.length === 0 && (
            <div className="text-center py-5 text-muted">
              No events found. Create your first event to get started.
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Event Details Modal */}
      <Modal show={!!selectedEvent} onHide={() => setSelectedEvent(null)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedEvent?.eventName} - Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedEvent && (
            <Row className="g-3">
              <Col md={6}>
                <label className="small text-muted">Theme</label>
                <p className="fw-semibold">{selectedEvent.theme}</p>
              </Col>
              <Col md={6}>
                <label className="small text-muted">Date</label>
                <p className="fw-semibold">{selectedEvent.date}</p>
              </Col>
              <Col md={6}>
                <label className="small text-muted">Mode</label>
                <p className="fw-semibold">{selectedEvent.mode}</p>
              </Col>
              <Col md={6}>
                <label className="small text-muted">Total Registrations</label>
                <p className="fw-semibold">{selectedEvent.registrations}</p>
              </Col>
              {selectedEvent.jury && (
                <Col xs={12}>
                  <label className="small text-muted">Jury Members</label>
                  <p className="fw-semibold">{selectedEvent.jury}</p>
                </Col>
              )}
              {selectedEvent.mentors && (
                <Col xs={12}>
                  <label className="small text-muted">Mentors</label>
                  <p className="fw-semibold">{selectedEvent.mentors}</p>
                </Col>
              )}
              {selectedEvent.winners && (
                <Col xs={12}>
                  <label className="small text-muted">Winners</label>
                  <p className="fw-semibold">{selectedEvent.winners}</p>
                </Col>
              )}
            </Row>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedEvent(null)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
