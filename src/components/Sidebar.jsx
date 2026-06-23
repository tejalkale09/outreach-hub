import {
  LayoutDashboard,
  Users,
  MessageSquare,
  BarChart3,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
         Outreach Hub
      </div>

      <div className="menu">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/linkedin"
          className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }
        >
          <Users size={20} />
          <span>LinkedIn Outreach</span>
        </NavLink>

        <NavLink
          to="/telegram"
          className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }
        >
          <MessageSquare size={20} />
          <span>Telegram Workflow</span>
        </NavLink>

        <NavLink
          to="/analytics"
          className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }
        >
          <BarChart3 size={20} />
          <span>Analytics</span>
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }
        >
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

      </div>
    </div>
  );
}

export default Sidebar;