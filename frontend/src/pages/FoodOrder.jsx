import { useState } from "react";
import api from "../services/api";

function FoodOrder() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    food: "",
    drink: "",
    address: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/food", form);
      alert("Your food order has been placed successfully.");
      setForm({
        name: "",
        email: "",
        phone: "",
        food: "",
        drink: "",
        address: "",
      });
    } catch (err) {
      alert("Order failed. Please check your connection.");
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
            <h2 className="text-3xl font-extrabold text-slate-800">Order Your delicious Food</h2>
            <p className="text-gray-500 mt-1 italic">Radison Fine Dining - Delivered to You</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Customer Name</label>
                <input name="name" placeholder="Enter your name" onChange={handleChange} value={form.name} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-all" required />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Email Address</label>
                <input type="email" name="email" placeholder="Your email address" onChange={handleChange} value={form.email} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-all" required />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Phone Number</label>
                <input name="phone" placeholder="+91..." onChange={handleChange} value={form.phone} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-all" required />
              </div>
            </div>

            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">What would you like to eat?</label>
                <input name="food" placeholder="e.g., Burger" onChange={handleChange} value={form.food} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-all" required />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Drinks</label>
                <input name="drink" placeholder="e.g., Coke, Fresh Lime Juice" onChange={handleChange} value={form.drink} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-all" />
              </div>
            </div>

            
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">Delivery Address / Room Number</label>
              <textarea 
                name="address" 
                placeholder="Where should we deliver your meal?" 
                onChange={handleChange} 
                value={form.address} 
                rows="3"
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-all resize-none" 
                required 
              />
            </div>

            <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg transform active:scale-95 transition-all duration-200 uppercase tracking-widest mt-4">
              Place Order (Pay on Delivery Only)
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

export default FoodOrder;