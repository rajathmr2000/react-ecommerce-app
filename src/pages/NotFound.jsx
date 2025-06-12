import { Link } from "react-router-dom";

// src/pages/NotFound.jsx
export default function NotFound() {
  return (
    <div className="flex h-screen items-center justify-center space-x-3 text-2xl font-bold text-gray-700">
      <h1>
        404 – Page Not Found
      </h1>
      <Link to="/" className="text-blue-500 mr-2"><a>Back to Home</a></Link>
    </div>
  );
}
