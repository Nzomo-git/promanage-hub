import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-60 h-screen bg-gray-900 text-white p-4">
      <h1 className="text-xl font-bold mb-6">ProManage Hub</h1>

      <nav className="space-y-3">
        <Link to="/" className="block hover:text-blue-400">Dashboard</Link>
        <Link to="/clients" className="block hover:text-blue-400">Clients</Link>
        <Link to="/products" className="block hover:text-blue-400">Products</Link>
        <Link to="/analytics" className="block hover:text-blue-400">Analytics</Link>
        <Link to="/settings" className="block hover:text-blue-400">Settings</Link>
        <Link to="/login" className="block hover:text-blue-400">Login</Link>
      </nav>
    </div>
  );
}