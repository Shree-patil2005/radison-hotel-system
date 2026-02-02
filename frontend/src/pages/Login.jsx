import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {
  const [form, setForm] = useState({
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
      const res = await api.post("/auth/login", form);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Login successful");
      navigate("/dashboard");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-b from-slate-100 to-slate-300 text-gray-800">
      
      
      <header className="w-full py-5 bg-slate-800 shadow-md text-center">
        <h2 className="text-2xl font-bold tracking-tight text-white">Welcome to Radison Hotel</h2>
      </header>

      
      <main className="grow flex flex-col items-center justify-center p-6">
        
        
        <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full border border-gray-100">
          <h2 className="text-2xl font-bold mb-2 text-center text-slate-800">Welcome Back</h2>
          <p className="text-gray-500 text-center text-sm mb-8">Login With your Credentials</p>

          <form onSubmit={handleSubmit} className="flex flex-col">
            <label className="text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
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
              className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg transition duration-300 transform active:scale-95"
            >
              Sign In
            </button>
          </form>

          
          <div className="mt-6 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link to="/signup" className="text-green-600 font-bold hover:underline">
              Register here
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

export default Login;