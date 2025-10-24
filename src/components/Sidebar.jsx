import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Calendar, 
  Building2, 
  Globe, 
  BarChart3, 
  Settings 
} from "lucide-react";
import { useState } from "react";
import { Nav } from 'react-bootstrap';

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "users", label: "User Management", icon: Users },
  { id: "schemes", label: "Scheme Management", icon: FileText },
  { id: "events", label: "Events & Hackathons", icon: Calendar },
  { id: "incubation", label: "Incubation Centers", icon: Building2 },
  { id: "international", label: "International Collab.", icon: Globe },
  { id: "reports", label: "Reports & Analytics", icon: BarChart3 },
  { id: "settings", label: "System Settings", icon: Settings },
];

export function Sidebar({ activeSection, onSectionChange, onExpandChange }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleMouseEnter = () => {
    setIsExpanded(true);
    onExpandChange(true);
  };

  const handleMouseLeave = () => {
    setIsExpanded(false);
    onExpandChange(false);
  };

  return (
    <aside 
      className={`sidebar ${isExpanded ? 'sidebar-expanded' : 'sidebar-collapsed'}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="p-3 border-bottom border-secondary border-opacity-25">
        {isExpanded ? (
          <h6 className="text-white mb-0 fw-semibold">ADMIN PORTAL</h6>
        ) : (
          <div className="text-white text-center fw-bold">AP</div>
        )}
      </div>
      
      <Nav className="flex-column p-3 gap-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Nav.Link
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`sidebar-item text-start ${activeSection === item.id ? 'active' : ''}`}
              title={!isExpanded ? item.label : undefined}
            >
              <div className="d-flex align-items-center gap-3">
                <Icon size={20} className="flex-shrink-0" />
                {isExpanded && <span className="text-white">{item.label}</span>}
              </div>
            </Nav.Link>
          );
        })}
      </Nav>
    </aside>
  );
}
