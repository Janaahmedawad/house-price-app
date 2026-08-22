import { useLocation, useNavigate } from "react-router-dom";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const predictedPrice = location.state?.predicted_price;

  if (predictedPrice === undefined) {
    return (
      <div className="app-container">
        <div className="result-card">
          <h1>No Prediction Available</h1>

          <p className="page-subtitle">
            Please enter the property details first.
          </p>

          <button
            className="secondary-button"
            onClick={() => navigate("/")}
          >
            Back to Prediction
          </button>
        </div>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(predictedPrice);

  return (
    <div className="app-container">
      <div className="result-card">
        <h1>Prediction Result</h1>

        <p className="result-label">Estimated House Price</p>

        <div className="predicted-price">
          ₹ {formattedPrice}
        </div>

        <p className="page-subtitle">
          This is the estimated market price based on the property details
          you provided.
        </p>

        <button
          className="secondary-button"
          onClick={() => navigate("/")}
        >
          Predict Another Property
        </button>
      </div>
    </div>
  );
}

export default ResultPage;