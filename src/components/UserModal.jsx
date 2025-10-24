import { useState } from "react";
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';

export function UserModal({ show, onHide, userType, record, onSave }) {
  const isEdit = !!record;
  const [formData, setFormData] = useState(record || {});

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onHide();
  };

  const renderStudentFields = () => (
    <>
      <Form.Group className="mb-3">
        <Form.Label>Full Name *</Form.Label>
        <Form.Control type="text" value={formData.fullName || ""} 
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required />
      </Form.Group>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>College *</Form.Label>
            <Form.Control type="text" value={formData.college || ""} 
              onChange={(e) => setFormData({ ...formData, college: e.target.value })} required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Department *</Form.Label>
            <Form.Control type="text" value={formData.department || ""} 
              onChange={(e) => setFormData({ ...formData, department: e.target.value })} required />
          </Form.Group>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Email *</Form.Label>
            <Form.Control type="email" value={formData.email || ""} 
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Phone *</Form.Label>
            <Form.Control type="tel" value={formData.phone || ""} 
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
          </Form.Group>
        </Col>
      </Row>
      <Form.Group className="mb-3">
        <Form.Label>Skills/Certifications</Form.Label>
        <Form.Control as="textarea" rows={2} value={formData.skills || ""} 
          onChange={(e) => setFormData({ ...formData, skills: e.target.value })} />
      </Form.Group>
    </>
  );

  const renderWomenFields = () => (
    <>
      <Form.Group className="mb-3">
        <Form.Label>Full Name *</Form.Label>
        <Form.Control type="text" value={formData.fullName || ""} 
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required />
      </Form.Group>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Email *</Form.Label>
            <Form.Control type="email" value={formData.email || ""} 
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Phone *</Form.Label>
            <Form.Control type="tel" value={formData.phone || ""} 
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
          </Form.Group>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Marital Status *</Form.Label>
            <Form.Select value={formData.maritalStatus || "Unmarried"} 
              onChange={(e) => setFormData({ ...formData, maritalStatus: e.target.value })} required>
              <option value="Unmarried">Unmarried</option>
              <option value="Married">Married</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Category *</Form.Label>
            <Form.Select value={formData.category || "Student"} 
              onChange={(e) => setFormData({ ...formData, category: e.target.value })} required>
              <option value="Student">Student</option>
              <option value="Entrepreneur">Entrepreneur</option>
              <option value="Other">Other</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
      <Form.Group className="mb-3">
        <Form.Label>Diversity Category</Form.Label>
        <Form.Select value={formData.diversity || "General"} 
          onChange={(e) => setFormData({ ...formData, diversity: e.target.value })}>
          <option value="General">General</option>
          <option value="SC">SC</option>
          <option value="ST">ST</option>
          <option value="OBC">OBC</option>
        </Form.Select>
      </Form.Group>
      {formData.category === "Entrepreneur" && (
        <Form.Group className="mb-3">
          <Form.Label>Business Idea</Form.Label>
          <Form.Control as="textarea" rows={3} value={formData.businessIdea || ""} 
            onChange={(e) => setFormData({ ...formData, businessIdea: e.target.value })} 
            placeholder="Describe your business idea..." />
        </Form.Group>
      )}
    </>
  );

  const renderProfessorFields = () => (
    <>
      <Form.Group className="mb-3">
        <Form.Label>Full Name *</Form.Label>
        <Form.Control type="text" value={formData.fullName || ""} 
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required />
      </Form.Group>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Designation *</Form.Label>
            <Form.Control type="text" value={formData.designation || ""} 
              onChange={(e) => setFormData({ ...formData, designation: e.target.value })} 
              placeholder="e.g., Professor" required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Institution *</Form.Label>
            <Form.Control type="text" value={formData.institution || ""} 
              onChange={(e) => setFormData({ ...formData, institution: e.target.value })} required />
          </Form.Group>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Email *</Form.Label>
            <Form.Control type="email" value={formData.email || ""} 
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Phone *</Form.Label>
            <Form.Control type="tel" value={formData.phone || ""} 
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
          </Form.Group>
        </Col>
      </Row>
      <Row>
        <Col md={8}>
          <Form.Group className="mb-3">
            <Form.Label>Expertise *</Form.Label>
            <Form.Control type="text" value={formData.expertise || ""} 
              onChange={(e) => setFormData({ ...formData, expertise: e.target.value })} 
              placeholder="e.g., AI/ML" required />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label>Years of Experience *</Form.Label>
            <Form.Control type="number" value={formData.yearsOfExperience || ""} 
              onChange={(e) => setFormData({ ...formData, yearsOfExperience: parseInt(e.target.value) })} required />
          </Form.Group>
        </Col>
      </Row>
    </>
  );

  const renderCollegeFields = () => (
    <>
      <Form.Group className="mb-3">
        <Form.Label>Institution Name *</Form.Label>
        <Form.Control type="text" value={formData.institutionName || ""} 
          onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })} required />
      </Form.Group>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Location *</Form.Label>
            <Form.Control type="text" value={formData.location || ""} 
              onChange={(e) => setFormData({ ...formData, location: e.target.value })} required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Type *</Form.Label>
            <Form.Select value={formData.type || "Government"} 
              onChange={(e) => setFormData({ ...formData, type: e.target.value })} required>
              <option value="Government">Government</option>
              <option value="Private">Private</option>
              <option value="Deemed">Deemed</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
      <Form.Group className="mb-3">
        <Form.Label>Primary Contact Person *</Form.Label>
        <Form.Control type="text" value={formData.primaryContact || ""} 
          onChange={(e) => setFormData({ ...formData, primaryContact: e.target.value })} required />
      </Form.Group>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Email *</Form.Label>
            <Form.Control type="email" value={formData.email || ""} 
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Phone *</Form.Label>
            <Form.Control type="tel" value={formData.phone || ""} 
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
          </Form.Group>
        </Col>
      </Row>
      <Form.Group className="mb-3">
        <Form.Label>Departments</Form.Label>
        <Form.Control type="text" value={formData.departments || ""} 
          onChange={(e) => setFormData({ ...formData, departments: e.target.value })} 
          placeholder="e.g., CSE, EE, ME" />
      </Form.Group>
    </>
  );

  const renderCompanyFields = () => (
    <>
      <Form.Group className="mb-3">
        <Form.Label>Company Name *</Form.Label>
        <Form.Control type="text" value={formData.companyName || ""} 
          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} required />
      </Form.Group>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Industry *</Form.Label>
            <Form.Control type="text" value={formData.industry || ""} 
              onChange={(e) => setFormData({ ...formData, industry: e.target.value })} 
              placeholder="e.g., IT Services" required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Partnership Type *</Form.Label>
            <Form.Select value={formData.partnershipType || "Mentor"} 
              onChange={(e) => setFormData({ ...formData, partnershipType: e.target.value })} required>
              <option value="Mentor">Mentor</option>
              <option value="Funding">Funding</option>
              <option value="CSR">CSR</option>
              <option value="Placement">Placement</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
      <Form.Group className="mb-3">
        <Form.Label>Primary Contact Person *</Form.Label>
        <Form.Control type="text" value={formData.primaryContact || ""} 
          onChange={(e) => setFormData({ ...formData, primaryContact: e.target.value })} required />
      </Form.Group>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Email *</Form.Label>
            <Form.Control type="email" value={formData.email || ""} 
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Phone *</Form.Label>
            <Form.Control type="tel" value={formData.phone || ""} 
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
          </Form.Group>
        </Col>
      </Row>
    </>
  );

  const renderIndividualFields = () => (
    <>
      <Form.Group className="mb-3">
        <Form.Label>Full Name *</Form.Label>
        <Form.Control type="text" value={formData.fullName || ""} 
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required />
      </Form.Group>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Email *</Form.Label>
            <Form.Control type="email" value={formData.email || ""} 
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Phone *</Form.Label>
            <Form.Control type="tel" value={formData.phone || ""} 
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
          </Form.Group>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Profession *</Form.Label>
            <Form.Control type="text" value={formData.profession || ""} 
              onChange={(e) => setFormData({ ...formData, profession: e.target.value })} 
              placeholder="e.g., Software Developer" required />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label>Expertise *</Form.Label>
            <Form.Control type="text" value={formData.expertise || ""} 
              onChange={(e) => setFormData({ ...formData, expertise: e.target.value })} 
              placeholder="e.g., Fintech" required />
          </Form.Group>
        </Col>
      </Row>
      <Form.Group className="mb-3">
        <Form.Label>Business Idea</Form.Label>
        <Form.Control as="textarea" rows={3} value={formData.businessIdea || ""} 
          onChange={(e) => setFormData({ ...formData, businessIdea: e.target.value })} 
          placeholder="Describe your business idea..." />
      </Form.Group>
    </>
  );

  const renderFields = () => {
    switch (userType) {
      case "student": return renderStudentFields();
      case "women": return renderWomenFields();
      case "professor": return renderProfessorFields();
      case "college": return renderCollegeFields();
      case "company": return renderCompanyFields();
      case "individual": return renderIndividualFields();
      default: return null;
    }
  };

  const title = userType === "women" ? "Women" : userType.charAt(0).toUpperCase() + userType.slice(1);

  return (
    <Modal show={show} onHide={onHide} size="lg" scrollable>
      <Modal.Header closeButton>
        <Modal.Title>{isEdit ? "Edit" : "Add New"} {title}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {renderFields()}
          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select value={formData.status || "Pending"} 
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>Cancel</Button>
          <Button variant="primary" type="submit">{isEdit ? "Update" : "Save"}</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
