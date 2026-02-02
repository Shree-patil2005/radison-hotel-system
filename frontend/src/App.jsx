import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import RoomBooking from "./pages/RoomBooking";
import FoodOrder from "./pages/FoodOrder";
import EventBooking from "./pages/EventBooking";
import Feedback from "./pages/Feedback";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      {/* Dashboard Layout */}
      <Route path="/dashboard" element={<Dashboard />}>
        {/* Dashboard Home ONLY */}
        <Route index element={null} />

        {/* Full pages */}
        <Route path="room" element={<RoomBooking />} />
        <Route path="food" element={<FoodOrder />} />
        <Route path="event" element={<EventBooking />} />
        <Route path="feedback" element={<Feedback />} />
      </Route>
    </Routes>
  );
}

export default App;
