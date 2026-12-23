
import { useEffect, useState } from "react";
import api from "../services/api";

function ReservationManagement() {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedReservation, setSelectedReservation] = useState(null);
    const [updatingId, setUpdatingId] = useState(null);
    const [search, setSearch] = useState("");

    // Fetch all reservations
    const fetchReservations = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/reservations");

            setReservations(response.data.reservations || []);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load reservations."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReservations();
    }, []);

    // Update reservation status
    const updateStatus = async (id, status) => {
        try {
            setUpdatingId(id);

            await api.patch(`/reservations/${id}/status`, {
                status
            });

            await fetchReservations();

            if (selectedReservation?.id === id) {
                const response = await api.get(`/reservations/${id}`);
                setSelectedReservation(response.data.reservation);
            }

            alert("Reservation status updated successfully!");
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to update reservation status."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // Search reservations
    const filteredReservations = reservations.filter((reservation) => {
        const searchText = search.toLowerCase();

        return (
            reservation.customerName?.toLowerCase().includes(searchText) ||
            reservation.phone?.toLowerCase().includes(searchText) ||
            reservation.status?.toLowerCase().includes(searchText)
        );
    });

    // Reservation statistics
    const totalReservations = reservations.length;

    const pendingReservations = reservations.filter(
        (r) => r.status === "PENDING"
    ).length;

    const confirmedReservations = reservations.filter(
        (r) => r.status === "CONFIRMED"
    ).length;

    const cancelledReservations = reservations.filter(
        (r) => r.status === "CANCELLED"
    ).length;

    // Format date
    const formatDate = (date) => {
        return new Date(date).toLocaleString();
    };

    return (
        <div className="reservation-admin-page">

            <div className="reservation-admin-header">
                <div>
                    <h1>Reservation Management</h1>
                    <p>Manage and monitor customer table reservations.</p>
                </div>

                <button
                    className="reservation-refresh-btn"
                    onClick={fetchReservations}
                >
                    Refresh
                </button>
            </div>

            {/* Statistics */}
            <div className="reservation-stats">

                <div className="reservation-stat-card">
                    <h3>Total Reservations</h3>
                    <h2>{totalReservations}</h2>
                </div>

                <div className="reservation-stat-card">
                    <h3>Pending</h3>
                    <h2>{pendingReservations}</h2>
                </div>

                <div className="reservation-stat-card">
                    <h3>Confirmed</h3>
                    <h2>{confirmedReservations}</h2>
                </div>

                <div className="reservation-stat-card">
                    <h3>Cancelled</h3>
                    <h2>{cancelledReservations}</h2>
                </div>

            </div>

            {/* Search */}
            <div className="reservation-search">
                <input
                    type="text"
                    placeholder="Search by customer name, phone or status..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Reservation Table */}
            <div className="reservation-table-container">

                {loading ? (
                    <p className="reservation-message">
                        Loading reservations...
                    </p>
                ) : error ? (
                    <p className="reservation-error">{error}</p>
                ) : filteredReservations.length === 0 ? (
                    <p className="reservation-message">
                        No reservations found.
                    </p>
                ) : (

                    <table className="reservation-table">

                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Phone</th>
                                <th>Reservation Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredReservations.map((reservation) => (

                                <tr key={reservation.id}>

                                    <td>{reservation.customerName}</td>

                                    <td>{reservation.phone}</td>

                                    <td>{formatDate(reservation.date)}</td>

                                    <td>
                                        <span
                                            className={`reservation-status ${reservation.status?.toLowerCase()}`}
                                        >
                                            {reservation.status}
                                        </span>
                                    </td>

                                    <td className="reservation-actions">

                                        <button
                                            className="reservation-view-btn"
                                            onClick={() =>
                                                setSelectedReservation(reservation)
                                            }
                                        >
                                            View
                                        </button>

                                        <select
                                            value={reservation.status}
                                            disabled={updatingId === reservation.id}
                                            onChange={(e) =>
                                                updateStatus(
                                                    reservation.id,
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <option value="PENDING">Pending</option>
                                            <option value="CONFIRMED">Confirmed</option>
                                            <option value="CANCELLED">Cancelled</option>
                                        </select>

                                    </td>

                                </tr>

                            ))}
                        </tbody>

                    </table>

                )}

            </div>

            {/* Reservation Details Modal */}
            {selectedReservation && (

                <div className="reservation-modal-overlay">

                    <div className="reservation-modal">

                        <button
                            className="reservation-modal-close"
                            onClick={() => setSelectedReservation(null)}
                        >
                            ×
                        </button>

                        <h2>Reservation Details</h2>

                        <div className="reservation-detail">
                            <strong>Customer Name:</strong>
                            <span>{selectedReservation.customerName}</span>
                        </div>

                        <div className="reservation-detail">
                            <strong>Phone:</strong>
                            <span>{selectedReservation.phone}</span>
                        </div>

                        <div className="reservation-detail">
                            <strong>Reservation Date:</strong>
                            <span>{formatDate(selectedReservation.date)}</span>
                        </div>

                        <div className="reservation-detail">
                            <strong>Status:</strong>
                            <span>{selectedReservation.status}</span>
                        </div>

                        <button
                            className="reservation-modal-btn"
                            onClick={() => setSelectedReservation(null)}
                        >
                            Close
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}

export default ReservationManagement;
