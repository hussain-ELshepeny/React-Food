import { useFetchMeals } from "../hooks/useFetchMeals";
import Meal from "./MealItem";
export default function Meals() {
  const meals = useFetchMeals();
  return (
    <section id="meals">
      {meals.map((meal) => (
        <Meal
          key={meal.id}
          {...meal}

        />
      ))}
    </section>
  );
}
