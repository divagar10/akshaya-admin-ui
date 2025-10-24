import { Save, Bell, Shield, Database, Mail } from "lucide-react";
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

export function SettingsPage() {
  return (
    <Container fluid className="p-4">
      <div className="mb-4">
        <h2 className="mb-2">System Settings</h2>
        <p className="text-secondary">Configure system preferences and administrative controls</p>
      </div>

      <Row className="g-4">
        <Col lg={8}>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0 d-flex align-items-center gap-2">
                <Shield size={20} />
                General Settings
              </h5>
            </Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Foundation Name</Form.Label>
                <Form.Control type="text" defaultValue="Akshaya Foundation" placeholder="Enter foundation name" />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Admin Contact Email</Form.Label>
                    <Form.Control type="email" defaultValue="admin@akshayafoundation.org" placeholder="Enter admin email" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Contact Phone</Form.Label>
                    <Form.Control type="tel" defaultValue="+91 11 1234 5678" placeholder="Enter phone number" />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control as="textarea" rows={3} defaultValue="Technology Hub, Innovation District, New Delhi - 110001, India" 
                  placeholder="Enter address" />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Website</Form.Label>
                    <Form.Control type="url" defaultValue="https://akshayafoundation.org" placeholder="Enter website URL" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Support Email</Form.Label>
                    <Form.Control type="email" defaultValue="support@akshayafoundation.org" placeholder="Enter support email" />
                  </Form.Group>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm mb-4">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0 d-flex align-items-center gap-2">
                <Database size={20} />
                System Configuration
              </h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Time Zone</Form.Label>
                    <Form.Select>
                      <option>Asia/Kolkata (IST, UTC+5:30)</option>
                      <option>America/New_York (EST, UTC-5)</option>
                      <option>Europe/London (GMT, UTC+0)</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Default Language</Form.Label>
                    <Form.Select>
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Tamil</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Date Format</Form.Label>
                    <Form.Select>
                      <option>DD/MM/YYYY</option>
                      <option>MM/DD/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Currency</Form.Label>
                    <Form.Select>
                      <option>INR (₹)</option>
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Max Records Per Page</Form.Label>
                <Form.Control type="number" defaultValue="50" min="10" max="100" step="10" />
                <Form.Text className="text-muted">Number of records to display in tables (10-100)</Form.Text>
              </Form.Group>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm mb-4">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0 d-flex align-items-center gap-2">
                <Bell size={20} />
                Notification Settings
              </h5>
            </Card.Header>
            <Card.Body>
              <Form.Check type="switch" id="emailNotif" className="mb-3" defaultChecked>
                <Form.Check.Input />
                <Form.Check.Label>
                  <div>Email Notifications</div>
                  <div className="small text-muted">Receive notifications via email</div>
                </Form.Check.Label>
              </Form.Check>

              <Form.Check type="switch" id="newUserNotif" className="mb-3" defaultChecked>
                <Form.Check.Input />
                <Form.Check.Label>
                  <div>New User Registration Alerts</div>
                  <div className="small text-muted">Get notified when new users register</div>
                </Form.Check.Label>
              </Form.Check>

              <Form.Check type="switch" id="schemeNotif" className="mb-3" defaultChecked>
                <Form.Check.Input />
                <Form.Check.Label>
                  <div>Scheme Application Alerts</div>
                  <div className="small text-muted">Get notified about new scheme applications</div>
                </Form.Check.Label>
              </Form.Check>

              <Form.Check type="switch" id="eventNotif" className="mb-3" defaultChecked>
                <Form.Check.Input />
                <Form.Check.Label>
                  <div>Event Registration Alerts</div>
                  <div className="small text-muted">Get notified about event registrations</div>
                </Form.Check.Label>
              </Form.Check>

              <Form.Check type="switch" id="weeklyReport" className="mb-3">
                <Form.Check.Input />
                <Form.Check.Label>
                  <div>Weekly Summary Reports</div>
                  <div className="small text-muted">Receive weekly analytics summary via email</div>
                </Form.Check.Label>
              </Form.Check>
            </Card.Body>
          </Card>

          <div className="d-flex gap-2 justify-content-end">
            <Button variant="outline-secondary">
              Reset to Defaults
            </Button>
            <Button variant="primary">
              <Save size={16} className="me-2" />
              Save All Settings
            </Button>
          </div>
        </Col>

        <Col lg={4}>
          <Card className="border-0 shadow-sm mb-4">
            <Card.Header className="bg-primary text-white">
              <h6 className="mb-0">System Information</h6>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <small className="text-muted">Version</small>
                <div className="fw-semibold">v2.0.0</div>
              </div>
              <div className="mb-3">
                <small className="text-muted">Last Updated</small>
                <div className="fw-semibold">October 24, 2025</div>
              </div>
              <div className="mb-3">
                <small className="text-muted">Database Status</small>
                <div>
                  <span className="badge bg-success">Connected</span>
                </div>
              </div>
              <div className="mb-3">
                <small className="text-muted">System Health</small>
                <div className="progress mt-2" style={{ height: '8px' }}>
                  <div className="progress-bar bg-success" style={{ width: '95%' }}></div>
                </div>
                <small className="text-success">Excellent (95%)</small>
              </div>
            </Card.Body>
          </Card>

          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h6 className="mb-0">Admin Roles</h6>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="small">Super Admin</span>
                  <span className="badge bg-danger">1</span>
                </div>
                <small className="text-muted">Full system access</small>
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="small">Admin</span>
                  <span className="badge bg-primary">4</span>
                </div>
                <small className="text-muted">Manage users and content</small>
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="small">Moderator</span>
                  <span className="badge bg-info">7</span>
                </div>
                <small className="text-muted">Review and approve</small>
              </div>
              <Button variant="outline-primary" size="sm" className="w-100 mt-2">
                Manage Roles
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
