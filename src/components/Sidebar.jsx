import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <button
        className="collapse-btn"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? "»" : "«"}
      </button>
      <nav>
        <NavLink to="/campaigns" className="nav-link">
          📊 <span>Campaigns</span>
        </NavLink>
        <NavLink to="/content" className="nav-link">
          📂 <span>Content</span>
        </NavLink>
        <NavLink to="/settings" className="nav-link">
          ⚙️ <span>Settings</span>
        </NavLink>
      </nav>
    </aside>
  );
}
