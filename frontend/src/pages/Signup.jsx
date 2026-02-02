import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/signup", form);
      alert("Signup successful");
      navigate("/login");
    } catch (err) {
      alert("User already exists");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-b from-slate-100 to-slate-300 text-gray-800">
      
      
      <header className="w-full py-5 bg-slate-800 shadow-md text-center">
        <h2 className="text-2xl font-bold tracking-tight text-white">Welcome to Radison Hotel</h2>
      </header>

      
      <main className="grow flex flex-col items-center justify-center p-6">
        
        
        <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full border border-gray-100">
          <h2 className="text-2xl font-bold mb-2 text-center text-slate-800">Create Account</h2>
          <p className="text-gray-500 text-center text-sm mb-8">Become are Family Member</p>

          <form onSubmit={handleSubmit} className="flex flex-col">
            <label className="text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              onChange={handleChange}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              required
            />

            <label className="text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your gmail"
              onChange={handleChange}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              required
            />

            <label className="text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              onChange={handleChange}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              required
            />

            <button 
              type="submit"
              className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 shadow-lg transition duration-300 transform active:scale-95"
            >
              Sign Up
            </button>
          </form>

          
          <div className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-bold hover:underline">
              Login here
            </Link>
          </div>
        </div>
      </main>

      
      <footer className="w-full py-4 bg-slate-800 text-gray-300 text-center text-sm">
        <p>&copy; 2026 Radison Hotel Management. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Signup;