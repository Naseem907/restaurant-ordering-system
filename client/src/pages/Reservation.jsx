
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Phone,
  Sparkles,
  UserRound,
  UtensilsCrossed,
} from "lucide-react";
import api from "../services/api";

function getLocalDateTime() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
}

function Reservation() {
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    date: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [reservation, setReservation] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (new Date(formData.date) <= new Date()) {
      setError("Please select a future date and time.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/reservations", {
        customerName: formData.customerName.trim(),
        phone: formData.phone.trim(),
        date: new Date(formData.date).toISOString(),
      });

      setReservation(response.data.reservation);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to create your reservation. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleNewReservation = () => {
    setReservation(null);
    setFormData({
      customerName: "",
      phone: "",
      date: "",
    });
    setError("");
  };

  return (
    <main className="premium-reservation-page">
      <div className="premium-reservation-shell">
        {/* LEFT VISUAL PANEL */}
        <section className="reservation-visual">
          <div className="reservation-visual-overlay"></div>

          <div className="reservation-visual-content">
            <div className="reservation-brand">
              <div className="reservation-brand-icon">
                <UtensilsCrossed size={21} />
              </div>
              <span>FoodieHub</span>
            </div>

            <div className="reservation-visual-copy">
              <span className="reservation-eyebrow">
                <Sparkles size={15} />
                A TABLE WORTH REMEMBERING
              </span>

              <h1>
                Good food.
                <br />
                Great moments.
                <br />
                <span>Beautiful memories.</span>
              </h1>

              <p>
                Make time for the moments that matter.
                Reserve your table and let us take care
                of the rest.
              </p>

              <div className="reservation-visual-features">
                <div>
                  <span className="reservation-feature-icon">
                    <CalendarDays size={18} />
                  </span>
                  <span>Easy reservations</span>
                </div>

                <div>
                  <span className="reservation-feature-icon">
                    <UtensilsCrossed size={18} />
                  </span>
                  <span>Freshly prepared food</span>
                </div>

                <div>
                  <span className="reservation-feature-icon">
                    <Clock3 size={18} />
                  </span>
                  <span>Memorable dining</span>
                </div>
              </div>
            </div>

            <div className="reservation-visual-footer">
              <span>FOODIEHUB RESTAURANT</span>
              <span>GOOD TASTE, GREAT COMPANY.</span>
            </div>
          </div>
        </section>

        {/* RIGHT BOOKING PANEL */}
        <section className="reservation-form-panel">
          <div className="reservation-form-inner">
            {!reservation ? (
              <>
                <div className="reservation-form-heading">
                  <span className="reservation-form-tag">
                    YOUR TABLE AWAITS
                  </span>

                  <h2>Reserve your table</h2>

                  <p>
                    Fill in your details below to request
                    your dining reservation.
                  </p>
                </div>

                {error && (
                  <div className="reservation-alert reservation-error">
                    {error}
                  </div>
                )}

                <form
                  className="premium-reservation-form"
                  onSubmit={handleSubmit}
                >
                  <div className="reservation-input-group">
                    <label htmlFor="customerName">
                      Full Name
                    </label>

                    <div className="reservation-input-wrap">
                      <UserRound size={19} />

                      <input
                        type="text"
                        id="customerName"
                        name="customerName"
                        placeholder="Enter your full name"
                        value={formData.customerName}
                        onChange={handleChange}
                        autoComplete="name"
                        required
                        maxLength={100}
                      />
                    </div>
                  </div>

                  <div className="reservation-input-group">
                    <label htmlFor="phone">
                      Phone Number
                    </label>

                    <div className="reservation-input-wrap">
                      <Phone size={19} />

                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                        required
                        maxLength={20}
                      />
                    </div>
                  </div>

                  <div className="reservation-input-group">
                    <label htmlFor="date">
                      Reservation Date & Time
                    </label>

                    <div className="reservation-input-wrap">
                      <CalendarDays size={19} />

                      <input
                        type="datetime-local"
                        id="date"
                        name="date"
                        min={getLocalDateTime()}
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <span className="reservation-input-hint">
                      Please choose a future date and time.
                    </span>
                  </div>

                  <div className="reservation-form-note">
                    <span>
                      <CheckCircle2 size={18} />
                    </span>
                    <p>
                      Your reservation request will be
                      submitted to our restaurant.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="reservation-submit-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      "Submitting reservation..."
                    ) : (
                      <>
                        Reserve My Table
                        <ArrowRight size={19} />
                      </>
                    )}
                  </button>
                </form>

                <div className="reservation-bottom-note">
                  <span>FOODIEHUB</span>
                  <span>MADE FOR GOOD MOMENTS</span>
                </div>
              </>
            ) : (
              <div className="reservation-success">
                <div className="reservation-success-icon">
                  <CheckCircle2 size={42} />
                </div>

                <span className="reservation-form-tag">
                  REQUEST RECEIVED
                </span>

                <h2>Thank you!</h2>

                <p>
                  Your reservation request has been
                  successfully submitted.
                </p>

                <div className="reservation-confirmation-card">
                  <div className="reservation-confirmation-heading">
                    <span>RESERVATION DETAILS</span>
                    <span className="reservation-status">
                      {reservation.status || "PENDING"}
                    </span>
                  </div>

                  <div className="reservation-detail-row">
                    <span>Guest Name</span>
                    <strong>{reservation.customerName}</strong>
                  </div>

                  <div className="reservation-detail-row">
                    <span>Phone Number</span>
                    <strong>{reservation.phone}</strong>
                  </div>

                  <div className="reservation-detail-row">
                    <span>Date & Time</span>
                    <strong>
                      {new Date(reservation.date).toLocaleString(
                        "en-PK",
                        {
                          dateStyle: "medium",
                          timeStyle: "short",
                        }
                      )}
                    </strong>
                  </div>
                </div>

                <p className="reservation-pending-note">
                  Your request is pending restaurant confirmation.
                </p>

                <button
                  type="button"
                  className="reservation-submit-btn"
                  onClick={handleNewReservation}
                >
                  Make Another Reservation
                  <ArrowRight size={19} />
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Reservation;
