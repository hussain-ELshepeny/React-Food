import { useCart } from "../store/cartContext";
export default function Meal({ name, description, image, price }) {
  const { addItem } = useCart();
  return (
    <div className="meal-item">
      <article>
        <img src={`http://localhost:3000/${image}`} alt="placeholder" />
        <h3>{name}</h3>
        <span className="meal-item-price">${price}</span>
        <p className="meal-item-description">{description}</p>
        <button
          onClick={() => addItem({ name, price })}
          className="meal-item-actions"
        >
          Add To Cart
        </button>
      </article>
    </div>
  );
}
