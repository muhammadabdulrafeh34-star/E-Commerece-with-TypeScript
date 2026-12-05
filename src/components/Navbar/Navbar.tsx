import { Link } from 'react-router-dom';
import { Search, Globe, Heart, ShoppingCart } from 'lucide-react';

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100 text-gray-800">
      
      {/* Left: Logo */}
      <Link to="/" className="flex items-center gap-2.5">
        <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white font-bold rounded-lg text-sm">
          TS
        </div>
        <span className="text-lg font-bold tracking-tight text-gray-900">
          TechStore
        </span>
      </Link>

      {/* Center: Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
        <Link to="/" className="hover:text-blue-600 transition-colors">
          Home
        </Link>
        <Link to="/categories" className="hover:text-blue-600 transition-colors">
          Categories
        </Link>
        <Link to="/about" className="hover:text-blue-600 transition-colors">
          About
        </Link>
        <Link to="/contact" className="hover:text-blue-600 transition-colors">
          Contact
        </Link>
      </div>

      {/* Right: Icons & Sign In */}
      <div className="flex items-center gap-5 text-gray-700">
        {/* <button aria-label="Search" className="hover:text-blue-600 transition-colors">
          <Search className="w-5 h-5 stroke-[1.75]" />
        </button>  */}

        <button aria-label="Language" className="hover:text-blue-600 transition-colors">
          <Globe className="w-5 h-5 stroke-[1.75]" />
        </button>

        <Link to="/wishlist" aria-label="Wishlist" className="hover:text-blue-600 transition-colors">
          <Heart className="w-5 h-5 stroke-[1.75]" />
        </Link>

        <Link to="/cart" aria-label="Cart" className="hover:text-blue-600 transition-colors">
          <ShoppingCart className="w-5 h-5 stroke-[1.75]" />
        </Link>

        <Link 
          to="/signin" 
          className="ml-1 text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors"
        >
          Sign in
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;