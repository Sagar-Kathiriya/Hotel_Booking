import { BrowserRouter, Route, Routes } from "react-router";
import AppLayout from "./layouts/AppLayout.jsx";
import Home from "./pages/Home.jsx";
import Rooms from "./pages/Rooms.jsx";
import Booking from "./pages/Booking.jsx";
import BookingConfirmation from "./pages/BookingConfirmation.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import MyBookings from "./pages/MyBookings.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

function AppRoutes() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path={"/"} element={<AppLayout />}>
                        <Route index element={<Home />} />
                        <Route path={"rooms"} element={<Rooms />} />
                        <Route path={"booking"} element={<Booking />} />
                        <Route path={"booking/confirmation"} element={<BookingConfirmation />} />
                        <Route path={"my-bookings"} element={<MyBookings />} />
                        <Route path={"login"} element={<Login />} />
                        <Route path={"register"} element={<Register />} />
                    </Route>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default AppRoutes;
