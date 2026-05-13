import "./Sidebar.css";

import {
    LayoutDashboard,
    Check,
    CalendarDays,
    Target,
    PieChart,
    Pencil,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const Sidebar = () => {

    return (
        <div className="sidebar">
            <div className="logo">
                <div className="logo-box">
                    W
                </div>
                <div>
                    <h2>WorkPilot</h2>
                    <p>Productivity OS</p>
                </div>
            </div>
            <h3 className="workspace">
                WORKSPACE
            </h3>
            <NavLink
                to="/"
                className={({ isActive }) =>
                    isActive ? "menu active" : "menu"
                }
            >
                <LayoutDashboard size={18} />
                Dashboard
            </NavLink>
            <NavLink
                to="/tasks"
                className={({ isActive }) =>
                    isActive ? "menu active" : "menu"
                }
            >
                <Check size={18} />
                Tasks
            </NavLink>
            <NavLink
                to="/calendar"
                className={({ isActive }) =>
                    isActive ? "menu active" : "menu"
                }
            >
                <CalendarDays size={18} />
                Calendar
            </NavLink>
            <NavLink
                to="/goals"
                className={({ isActive }) =>
                    isActive ? "menu active" : "menu"
                }
            >
                <Target size={18} />
                Goals
            </NavLink>
            <NavLink
                to="/analytics"
                className={({ isActive }) =>
                    isActive ? "menu active" : "menu"
                }
            >
                <PieChart size={18} />
                Analytics
            </NavLink>
            <NavLink
                to="/notes"
                className={({ isActive }) =>
                    isActive ? "menu active" : "menu"
                }
            >
                <Pencil size={18} />
                Notes
            </NavLink>
        </div>
    );
};

export default Sidebar;