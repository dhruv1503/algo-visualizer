import { Link } from "react-router";

import "./Navbar.css";

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div>Visual Algo</div>
      <div className="navbar__nav-links">
        <Link to="/selection-sort">Selection Sort</Link>
        <Link to="/bubble-sort">Bubble Sort</Link>
        <Link to="/insertion-sort">Insertion Sort</Link>
        <Link to="binary-search">Binary Search</Link>
      </div>
    </nav>
  );
};
