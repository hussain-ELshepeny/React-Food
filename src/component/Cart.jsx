import CartItem from "./CartItem";
import { useCart } from "../store/cartContext";
import { useUserProgress } from "../store/userProgressContext";
export default function Cart() {
  const { showCart, setShowCart, setShowForm } = useUserProgress();
  const { increaseQuantity, decreaseQuantity, items, totalAmount } = useCart();
  return (
    <div className={showCart ? "cart" : "none"}>
      <h2>Your Cart</h2>
      <div>
        {items.map((item) => (
          <CartItem
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
            key={item.name}
            cartItem={item}
            setShowForm={setShowForm}
          />
        ))}
      </div>

      <div className="cart-total">{totalAmount.toFixed(2)}</div>

      <div className="cart-item-actions">
        <button onClick={() => setShowCart(false)}>close</button>
        <button
          type="button"
          onClick={() => {
            setShowCart(false);
            setShowForm(true);
          }}
        >
          Go TO Checkout
        </button>
      </div>
    </div>
  );
}
