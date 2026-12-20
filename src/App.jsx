import { useState } from "react";
import "./App.css";
import Home from "./components/Home";
import Plans from "./components/Plans";

// Get current time in Indian Standard Time
const getIST = () => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const hour = Number(parts.find((p) => p.type === "hour").value);
  const minute = Number(parts.find((p) => p.type === "minute").value);

  return hour * 60 + minute;
};

// Get today's date in IST
const getTodayIST = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());

// Check booking deadline
const isBookingOpen = (date, meal) => {
  if (!date || !meal) return false;

  const today = getTodayIST();

  if (date < today) return false;
  if (date > today) return true;

  const currentTime = getIST();

  const deadline =
    meal === "Lunch"
      ? 10 * 60 + 30
      : 17 * 60 + 30;

  return currentTime < deadline;
};

// Format date
const formatDate = (date) => {
  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
};

function App() {
  const [student, setStudent] = useState(() => {
    try {
      const savedStudent = localStorage.getItem("campusStudent");

      return savedStudent
        ? JSON.parse(savedStudent)
        : { name: "", email: "" };
    } catch {
      return { name: "", email: "" };
    }
  });

  const [page, setPage] = useState("home");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedMeal, setSelectedMeal] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [error, setError] = useState("");

  // Saved bookings
  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("campusBookings") || "[]"
      );
    } catch {
      return [];
    }
  });
  

  // Calendar month
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const today = new Date();

    return new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );
  });

  const isLoggedIn = Boolean(student.name && student.email);

  // Login
  const handleLogin = (e) => {
    e.preventDefault();

    if (!student.name.trim() || !student.email.trim()) {
      setError("Please enter your name and email.");
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email.trim())
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    const savedProfile = {
      name: student.name.trim(),
      email: student.email.trim().toLowerCase(),
    };

    localStorage.setItem(
      "campusStudent",
      JSON.stringify(savedProfile)
    );

    setStudent(savedProfile);
    setError("");

    if (selectedPlan) {
      setPage("payment");
    } else {
      setPage("plans");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("campusStudent");

    setStudent({ name: "", email: "" });
    setSelectedPlan(null);
    setSelectedMeal("");
    setSelectedDate("");
    setSelectedSlot("");
    setPage("home");
  };

  // Choose membership
  const handleChoosePlan = (plan) => {
    setSelectedPlan(plan);
    setPage("payment");
  };

  // Confirm booking
  const handleConfirmBooking = () => {
    if (!selectedDate || !selectedSlot) return;

    if (!isBookingOpen(selectedDate, selectedMeal)) {
      setError("Sorry, the booking deadline has passed.");
      return;
    }

    // Check if this student already booked this meal
    const alreadyBooked = bookings.some(
      (booking) =>
        booking.email === student.email &&
        booking.date === selectedDate &&
        booking.meal === selectedMeal
    );

    if (alreadyBooked) {
      setError(
        `You have already booked ${selectedMeal} for this date.`
      );
      return;
    }

    const newBooking = {
      id: Date.now(),
      email: student.email,
      studentName: student.name,
      date: selectedDate,
      meal: selectedMeal,
      slot: selectedSlot,
      plan: selectedPlan.name,
      status: "Booked",
    };

    const updatedBookings = [...bookings, newBooking];

    setBookings(updatedBookings);

    localStorage.setItem(
      "campusBookings",
      JSON.stringify(updatedBookings)
    );

    setError("");
    setPage("confirmation");
  };

  // Current student's bookings
  const myBookings = bookings
    .filter(
      (booking) => booking.email === student.email
    )
    .sort((a, b) => a.date.localeCompare(b.date));

  // Calendar date details
  const getCalendarBookings = (date) => {
    return myBookings.filter(
      (booking) => booking.date === date
    );
  };

  // Calendar navigation
  const changeCalendarMonth = (direction) => {
    setCalendarMonth(
      new Date(
        calendarMonth.getFullYear(),
        calendarMonth.getMonth() + direction,
        1
      )
    );
  };

  // HOME PAGE
  if (page === "home") {
    return (
      <Home
        isLoggedIn={isLoggedIn}
        studentName={student.name}
        onLogin={() => setPage("login")}
        onLogout={handleLogout}
        onExplore={() =>
          setPage(isLoggedIn ? "plans" : "login")
        }
        onChoosePlan={(plan) => {
          setSelectedPlan(plan);
          setPage(isLoggedIn ? "payment" : "login");
        }}
      />
    );
  }

  // LOGIN PAGE
  if (page === "login") {
    return (
      <main className="login-page">
        <section className="login-card">
          <div className="login-content">
            <h1>Swiggy Campus Kitchen</h1>
            <p>Your campus meals, made smarter.</p>

            <form onSubmit={handleLogin}>
              <label>Your name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={student.name}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    name: e.target.value,
                  })
                }
              />

              <label>College email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={student.email}
                onChange={(e) =>
                  setStudent({
                    ...student,
                    email: e.target.value,
                  })
                }
              />

              {error && (
                <p className="error-message">{error}</p>
              )}

              <button type="submit">
                Continue →
              </button>
            </form>

            <button
              className="back-home-button"
              onClick={() => setPage("home")}
            >
              ← Back to home
            </button>
          </div>
        </section>
      </main>
    );
  }

  // MEMBERSHIP PAGE
  if (page === "plans") {
    return (
      <Plans
        studentName={student.name}
        onChoosePlan={handleChoosePlan}
      />
    );
  }

  // PAYMENT PAGE
  if (page === "payment" && selectedPlan) {
    return (
      <main className="login-page">
        <section className="login-card payment-card">
          <div className="login-content">
            <p className="tagline">SECURE CHECKOUT</p>

            <h1>Complete your membership</h1>

            <p className="payment-subtitle">
              You're one step away from better campus meals!
            </p>

            <div className="payment-summary">
              <div>
                <span>Selected Plan</span>
                <strong>{selectedPlan.name}</strong>
              </div>

              <div>
                <span>Monthly Meal Credits</span>
                <strong>{selectedPlan.meals} Meals</strong>
              </div>

              <div className="payment-total">
                <span>Total Amount</span>
                <strong>₹{selectedPlan.price}</strong>
              </div>
            </div>

            <h3 className="payment-method-title">
              Payment options
            </h3>

            <div className="payment-method">
              <span>📱</span>
              <div>
                <strong>UPI Payment</strong>
                <small>Google Pay · PhonePe · Paytm</small>
              </div>
            </div>

            <div className="payment-method">
              <span>💳</span>
              <div>
                <strong>Card Payment</strong>
                <small>Credit Card · Debit Card</small>
              </div>
            </div>

            <button
              className="plan-button"
              onClick={() => setPage("meals")}
            >
              Continue to Meal Selection →
            </button>

            <p className="demo-note">
              Demo prototype: No real payment will be processed.
            </p>

            <button
              className="back-home-button"
              onClick={() => setPage("plans")}
            >
              ← Change Membership
            </button>
          </div>
        </section>
      </main>
    );
  }

  // MEAL SELECTION PAGE
  if (page === "meals" && selectedPlan) {
    return (
      <main className="plans-page">
        <div className="plans-heading">
          <p className="tagline">
            YOUR MEAL JOURNEY STARTS HERE
          </p>

          <h1>What would you like today?</h1>

  
      <p className="meal-greeting">
       Hey {student.name}, choose your meal.
       </p>

<div
  className={`membership-badge ${selectedPlan.name.toLowerCase()}`}
>
  <span className="membership-star">✦</span>
  <span>{selectedPlan.name} Membership</span>
  <span className="membership-divider">|</span>
  <span>{selectedPlan.meals} meals / month</span>
</div>
        </div>

        <div className="plans-grid">
          {["Lunch", "Dinner"].map((meal) => (
            <div className="plan-card" key={meal}>
              <h2>
                {meal === "Lunch" ? "🍱 Lunch" : "🍽️ Dinner"}
              </h2>

              <p className="plan-description">
                {meal === "Lunch"
                  ? "A delicious midday meal for your campus day."
                  : "Enjoy a satisfying dinner after a busy day."}
              </p>

              <button
                className="plan-button"
                onClick={() => {
                  setSelectedMeal(meal);
                  setSelectedDate(getTodayIST());
                  setSelectedSlot("");
                  setError("");
                  setPage("booking");
                }}
              >
                Select {meal} →
              </button>
            </div>
          ))}
        </div>

        <div className="booking-navigation">
          <button
            className="back-home-button"
            onClick={() => setPage("payment")}
          >
            ← Back
          </button>

          <button
            className="plan-button"
            onClick={() => setPage("myBookings")}
          >
            My Bookings →
          </button>
        </div>
      </main>
    );
  }

  // BOOKING PAGE
  if (page === "booking" && selectedPlan) {
    const bookingOpen = isBookingOpen(
      selectedDate,
      selectedMeal
    );

    const mealTime =
      selectedMeal === "Lunch"
        ? "12:00 PM – 2:00 PM"
        : "7:00 PM – 9:00 PM";

    const deadline =
      selectedMeal === "Lunch"
        ? "10:30 AM"
        : "5:30 PM";

    const today = getTodayIST();

    return (
      <main className="login-page">
        <section className="login-card">
          <div className="login-content">
            <p className="tagline">MEAL BOOKING</p>

            <h1>Book Your {selectedMeal}</h1>

            <p>
              Hey {student.name}, choose your preferred date.
            </p>

            <div className="payment-summary">
              <div>
                <span>Selected Meal</span>
                <strong>{selectedMeal}</strong>
              </div>

              <div>
                <span>Meal Timing</span>
                <strong>{mealTime}</strong>
              </div>

              <div>
                <span>Booking Deadline</span>
                <strong>Before {deadline}</strong>
              </div>
            </div>

            <label>Select Date</label>

            <input
              type="date"
              min={today}
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setSelectedSlot("");
                setError("");
              }}
            />

            {selectedDate && (
              <div className="booking-status">
                {bookingOpen ? (
                  <p>
                    ✅ Booking is open for this date.
                  </p>
                ) : (
                  <p className="error-message">
                    Booking closed! The deadline for{" "}
                    {selectedMeal} has passed or this date
                    is unavailable.
                  </p>
                )}
              </div>
            )}

            <label>Choose your meal slot</label>

            <select
              value={selectedSlot}
              onChange={(e) =>
                setSelectedSlot(e.target.value)
              }
              disabled={!bookingOpen}
            >
              <option value="">Select meal slot</option>

              {selectedMeal === "Lunch" ? (
                <option value="12 PM - 2 PM">
                  12 PM - 2 PM
                </option>
              ) : (
                <option value="7 PM - 9 PM">
                  7 PM - 9 PM
                </option>
              )}
            </select>

            {error && (
              <p className="error-message">{error}</p>
            )}

            <button
              className="plan-button"
              disabled={!bookingOpen || !selectedSlot}
              onClick={handleConfirmBooking}
            >
              Confirm Booking →
            </button>

            <button
              className="back-home-button"
              onClick={() => setPage("meals")}
            >
              ← Back to Meals
            </button>
          </div>
        </section>
      </main>
    );
  }
// BOOKING CONFIRMATION PAGE
if (page === "confirmation" && selectedPlan) {
  const confirmedBooking = [...bookings]
    .reverse()
    .find(
      (booking) =>
        booking.email === student.email &&
        booking.date === selectedDate &&
        booking.meal === selectedMeal
    );

  return (
    <main className="meal-pass-page">
      <div className="meal-pass-heading">
        <span className="tagline">BOOKING CONFIRMED</span>
        <h1>Your Campus Meal Pass</h1>
        <p>Your next delicious campus meal is waiting!</p>
      </div>

      <section className="meal-pass-card">
        <div className="meal-pass-top">
          <div>
            <span className="meal-pass-brand">SWIGGY</span>
            <h2>CAMPUS KITCHEN</h2>
          </div>
          <span className="pass-status">✓ CONFIRMED</span>
        </div>

        <div className="meal-pass-student">
          <span>STUDENT NAME</span>
          <h2>{student.name}</h2>
          <p>{student.email}</p>
        </div>

        <div className="meal-pass-details">
          <div>
            <span>MEMBERSHIP</span>
            <strong>{selectedPlan.name}</strong>
          </div>

          <div>
            <span>MEAL</span>
            <strong>{selectedMeal}</strong>
          </div>

          <div>
            <span>DATE</span>
            <strong>{formatDate(selectedDate)}</strong>
          </div>

          <div>
            <span>TIME SLOT</span>
            <strong>{selectedSlot}</strong>
          </div>
        </div>

        <div className="meal-pass-bottom">
          <div>
            <span>BOOKING ID</span>
            <strong>
              {confirmedBooking
                ? `SK${confirmedBooking.id}`
                : "DEMO BOOKING"}
            </strong>
          </div>

          <div className="demo-qr">
            <div className="qr-pattern">
              <span className="qr-eye eye-one"></span>
              <span className="qr-eye eye-two"></span>
              <span className="qr-eye eye-three"></span>
            </div>
            <small>ILLUSTRATIVE QR</small>
          </div>
        </div>

        <div className="meal-pass-note">
          Present your booking details at the campus kitchen.
        </div>
      </section>

      <p className="demo-note">
        Prototype only: QR is illustrative and is not scannable.
        No live kitchen check-in is connected.
      </p>

      <div className="meal-pass-actions">
        <button
          className="plan-button"
          onClick={() => setPage("myBookings")}
        >
          View My Bookings →
        </button>

        <button
          className="back-home-button"
          onClick={() => setPage("meals")}
        >
          Book Another Meal
        </button>

        <button
          className="back-home-button"
          onClick={() => setPage("home")}
        >
          Back to Home
        </button>
      </div>
    </main>
  );
}

// MY BOOKINGS PAGE
if (page === "myBookings") {
  const myBookings = bookings.filter(
    (booking) => booking.email === student.email
  );

  return (
    <div className="my-bookings-page">
      <div className="my-bookings-heading">
        <span className="tagline">YOUR CAMPUS MEALS</span>
        <h1>My Bookings</h1>
        <p>All your confirmed campus meal bookings in one place.</p>
      </div>

      {myBookings.length === 0 ? (
        <div className="empty-bookings">
          <h2>No bookings yet!</h2>
          <p>Your confirmed meals will appear here.</p>

          <button
            className="plan-button"
            onClick={() => setPage("meals")}
          >
            Book a Meal
          </button>
        </div>
      ) : (
        <div className="my-bookings-grid">
          {myBookings.map((booking) => (
            <div className="my-booking-card" key={booking.id}>
              <div className="booking-card-top">
                <div>
                  <span className="booking-label">
                    SWIGGY CAMPUS KITCHEN
                  </span>
                  <h2>{booking.meal}</h2>
                </div>

                <span className="booking-confirmed">
                  ✓ Confirmed
                </span>
              </div>

              <div className="booking-card-details">
                <div>
                  <span>DATE</span>
                  <strong>{formatDate(booking.date)}</strong>
                </div>

                <div>
                  <span>TIME SLOT</span>
                  <strong>{booking.slot}</strong>
                </div>

                <div>
                  <span>MEMBERSHIP</span>
                  <strong>{booking.plan}</strong>
                </div>

                <div>
                  <span>BOOKING ID</span>
                  <strong>SK{booking.id}</strong>
                </div>
              </div>

              <div className="booking-qr-section">
                <div className="demo-qr">
                  <div className="qr-pattern">
                    <span className="qr-eye eye-one"></span>
                    <span className="qr-eye eye-two"></span>
                    <span className="qr-eye eye-three"></span>
                  </div>

                  <small>ILLUSTRATIVE QR</small>
                </div>

                <div className="booking-qr-text">
                  <strong>Your Digital Meal Pass</strong>
                  <p>
                    Show your booking details at the campus kitchen.
                  </p>
                  <small>Demo QR · Not scannable</small>
                </div>
              </div>

              <div className="booking-card-actions">
                <button
                  className="download-pass-btn"
                  onClick={() => window.print()}
                >
                  Download / Print Pass
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        className="back-home-button"
        onClick={() => setPage("home")}
      >
        ← Back to Home
      </button>
    </div>
  );
}
  // MONTHLY CALENDAR PAGE
  if (page === "calendar" && isLoggedIn) {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const calendarDays = [];

    for (let i = 0; i < firstDay; i++) {
      calendarDays.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
      calendarDays.push(day);
    }

    const monthName = calendarMonth.toLocaleDateString(
      "en-IN",
      {
        month: "long",
        year: "numeric",
      }
    );

    const today = getTodayIST();

    return (
      <main className="plans-page">
        <div className="plans-heading">
          <p className="tagline">PLAN YOUR MEALS</p>

          <h1>Monthly Meal Calendar</h1>

          <p>
            Track your Lunch and Dinner bookings in one place.
          </p>
        </div>

        <section className="calendar-card">
          <div className="calendar-navigation">
            <button
              onClick={() => changeCalendarMonth(-1)}
              aria-label="Previous month"
            >
              ←
            </button>

            <h2>{monthName}</h2>

            <button
              onClick={() => changeCalendarMonth(1)}
              aria-label="Next month"
            >
              →
            </button>
          </div>

          <div className="calendar-grid">
            {[
              "Sun",
              "Mon",
              "Tue",
              "Wed",
              "Thu",
              "Fri",
              "Sat",
            ].map((day) => (
              <div className="calendar-weekday" key={day}>
                {day}
              </div>
            ))}

            {calendarDays.map((day, index) => {
              if (day === null) {
                return (
                  <div
                    className="calendar-empty"
                    key={`empty-${index}`}
                  />
                );
              }

              const dateString = [
                year,
                String(month + 1).padStart(2, "0"),
                String(day).padStart(2, "0"),
              ].join("-");

              const dayBookings =
                getCalendarBookings(dateString);

              const lunchBooked = dayBookings.some(
                (booking) => booking.meal === "Lunch"
              );

              const dinnerBooked = dayBookings.some(
                (booking) => booking.meal === "Dinner"
              );

              const isToday = dateString === today;

              return (
                <div
                  className={`calendar-day ${
                    isToday ? "today" : ""
                  }`}
                  key={dateString}
                >
                  <strong>{day}</strong>

                  {lunchBooked && (
                    <span className="calendar-lunch">
                      ✓ Lunch
                    </span>
                  )}

                  {dinnerBooked && (
                    <span className="calendar-dinner">
                      ✓ Dinner
                    </span>
                  )}

                  {!lunchBooked && !dinnerBooked && (
                    <span className="calendar-closed">
                      No booking
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="calendar-legend">
            <span>🟢 Lunch booked</span>
            <span>🟠 Dinner booked</span>
            <span>— No booking</span>
          </div>
        </section>

        <div className="booking-navigation">
          <button
            className="back-home-button"
            onClick={() => setPage("myBookings")}
          >
            ← My Bookings
          </button>

          <button
            className="plan-button"
            onClick={() => setPage("meals")}
          >
            Book a Meal →
          </button>
        </div>
      </main>
    );
  }

  // If user is not logged in
  if (!isLoggedIn) {
    return (
      <main className="login-page">
        <section className="login-card">
          <div className="login-content">
            <h1>Please Login</h1>

            <p>
              Login to access your meal bookings and calendar.
            </p>

            <button
              className="plan-button"
              onClick={() => setPage("login")}
            >
              Login →
            </button>
          </div>
        </section>
      </main>
    );
  }

  return null;
}

export default App;