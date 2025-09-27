import { useCart } from "../store/cartContext";
import { useUserProgress } from "../store/userProgressContext";
export default function Header() {
  const { totalCount } = useCart();
  const { setShowCart } = useUserProgress();
  return (
    <header id="main-header">
      <div id="title">
        <img src="/src/assets/logo.jpg" alt="logo placeholder" />
        <h1>ReactFood</h1>
      </div>
      <div
        onClick={() => setShowCart(true)}
        style={{ color: "#ffc404", textDecoration: "none", fontSize: "1.5rem" }}
      >
        {`Cart(${totalCount})`}
      </div>
    </header>
  );
}
