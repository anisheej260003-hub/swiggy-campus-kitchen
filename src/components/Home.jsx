
import "../App.css";

const plans = [
  {
    name: "SILVER",
    price: "3,499",
    meals: 30,
    description: "Simple everyday campus meals.",
    features: [
      "Standard menu",
      "Self-pickup",
      "Meal calendar",
      "Standard slot booking",
    ],
  },
  {
    name: "GOLD",
    price: "4,999",
    meals: 45,
    description: "More flexibility, more benefits.",
    features: [
      "Regular + special menu",
      "Flexible rescheduling",
      "Priority booking",
      "Paid delivery option",
    ],
    popular: true,
  },
  {
    name: "PLATINUM",
    price: "6,999",
    meals: 60,
    description: "The premium dining experience.",
    features: [
      "Complete premium menu",
      "Exclusive dishes",
      "Free eligible hostel delivery",
      "2 guest meal vouchers",
    ],
  },
];

function Home({ onLogin, onExplore, onChoosePlan,  isLoggedIn,
  studentName,
  onLogout, }) {
  return (
    <div className="home-page">
      {/* NAVBAR */}
      <nav className="home-navbar">
        <div className="brand-logo">
          <span>Swiggy</span>
          <small>CAMPUS KITCHEN</small>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#plans">Membership</a>
          <a href="#contact">Contact</a>
        </div>

{isLoggedIn ? (
  <div className="account-menu">
    <span>Hi, {studentName.split(" ")[0]} 👋</span>
    <button className="nav-login" onClick={onLogout}>
      Logout
    </button>
  </div>
) : (
  <button className="nav-login" onClick={onLogin}>
    Login →
  </button>
)}
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <p className="tagline">FRESH FOOD. CAMPUS LIFE.</p>

          <h1>
            Your Campus.
            <br />
            Your Food.
            <br />
            <span>Your Way.</span>
          </h1>

          <p className="hero-description">
            Delicious everyday meals, made easier for college life.
            Choose your plan, book your meal and enjoy!
          </p>

          <button className="hero-button" onClick={onExplore}>
            Explore Membership →
          </button>

          <p className="hero-note">
            Freshly prepared · Convenient · Made for students
          </p>
        </div>

        <div className="hero-image">
          <img
           src="/campus-thali.png"
    alt="Premium Swiggy Campus Kitchen packed thali"
    className="hero-slide-img"
          />

          <div className="hero-image-label">
            <span>🍱</span>
            <div>
              <strong>Good food, better days.</strong>
              <small>Made for campus life</small>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <p className="tagline">A NEW WAY TO EAT ON CAMPUS</p>

        <h2>Good food. Less hassle.</h2>

        <p>
          Swiggy Campus Kitchen brings a convenient monthly meal
          subscription to college campuses. Students can choose
          their membership, book Lunch or Dinner and enjoy freshly
          prepared meals through easy campus pickup or eligible delivery.
        </p>
      </section>

      {/* MEMBERSHIP SECTION */}
      <section className="home-plans-section" id="plans">
        <div className="plans-heading">
          <p className="tagline">FIND YOUR PERFECT PLAN</p>
          <h1>Choose your membership</h1>
          <p>More than just meals. A better campus food experience.</p>
        </div>

        <div className="plans-grid">
          {plans.map((plan) => (
            <div
              className={`plan-card ${plan.popular ? "popular" : ""}`}
              key={plan.name}
            >
              {plan.popular && (
                <div className="popular-tag">MOST POPULAR</div>
              )}

              <h2>{plan.name}</h2>

              <p className="plan-description">{plan.description}</p>

              <div className="plan-price">
                <span>₹</span>
                {plan.price}
                <small>/ month</small>
              </div>

              <p className="meal-count">
                {plan.meals} meals included
              </p>

              <div className="plan-divider" />

              <h4>Plan highlights</h4>

              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span>✓</span> {feature}
                  </li>
                ))}
              </ul>

              <button
                className="plan-button"
                onClick={() => onChoosePlan(plan)}
              >
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section">
        <p className="tagline">SIMPLE AS THAT</p>

        <h2>Your meals in 4 easy steps</h2>

        <div className="how-grid">
          <div>
            <span>01</span>
            <h3>Choose a plan</h3>
            <p>Pick your monthly membership.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Select a meal</h3>
            <p>Choose Lunch or Dinner.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Book a slot</h3>
            <p>Select your date and time.</p>
          </div>

          <div>
            <span>04</span>
            <h3>Enjoy your meal</h3>
            <p>Collect your freshly prepared food.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer" id="contact">
        <div>
          <h2>Swiggy Campus Kitchen</h2>
          <p>
            Making campus meals simpler, fresher and smarter.
          </p>
        </div>

        <div>
          <h3>Get in touch</h3>
          <p>
            Have questions or ideas? We'd love to hear from you.
          </p>
          <p>Team Oggy · Campus Kitchen Concept</p>
        </div>

        <p className="footer-bottom">
          © 2026 Campus Kitchen · A student-focused food subscription concept
        </p>
      </footer>
    </div>
  );
}

export default Home;
