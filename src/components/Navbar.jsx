import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const dateRef = useRef(null);
  const navigate = useNavigate();

  const openDatePicker = () => {
    dateRef.current.showPicker(); 
  };

  const handleDateSelect = (e) => {
    const date = e.target.value;
    if (!date) return;
    navigate(`/detail/${date}`);
  };

  return (
    <nav className="nav">
      <Link to="/">Today</Link>
      <Link to="/gallery">Gallery</Link>

      <div className="dropdown-wrapper">
        <div className="nav-date" onClick={openDatePicker}>
          Search by Date ▼
        </div>

        <input type="date" ref={dateRef} onChange={handleDateSelect} 
        max={new Date().toISOString().split("T")[0]} 
        className="hidden-date-input" />
      </div>
    </nav>
  );
}
