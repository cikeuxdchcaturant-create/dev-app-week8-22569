import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <NavLink to="/create" className={({ isActive }) => 
                isActive ? "font-bold text-blue-600 ": "text-gray-600"}>
              เขียนบทความ
              </NavLink>
              
              <NavLink to="/about" className={({ isActive }) => 
                isActive ? "font-bold text-blue-600 ": "text-gray-600"}>
              เกี่ยวกับเรา
              </NavLink>
              
              <NavLink to="/login" className={({ isActive }) => 
                isActive ? "font-bold text-blue-600 ": "text-gray-600"}>
              เข้าสู่ระบบ
              </NavLink>
        </nav>
    );
}

export default Navbar;
