import { Search, User, Bell } from "lucide-react";
import { Container, Row, Col, Form, Button, Badge } from 'react-bootstrap';

export function Header() {
  return (
    <header className="bg-white border-bottom shadow-sm position-fixed w-100 top-0" style={{ height: '64px', zIndex: 1050 }}>
      <Container fluid className="h-100">
        <Row className="h-100 align-items-center">
          <Col xs="auto">
            <div className="d-flex align-items-center gap-3">
              <div className="bg-primary rounded d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                <span className="text-white fs-5">🎓</span>
              </div>
              <h5 className="mb-0 text-dark">Akshaya Foundation</h5>
            </div>
          </Col>
          
          <Col></Col>
          
          <Col xs="auto">
            <div className="d-flex align-items-center gap-3">
              <div className="position-relative">
                <Search className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={16} style={{ pointerEvents: 'none' }} />
                <Form.Control 
                  type="search" 
                  placeholder="Search..." 
                  className="ps-5"
                  style={{ width: '250px' }}
                />
              </div>
              
              <Button variant="light" className="position-relative">
                <Bell size={18} className="text-muted" />
                <Badge 
                  bg="danger" 
                  className="position-absolute top-0 start-100 translate-middle rounded-pill" 
                  style={{ fontSize: '0.6rem' }}
                >
                  3
                </Badge>
              </Button>
              
              <div className="d-flex align-items-center gap-2">
                <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
                  <User className="text-white" size={16} />
                </div>
                <div>
                  <div className="small fw-semibold">Admin User</div>
                  <div className="small text-muted" style={{ fontSize: '0.75rem' }}>Super Admin</div>
                </div>
              </div>
              
              <Button variant="outline-danger" size="sm">Logout</Button>
            </div>
          </Col>
        </Row>
      </Container>
    </header>
  );
}
