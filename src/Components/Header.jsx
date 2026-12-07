import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { FaSearch, FaPlus, FaBars, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
function Header({ searchTerm, setSearchTerm, loggedInUser, setLoggedInUser }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

 const handleLogout = () => {
  const confirmLogout = window.confirm("Are you sure you want to logout?");

  if (!confirmLogout) return;

  localStorage.removeItem("loggedInUser");
  setLoggedInUser(null);
  setMenuOpen(false);
  navigate("/");
};
  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      {/* Main Header */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <h1 className="text-2xl font-bold text-[#285943]">
            OpenShelf<span className="text-[#D99B62]">.</span>
          </h1>
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-6 items-center bg-[#F5F3EA] rounded-xl px-4 py-3 gap-3 focus-within:ring-2 focus-within:ring-[#285943]">
          <FaSearch className="text-gray-500" />

          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search resources..."
            className="w-full bg-transparent outline-none text-[#26352D] placeholder:text-gray-500"
          />
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          {loggedInUser ? (
            <>
            <button
  onClick={() => navigate("/create-post")}
  className="relative group text-[#285943] p-2 cursor-pointer"
>
  <FaPlus size={20} />

  <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2
    hidden group-hover:block whitespace-nowrap bg-[#26352D]
    text-white text-xs px-3 py-2 rounded-lg">
    Create Post
  </span>
</button>
<button
  onClick={() => navigate("/profile")}
  className="relative group text-[#285943] p-2 cursor-pointer" 
>
  <CgProfile size={22} />

  <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2
    hidden group-hover:block whitespace-nowrap bg-[#26352D]
    text-white text-xs px-3 py-2 rounded-lg">
    Profile
  </span>
</button>

<button
  onClick={handleLogout}
  className="text-left text-[#285943] font-semibold cursor-pointer"
>
  Logout
</button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-[#285943] font-semibold hover:text-[#D99B62] transition"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-[#285943] text-white px-5 py-2 rounded-lg hover:bg-[#204735] transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#285943] p-2"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-3">
        <div className="flex items-center bg-[#F5F3EA] rounded-xl px-4 py-3 gap-3">
          <FaSearch className="text-gray-500" />

          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search resources..."
            className="w-full bg-transparent outline-none text-[#26352D] placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 px-5 py-4 bg-white">
         {loggedInUser ? (
            <div className="flex flex-col gap-4">
              <button className="flex items-center gap-3 text-[#285943]">
                <FaPlus /> Create Post
              </button>

              <button className="flex items-center gap-3 text-[#285943]">
                <CgProfile size={20} /> Profile
              </button>

              <button className="text-left text-[#285943] font-semibold">
                Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <Link to="/login" className="text-[#285943] font-semibold">
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-[#285943] text-white text-center py-2 rounded-lg"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default Header;
