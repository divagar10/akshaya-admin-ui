import { useState } from "react";
import { Plus, Search, Edit, Trash2, CheckCircle, XCircle } from "lucide-react";
import { Row, Col, Form, Button, Table, Badge, ButtonGroup, Modal } from 'react-bootstrap';
import { 
  mockStudents, 
  mockWomen, 
  mockProfessors, 
  mockColleges, 
  mockCompanies, 
  mockIndividuals 
} from "../data/mockData";
import { UserModal } from "./UserModal";

export function UserTable({ userType }) {
  const getInitialData = () => {
    switch (userType) {
      case "student": return [...mockStudents];
      case "women": return [...mockWomen];
      case "professor": return [...mockProfessors];
      case "college": return [...mockColleges];
      case "company": return [...mockCompanies];
      case "individual": return [...mockIndividuals];
      default: return [];
    }
  };

  const [records, setRecords] = useState(getInitialData());
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  // Update records when userType changes
  useState(() => {
    setRecords(getInitialData());
    setSearchQuery("");
    setStatusFilter("all");
  });

  const handleAddNew = () => {
    setEditingRecord(null);
    setIsModalOpen(true);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setRecords(records.filter((r) => r.id !== id));
    setDeleteId(null);
  };

  const handleSave = (data) => {
    if (editingRecord) {
      setRecords(records.map((r) => (r.id === editingRecord.id ? { ...data, id: editingRecord.id } : r)));
    } else {
      setRecords([...records, { ...data, id: String(Date.now()) }]);
    }
  };

  const handleApprove = (id) => {
    setRecords(records.map((r) => (r.id === id ? { ...r, status: "Active" } : r)));
  };

  const handleReject = (id) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  const getColumns = () => {
    switch (userType) {
      case "student":
        return [
          { key: "fullName", label: "Name" },
          { key: "college", label: "College" },
          { key: "department", label: "Department" },
          { key: "email", label: "Email" },
          { key: "status", label: "Status" },
        ];
      case "women":
        return [
          { key: "fullName", label: "Name" },
          { key: "email", label: "Email" },
          { key: "maritalStatus", label: "Marital Status" },
          { key: "category", label: "Category" },
          { key: "status", label: "Status" },
        ];
      case "professor":
        return [
          { key: "fullName", label: "Name" },
          { key: "designation", label: "Designation" },
          { key: "institution", label: "Institution" },
          { key: "expertise", label: "Expertise" },
          { key: "status", label: "Status" },
        ];
      case "college":
        return [
          { key: "institutionName", label: "Institution Name" },
          { key: "location", label: "Location" },
          { key: "type", label: "Type" },
          { key: "email", label: "Email" },
          { key: "status", label: "Status" },
        ];
      case "company":
        return [
          { key: "companyName", label: "Company Name" },
          { key: "industry", label: "Industry" },
          { key: "partnershipType", label: "Partnership Type" },
          { key: "email", label: "Email" },
          { key: "status", label: "Status" },
        ];
      case "individual":
        return [
          { key: "fullName", label: "Name" },
          { key: "profession", label: "Profession" },
          { key: "expertise", label: "Expertise" },
          { key: "email", label: "Email" },
          { key: "status", label: "Status" },
        ];
      default:
        return [];
    }
  };

  const filteredRecords = records.filter((record) => {
    const matchesSearch = Object.values(record).some((value) =>
      String(value).toLowerCase().includes(searchQuery.toLowerCase())
    );
    const matchesStatus = statusFilter === "all" || record.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = getColumns();
  const title = userType === "women" ? "Women" : userType.charAt(0).toUpperCase() + userType.slice(1);

  return (
    <>
      <Row className="g-3 mb-4">
        <Col md={4}>
          <div className="position-relative">
            <Search className="position-absolute top-50 translate-middle-y ms-3 text-muted" size={16} style={{ pointerEvents: 'none' }} />
            <Form.Control
              type="search"
              placeholder={`Search ${title.toLowerCase()}s...`}
              className="ps-5"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </Col>
        <Col md={3}>
          <Form.Select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
          </Form.Select>
        </Col>
        <Col md={5} className="text-end">
          <Button
            variant="success"
            onClick={handleAddNew}
          >
            <Plus size={16} className="me-2" />
            Add New {title}
          </Button>
        </Col>
      </Row>

      <Table hover responsive className="align-middle">
        <thead className="table-light">
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecords.map((record) => (
            <tr key={record.id}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.key === "status" ? (
                    <Badge bg={record[col.key] === "Active" ? "success" : "warning"}>
                      {record[col.key]}
                    </Badge>
                  ) : (
                    record[col.key]
                  )}
                </td>
              ))}
              <td className="text-end">
                <ButtonGroup size="sm">
                  {record.status === "Pending" && (
                    <>
                      <Button
                        variant="success"
                        onClick={() => handleApprove(record.id)}
                        title="Approve"
                      >
                        <CheckCircle size={14} />
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => handleReject(record.id)}
                        title="Reject"
                      >
                        <XCircle size={14} />
                      </Button>
                    </>
                  )}
                  <Button
                    variant="primary"
                    onClick={() => handleEdit(record)}
                  >
                    <Edit size={14} />
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => setDeleteId(record.id)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </ButtonGroup>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {filteredRecords.length === 0 && (
        <div className="text-center py-5 text-muted">
          No records found. Click "Add New {title}" to get started.
        </div>
      )}

      <UserModal
        show={isModalOpen}
        onHide={() => setIsModalOpen(false)}
        userType={userType}
        record={editingRecord}
        onSave={handleSave}
      />

      {/* Delete Confirmation Modal */}
      <Modal show={!!deleteId} onHide={() => setDeleteId(null)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to delete this {title.toLowerCase()} record? This action cannot be undone.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setDeleteId(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => handleDelete(deleteId)}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
