import "./Navbar.css";

import { Search, Bell } from "lucide-react";

const Navbar = () => {

    return (
        <div className="navbar">
            <div className="search-box">
                <Search size={18} />
                <input
                    type="text"
                    placeholder="Search tasks, notes, projects..."
                />
            </div>
            <div className="nav-right">
                <button className="task-btn">
                    + New task
                </button>
                <button className="bell-btn">
                    <Bell size={18} />
                </button>
            </div>
        </div>
    );
};

export default Navbar;