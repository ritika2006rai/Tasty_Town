
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import FoodPartnerDashboard from "./pages/FoodPartnerDashboard";
import AddFood from "./pages/AddFood";
import FoodDetails from "./pages/FoodDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import OrderDetails from "./pages/OrderDetails";
import ReceivedOrders from "./pages/ReceivedOrders";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/food/:foodId" element={<FoodDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/my-orders/:orderId" element={<OrderDetails />} />

            <Route
                path="/partner/dashboard"
                element={<FoodPartnerDashboard />}
            />
            <Route
                path="/partner/orders"
                element={<ReceivedOrders />}
            />

            <Route
                path="/partner/add-food"
                element={<AddFood />}
            />
        </Routes>
    );
}

export default AppRoutes;
