import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="logo">LAST<span>MOVIES</span></div>

      {/* CENTER */}
      <ul className="nav-links">
        <li>Home</li>
        <li>Movies</li>
        <li>Trending</li>
        <li>About</li>
      </ul>

      {/* RIGHT */}
      <div className="nav-right">
        <button className="login-btn">Login</button>
        <button className="contact-btn">Subscribe</button>
      </div>
    </nav>
  );
}

export default Navbar;
