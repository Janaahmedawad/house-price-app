import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { predictPrice } from "../api/predictionClient";
import type { PredictionRequest } from "../types/prediction";
import locations from "../data/locations.json";

function PredictionForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<PredictionRequest>({
    location: "",
    carpet_area_sqft: 0,
    floor_num: 0,
    bathroom_num: 0,
    balcony_num: 0,
    Furnishing: "",
    Transaction: "",
    Ownership: "",
    facing: "",
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "carpet_area_sqft" ||
        name === "floor_num" ||
        name === "bathroom_num" ||
        name === "balcony_num"
          ? Number(value)
          : value,
    }));
  }

  const validateForm = () => {
    const newErrors: string[] = [];

    if (!formData.location) {
      newErrors.push("Please select a location.");
    }

    if (!formData.carpet_area_sqft || formData.carpet_area_sqft <= 0) {
      newErrors.push("Carpet area must be greater than 0.");
    }

    if (formData.floor_num < 0) {
      newErrors.push("Floor number cannot be negative.");
    }

    if (formData.bathroom_num < 0) {
      newErrors.push("Bathrooms cannot be negative.");
    }

    if (formData.balcony_num < 0) {
      newErrors.push("Balconies cannot be negative.");
    }

    if (!formData.Furnishing) {
      newErrors.push("Please select furnishing status.");
    }

    if (!formData.Transaction) {
      newErrors.push("Please select transaction type.");
    }

    if (!formData.Ownership) {
      newErrors.push("Please select ownership type.");
    }

    if (!formData.facing) {
      newErrors.push("Please select facing direction.");
    }

    setErrors(newErrors);

    return newErrors.length === 0;
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      const result = await predictPrice(formData);

      navigate("/result", {
        state: result,
      });
    } catch {
      setError(
        "Unable to get the prediction. Please make sure the backend is running and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container">
      <div className="page-container">
        <h1 className="page-title">House Price Prediction</h1>

        <p className="page-subtitle">
          Enter the property details to estimate its market price.
        </p>

        <form className="form-card" onSubmit={handleSubmit}>
          {errors.length > 0 && (
            <div className="error-box">
              {errors.map((errorMessage, index) => (
                <p key={index}>{errorMessage}</p>
              ))}
            </div>
          )}

          {error && (
            <div className="error-box">
              <p>{error}</p>
            </div>
          )}

          <div className="form-grid">
            <div className="form-group full-width">
              <label htmlFor="location">Location</label>

              <select
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
              >
                <option value="">Select location</option>

                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="carpet_area_sqft">
                Carpet Area (sqft)
              </label>

              <input
                id="carpet_area_sqft"
                type="number"
                name="carpet_area_sqft"
                value={formData.carpet_area_sqft || ""}
                onChange={handleChange}
                min="1"
                placeholder="e.g. 800"
              />
            </div>

            <div className="form-group">
              <label htmlFor="floor_num">Floor</label>

              <input
                id="floor_num"
                type="number"
                name="floor_num"
                value={formData.floor_num}
                onChange={handleChange}
                min="0"
                placeholder="e.g. 3"
              />
            </div>

            <div className="form-group">
              <label htmlFor="bathroom_num">Bathrooms</label>

              <input
                id="bathroom_num"
                type="number"
                name="bathroom_num"
                value={formData.bathroom_num}
                onChange={handleChange}
                min="0"
                placeholder="e.g. 2"
              />
            </div>

            <div className="form-group">
              <label htmlFor="balcony_num">Balconies</label>

              <input
                id="balcony_num"
                type="number"
                name="balcony_num"
                value={formData.balcony_num}
                onChange={handleChange}
                min="0"
                placeholder="e.g. 1"
              />
            </div>

            <div className="form-group">
              <label htmlFor="Furnishing">Furnishing</label>

              <select
                id="Furnishing"
                name="Furnishing"
                value={formData.Furnishing}
                onChange={handleChange}
              >
                <option value="">Select furnishing</option>
                <option value="Furnished">Furnished</option>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="Transaction">Transaction</label>

              <select
                id="Transaction"
                name="Transaction"
                value={formData.Transaction}
                onChange={handleChange}
              >
                <option value="">Select transaction</option>
                <option value="New Property">New Property</option>
                <option value="Resale">Resale</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="Ownership">Ownership</label>

              <select
                id="Ownership"
                name="Ownership"
                value={formData.Ownership}
                onChange={handleChange}
              >
                <option value="">Select ownership</option>
                <option value="Freehold">Freehold</option>
                <option value="Leasehold">Leasehold</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="facing">Facing</label>

              <select
                id="facing"
                name="facing"
                value={formData.facing}
                onChange={handleChange}
              >
                <option value="">Select facing</option>
                <option value="East">East</option>
                <option value="West">West</option>
                <option value="North">North</option>
                <option value="South">South</option>
                <option value="North-East">North-East</option>
                <option value="North-West">North-West</option>
                <option value="South-East">South-East</option>
                <option value="South-West">South-West</option>
              </select>
            </div>
          </div>

          <button
            className="submit-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Predicting..." : "Predict Price"}
          </button>

          {loading && (
            <p className="loading-text">
              Please wait while we calculate the estimated price...
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default PredictionForm;