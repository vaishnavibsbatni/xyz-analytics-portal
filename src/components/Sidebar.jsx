import { NavLink } from "react-router-dom";
import logo from "../assets/xyz_Logo.png";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="logo-container">
        <img src={logo} alt="XYZ Logo" />
      </div>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/sales">Sales Dashboard</NavLink>
        <NavLink to="/quality">Quality Dashboard</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;