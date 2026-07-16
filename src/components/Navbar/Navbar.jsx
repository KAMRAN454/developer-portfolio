import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="logo">
        Kamran
      </div>

      <div className="nav-links">

        <a href="#">Home</a>

        <a href="#">About</a>

        <a href="#">Skills</a>

        <a href="#">Projects</a>

        <a href="#">Contact</a>

      </div>

    </nav>
  );
};

export default Navbar;