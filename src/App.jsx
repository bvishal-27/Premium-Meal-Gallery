import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMeals = async () => {
    try {
      const response = await axios.get("https://api.freeapi.app/api/v1/public/meals");
      // Safety check for data nesting
      const data = response.data?.data?.data || [];
      setMeals(data);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  return (
    <div className="container-dark">
      <header>
        <h1>Premium Meal Gallery</h1>
        <p style={{ color: "#666", fontSize: "1.1rem" }}>
          Handpicked recipes for the modern chef
        </p>
      </header>

      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p style={{ marginTop: "1rem", color: "#444" }}>Preparing your menu...</p>
        </div>
      ) : (
        <div className="meal-grid">
          {meals.map((meal, index) => (
            <div key={meal.id || index} className="meal-card">
              <img 
                src={meal.strMealThumb} 
                alt={meal.strMeal} 
                className="meal-image" 
              />
              
              <div className="tag-container">
                <span className="tag">{meal.strCategory}</span>
                <span className="tag">{meal.strArea}</span>
              </div>

              <h2>{meal.strMeal}</h2>

              <a 
                href={meal.strYoutube} 
                target="_blank" 
                rel="noreferrer" 
                className="btn-watch"
              >
                <span>▶</span> Watch Masterclass
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;