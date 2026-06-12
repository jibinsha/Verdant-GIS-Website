import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-green-700 text-white p-4 sticky top-0 z-50 shadow-lg">

      <div className="max-w-7xl mx-auto flex justify-between">

        <h1 className="font-bold text-xl">
          Verdant GIS
        </h1>

        <div className="flex gap-6">

          <Link to="/">Home</Link>

          <a href="/#services">Services</a>
          
          <Link to="/store">GIS Store</Link>

          <Link to="/blog">Blog</Link>

          <Link to="/request-quote">Contact</Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;