import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-green-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">

        <div className="flex justify-between items-center h-20">

          <Link to="/">
            <h1 className="text-2xl font-bold">
              Verdant GIS
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-lg">
            <Link to="/">Home</Link>
            <a href="/#services">Services</a>
            <Link to="/store">GIS Store</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/request-quote">Contact</Link>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>

        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-5">

            <div className="flex flex-col space-y-4 text-lg">

              <Link to="/" onClick={() => setIsOpen(false)}>
                Home
              </Link>

              <a
                href="/#services"
                onClick={() => setIsOpen(false)}
              >
                Services
              </a>

              <Link
                to="/store"
                onClick={() => setIsOpen(false)}
              >
                GIS Store
              </Link>

              <Link
                to="/portfolio"
                onClick={() => setIsOpen(false)}
              >
                Portfolio
              </Link>

              <Link
                to="/blog"
                onClick={() => setIsOpen(false)}
              >
                Blog
              </Link>

              <Link
                to="/request-quote"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>

            </div>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;