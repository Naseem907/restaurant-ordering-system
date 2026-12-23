
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

import {
    LayoutDashboard,
    Utensils,
    ShoppingBag,
    CalendarDays,
    Users,
    LogOut,
    Tags,
    RefreshCw,
    Clock
} from "lucide-react";

function AdminDashboard() {
    const { user, logout } = useAuth();

    const [stats, setStats] = useState({
        totalFoods: 0,
        totalCategories: 0,
        totalOrders: 0,
        totalReservations: 0,
        totalCustomers: 0
    });

    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch dashboard data
    const fetchDashboardData = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/admin/stats");

            setStats(response.data.stats || {});
            setRecentOrders(response.data.recentOrders || []);

        } catch (err) {
            console.error("Dashboard error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load dashboard statistics."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboardData();
    }, [fetchDashboardData]);

    const handleLogout = () => {
        logout();
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleString();
    };

    const formatAmount = (amount) => {
        return `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;
    };

    const statCards = [
        {
            title: "Food Items",
            value: stats.totalFoods,
            icon: <Utensils size={25} />,
            link: "/admin/foods"
        },
        {
            title: "Categories",
            value: stats.totalCategories,
            icon: <Tags size={25} />,
            link: "/admin/categories"
        },
        {
            title: "Total Orders",
            value: stats.totalOrders,
            icon: <ShoppingBag size={25} />,
            link: "/admin/orders"
        },
        {
            title: "Reservations",
            value: stats.totalReservations,
            icon: <CalendarDays size={25} />,
            link: "/admin/reservations"
        },
        {
            title: "Customers",
            value: stats.totalCustomers,
            icon: <Users size={25} />,
            link: "/admin/customers"
        }
    ];

    return (
        <div className="admin-layout">

            {/* SIDEBAR */}
            <aside className="admin-sidebar">
                <h2>Foodie<span>Hub</span></h2>
                <p className="admin-label">ADMIN PANEL</p>

                <nav>
                    <Link to="/admin">
                        <LayoutDashboard size={18} />
                        Dashboard
                    </Link>

                    <Link to="/admin/foods">
                        <Utensils size={18} />
                        Food Management
                    </Link>

                    <Link to="/admin/categories">
                        <Tags size={18} />
                        Category Management
                    </Link>

                    <Link to="/admin/orders">
                        <ShoppingBag size={18} />
                        Orders
                    </Link>

                    <Link to="/admin/reservations">
                        <CalendarDays size={18} />
                        Reservations
                    </Link>

                    <Link to="/admin/customers">
                        <Users size={18} />
                        Customers
                    </Link>
                </nav>

                <button
                    onClick={handleLogout}
                    className="admin-logout"
                >
                    <LogOut size={18} />
                    Logout
                </button>
            </aside>

            {/* MAIN DASHBOARD */}
            <main className="admin-main">

                {/* TOP HEADER */}
                <header className="admin-topbar">
                    <div>
                        <h1>Dashboard Overview</h1>
                        <p>
                            Welcome to your FoodieHub administration panel.
                        </p>
                    </div>

                    <div className="admin-user">
                        <strong>{user?.name}</strong>
                        <span>Administrator</span>
                    </div>
                </header>

                {/* WELCOME SECTION */}
                <section className="admin-welcome">
                    <h2>Welcome back, {user?.name}!</h2>
                    <p>
                        Manage your restaurant, menu, orders and reservations
                        from one place.
                    </p>
                </section>

                {/* STATISTICS HEADER */}
                <section className="dashboard-section">
                    <div className="dashboard-section-header">
                        <div>
                            <h2>Restaurant Statistics</h2>
                            <p>Live overview of your restaurant data.</p>
                        </div>

                        <button
                            className="dashboard-refresh-btn"
                            onClick={fetchDashboardData}
                            disabled={loading}
                        >
                            <RefreshCw
                                size={17}
                                className={loading ? "refresh-spinning" : ""}
                            />
                            {loading ? "Loading..." : "Refresh"}
                        </button>
                    </div>

                    {/* ERROR MESSAGE */}
                    {error && (
                        <div className="dashboard-error">
                            <p>{error}</p>
                            <button onClick={fetchDashboardData}>
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* STATISTICS CARDS */}
                    <div className="admin-stats">
                        {statCards.map((card) => (
                            <Link
                                to={card.link}
                                className="admin-stat-card"
                                key={card.title}
                            >
                                <div className="dashboard-stat-icon">
                                    {card.icon}
                                </div>

                                <h3>{card.title}</h3>

                                <h2>
                                    {loading ? "..." : card.value ?? 0}
                                </h2>

                                <p>View Details →</p>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* RECENT ORDERS */}
                <section className="dashboard-recent-section">

                    <div className="dashboard-section-header">
                        <div>
                            <h2>
                                <Clock size={21} />
                                Recent Orders
                            </h2>
                            <p>Latest five orders received by your restaurant.</p>
                        </div>

                        <Link
                            to="/admin/orders"
                            className="dashboard-view-all"
                        >
                            View All Orders →
                        </Link>
                    </div>

                    <div className="dashboard-table-container">

                        {loading ? (
                            <p className="dashboard-empty">
                                Loading recent orders...
                            </p>
                        ) : error ? (
                            <p className="dashboard-empty">
                                Recent orders could not be loaded.
                            </p>
                        ) : recentOrders.length === 0 ? (
                            <p className="dashboard-empty">
                                No orders found yet.
                            </p>
                        ) : (
                            <table className="dashboard-orders-table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer</th>
                                        <th>Phone</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Payment</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {recentOrders.map((order) => (
                                        <tr key={order.id}>
                                            <td>
                                                #{order.id.slice(-6).toUpperCase()}
                                            </td>

                                            <td>{order.customerName}</td>

                                            <td>{order.phone}</td>

                                            <td>
                                                {formatAmount(order.totalAmount)}
                                            </td>

                                            <td>
                                                <span
                                                    className={`dashboard-status status-${order.status?.toLowerCase()}`}
                                                >
                                                    {order.status}
                                                </span>
                                            </td>

                                            <td>{order.paymentMethod}</td>

                                            <td>
                                                {formatDate(order.createdAt)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}

                    </div>
                </section>

            </main>
        </div>
    );
}

export default AdminDashboard;
