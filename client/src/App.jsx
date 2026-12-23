
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Customer Pages
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Reservation from "./pages/Reservation";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import FoodManagement from "./pages/FoodManagement";
import CategoryManagement from "./pages/CategoryManagement";
import OrderManagement from "./pages/OrderManagement";
import ReservationManagement from "./pages/ReservationManagement";
import CustomerManagement from "./pages/CustomerManagement";

// Components
import AdminRoute from "./components/AdminRoute";

// Context Providers
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

// Global CSS
import "./App.css";

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <BrowserRouter>
                    <Routes>

                        {/* =========================
                            CUSTOMER ROUTES
                        ========================= */}

                        <Route path="/" element={<Home />} />
                        <Route path="/menu" element={<Menu />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/reservation" element={<Reservation />} />

                        {/* =========================
                            PROTECTED ADMIN ROUTES
                        ========================= */}

                        <Route element={<AdminRoute />}>

                            <Route
                                path="/admin"
                                element={<AdminDashboard />}
                            />

                            <Route
                                path="/admin/foods"
                                element={<FoodManagement />}
                            />

                            <Route
                                path="/admin/categories"
                                element={<CategoryManagement />}
                            />

                            <Route
                                path="/admin/orders"
                                element={<OrderManagement />}
                            />

                            <Route
                                path="/admin/reservations"
                                element={<ReservationManagement />}
                            />

                            <Route
                                path="/admin/customers"
                                element={<CustomerManagement />}
                            />

                        </Route>

                    </Routes>
                </BrowserRouter>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
