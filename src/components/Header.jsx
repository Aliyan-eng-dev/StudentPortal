import { UserButton } from "@clerk/clerk-react";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiUserPlus, FiLayers } from "react-icons/fi";

const Header = () => {
  const location = useLocation();

  // Active link check karne ke liye function
  const isActive = (path) => location.pathname === path ? "text-blue-400 border-b-2 border-blue-400" : "text-slate-300 hover:text-white";

  return (
    <header className="bg-slate-900 text-white shadow-xl sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-blue-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
            <FiLayers className="text-xl" />
          </div>
          <span className="text-xl font-bold tracking-tighter">
            STUDENT<span className="text-blue-400">PORTAL</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
          <Link to="/" className={`flex items-center gap-2 pb-1 transition-all ${isActive("/")}`}>
            <FiHome /> Dashboard
          </Link>
          <Link to="/add" className={`flex items-center gap-2 pb-1 transition-all ${isActive("/add")}`}>
            <FiUserPlus /> Add Student
          </Link>
        </nav>

        {/* User Profile & Actions */}
        <div className="flex items-center gap-4 border-l border-slate-700 pl-6">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-slate-400 leading-none mb-1">Welcome back,</p>
            <p className="text-sm font-semibold leading-none">Administrator</p>
          </div>
          <UserButton afterSignOutUrl="/login" />
        </div>
      </div>
    </header>
  );
};

export default Header;