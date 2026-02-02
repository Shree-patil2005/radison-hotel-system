import { Link } from "react-router-dom";
import hotelImage from "../assets/burgers.jpg";

function Home() {
  return (
    
    <div className="min-h-screen flex flex-col bg-linear-to-b from-slate-100 to-slate-300 text-gray-800">
      
      
      <header className="w-full py-5 bg-slate-800 shadow-md text-center">
        <h2 className="text-2xl font-bold tracking-tight text-white">Welcome to Radison Hotel</h2>
      </header>

      
      <main className="grow flex flex-col items-center justify-center p-6">
        
        
        <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center border border-gray-100">
          
          
          <img
            src={hotelImage}
            alt="Hotel Banner"
            className="w-full h-48 object-cover rounded-xl mb-6"
          />

          <h1 className="text-2xl font-bold mb-2 text-slate-800">
            Give us chance to serve you
          </h1>
          <p className="text-gray-500 mb-8 text-sm">Choose your portal type</p>

          
          <div className="flex flex-col space-y-4">
            <Link
              to="/signup"
              className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition duration-300 shadow-md"
            >
              Create Account (Signup)
            </Link>

            <Link
              to="/login"
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
            >
              Sign In (Login)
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

export default Home;