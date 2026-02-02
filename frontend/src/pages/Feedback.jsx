import { useState } from "react";
import api from "../services/api";

function Feedback() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    feedback: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/feedback", form);
      alert("feedback has been submitted. Thankyou for your valueable time");
      setForm({
        name: "",
        email: "",
        phone: "",
        feedback: "",
      });
    } catch (err) {
      alert("Submission failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 font-sans text-gray-800">
      
      
      <header className="w-full py-5 bg-slate-800 shadow-md text-center">
        <h2 className="text-2xl font-bold tracking-tight text-white">Welcome to Radison Hotel</h2>
      </header>

      
      <main className="grow flex flex-col items-center justify-center p-6">
        
        
        <div className="max-w-xl w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-slate-800">Please rate us with Feedback</h2>
            <p className="text-gray-500 mt-2">We value your Feedback</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Full Name</label>
              <input 
                name="name" 
                placeholder="Your name" 
                onChange={handleChange} 
                value={form.name} 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none transition-all" 
                required 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Email</label>
                <input 
                  type="email"
                  name="email" 
                  placeholder="Your email address" 
                  onChange={handleChange} 
                  value={form.email} 
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none transition-all" 
                  required 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Phone</label>
                <input 
                  name="phone" 
                  placeholder="+91 0000000000" 
                  onChange={handleChange} 
                  value={form.phone} 
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none transition-all" 
                  required 
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Your Message</label>
              <textarea 
                name="feedback" 
                placeholder="How was your Experince?" 
                onChange={handleChange} 
                value={form.feedback} 
                rows="4"
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none transition-all resize-none" 
                required 
              />
            </div>

            <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 rounded-xl shadow-lg transform active:scale-95 transition-all duration-200 uppercase tracking-wide">
              Submit Feedback
            </button>
          </form>
        </div>
      </main>

      
      <footer className="w-full py-4 bg-slate-800 text-gray-400 text-center text-sm border-t border-slate-700">
        <p>&copy; 2026 Radison Hotel Management. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Feedback;