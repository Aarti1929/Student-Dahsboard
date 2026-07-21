import {
  FaThLarge,
  FaCalendarAlt,
  FaBell,
  FaCommentDots,
  FaBook,
  FaCog,
  FaQuestionCircle,
  FaAddressBook,
} from "react-icons/fa";

import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="profile">

        <img
          src="https://img.magnific.com/free-vector/user-circles-set_78370-4704.jpg?semt=ais_hybrid&w=740&q=80"
          alt="profile"
        />

        <h3>Aarti Thakur</h3>
        <p>Student</p>

      </div>

      <div className="menu">

        <h4>Learning</h4>

        <ul>

          <li className="active">
            <FaThLarge />
            Dashboard
          </li>

          <li>
            <FaCalendarAlt />
            Time Schedule
          </li>

          <li>
            <FaBell />
            Notifications
          </li>

          <li>
            <FaCommentDots />
            Messages
          </li>

          <li>
            <FaBook />
            Learning Plan
          </li>

          <li>
            <FaCog />
            Settings
          </li>

        </ul>

        <h4>Help & Support</h4>

        <ul>

          <li>
            <FaQuestionCircle />
            Help Report
          </li>

          <li>
            <FaAddressBook />
            Contact Us
          </li>

        </ul>

      </div>

    

    </div>
  );
}

export default Sidebar;