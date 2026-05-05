import { BrowserRouter, Route, Routes } from "react-router";
import AppLayout from "./layouts/AppLayout.jsx";
import Home from "./pages/Home.jsx";
import Rooms from "./pages/Rooms.jsx";
import Booking from "./pages/Booking.jsx";
import BookingConfirmation from "./pages/BookingConfirmation.jsx";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path={"/"} element={<AppLayout />}>
                    <Route index element={<Home />} />
                    <Route path={"rooms"} element={<Rooms />} />
                    <Route path={"booking"} element={<Booking />} />
                    <Route path={"booking/confirmation"} element={<BookingConfirmation />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;
