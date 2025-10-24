import { useState } from "react";
import { Users, UserCircle, GraduationCap, Building2, Briefcase, User } from "lucide-react";
import { Container, Card, Nav, Tab } from 'react-bootstrap';
import { UserTable } from "./UserTable";

const userTabs = [
  { id: "student", label: "Student", icon: GraduationCap },
  { id: "women", label: "Women", icon: UserCircle },
  { id: "professor", label: "Professor/Mentor", icon: User },
  { id: "college", label: "College/Institution", icon: Building2 },
  { id: "company", label: "Company/Industry", icon: Briefcase },
  { id: "individual", label: "Individual/Entrepreneur", icon: Users },
];

export function UserManagement() {
  const [activeTab, setActiveTab] = useState("student");

  return (
    <Container fluid className="p-4">
      <div className="mb-4">
        <h2 className="mb-2">User Management</h2>
        <p className="text-secondary">Manage all registered users across different categories</p>
      </div>

      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white border-bottom p-0">
          <Nav variant="tabs" className="border-0">
            {userTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <Nav.Item key={tab.id}>
                  <Nav.Link
                    active={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className="d-flex align-items-center gap-2"
                  >
                    <Icon size={16} />
                    <span>{tab.label}</span>
                  </Nav.Link>
                </Nav.Item>
              );
            })}
          </Nav>
        </Card.Header>

        <Card.Body>
          <UserTable userType={activeTab} />
        </Card.Body>
      </Card>
    </Container>
  );
}
