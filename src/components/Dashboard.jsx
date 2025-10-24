import { Users, FileText, Calendar, Building2, TrendingUp, Award } from "lucide-react";
import { Container, Row, Col, Card, ProgressBar, Table, Badge } from 'react-bootstrap';
import { 
  mockStudents, 
  mockWomen, 
  mockProfessors, 
  mockColleges, 
  mockCompanies, 
  mockIndividuals,
  mockSchemeApplications,
  mockEvents,
  mockIncubationCenters
} from "../data/mockData";

export function Dashboard() {
  const totalUsers = 
    mockStudents.length + 
    mockWomen.length + 
    mockProfessors.length + 
    mockColleges.length + 
    mockCompanies.length + 
    mockIndividuals.length;

  const totalSchemeApps = mockSchemeApplications.length;
  const activeEvents = mockEvents.filter(e => e.status !== "Completed").length;
  const totalCenters = mockIncubationCenters.length;

  const metrics = [
    {
      title: "Total Registered Users",
      count: totalUsers,
      icon: Users,
      color: "primary",
      subtitle: "Across all categories"
    },
    {
      title: "Scheme Applications",
      count: totalSchemeApps,
      icon: FileText,
      color: "success",
      subtitle: "Total submitted"
    },
    {
      title: "Active Events",
      count: activeEvents,
      icon: Calendar,
      color: "warning",
      subtitle: "Hackathons & Programs"
    },
    {
      title: "Incubation Centers",
      count: totalCenters,
      icon: Building2,
      color: "purple",
      subtitle: "Mapped centers"
    },
  ];

  const registrationBreakdown = [
    { category: "Students", count: mockStudents.length, color: "#0d6efd", variant: "primary" },
    { category: "Women", count: mockWomen.length, color: "#198754", variant: "success" },
    { category: "Professors", count: mockProfessors.length, color: "#ffc107", variant: "warning" },
    { category: "Colleges", count: mockColleges.length, color: "#6f42c1", variant: "purple" },
    { category: "Companies", count: mockCompanies.length, color: "#dc3545", variant: "danger" },
    { category: "Individuals", count: mockIndividuals.length, color: "#0dcaf0", variant: "info" },
  ];

  const recentActivity = [
    { id: 1, admin: "Admin Sarah", action: "approved new Student registration", entity: "Rahul Sharma", time: "5 minutes ago", type: "success" },
    { id: 2, admin: "Admin John", action: "updated Scheme details", entity: "Startup India Seed Fund", time: "15 minutes ago", type: "info" },
    { id: 3, admin: "Admin Mike", action: "added new Event", entity: "Smart India Hackathon 2025", time: "1 hour ago", type: "primary" },
    { id: 4, admin: "Admin Sarah", action: "mapped Startup to Center", entity: "AgriTech Solutions", time: "2 hours ago", type: "warning" },
    { id: 5, admin: "Admin Lisa", action: "approved Women Entrepreneur", entity: "Anjali Desai", time: "3 hours ago", type: "success" },
  ];

  const pendingApprovals = [
    { type: "Student", name: "Amit Kumar", date: "2025-10-23" },
    { type: "Women", name: "Kavita Reddy", date: "2025-10-22" },
    { type: "Individual", name: "Neha Gupta", date: "2025-10-21" },
  ];

  return (
    <Container fluid className="p-4">
      <div className="mb-4">
        <h2 className="mb-2">Overview Dashboard</h2>
        <p className="text-secondary">Welcome to Akshaya Foundation Digital Platform - Admin Portal</p>
      </div>
      
      {/* KPI Metrics */}
      <Row className="g-4 mb-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Col key={metric.title} md={6} lg={3}>
              <Card className={`metric-card h-100 border-0 shadow-sm bg-${metric.color}`} style={{ borderLeft: `4px solid var(--bs-${metric.color})` }}>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className={`stat-icon bg-${metric.color} text-white`}>
                      <Icon size={24} />
                    </div>
                  </div>
                  <h3 className="mb-1">{metric.count}</h3>
                  <p className="text-muted mb-1">{metric.title}</p>
                  <small className="text-secondary">{metric.subtitle}</small>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      <Row className="g-4 mb-4">
        {/* Registration Statistics */}
        <Col lg={8}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0 d-flex align-items-center gap-2">
                <TrendingUp size={20} />
                Registration Statistics
              </h5>
            </Card.Header>
            <Card.Body>
              <Row className="g-3">
                {registrationBreakdown.map((item) => (
                  <Col key={item.category} md={4}>
                    <div className="p-3 rounded" style={{ backgroundColor: `${item.color}15` }}>
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <div className="small text-muted">{item.category}</div>
                          <h4 className="mb-0" style={{ color: item.color }}>{item.count}</h4>
                        </div>
                        <div 
                          className="rounded-circle" 
                          style={{ 
                            width: '48px', 
                            height: '48px', 
                            backgroundColor: item.color,
                            opacity: 0.2
                          }}
                        />
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
              
              <div className="mt-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <small className="text-muted">Total Distribution</small>
                  <small className="text-muted">{totalUsers} Total</small>
                </div>
                <ProgressBar style={{ height: '8px' }}>
                  {registrationBreakdown.map((item) => (
                    <ProgressBar
                      key={item.category}
                      now={(item.count / totalUsers) * 100}
                      style={{ backgroundColor: item.color }}
                    />
                  ))}
                </ProgressBar>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Pending Approvals */}
        <Col lg={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0 d-flex align-items-center gap-2">
                <Award size={20} />
                Pending Approvals
              </h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex flex-column gap-3">
                {pendingApprovals.map((approval, index) => (
                  <div key={index} className="d-flex justify-content-between align-items-center p-3 bg-light rounded">
                    <div>
                      <div className="fw-semibold">{approval.name}</div>
                      <small className="text-muted">{approval.type}</small>
                    </div>
                    <div className="text-end">
                      <small className="text-muted d-block">{approval.date}</small>
                      <button className="btn btn-sm btn-primary mt-1">Review</button>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn btn-outline-primary w-100 mt-3">
                View All Pending
              </button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Activity */}
      <Row>
        <Col xs={12}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom">
              <h5 className="mb-0">Recent Activity</h5>
            </Card.Header>
            <Card.Body>
              <Table hover responsive className="mb-0">
                <thead>
                  <tr>
                    <th>Admin</th>
                    <th>Action</th>
                    <th>Entity</th>
                    <th>Time</th>
                    <th>Type</th>
                  </tr>
                </thead>
                <tbody>
                  {recentActivity.map((activity) => (
                    <tr key={activity.id}>
                      <td className="fw-semibold">{activity.admin}</td>
                      <td>{activity.action}</td>
                      <td className="text-primary">{activity.entity}</td>
                      <td className="text-muted">{activity.time}</td>
                      <td>
                        <Badge bg={activity.type}>
                          {activity.type}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
