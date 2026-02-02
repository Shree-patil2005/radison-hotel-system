import { useState } from "react";
import api from "../services/api";

function EventBooking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    date: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/event", form);
      alert("Your event has been successfully booked");
      setForm({
        name: "",
        email: "",
        phone: "",
        eventType: "",
        date: "",
      });
    } catch (err) {
      alert("Error booking event. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 font-sans text-gray-800">
      
      
      <header className="w-full py-5 bg-slate-800 shadow-md text-center">
        <h2 className="text-2xl font-bold tracking-tight text-white">Welcome to Radison Hotel</h2>
      </header>

      
      <main className="grow flex flex-col items-center justify-center p-6">
        
        
        <div className="max-w-2xl w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <div className="text-center mb-8 border-b border-gray-100 pb-4">
            <h2 className="text-3xl font-extrabold text-slate-800">Event Booking</h2>
            <p className="text-gray-500 mt-1">Host your celebrations with Radison Luxury</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Your Name</label>
                <input name="name" placeholder="Full Name / Company Name" onChange={handleChange} value={form.name} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition-all" required />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Contact Email</label>
                <input type="email" name="email" placeholder="Enter your email" onChange={handleChange} value={form.email} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition-all" required />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Phone Number</label>
                <input name="phone" placeholder="+91..." onChange={handleChange} value={form.phone} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition-all" required />
              </div>
            </div>

            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Event Type</label>
                <select 
                  name="eventType" 
                  onChange={handleChange} 
                  value={form.eventType} 
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" 
                  required
                >
                  <option value="">Select Event Type</option>
                  <option value="Wedding">Wedding Ceremony</option>
                  <option value="Corporate">Corporate Conference</option>
                  <option value="Birthday">Birthday Party</option>
                  <option value="Seminar">Educational Seminar</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Event Date</label>
                <input type="date" name="date" onChange={handleChange} value={form.date} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" required />
              </div>
            </div>

            <button className="w-full bg-purple-700 hover:bg-purple-800 text-white font-bold py-4 rounded-xl shadow-lg transform active:scale-95 transition-all duration-200 uppercase tracking-widest mt-4">
              Submit&Final Reservation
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

export default EventBooking;