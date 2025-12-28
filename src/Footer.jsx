import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h3 className="footer-logo">LastMovies</h3>

      <p className="footer-text">
        © 2025 LastMovies. All rights reserved.
      </p>

      <div className="footer-links">
        <span>Home</span>
        <span>Movies</span>
        <span>About</span>
      </div>
    </footer>
  );
}

export default Footer;
