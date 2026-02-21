import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <img src="/assets/logo.svg" alt="logo" className="h-8" />
        <Link to="/" className="text-lg font-semibold hover:text-indigo-300">Home</Link>
        <Link to="/discover" className="text-lg font-semibold hover:text-indigo-300">Discover</Link>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <Link to="/profile" className="hover:text-indigo-300">Profile</Link>
            <button onClick={logout} className="btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-indigo-300">Login</Link>
            <Link to="/register" className="hover:text-indigo-300">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;