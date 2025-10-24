import { useState } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { UserManagement } from "./components/UserManagement";
import { SchemeManagement } from "./components/SchemeManagement";
import { EventsManagement } from "./components/EventsManagement";
import { IncubationManagement } from "./components/IncubationManagement";
import { InternationalCollab } from "./components/InternationalCollab";
import { ReportsAnalytics } from "./components/ReportsAnalytics";
import { SettingsPage } from "./components/SettingsPage";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <Dashboard />;
      case "users":
        return <UserManagement />;
      case "schemes":
        return <SchemeManagement />;
      case "events":
        return <EventsManagement />;
      case "incubation":
        return <IncubationManagement />;
      case "international":
        return <InternationalCollab />;
      case "reports":
        return <ReportsAnalytics />;
      case "settings":
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-vh-100 bg-light">
      <Header />
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection}
        onExpandChange={setIsSidebarExpanded}
      />
      <main className={`main-content ${isSidebarExpanded ? 'expanded' : ''}`}>
        {renderContent()}
      </main>
    </div>
  );
}
