import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-extrabold text-indigo-600 mb-4">404</h1>
        <p className="text-xl mb-6">Page not found</p>
        <Link to="/" className="btn">Go back home</Link>
      </div>
    </div>
  );
}

export default NotFound;
