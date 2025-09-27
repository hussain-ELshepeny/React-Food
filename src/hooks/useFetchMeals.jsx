import { useState, useEffect } from "react";
export function useFetchMeals() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/meals")
      .then((res) => {
        return res.json();
      })
      .then((data) => setMeals(data))
      .catch((error) => console.log(error));
  }, []);

  console.log(meals);

  return meals;
}
