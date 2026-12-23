
import { useEffect, useState } from "react";
import { Users, Search, RefreshCw, Eye, X } from "lucide-react";
import api from "../services/api";

function CustomerManagement() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const fetchCustomers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/auth/customers");

            setCustomers(response.data.customers || []);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load customers."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const filteredCustomers = customers.filter((customer) => {
        const searchText = search.toLowerCase();

        return (
            customer.name?.toLowerCase().includes(searchText) ||
            customer.email?.toLowerCase().includes(searchText) ||
            customer.phone?.toLowerCase().includes(searchText)
        );
    });

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString();
    };

    return (
        <div className="customer-admin-page">

            <div className="customer-admin-header">
                <div>
                    <h1>Customer Management</h1>
                    <p>View and manage your registered customers.</p>
                </div>

                <button
                    className="customer-refresh-btn"
                    onClick={fetchCustomers}
                    disabled={loading}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            <div className="customer-stats">
                <div className="customer-stat-card">
                    <Users size={25} />
                    <div>
                        <h3>Total Customers</h3>
                        <h2>{customers.length}</h2>
                    </div>
                </div>
            </div>

            <div className="customer-search">
                <Search size={18} />
                <input
                    type="text"
                    placeholder="Search by name, email or phone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="customer-table-container">

                {loading ? (
                    <p className="customer-message">
                        Loading customers...
                    </p>
                ) : error ? (
                    <div className="customer-error">
                        <p>{error}</p>
                        <button onClick={fetchCustomers}>
                            Try Again
                        </button>
                    </div>
                ) : filteredCustomers.length === 0 ? (
                    <p className="customer-message">
                        {customers.length === 0
                            ? "No registered customers found."
                            : "No customers match your search."}
                    </p>
                ) : (

                    <table className="customer-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Customer Name</th>
                                <th>Email Address</th>
                                <th>Phone</th>
                                <th>Registration Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCustomers.map((customer, index) => (
                                <tr key={customer.id}>
                                    <td>{index + 1}</td>
                                    <td>{customer.name}</td>
                                    <td>{customer.email}</td>
                                    <td>{customer.phone || "Not provided"}</td>
                                    <td>{formatDate(customer.createdAt)}</td>
                                    <td>
                                        <button
                                            className="customer-view-btn"
                                            onClick={() =>
                                                setSelectedCustomer(customer)
                                            }
                                        >
                                            <Eye size={15} />
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                )}

            </div>

            {selectedCustomer && (
                <div className="customer-modal-overlay">
                    <div className="customer-modal">

                        <button
                            className="customer-modal-close"
                            onClick={() => setSelectedCustomer(null)}
                        >
                            <X size={22} />
                        </button>

                        <h2>Customer Details</h2>

                        <div className="customer-detail">
                            <strong>Name</strong>
                            <span>{selectedCustomer.name}</span>
                        </div>

                        <div className="customer-detail">
                            <strong>Email</strong>
                            <span>{selectedCustomer.email}</span>
                        </div>

                        <div className="customer-detail">
                            <strong>Phone</strong>
                            <span>
                                {selectedCustomer.phone || "Not provided"}
                            </span>
                        </div>

                        <div className="customer-detail">
                            <strong>Role</strong>
                            <span>{selectedCustomer.role}</span>
                        </div>

                        <div className="customer-detail">
                            <strong>Registered On</strong>
                            <span>
                                {formatDate(selectedCustomer.createdAt)}
                            </span>
                        </div>

                        <button
                            className="customer-close-btn"
                            onClick={() => setSelectedCustomer(null)}
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default CustomerManagement;
