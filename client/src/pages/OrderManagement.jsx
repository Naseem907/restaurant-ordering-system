
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ClipboardList,
  Search,
  Eye,
  RefreshCw,
  X,
  LoaderCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";

const orderStatuses = [
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "READY",
  "COMPLETED",
  "CANCELLED",
];

function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/orders");
      setOrders(response.data.orders || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load orders. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const handleStatusChange = async (orderId, status) => {
    try {
      setUpdatingId(orderId);
      setError("");
      setSuccess("");

      const response = await api.patch(
        `/orders/${orderId}/status`,
        { status }
      );

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.id === orderId
            ? { ...order, ...response.data.order }
            : order
        )
      );

      setSelectedOrder((previousOrder) =>
        previousOrder?.id === orderId
          ? { ...previousOrder, ...response.data.order }
          : previousOrder
      );

      setSuccess("Order status updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to update order status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Search orders
  const filteredOrders = orders.filter((order) => {
    const search = searchTerm.toLowerCase();

    return (
      order.customerName?.toLowerCase().includes(search) ||
      order.phone?.toLowerCase().includes(search) ||
      order.id?.toLowerCase().includes(search) ||
      order.status?.toLowerCase().includes(search)
    );
  });

  // Format date
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-PK", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const formatPrice = (price) => {
    return `Rs. ${Number(price || 0).toLocaleString("en-PK")}`;
  };

  return (
    <div className="order-management-page">

      {/* Page Header */}
      <div className="order-management-header">
        <div>
          <Link to="/admin" className="order-back-link">
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <p className="order-eyebrow">FOODIEHUB ADMIN</p>
          <h1>Order Management</h1>
          <p className="order-subtitle">
            View customer orders and manage their status.
          </p>
        </div>

        <button
          type="button"
          className="order-refresh-button"
          onClick={fetchOrders}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh Orders
        </button>
      </div>

      {/* Alerts */}
      {error && (
        <div className="order-alert order-alert-error">
          {error}
        </div>
      )}

      {success && (
        <div className="order-alert order-alert-success">
          {success}
        </div>
      )}

      {/* Statistics */}
      <div className="order-stat-grid">
        <div className="order-stat-card">
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </div>

        <div className="order-stat-card">
          <span>Pending</span>
          <strong>
            {orders.filter((order) => order.status === "PENDING").length}
          </strong>
        </div>

        <div className="order-stat-card">
          <span>Preparing</span>
          <strong>
            {orders.filter((order) => order.status === "PREPARING").length}
          </strong>
        </div>

        <div className="order-stat-card">
          <span>Completed</span>
          <strong>
            {orders.filter((order) => order.status === "COMPLETED").length}
          </strong>
        </div>
      </div>

      {/* Orders Table */}
      <div className="order-list-panel">

        <div className="order-list-heading">
          <div>
            <h2>All Customer Orders</h2>
            <p>Review and update orders placed by customers.</p>
          </div>

          <div className="order-search-box">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search customer, phone, order ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="order-loading">
            <LoaderCircle size={30} className="order-spinner" />
            <p>Loading orders...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="order-empty">
            <ClipboardList size={38} />
            <h3>No orders found</h3>
            <p>Customer orders will appear here.</p>
          </div>
        ) : (
          <div className="order-table-wrapper">
            <table className="order-admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="order-id-cell">
                      #{order.id.slice(-8)}
                    </td>

                    <td>
                      <strong>{order.customerName}</strong>
                      <small>{order.phone}</small>
                    </td>

                    <td>{formatDate(order.createdAt)}</td>

                    <td>{order.items?.length || 0} items</td>

                    <td className="order-price-cell">
                      {formatPrice(order.totalAmount)}
                    </td>

                    <td>
                      <select
                        className={`order-status-select status-${order.status?.toLowerCase()}`}
                        value={order.status}
                        disabled={updatingId === order.id}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                      >
                        {orderStatuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                      {updatingId === order.id && (
                        <LoaderCircle
                          size={14}
                          className="order-spinner"
                        />
                      )}
                    </td>

                    <td>
                      <button
                        type="button"
                        className="order-view-button"
                        onClick={() => setSelectedOrder(order)}
                        title="View order details"
                      >
                        <Eye size={17} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="order-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="order-details-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="order-modal-header">
              <div>
                <p>ORDER DETAILS</p>
                <h2>#{selectedOrder.id}</h2>
              </div>

              <button
                type="button"
                className="order-modal-close"
                onClick={() => setSelectedOrder(null)}
              >
                <X size={21} />
              </button>
            </div>

            <div className="order-customer-details">
              <h3>Customer Information</h3>

              <p>
                <strong>Name:</strong> {selectedOrder.customerName}
              </p>

              <p>
                <strong>Phone:</strong> {selectedOrder.phone}
              </p>

              <p>
                <strong>Address:</strong> {selectedOrder.address}
              </p>

              <p>
                <strong>Order Date:</strong>{" "}
                {formatDate(selectedOrder.createdAt)}
              </p>

              <p>
                <strong>Payment:</strong>{" "}
                {selectedOrder.paymentMethod || "CASH"}
              </p>
            </div>

            <div className="order-items-section">
              <h3>Ordered Items</h3>

              {selectedOrder.items?.map((item) => (
                <div className="order-detail-item" key={item.id}>
                  <div>
                    <strong>
                      {item.food?.name || "Food item"}
                    </strong>
                    <p>
                      {item.quantity} × {formatPrice(item.price)}
                    </p>
                  </div>

                  <strong>
                    {formatPrice(Number(item.price) * item.quantity)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="order-modal-total">
              <span>Total Amount</span>
              <strong>
                {formatPrice(selectedOrder.totalAmount)}
              </strong>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default OrderManagement;
