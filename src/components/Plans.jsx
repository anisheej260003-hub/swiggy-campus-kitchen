
import "../App.css";

const plans = [
  {
    name: "SILVER",
    price: "3,499",
    meals: 30,
    description: "A simple everyday meal plan.",
    features: [
      "Standard Swiggy Kitchen menu",
      "30 monthly meals",
      "Self-pickup from kitchen",
      "Standard time-slot booking",
      "Meal calendar",
      "Limited cancellation flexibility",
      "No delivery",
    ],
  },
  {
    name: "GOLD",
    price: "4,999",
    meals: 45,
    description: "More flexibility, more benefits.",
    features: [
      "Everything in Silver",
      "Regular + special menu",
      "Flexible rescheduling",
      "Limited credit rollover",
      "Weekly complimentary add-on",
      "Priority booking",
      "Choice of meal combinations",
      "Paid delivery option",
    ],
    popular: true,
  },
  {
    name: "PLATINUM",
    price: "6,999",
    meals: 60,
    description: "The premium campus dining experience.",
    features: [
      "Everything in Gold",
      "Free hostel delivery within service zone",
      "Complete premium menu access",
      "Exclusive Platinum dishes",
      "Maximum booking flexibility",
      "Higher credit rollover",
      "Free dessert or beverage on selected days",
      "2 guest meal vouchers monthly",
      "Priority delivery",
      "Special weekend menu",
    ],
  },
];

function Plans({ studentName, onChoosePlan }) {
  return (
    <div className="plans-page">
      <div className="plans-heading">
        <p className="tagline">YOUR CAMPUS. YOUR CHOICE.</p>
        <h1>Choose your meal plan</h1>
        <p>
          Hey {studentName}, find the plan that fits your campus life.
        </p>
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
              <span>₹</span>{plan.price}
              <small>/ month</small>
            </div>

            <p className="meal-count">{plan.meals} meals included</p>

            <div className="plan-divider" />

            <h4>What's included</h4>

            <ul>
              {plan.features.map((feature, index) => (
                <li key={index}>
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
    </div>
  );
}

export default Plans;
