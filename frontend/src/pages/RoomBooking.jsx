import { useState } from "react";
import api from "../services/api";

function RoomBooking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    roomType: "AC",
    roomNumber: "",
    date: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/room", form);
      alert("Room booked successfully!");
      setForm({
        name: "",
        phone: "",
        email: "",
        roomType: "AC",
        roomNumber: "",
        date: "",
      });
    } catch (err) {
      alert("Booking failed. Please check availability.");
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
            <h2 className="text-3xl font-extrabold text-slate-800">Room Reservation</h2>
            <p className="text-gray-500 mt-1">Book your luxury stay with us</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Enter your  Name</label>
                <input name="name" placeholder="Full Name" onChange={handleChange} value={form.name} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Phone Number</label>
                <input name="phone" placeholder="+91..." onChange={handleChange} value={form.phone} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Email</label>
                <input type="email" name="email" placeholder="Your email address" onChange={handleChange} value={form.email} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
              </div>
            </div>

           
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Room Type</label>
                <select name="roomType" onChange={handleChange} value={form.roomType} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none appearance-none">
                  <option>AC</option>
                  <option>Non-AC</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Room Number</label>
                <select name="roomNumber" onChange={handleChange} value={form.roomNumber} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required>
                  <option value="">Select</option>
                  <option>101</option>
                  <option>102</option>
                  <option>201</option>
                  <option>202</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Check-in Date</label>
                <input type="date" name="date" onChange={handleChange} value={form.date} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
              </div>
            </div>

            <button className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-xl shadow-lg transform active:scale-95 transition-all duration-200 uppercase tracking-widest mt-4">
              Confirm Booking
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

export default RoomBooking;